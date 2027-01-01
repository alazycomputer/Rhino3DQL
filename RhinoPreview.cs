// SPDX-License-Identifier: GPL-3.0-or-later
using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.IO;
using System.IO.Pipes;
using System.Reflection;
using System.Runtime.InteropServices;
using System.Security.Principal;
using System.Text;
using System.Threading;
using System.Threading.Tasks;
using System.Web.Script.Serialization;
using System.Windows;
using System.Windows.Controls;
using System.Windows.Media;
using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.Wpf;

namespace QuickLook.Plugin.Rhino3DQL
{
    internal sealed class RhinoPreview : Grid, IDisposable
    {
        private const string Host = "ql-rhino3dm.local";
        private const string Origin = "https://" + Host;
        private const long MaxFileBytes = 512L * 1024 * 1024;
        private static readonly object EnvironmentLock = new object();
        private static Task<CoreWebView2Environment> sharedEnvironment;
        private static IntPtr loaderHandle;
        private readonly string path;
        private readonly string token = Guid.NewGuid().ToString("N");
        private readonly JavaScriptSerializer json = new JavaScriptSerializer();
        private ModelTransfer modelTransfer;
        private WebView2 web;
        private readonly LoadingSplash splash = new LoadingSplash();
        private TextBlock status;
        private Window immersiveWindow;
        private bool savingSnippet;
        private string newerVersion;
        private bool checkingUpdates;
        private bool started;
        private bool disposed;
        private readonly System.Windows.Threading.DispatcherTimer startupWatchdog = new System.Windows.Threading.DispatcherTimer();

        public RhinoPreview(string modelPath)
        {
            path = Path.GetFullPath(modelPath);
            Background = new SolidColorBrush(Color.FromRgb(32, 37, 41));
            status = new TextBlock {
                Visibility = Visibility.Collapsed, Foreground = Brushes.White,
                FontSize = 16, TextWrapping = TextWrapping.Wrap, Margin = new Thickness(32),
                HorizontalAlignment = HorizontalAlignment.Center,
                VerticalAlignment = VerticalAlignment.Center
            };
            Children.Add(splash);
            Children.Add(status);
            startupWatchdog.Interval = TimeSpan.FromSeconds(40);
            startupWatchdog.Tick += (s, e) => {
                startupWatchdog.Stop();
                ShowError(PreviewLanguage.StartupTimeout);
            };
            Loaded += OnLoaded;
        }

        private static Task<CoreWebView2Environment> GetEnvironment()
        {
            lock (EnvironmentLock)
            {
                if (sharedEnvironment == null || sharedEnvironment.IsFaulted || sharedEnvironment.IsCanceled)
                {
                    string profile = Path.Combine(Environment.GetFolderPath(
                        Environment.SpecialFolder.LocalApplicationData), "QuickLook", "Rhino3DQL", "WebView2");
                    sharedEnvironment = CoreWebView2Environment.CreateAsync(null, profile, null);
                }
                return sharedEnvironment;
            }
        }

        private static void PreloadNativeLoader(string directory)
        {
            if (loaderHandle != IntPtr.Zero) return;
            string architecture = Environment.GetEnvironmentVariable("PROCESSOR_ARCHITECTURE") ?? "";
            string rid = !Environment.Is64BitProcess ? "win-x86" :
                architecture.Equals("ARM64", StringComparison.OrdinalIgnoreCase) ? "win-arm64" : "win-x64";
            string loader = Path.Combine(directory, "runtimes", rid, "native", "WebView2Loader.dll");
            if (!File.Exists(loader)) throw new FileNotFoundException(PreviewLanguage.MissingLoader, loader);
            loaderHandle = LoadLibraryEx(loader, IntPtr.Zero, 0x00000008);
            if (loaderHandle == IntPtr.Zero)
                throw new System.ComponentModel.Win32Exception(Marshal.GetLastWin32Error(), String.Format(PreviewLanguage.LoadWebView, rid));
        }

        private async void OnLoaded(object sender, RoutedEventArgs e)
        {
            if (started || disposed) return;
            started = true;
            startupWatchdog.Start();
            try
            {
                var file = new FileInfo(path);
                if (!file.Exists) throw new FileNotFoundException(PreviewLanguage.FileMissing);
                if (file.Length > MaxFileBytes) throw new IOException(PreviewLanguage.FileTooLarge);
                using (var f = new FileStream(path, FileMode.Open, FileAccess.Read, FileShare.ReadWrite | FileShare.Delete))
                {
                    byte[] bytes = new byte[32];
                    int count = f.Read(bytes, 0, bytes.Length);
                    if (count < 24 || !Encoding.ASCII.GetString(bytes, 0, count).StartsWith("3D Geometry File Format", StringComparison.Ordinal))
                        throw new InvalidDataException(PreviewLanguage.BadHeader);
                }
                string directory = Path.GetDirectoryName(Assembly.GetExecutingAssembly().Location);
                string assets = Path.Combine(directory, "Assets");
                if (!File.Exists(Path.Combine(assets, "viewer.html")))
                    throw new FileNotFoundException(PreviewLanguage.MissingAssets);
                PreloadNativeLoader(directory);
                var environment = await GetEnvironment();
                if (disposed) return;
                web = new WebView2 { Visibility = Visibility.Hidden, DefaultBackgroundColor = System.Drawing.Color.FromArgb(32, 37, 41) };
                Children.Insert(0, web);
                await web.EnsureCoreWebView2Async(environment);
                if (disposed) return;
                var core = web.CoreWebView2;
                core.Settings.AreDefaultContextMenusEnabled = false;
                core.Settings.AreDevToolsEnabled = false;
                core.Settings.IsStatusBarEnabled = false;
                core.Settings.IsZoomControlEnabled = false;
                core.Settings.AreBrowserAcceleratorKeysEnabled = false;
                core.SetVirtualHostNameToFolderMapping(Host, assets, CoreWebView2HostResourceAccessKind.DenyCors);
                core.AddWebResourceRequestedFilter("*", CoreWebView2WebResourceContext.All);
                core.WebResourceRequested += OnResourceRequested;
                core.WebMessageReceived += OnMessage;
                core.NavigationStarting += OnNavigationStarting;
                core.NewWindowRequested += OnNewWindow;
                core.PermissionRequested += OnPermission;
                core.DownloadStarting += OnDownload;
                core.ProcessFailed += OnProcessFailed;
                core.NavigationCompleted += OnNavigationCompleted;
                NavigateViewer();
            }
            catch (Exception ex)
            {
                if (!disposed) ShowError(ex is WebView2RuntimeNotFoundException
                    ? PreviewLanguage.MissingRuntime
                    : PreviewLanguage.StartupError + ex.Message);
                Log(ex);
            }
        }

        private void NavigateViewer()
        {
            web.CoreWebView2.Navigate(Origin + "/viewer.html?v=" + PluginUpdates.CurrentVersion + "&language=" + PreviewLanguage.Preference
                + "&system=" + Uri.EscapeDataString(PreviewLanguage.SystemLanguage));
        }

        private void OnResourceRequested(object sender, CoreWebView2WebResourceRequestedEventArgs e)
        {
            if (disposed) return;
            Uri uri;
            if (!Uri.TryCreate(e.Request.Uri, UriKind.Absolute, out uri)) return;
            var core = web.CoreWebView2;
            if (uri.Scheme == "https" && uri.Host == Host)
            {
                // Static assets only. Requests to a mapped virtual host do not raise this
                // event; model bytes therefore travel through the WebMessage channel.
                return;
            }
            if (uri.Scheme == "data" || uri.Scheme == "blob") return;
            e.Response = core.Environment.CreateWebResourceResponse(null, 403, "External requests disabled", "");
        }

        private async void OnMessage(object sender, CoreWebView2WebMessageReceivedEventArgs e)
        {
            if (disposed || !e.Source.StartsWith(Origin + "/viewer.html", StringComparison.Ordinal)) return;
            try
            {
                var message = json.Deserialize<Dictionary<string, object>>(e.WebMessageAsJson);
                object type;
                if (message == null || !message.TryGetValue("type", out type)) return;
                switch (Convert.ToString(type))
                {
                    case "setLanguage":
                        object language;
                        if (message.TryGetValue("language", out language) && PreviewLanguage.SetPreference(language as string))
                        {
                            CancelModelTransfer();
                            NavigateViewer();
                        }
                        break;
                    case "ready":
                        splash.Visibility = Visibility.Collapsed;
                        web.Visibility = Visibility.Visible;
                        startupWatchdog.Stop();
                        status.Visibility = Visibility.Collapsed;
                        web.CoreWebView2.PostWebMessageAsJson(json.Serialize(new {
                            type = "load", transport = "host-chunks", modelToken = token,
                            filename = Path.GetFileName(path), bytes = new FileInfo(path).Length
                        }));
                        break;
                    case "modelChunkRequest":
                        object requestedToken, requestedId, requestedOffset;
                        if (!message.TryGetValue("modelToken", out requestedToken) || Convert.ToString(requestedToken) != token
                            || !message.TryGetValue("transferId", out requestedId)
                            || !message.TryGetValue("offset", out requestedOffset)) return;
                        string transferId = Convert.ToString(requestedId);
                        if (String.IsNullOrEmpty(transferId) || transferId.Length > 128) return;
                        long offset = Convert.ToInt64(requestedOffset);
                        await SendModelChunkAsync(transferId, offset);
                        break;
                    case "cancelModelTransfer":
                        object cancelledId;
                        if (message.TryGetValue("transferId", out cancelledId) && modelTransfer != null
                            && modelTransfer.Id == Convert.ToString(cancelledId)) CancelModelTransfer();
                        break;
                    case "error":
                        startupWatchdog.Stop();
                        splash.Visibility = Visibility.Collapsed;
                        web.Visibility = Visibility.Visible;
                        object error;
                        if (message.TryGetValue("message", out error))
                            Log(new IOException("Viewer: " + Convert.ToString(error)));
                        break;
                    case "checkUpdates":
                        object manual;
                        await CheckUpdatesAsync(message.TryGetValue("manual", out manual) && manual is bool && (bool)manual);
                        break;
                    case "openRelease":
                        // Only the host's validated version may open a release page.
                        // Never start a program or a URL supplied by the viewer.
                        if (newerVersion != null)
                        {
                            try
                            {
                                Process.Start(new ProcessStartInfo(
                                    "https://github.com/alazycomputer/Rhino3DQL/releases/tag/v" + newerVersion)
                                    { UseShellExecute = true });
                            }
                            catch (Exception)
                            {
                                PostUpdateResult("openFailed");
                            }
                        }
                        break;
                    case "saveSnippet": await SaveSnippetAsync(message); break;
                    case "enterImmersive": EnterImmersive(); break;
                    case "exitImmersive": ExitImmersive(); break;
                    case "modelLoaded": status.Visibility = Visibility.Collapsed; break;
                    case "close": SendQuickLookCommand("Close"); break;
                    case "fullscreen": SendQuickLookCommand("Fullscreen"); break;
                }
            }
            catch (Exception ex) { Log(ex); }
        }

        private async Task CheckUpdatesAsync(bool manual)
        {
            if (checkingUpdates || disposed) return;
            checkingUpdates = true;
            string result;
            try
            {
                newerVersion = await PluginUpdates.CheckAsync(manual);
                result = newerVersion == null ? "current" : "available";
            }
            catch (Exception)
            {
                // Offline previews and rate-limited checks remain fully usable.
                result = "unavailable";
            }
            finally { checkingUpdates = false; }
            PostUpdateResult(result);
        }

        private void PostUpdateResult(string result)
        {
            if (disposed || web?.CoreWebView2 == null) return;
            web.CoreWebView2.PostWebMessageAsJson(json.Serialize(new {
                type = "pluginUpdate", status = result, version = newerVersion
            }));
        }

        private async Task SaveSnippetAsync(Dictionary<string, object> message)
        {
            string id = Convert.ToString(message["id"]);
            Guid parsed;
            if (!Guid.TryParseExact(id, "D", out parsed)) return;
            string filename = null, error = null;
            bool ownsRequest = false;
            try
            {
                if (savingSnippet) throw new InvalidOperationException("Another image is being saved.");
                savingSnippet = ownsRequest = true;
                string format = Convert.ToString(message["format"]);
                int quality = Convert.ToInt32(message["quality"]), chars = Convert.ToInt32(message["chars"]);
                if ((format != "png" && format != "jpg" && format != "tiff") || quality < 10 || quality > 100 ||
                    chars < 32 || chars > 96 * 1024 * 1024 || chars % 4 != 0)
                    throw new InvalidDataException("Invalid image export parameters.");
                const int chunkChars = 256 * 1024;
                using (var png = new MemoryStream(chars / 4 * 3))
                {
                    for (int offset = 0; offset < chars; offset += chunkChars)
                    {
                        if (disposed) return;
                        string script = String.Format(System.Globalization.CultureInfo.InvariantCulture,
                            "window.__readSnippetChunk('{0}',{1})", parsed.ToString("D"), offset);
                        string result = await web.CoreWebView2.ExecuteScriptAsync(script);
                        if (disposed) return;
                        string chunk = json.Deserialize<string>(result);
                        if (chunk == null || chunk.Length != Math.Min(chunkChars, chars - offset))
                            throw new IOException("The image transfer was interrupted.");
                        byte[] bytes = Convert.FromBase64String(chunk);
                        png.Write(bytes, 0, bytes.Length);
                    }
                    filename = await Task.Run(() => SnippetImage.Save(path, png, format, quality));
                }
            }
            catch (Exception ex) { error = ex.Message; Log(ex); }
            finally { if (ownsRequest) savingSnippet = false; }
            if (!disposed && web.CoreWebView2 != null)
                web.CoreWebView2.PostWebMessageAsJson(json.Serialize(new { type = "snippetResult", id, filename, error }));
        }

        private async Task SendModelChunkAsync(string transferId, long offset)
        {
            ModelTransfer current = null;
            try
            {
                if (offset == 0)
                {
                    CancelModelTransfer();
                    modelTransfer = new ModelTransfer(path, transferId);
                }
                current = modelTransfer;
                if (current == null || current.Id != transferId) return;
                ModelChunk chunk = await current.ReadNextAsync(offset);
                if (disposed || modelTransfer != current || web == null || web.CoreWebView2 == null) return;
                web.CoreWebView2.PostWebMessageAsJson(json.Serialize(chunk));
                if (chunk.done) CancelModelTransfer();
            }
            catch (Exception ex)
            {
                if (disposed || (current != null && modelTransfer != current)) return;
                Log(ex);
                if (web != null && web.CoreWebView2 != null)
                    web.CoreWebView2.PostWebMessageAsJson(json.Serialize(new {
                        type = "modelTransferError", transferId = transferId,
                        message = PreviewLanguage.ReadError + ex.Message
                    }));
                CancelModelTransfer();
            }
        }

        private void EnterImmersive()
        {
            var owner = Window.GetWindow(this);
            if (owner == null || immersiveWindow != null || disposed) return;
            var ownerHandle = new System.Windows.Interop.WindowInteropHelper(owner).Handle;
            var bounds = System.Windows.Forms.Screen.FromHandle(ownerHandle).Bounds;
            var window = new Window {
                Owner = owner, WindowStyle = WindowStyle.None, ResizeMode = ResizeMode.NoResize,
                ShowInTaskbar = false, Background = Brushes.Black, Width = 1, Height = 1,
                WindowStartupLocation = WindowStartupLocation.Manual
            };
            immersiveWindow = window;
            window.Closed += OnImmersiveClosed;
            try
            {
                Children.Remove(web);
                window.Content = web;
                window.Show();
                var handle = new System.Windows.Interop.WindowInteropHelper(window).Handle;
                if (!SetWindowPos(handle, IntPtr.Zero, bounds.Left, bounds.Top, bounds.Width, bounds.Height, 0x0040))
                    throw new System.ComponentModel.Win32Exception(Marshal.GetLastWin32Error());
                web.Focus();
                web.CoreWebView2.PostWebMessageAsJson("{\"type\":\"immersiveChanged\",\"active\":true}");
            }
            catch
            {
                ExitImmersive();
                throw;
            }
        }

        private void OnImmersiveClosed(object sender, EventArgs e)
        {
            var window = (Window)sender;
            window.Closed -= OnImmersiveClosed;
            immersiveWindow = null;
            window.Content = null;
            if (disposed || web == null) return;
            if (!Children.Contains(web)) Children.Insert(0, web);
            web.Focus();
            try
            {
                if (web.CoreWebView2 != null)
                    web.CoreWebView2.PostWebMessageAsJson("{\"type\":\"immersiveChanged\",\"active\":false}");
            }
            catch (InvalidOperationException ex) { Log(ex); } // Renderer may have exited.
            catch (COMException ex) { Log(ex); }
        }

        private void ExitImmersive()
        {
            if (immersiveWindow != null) immersiveWindow.Close();
        }

        [DllImport("user32.dll", SetLastError = true)]
        private static extern bool SetWindowPos(IntPtr hwnd, IntPtr after, int x, int y, int width, int height, uint flags);

        private void CancelModelTransfer()
        {
            var current = modelTransfer;
            modelTransfer = null;
            if (current != null) current.Dispose();
        }

        private static void SendQuickLookCommand(string command)
        {
            Task.Run(() => {
                try
                {
                    using (var pipe = new NamedPipeClientStream(".", "QuickLook.App.Pipe." + WindowsIdentity.GetCurrent().User.Value, PipeDirection.Out))
                    {
                        pipe.Connect(600);
                        using (var writer = new StreamWriter(pipe, new UTF8Encoding(false)))
                            writer.WriteLine("QuickLook.App.PipeMessages." + command + "||");
                    }
                }
                catch (Exception ex) { Log(ex); }
            });
        }

        private void OnNavigationStarting(object sender, CoreWebView2NavigationStartingEventArgs e)
        { if (!e.Uri.StartsWith(Origin + "/viewer.html", StringComparison.Ordinal)) e.Cancel = true; }
        private void OnNewWindow(object sender, CoreWebView2NewWindowRequestedEventArgs e) { e.Handled = true; }
        private void OnPermission(object sender, CoreWebView2PermissionRequestedEventArgs e) { e.State = CoreWebView2PermissionState.Deny; }
        private void OnDownload(object sender, CoreWebView2DownloadStartingEventArgs e) { e.Cancel = true; }
        private void OnProcessFailed(object sender, CoreWebView2ProcessFailedEventArgs e)
        { ShowError(PreviewLanguage.ProcessFailed); }
        private void OnNavigationCompleted(object sender, CoreWebView2NavigationCompletedEventArgs e)
        { if (!e.IsSuccess && !disposed) ShowError(String.Format(PreviewLanguage.PageFailed, e.WebErrorStatus)); }

        private void ShowError(string text)
        {
            if (disposed) return;
            startupWatchdog.Stop();
            ExitImmersive();
            splash.Visibility = Visibility.Collapsed;
            status.Text = text;
            status.Visibility = Visibility.Visible;
            if (web != null) web.Visibility = Visibility.Collapsed;
        }

        internal static void Log(Exception ex)
        {
            try {
                string folder = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "QuickLook", "Rhino3DQL");
                Directory.CreateDirectory(folder);
                string log = Path.Combine(folder, "viewer.log");
                if (File.Exists(log) && new FileInfo(log).Length > 131072) File.WriteAllText(log, "");
                File.AppendAllText(log, DateTime.Now.ToString("s") + " " + ex.GetType().Name + ": " + ex.Message + Environment.NewLine);
            } catch { }
        }

        public void Dispose()
        {
            if (disposed) return;
            disposed = true;
            ExitImmersive();
            startupWatchdog.Stop();
            CancelModelTransfer();
            Loaded -= OnLoaded;
            if (web != null)
            {
                try {
                    if (web.CoreWebView2 != null) {
                        web.CoreWebView2.WebResourceRequested -= OnResourceRequested;
                        web.CoreWebView2.WebMessageReceived -= OnMessage;
                        web.CoreWebView2.NavigationStarting -= OnNavigationStarting;
                        web.CoreWebView2.NewWindowRequested -= OnNewWindow;
                        web.CoreWebView2.PermissionRequested -= OnPermission;
                        web.CoreWebView2.DownloadStarting -= OnDownload;
                        web.CoreWebView2.ProcessFailed -= OnProcessFailed;
                        web.CoreWebView2.NavigationCompleted -= OnNavigationCompleted;
                    }
                    web.Dispose();
                } catch (Exception ex) { Log(ex); }
                web = null;
            }
            Children.Clear();
        }

        [DllImport("kernel32.dll", CharSet = CharSet.Unicode, SetLastError = true)]
        private static extern IntPtr LoadLibraryEx(string fileName, IntPtr reserved, uint flags);
    }
}
