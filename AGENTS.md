# QuickLook package

Read [DEVELOPMENT.md](DEVELOPMENT.md) for fresh checkout instructions. Keep plugin and demo bundles in sync with the shared viewer source. Use the generated test fixture and the tracked sample instead of personal file paths. Keep private models, credentials, dependencies and local build outputs out of Git.

After every change to this repository, build a fresh native QuickLook `.qlplugin` from the final working tree before handing the change back to the user. This includes UI, code, configuration, and documentation changes.

Run `.\build-plugin.ps1` from the repository root. Use `.\build-plugin.ps1 -RebuildWeb` when browser source or its dependencies change so the package contains the updated viewer bundle.

Verify that the generated archive opens, that its plugin namespace and version match `QuickLook.Plugin.Metadata.config`, and that it contains the plugin DLL and offline viewer assets. Include a direct link to the verified package in the handoff.
