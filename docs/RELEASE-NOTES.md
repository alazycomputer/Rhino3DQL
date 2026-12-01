# Rhino3DQL v0.1

> **Release status:** v0.1.1 Beta has been withdrawn. The installation and validation notes below apply to the [v0.1.0 QuickLook package](https://github.com/ferelvishal/Rhino3DQL/releases/tag/v0.1.0).

Rhino3DQL is an English and Simplified Chinese edition of Lech-S's QuickLook Rhino 3DM viewer, based on upstream v1.0.2. This first preview focuses on language support.

- The default follows the Windows UI language. Chinese uses Simplified Chinese, and other languages use English.
- Choose **English**, **简体中文**, or **System default** in the top toolbar. Changing the language reloads the preview, resets the current camera and selection, and remembers the preference.
- The controls, tooltips, accessible labels, progress, model statistics, viewer warnings, and plugin-generated startup and transfer errors use the selected language. Model names and third-party diagnostic details retain their original text.
- The archive uses its own QuickLook plugin identifier. Both editions handle `.3dm`. If the original viewer opens instead, disable the upstream viewer before testing this edition.

Download `QuickLook.Plugin.Rhino3DQL_v0.1.0.qlplugin`, select it in File Explorer while QuickLook is running, press Space, install, and restart QuickLook.

The Windows release build passed with zero warnings. All 17 upstream transfer assertions passed. A Windows WPF test host loaded the packaged DLL and displayed the bundled 3DM through WebView2, switched English → Chinese → English, and verified the model and layer names, statistics, and saved preference. Installation and keyboard handling inside the QuickLook application still need verification.

The original geometry limitations apply, including the need for saved display meshes for surfaces and solids. See [the README](../README.md#display-mesh-limitation).
