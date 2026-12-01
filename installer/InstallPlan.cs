using System;
using System.Collections.Generic;
using System.IO;
using System.IO.Compression;
using System.Linq;
using System.Reflection;
using System.Xml.Linq;

namespace Rhino3DQL.Setup
{
    internal sealed class InstallPlan
    {
        internal const string Current = "QuickLook.Plugin.Rhino3DQL";
        internal const string Original = "QuickLook.Plugin.Rhino3dmViewer";
        internal const string PluginFolder = "QuickLook.Plugin";
        private static readonly string[] Ids = { Current, Original };
        internal readonly string Root;
        private readonly string history;
        private readonly string pending;
        private readonly string stage;
        internal bool NeedsRecovery => Directory.Exists(pending);

        internal InstallPlan(string root)
        {
            Root = Path.GetFullPath(root).TrimEnd(Path.DirectorySeparatorChar);
            var folder = new DirectoryInfo(Root);
            if (!folder.Name.Equals(PluginFolder, StringComparison.OrdinalIgnoreCase) || folder.Parent == null)
                throw new IOException("Choose the QuickLook.Plugin folder in your QuickLook data folder.");
            history = Path.Combine(folder.Parent.FullName, "Rhino3DQL setup backups");
            pending = Path.Combine(history, "pending");
            stage = Path.Combine(pending, "incoming");
            foreach (string path in new[] { Root, history, pending, stage }) CheckDirectory(path);
        }

        private static void CheckDirectory(string path)
        {
            if (File.Exists(path)) throw new IOException("Expected a folder at " + path);
            if (Directory.Exists(path) && (File.GetAttributes(path) & FileAttributes.ReparsePoint) != 0)
                throw new IOException("Choose the original folder location for " + path);
        }

        private static string InstalledVersion(string folder, string id)
        {
            CheckDirectory(folder);
            string metadata = Path.Combine(folder, "QuickLook.Plugin.Metadata.config");
            if (File.Exists(metadata))
            {
                var xml = XElement.Load(metadata);
                if ((string)xml.Element("Namespace") == id)
                    return (string)xml.Element("Version") ?? "unknown version";
            }
            // Older manual installations can contain only the viewer DLL.
            string dll = Path.Combine(folder, id + ".dll");
            if (File.Exists(dll))
            {
                var assembly = AssemblyName.GetAssemblyName(dll);
                if (assembly.Name == id) return assembly.Version.ToString();
            }
            throw new IOException("Cannot identify the viewer in " + folder + ". Check this folder before replacing it.");
        }

        internal List<string> Installed()
        {
            var found = new List<string>();
            foreach (string id in Ids)
            {
                string folder = Path.Combine(Root, id);
                CheckDirectory(folder);
                if (Directory.Exists(folder))
                    found.Add((id == Original ? "Original Rhino 3DM viewer" : "Rhino3DQL") + "  " + InstalledVersion(folder, id));
            }
            return found;
        }

        // QuickLook scans its plugin tree recursively. Both staging and backups must sit outside it.
        internal string Apply(Stream package, Version version, IList<string> confirmed)
        {
            if (NeedsRecovery) throw new IOException("Recover the interrupted setup before installing.");
            if (!Installed().SequenceEqual(confirmed)) throw new IOException("The installed viewers changed. Open setup again to review them.");
            Directory.CreateDirectory(pending);
            try
            {
                using (var archive = new ZipArchive(package, ZipArchiveMode.Read, true))
                    archive.ExtractToDirectory(stage);
                if (InstalledVersion(stage, Current) != version.ToString() ||
                    !File.Exists(Path.Combine(stage, Current + ".dll")) ||
                    !File.Exists(Path.Combine(stage, @"Assets\viewer.bundle.js")) ||
                    !File.Exists(Path.Combine(stage, @"Assets\rhino\rhino3dm.wasm")))
                    throw new InvalidDataException("The embedded viewer package is incomplete or has the wrong version.");
                Directory.CreateDirectory(Root);
                if (!Installed().SequenceEqual(confirmed)) throw new IOException("The installed viewers changed during setup.");
                foreach (string id in Ids)
                {
                    string active = Path.Combine(Root, id);
                    if (Directory.Exists(active)) MoveFolder(active, Path.Combine(pending, id));
                }
                File.WriteAllText(Path.Combine(pending, "activating"), Current);
                MoveFolder(stage, Path.Combine(Root, Current));
                return ArchiveTransaction();
            }
            catch (Exception installError)
            {
                try { Recover(); }
                catch (Exception rollbackError)
                {
                    throw new IOException("Setup stopped. Exit QuickLook and run setup again to restore the previous installation from " +
                        pending + Environment.NewLine + rollbackError.Message, installError);
                }
                throw;
            }
        }

        internal void Recover()
        {
            if (!NeedsRecovery) return;
            string active = Path.Combine(Root, Current);
            if (File.Exists(Path.Combine(pending, "activating")) && !Directory.Exists(stage) && Directory.Exists(active))
                MoveFolder(active, stage);
            foreach (string id in Ids)
            {
                string saved = Path.Combine(pending, id);
                if (Directory.Exists(saved)) MoveFolder(saved, Path.Combine(Root, id));
            }
            ArchiveTransaction();
        }

        private static void MoveFolder(string source, string destination)
        {
            // Windows file scanners may hold a newly extracted DLL briefly.
            for (int attempt = 0; ; attempt++)
            {
                try { Directory.Move(source, destination); return; }
                catch (Exception e) when (attempt < 8 && (e is IOException || e is UnauthorizedAccessException) &&
                    ((e.HResult & 0xffff) == 5 || (e.HResult & 0xffff) == 32 || (e.HResult & 0xffff) == 33))
                {
                    System.Threading.Thread.Sleep(250);
                }
            }
        }

        private string ArchiveTransaction()
        {
            string archive = Path.Combine(history, DateTime.Now.ToString("yyyyMMdd-HHmmss") + "-" + Guid.NewGuid().ToString("N"));
            MoveFolder(pending, archive);
            return archive;
        }
    }
}
