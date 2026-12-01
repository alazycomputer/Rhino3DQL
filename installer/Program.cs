using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Drawing;
using System.Globalization;
using System.IO;
using System.Linq;
using System.Reflection;
using System.Threading;
using System.Windows.Forms;

namespace Rhino3DQL.Setup
{
    internal static class Program
    {
        private static readonly Version Version = new Version(typeof(Program).Assembly.GetName().Version.ToString(3));
        private static readonly string Title = "Rhino3DQL " + Version;
        private static string L(string en, string zh) =>
            CultureInfo.CurrentUICulture.TwoLetterISOLanguageName == "zh" ? zh : en;

        [STAThread]
        private static void Main()
        {
            Application.EnableVisualStyles();
            using (var mutex = new Mutex(true, @"Local\Rhino3DQL.UserSetup", out bool first))
            {
                if (!first) { MessageBox.Show(L("Setup is already open.", "安装程序已打开。"), Title); return; }
                try
                {
                    string root = ChooseFolder();
                    if (root == null) return;
                    RunInstall(root, Confirm, WaitForExit, message =>
                        MessageBox.Show(message, Title, MessageBoxButtons.OK, MessageBoxIcon.Information));
                }
                catch (Exception e)
                {
                    MessageBox.Show(e.Message, Title, MessageBoxButtons.OK, MessageBoxIcon.Error);
                    Environment.ExitCode = 1;
                }
            }
        }

        internal static void RunInstall(string root, Func<string, bool> confirm, Func<bool> waitForExit, Action<string> completed)
        {
            var plan = new InstallPlan(root);
            if (plan.NeedsRecovery)
            {
                if (!confirm(L("Restore the viewers from the interrupted installation?", "是否恢复上次安装前的插件？") + "\n\n" + root) ||
                    !waitForExit()) return;
                plan.Recover();
            }
            var found = plan.Installed();
            string details = found.Count == 0
                ? L("Install Rhino3DQL", "安装 Rhino3DQL") + " " + Version + "?"
                : L("Replace the following installed viewers with Rhino3DQL ", "是否用 Rhino3DQL 替换下列已安装的插件？ ") +
                  Version + "?\n\n" + string.Join("\n", found) + "\n\n" +
                  L("Setup will back up each listed viewer before replacement.", "安装程序将在替换前备份所列插件。");
            if (!confirm(details + "\n\n" + root) || !waitForExit()) return;
            using (var payload = Assembly.GetExecutingAssembly().GetManifestResourceStream("Rhino3DQL.qlplugin"))
            {
                string backup = plan.Apply(payload, Version, found);
                string message = L("Installation complete. Start QuickLook to use Rhino3DQL.", "安装完成。请启动 QuickLook 以使用 Rhino3DQL。");
                if (found.Count != 0) message += "\n\n" + L("Previous versions were saved in", "旧版插件备份位置") + "\n" + backup;
                completed(message);
            }
        }

        private static bool Confirm(string message) =>
            MessageBox.Show(message, Title, MessageBoxButtons.YesNo, MessageBoxIcon.Question,
                MessageBoxDefaultButton.Button2) == DialogResult.Yes;

        private static List<Process> Running()
        {
            var result = new List<Process>();
            using (var self = Process.GetCurrentProcess())
                foreach (var process in Process.GetProcessesByName("QuickLook"))
                {
                    try { if (!process.HasExited && process.SessionId == self.SessionId) { result.Add(process); continue; } }
                    catch (InvalidOperationException) { }
                    process.Dispose();
                }
            return result;
        }

        private static bool WaitForExit()
        {
            while (true)
            {
                var running = Running();
                if (running.Count == 0) return true;
                foreach (var process in running) process.Dispose();
                if (MessageBox.Show(L("Exit QuickLook from its tray menu, then choose Retry to continue.",
                    "请从系统托盘退出 QuickLook，然后选择“重试”继续。"), Title,
                    MessageBoxButtons.RetryCancel, MessageBoxIcon.Information) != DialogResult.Retry) return false;
            }
        }

        private static string ChooseFolder()
        {
            var roots = new List<string>();
            foreach (var process in Running())
                using (process)
                    try
                    {
                        string app = Path.GetDirectoryName(process.MainModule.FileName);
                        if (File.Exists(Path.Combine(app, "portable.lock"))) roots.Add(Path.Combine(app, "UserData", InstallPlan.PluginFolder));
                    }
                    catch (System.ComponentModel.Win32Exception) { }
                    catch (InvalidOperationException) { }
            string roaming = Environment.GetFolderPath(Environment.SpecialFolder.ApplicationData);
            string local = Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData);
            string store = Path.Combine(local, @"Packages\21090PaddyXu.QuickLook_egxr34yet59cg");
            string regular = Path.Combine(roaming, @"pooi.moe\QuickLook", InstallPlan.PluginFolder);
            if (Directory.Exists(store)) roots.Add(Path.Combine(store, @"LocalCache\Roaming\pooi.moe\QuickLook", InstallPlan.PluginFolder));
            roots.Add(regular);
            var candidates = roots.Distinct(StringComparer.OrdinalIgnoreCase)
                .OrderByDescending(p => Directory.Exists(Path.Combine(p, InstallPlan.Original)) || Directory.Exists(Path.Combine(p, InstallPlan.Current)))
                .ThenByDescending(Directory.Exists).ToArray();

            using (var form = new Form { Text = Title, ClientSize = new Size(640, 132), AutoScaleMode = AutoScaleMode.Dpi,
                StartPosition = FormStartPosition.CenterScreen, FormBorderStyle = FormBorderStyle.FixedDialog, MaximizeBox = false, MinimizeBox = false })
            using (var browse = new FolderBrowserDialog { Description = L("Choose QuickLook’s user QuickLook.Plugin folder.", "选择 QuickLook 用户数据下的 QuickLook.Plugin 文件夹。"), ShowNewFolderButton = false })
            {
                form.Font = SystemFonts.MessageBoxFont;
                var label = new Label { Text = L("QuickLook user plugin folder", "QuickLook 用户插件文件夹"), AutoSize = true, Left = 16, Top = 14 };
                var paths = new ComboBox { Left = 16, Top = 40, Width = 512, DropDownStyle = ComboBoxStyle.DropDownList };
                paths.Items.AddRange(candidates);
                paths.SelectedIndex = 0;
                var pick = new Button { Text = L("Browse…", "浏览…"), Left = 536, Top = 38, Width = 88 };
                pick.Click += (s, e) => {
                    if (browse.ShowDialog(form) != DialogResult.OK) return;
                    string path = browse.SelectedPath;
                    if (!paths.Items.Contains(path)) paths.Items.Add(path);
                    paths.SelectedItem = path;
                };
                var next = new Button { Text = L("Next", "下一步"), Left = 438, Top = 86, Width = 88, DialogResult = DialogResult.OK };
                var cancel = new Button { Text = L("Cancel", "取消"), Left = 536, Top = 86, Width = 88, DialogResult = DialogResult.Cancel };
                form.Controls.AddRange(new Control[] { label, paths, pick, next, cancel });
                form.AcceptButton = next; form.CancelButton = cancel;
                return form.ShowDialog() == DialogResult.OK ? (string)paths.SelectedItem : null;
            }
        }
    }
}
