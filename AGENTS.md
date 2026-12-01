# QuickLook package

After every change to this repository, build a fresh native QuickLook `.qlplugin` from the final working tree before handing the change back to the user. This includes UI, code, configuration, and documentation changes.

Run `.\build-plugin.ps1` from the repository root. Use `.\build-plugin.ps1 -RebuildWeb` when browser source or its dependencies change so the package contains the updated viewer bundle.

Verify that the generated archive opens, that its plugin namespace and version match `QuickLook.Plugin.Metadata.config`, and that it contains the plugin DLL and offline viewer assets. Include a direct link to the verified package in the handoff.
