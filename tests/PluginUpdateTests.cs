using System;
using System.Net;
using System.Net.Http;
using System.Runtime.Serialization;
using System.Text.Json;
using System.Threading;
using System.Threading.Tasks;
using QuickLook.Plugin.Rhino3DQL;

internal static class PluginUpdateTests
{
    private sealed class FakeGitHub : HttpMessageHandler
    {
        internal int Requests;
        internal Func<Task<HttpResponseMessage>> Reply;

        protected override Task<HttpResponseMessage> SendAsync(HttpRequestMessage request, CancellationToken token)
        {
            if (request.Method != HttpMethod.Get ||
                request.RequestUri.AbsoluteUri != "https://api.github.com/repos/alazycomputer/Rhino3DQL/releases/latest" ||
                request.Content != null || request.Headers.Authorization != null || request.Headers.Contains("Cookie") ||
                request.Headers.UserAgent.ToString() != "Rhino3DQL" || !token.CanBeCanceled)
                throw new Exception("Unexpected release request");
            Interlocked.Increment(ref Requests);
            return Reply();
        }
    }

    private static string Release(string tag, bool draft = false, bool prerelease = false, string name = null,
        string owner = "alazycomputer", long size = 2026, string state = "uploaded")
    {
        name ??= "QuickLook.Plugin.Rhino3DQL_" + tag + ".qlplugin";
        string url = "https://github.com/" + owner + "/Rhino3DQL/releases/download/" + tag + "/" + name;
        return JsonSerializer.Serialize(new
        {
            tag_name = tag, draft, prerelease, body = "Release notes",
            assets = new[] { new { name, size, state, browser_download_url = url } }
        });
    }

    private static Task<HttpResponseMessage> Response(string json, HttpStatusCode status = HttpStatusCode.OK) =>
        Task.FromResult(new HttpResponseMessage(status) { Content = new StringContent(json) });

    private static async Task<bool> Fails<T>(Task<string> task) where T : Exception
    {
        try { await task; }
        catch (T) { return true; }
        return false;
    }

    internal static async Task Run(Action<bool, string> check)
    {
        var now = new DateTime(2026, 1, 1, 0, 0, 0, DateTimeKind.Utc);
        var api = new FakeGitHub();
        using var checker = new PluginUpdates.ReleaseChecker(api, () => now);
        var installed = typeof(PluginUpdates).Assembly.GetName().Version;
        var newer = new Version(installed.Major, installed.Minor, installed.Build + 1).ToString(3);
        var tag = "v" + newer;
        check(PluginUpdates.CurrentVersion == installed.ToString(3), "update check uses installed assembly version");

        var pending = new TaskCompletionSource<HttpResponseMessage>(TaskCreationOptions.RunContinuationsAsynchronously);
        api.Reply = () => pending.Task;
        var first = checker.CheckAsync(false);
        check(ReferenceEquals(first, checker.CheckAsync(false)) && ReferenceEquals(first, checker.CheckAsync(true)),
            "automatic and manual update checks share one pending request");
        pending.SetResult(await Response(Release(tag)));
        check(await first == newer && api.Requests == 1, "new stable release with matching package is available");
        api.Reply = () => Response(Release("v" + PluginUpdates.CurrentVersion));
        now = now.AddHours(11);
        check(await checker.CheckAsync(false) == newer && api.Requests == 1, "automatic checks reuse the cached result");
        now = now.AddHours(1);
        check(await checker.CheckAsync(false) == null && api.Requests == 2, "cache expires and same version is current");
        check(await checker.CheckAsync(false) == null && api.Requests == 2, "up-to-date result is cached");
        api.Reply = () => Response(Release(tag));
        check(await checker.CheckAsync(true) == newer && api.Requests == 3, "manual check bypasses the completed cache");

        async Task Ignore(string json, string reason)
        {
            api.Reply = () => Response(json);
            check(await checker.CheckAsync(true) == null, "update check ignores " + reason);
        }

        await Ignore(Release("v0.0.0"), "older release");
        await Ignore(Release(tag, draft: true), "draft");
        await Ignore(Release(tag, prerelease: true), "pre-release");
        foreach (var invalid in new[] { newer, tag + "-beta", tag + ".0", "v02.0.0", "v2.1", "v2.0.1/path", "v2147483648.0.0" })
            await Ignore(Release(invalid), "non-canonical tag " + invalid);
        await Ignore(Release(tag, name: "QuickLook.Plugin.Rhino3DQL_v0.0.1.qlplugin"), "wrong package version");
        await Ignore(Release(tag, name: "QuickLook.Plugin.Rhino3DQL_" + tag + ".exe"), "executable");
        await Ignore(Release(tag, owner: "other"), "foreign download URL");
        await Ignore(Release(tag, size: 0), "empty package");
        await Ignore(Release(tag, state: "starter"), "incomplete upload");

        api.Reply = () => Response("{}", HttpStatusCode.Redirect);
        check(await Fails<HttpRequestException>(checker.CheckAsync(true)), "redirect fails the update check");
        api.Reply = () => Response("{}", HttpStatusCode.Forbidden);
        check(await Fails<HttpRequestException>(checker.CheckAsync(true)), "API rate limit is reported");
        api.Reply = () => Response("{}");
        check(await Fails<SerializationException>(checker.CheckAsync(true)), "missing release flags fail closed");
        api.Reply = () => Response(new string(' ', 128 * 1024) + Release(tag));
        check(await Fails<HttpRequestException>(checker.CheckAsync(true)), "oversized update response is rejected");
        api.Reply = () => Task.FromCanceled<HttpResponseMessage>(new CancellationToken(true));
        check(await Fails<OperationCanceledException>(checker.CheckAsync(true)), "request cancellation reaches the host");
        api.Reply = () => Task.FromException<HttpResponseMessage>(new HttpRequestException("offline"));
        check(await Fails<HttpRequestException>(checker.CheckAsync(true)), "network failure reaches the host");
        int attempts = api.Requests;
        now = now.AddMinutes(14);
        api.Reply = () => Response(Release(tag));
        check(await Fails<HttpRequestException>(checker.CheckAsync(false)) && api.Requests == attempts,
            "offline previews suppress repeated network attempts");
        now = now.AddMinutes(1);
        check(await checker.CheckAsync(false) == newer && api.Requests == attempts + 1, "automatic retry recovers after 15 minutes");
    }
}
