using System;
using System.IO;
using System.Net;
using System.Net.Http;
using System.Runtime.Serialization;
using System.Runtime.Serialization.Json;
using System.Threading.Tasks;
using System.Xml;

namespace QuickLook.Plugin.Rhino3DQL
{
    internal static class PluginUpdates
    {
        internal static string CurrentVersion { get; } = typeof(PluginUpdates).Assembly.GetName().Version.ToString(3);

        // Share the connection pool and the most recent check across QuickLook previews.
        private static readonly ReleaseChecker Shared = new ReleaseChecker(new HttpClientHandler
        {
            AllowAutoRedirect = false,
            UseCookies = false,
            UseDefaultCredentials = false
        }, () => DateTime.UtcNow);

        internal static Task<string> CheckAsync(bool force) => Shared.CheckAsync(force);

        internal sealed class ReleaseChecker : IDisposable
        {
            private const string Endpoint = "https://api.github.com/repos/alazycomputer/Rhino3DQL/releases/latest";
            private const int ResponseLimit = 128 * 1024;
            private readonly HttpClient client;
            private readonly Func<DateTime> utcNow;
            private readonly object gate = new object();
            private Task<string> lastCheck;
            private DateTime lastStarted;

            internal ReleaseChecker(HttpMessageHandler handler, Func<DateTime> utcNow)
            {
                this.utcNow = utcNow;
                client = new HttpClient(handler)
                {
                    Timeout = TimeSpan.FromSeconds(8),
                    MaxResponseContentBufferSize = ResponseLimit
                };
                client.DefaultRequestHeaders.UserAgent.ParseAdd("Rhino3DQL");
                client.DefaultRequestHeaders.Accept.ParseAdd("application/vnd.github+json");
            }

            internal Task<string> CheckAsync(bool force)
            {
                lock (gate)
                {
                    var now = utcNow();
                    if (lastCheck != null)
                    {
                        if (!lastCheck.IsCompleted) return lastCheck;
                        var interval = lastCheck.Status == TaskStatus.RanToCompletion
                            ? TimeSpan.FromHours(12) : TimeSpan.FromMinutes(15);
                        if (!force && now >= lastStarted && now - lastStarted < interval) return lastCheck;
                    }
                    lastStarted = now;
                    // Keep proxy discovery and DNS off QuickLook's UI thread on .NET Framework.
                    return lastCheck = Task.Run(FetchAsync);
                }
            }

            private async Task<string> FetchAsync()
            {
                // Buffer within HttpClient so its timeout and byte limit also cover the response body.
                using (var response = await client.GetAsync(Endpoint, HttpCompletionOption.ResponseContentRead).ConfigureAwait(false))
                {
                    if (response.StatusCode != HttpStatusCode.OK)
                        throw new HttpRequestException("Release check returned HTTP " + (int)response.StatusCode);
                    var quotas = new XmlDictionaryReaderQuotas { MaxStringContentLength = ResponseLimit, MaxDepth = 32 };
                    using (var stream = await response.Content.ReadAsStreamAsync().ConfigureAwait(false))
                    using (var reader = JsonReaderWriterFactory.CreateJsonReader(stream, quotas))
                    {
                        var release = (Release)new DataContractJsonSerializer(typeof(Release)).ReadObject(reader);
                        if (release == null) throw new InvalidDataException("Missing release metadata.");
                        return release.AvailableVersion();
                    }
                }
            }

            public void Dispose() => client.Dispose();
        }

        [DataContract]
        private sealed class Release
        {
            [DataMember(Name = "draft", IsRequired = true)] public bool Draft { get; set; }
            [DataMember(Name = "prerelease", IsRequired = true)] public bool Prerelease { get; set; }
            [DataMember(Name = "tag_name")] public string Tag { get; set; }
            [DataMember(Name = "assets")] public Asset[] Assets { get; set; }

            internal string AvailableVersion()
            {
                if (Draft || Prerelease || Assets == null || string.IsNullOrEmpty(Tag) || Tag[0] != 'v') return null;
                var version = Tag.Substring(1);
                Version candidate;
                if (!Version.TryParse(version, out candidate) || candidate.Build < 0 || candidate.Revision >= 0 ||
                    candidate.ToString(3) != version || candidate <= new Version(CurrentVersion)) return null;

                var name = "QuickLook.Plugin.Rhino3DQL_" + Tag + ".qlplugin";
                var url = "https://github.com/alazycomputer/Rhino3DQL/releases/download/" + Tag + "/" + name;
                foreach (var asset in Assets)
                {
                    if (asset != null && asset.Name == name && asset.State == "uploaded" && asset.Size > 0 && asset.Url == url)
                        return version;
                }
                return null;
            }
        }

        [DataContract]
        private sealed class Asset
        {
            [DataMember(Name = "name")] public string Name { get; set; }
            [DataMember(Name = "state")] public string State { get; set; }
            [DataMember(Name = "size")] public long Size { get; set; }
            [DataMember(Name = "browser_download_url")] public string Url { get; set; }
        }
    }
}
