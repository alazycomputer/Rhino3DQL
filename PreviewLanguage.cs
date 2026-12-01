// SPDX-License-Identifier: GPL-3.0-or-later
using System;
using System.Globalization;
using System.IO;

namespace QuickLook.Plugin.Rhino3DQL
{
    internal static class PreviewLanguage
    {
        private static readonly string Folder = Path.Combine(
            Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "QuickLook", "Rhino3DQL");
        private static readonly string SettingsFile = Path.Combine(Folder, "language.txt");
        internal static string Preference { get; private set; } = ReadPreference();
        internal static string SystemLanguage => CultureInfo.CurrentUICulture.Name;
        private static bool Chinese => Preference == "zh-CN" ||
            (Preference == "auto" && CultureInfo.CurrentUICulture.TwoLetterISOLanguageName == "zh");

        private static bool Valid(string value) => value == "auto" || value == "en" || value == "zh-CN";

        private static string ReadPreference()
        {
            try {
                string value = File.ReadAllText(SettingsFile).Trim();
                return Valid(value) ? value : "auto";
            } catch (IOException) { return "auto"; }
              catch (UnauthorizedAccessException) { return "auto"; }
        }

        internal static bool SetPreference(string value)
        {
            if (!Valid(value)) return false;
            Preference = value;
            try {
                Directory.CreateDirectory(Folder);
                File.WriteAllText(SettingsFile, value);
            } catch (IOException) { }
              catch (UnauthorizedAccessException) { }
            return true;
        }

        internal static string Starting => Chinese ? "正在启动 3DM 预览…" : "Starting the 3DM preview…";
        internal static string StartupTimeout => Chinese ? "预览组件启动超时。请关闭窗口后重试，并确认 WebView2 Runtime 可正常运行。\n若安装了其他使用 WebView2 的插件，也请尝试更新它们。" : "The preview timed out. Close and reopen it, then check the WebView2 Runtime. Update other QuickLook plugins that use WebView2 if the issue persists.";
        internal static string MissingLoader => Chinese ? "插件缺少 WebView2Loader.dll，请重新安装完整插件包。" : "WebView2Loader.dll is missing. Reinstall the full plugin package.";
        internal static string LoadWebView => Chinese ? "无法载入 WebView2 组件（{0}）。" : "Unable to load WebView2 for {0}.";
        internal static string FileMissing => Chinese ? "模型不存在或已被移动。" : "The model is missing or has moved.";
        internal static string FileTooLarge => Chinese ? "本版支持最大 512 MB 的 3DM 文件，请先在 Rhino 中拆分或精简模型。" : "The preview supports files up to 512 MiB. Split or simplify this model in Rhino.";
        internal static string BadHeader => Chinese ? "文件没有有效的 Rhino 3DM 文件头，可能已损坏或只是改了扩展名。" : "Invalid Rhino 3DM header. The file may be damaged or have the wrong extension.";
        internal static string MissingAssets => Chinese ? "插件资源不完整，请重新安装 .qlplugin 文件。" : "Viewer files are missing. Reinstall the .qlplugin package.";
        internal static string MissingRuntime => Chinese ? "未检测到 Microsoft Edge WebView2 Runtime。\n请安装微软官方的 Evergreen WebView2 Runtime，重启 QuickLook 后再试。\n下载地址：https://developer.microsoft.com/microsoft-edge/webview2/" : "Microsoft Edge WebView2 Runtime was not found. Install the Evergreen Runtime and restart QuickLook.\nhttps://developer.microsoft.com/microsoft-edge/webview2/";
        internal static string StartupError => Chinese ? "3DM 预览未能启动：\n" : "Unable to start the 3DM preview.\n";
        internal static string ReadError => Chinese ? "模型文件读取失败：" : "Unable to read the model. ";
        internal static string ProcessFailed => Chinese ? "WebView2 渲染进程已停止。请关闭预览后重新按空格；如果反复发生，请更新显卡驱动及 WebView2 Runtime。" : "WebView2 stopped. Close the preview and press Space to reopen it. If it keeps happening, update WebView2 and your graphics driver.";
        internal static string PageFailed => Chinese ? "预览页面加载失败：{0}。请重新安装完整插件包。" : "Unable to load the preview page ({0}). Reinstall the full plugin package.";
        internal static string EmptyOrLarge => Chinese ? "模型文件为空，或超过本版支持的 512 MB。" : "The file is empty or exceeds 512 MiB.";
        internal static string ChunkBusy => Chinese ? "上一个模型分块尚未读取完成。" : "The previous model chunk is still being read.";
        internal static string WrongOrder => Chinese ? "模型分块顺序不一致，请重新载入。" : "Chunks arrived out of order. Reload the preview.";
        internal static string AlreadyComplete => Chinese ? "模型数据已经传输完成。" : "Model transfer is already complete.";
        internal static string FileChanged => Chinese ? "模型文件在预览期间发生变化，请重新载入。" : "The file changed during preview. Reload it.";
        internal static string ReadIncomplete => Chinese ? "模型文件未能完整读取，请确认文件已下载到本机。" : "The file could not be read in full. Check that it is available locally.";
    }
}
