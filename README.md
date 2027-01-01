# Rhino3DQL

Select a Rhino `.3dm` file in Windows File Explorer and press **Space**. Rhino3DQL opens an interactive, read-only QuickLook preview that runs offline without a Rhino installation.

[Download v0.3.1 Beta (.qlplugin)](https://github.com/alazycomputer/Rhino3DQL/releases/download/v0.3.1/QuickLook.Plugin.Rhino3DQL_v0.3.1.qlplugin) · [Stable v0.2.6 (.qlplugin)](https://github.com/alazycomputer/Rhino3DQL/releases/download/v0.2.6/QuickLook.Plugin.Rhino3DQL_v0.2.6.qlplugin) · [Live 3D demo](https://alazycomputer.github.io/Rhino3DQL/#demo) · [Install](#install) · [Version history](CHANGELOG.md#version-index) · [简体中文](README.zh-CN.md)

## Inside v0.3.1 Beta

Right-drag to orbit with a level horizon. Hold **Ctrl + Shift** and right-drag on a detail to pivot around it.

**Concept** adds fine outlines to shaded surfaces. [Explore the Japanese village](https://alazycomputer.github.io/Rhino3DQL/#demo) in your browser and compare ten display modes in the new Rhino 9-style workspace.

[![Japanese Village in Concept mode with the command line, tool palettes and Layers panel](docs/screenshots/concept.png)](docs/screenshots/concept.png)

**Four viewports** show Top, Front and Right alongside the active view. Pan and zoom each independently. Double-click a viewport title to maximize it.

[![Four views of the same village in the dark workspace](docs/screenshots/four-view.png)](docs/screenshots/four-view.png)

Press **/** to focus the command line. Try `4View`, `ZE` (Zoom Extents) or `ZS` (Zoom Selected). Select an object and press **F3** for its properties. The command line accepts preview commands only.

In QuickLook, use **Ctrl+Shift+S** to export the main viewport as PNG, JPEG or TIFF beside the model. The [Japanese Village](https://alazycomputer.github.io/Rhino3DQL/?model=village#demo) uses compressed display meshes. [Victoria Memorial](https://alazycomputer.github.io/Rhino3DQL/?model=victoria#demo) opens a complete 30.4 MB Rhino model. Both previews support PNG and JPEG downloads.

[Download Victoria Memorial for testing](https://alazycomputer.github.io/Rhino3DQL/media/codex_victoria.3dm) · [Model details and credits](Samples/README.md)

## Install

1. With [QuickLook for Windows](https://github.com/QL-Win/QuickLook) running, select the downloaded `.qlplugin` in File Explorer and press **Space**.
2. Choose **Install**, then restart QuickLook.
3. Select a `.3dm` file and press **Space** to preview it. [Try the demo model](Samples/Rhino-Preview-Demo.3dm).

Requires Windows 10 or 11, .NET Framework 4.8+, WebView2 Evergreen Runtime and WebGL 2. If another viewer also handles `.3dm` files, disable it in QuickLook to use Rhino3DQL. [Release notes](docs/RELEASE-NOTES.md)

<details>
<summary>Shortcuts, file support and build instructions</summary>

## Display-mesh limitation

The viewer reads the mesh saved for each Brep face and extrusion. A face without a mesh is skipped, so a solid can appear incomplete. To restore it, open the file in Rhino, switch to Shaded or Rendered, wait for the surfaces to appear, and save with render meshes included. Rhino’s `SaveSmall` command omits those meshes. [Rhino command reference](https://docs.mcneel.com/rhino/9/help/en-us/commandlist/command_list.htm#SaveSmall)

- **File size.** The input limit is 512 MiB. Dense SubD geometry and large assemblies can need substantially more memory than the file size.
- **File versions.** Earlier browser tests covered Rhino 5–8 samples. The v0.3.0 Beta packaged viewer also opened a Rhino 9-format village model on Windows. Coverage of linked blocks, complex nested blocks and SubD variants is incomplete.
- **Appearance.** The viewer uses embedded materials and textures where supported, with its own lighting. External texture files and linked model files are skipped. Glass, shadows and renderer-specific materials can look different in Rhino.
- **Inspection.** Section cuts are uncapped. Dimensions are bounding boxes of converted display geometry. Blocks can expand into several preview objects, so object counts can differ from Rhino’s.
- **Windows.** The package includes x86, x64 and ARM64 WebView2 loaders. Store deployment, plugin coexistence and native installation across all three architectures still need testing.

## Shortcuts

| Input | Action in the viewport |
|---|---|
| Right drag | Orbit around the current target in Perspective or a saved view. Horizontal movement turns around world Z. Standard orthographic views pan. |
| Ctrl + Shift + right drag | Orbit around visible, unlocked geometry under the cursor in a rotatable view. Empty space uses the current target. |
| Shift + right drag / wheel | Pan in Perspective / zoom |
| Click geometry | Select an unlocked object |
| Double-click the main viewport title | Toggle four viewports |
| / | Focus the command line. Press ↓ to list commands or ↑ to recall the previous command. |
| F3 / F7 | Show Properties / toggle the grid |
| Double-click geometry / F | Frame the clicked geometry / fit all visible geometry |
| 1 / 2 / 3 / 4 | Perspective / Front / Right / Top |
| O | Toggle parallel and perspective projection |
| W / C | Toggle Wireframe / Object colors. Press the same key again to return to Rendered. |
| T / I / S | Show or hide panels / isolate the selected object / toggle section clipping |
| Ctrl+Shift+S | Open **Save image**, including in immersive view |
| Space / Esc | Close the preview when the viewport has focus |
| F11 | Request QuickLook fullscreen |

Click **Rhino** on the status bar to switch to **Classic** navigation (left drag to orbit, right drag to pan). Click **Classic** to switch back.

**Esc** first dismisses the active dialog, view menu or Named views panel, leaves immersive view, or releases focus from an input. In the Layers and Objects lists, **↑ / ↓** move between rows and **Home / End** jump to the first or last row.

## Build

[Start on a new PC or in Codex](DEVELOPMENT.md) for setup, verification and GitHub Actions instructions.

On Windows, use the .NET 8 SDK or a compatible newer SDK. The default build uses the checked-in browser assets and targets .NET Framework 4.8.

```powershell
powershell -NoProfile -File .\build-plugin.ps1
```

To regenerate the viewer bundle and bundled rhino3dm assets, install Node.js 20+ with npm and run the following command.

```powershell
powershell -NoProfile -File .\build-plugin.ps1 -RebuildWeb
```

To rebuild the GitHub Pages demo after installing the locked dependencies, run `npm run build:demo`. The demo shares the plugin’s workspace and rendering code.

The package is written to `dist/`. The build-time `lib/QuickLook.Common.dll` is not shipped into the user's QuickLook installation.

On pushes to main, pull requests and manual runs, GitHub Actions runs the host transfer tests on Windows, builds the plugin and uploads the package. The packaged WebView2 interaction and image export checks run separately. [Windows workflow](.github/workflows/build.yml)

## Validation and contribution

See the [validation record](VALIDATION.md) for Windows package tests, earlier browser results and remaining coverage.

For bugs, include reproduction steps and error text. If needed, provide a minimal, non-confidential model. Improvements to English localization, Windows compatibility and large-model handling are welcome.

</details>

## License and acknowledgments

Rhino3DQL is a community-maintained QuickLook plugin with English and Simplified Chinese interfaces.

Plugin code is licensed under GPL-3.0-or-later. [License](LICENSE). Third-party components retain their own licenses in [LICENSES](LICENSES).

- QuickLook plugin interface, [QL-Win/QuickLook](https://github.com/QL-Win/QuickLook).
- Integration reference, [Mostafa214/QuickLook.Plugin.StepViewer](https://github.com/Mostafa214/QuickLook.Plugin.StepViewer).
- Geometry reader, [mcneel/rhino3dm](https://github.com/mcneel/rhino3dm), 8.35.0.
- Renderer and 3DM loader, [Three.js](https://github.com/mrdoob/three.js), 0.186.1.
- WebView2 SDK, 1.0.2592.51.

The build uses a QuickLook.Common reference from StepViewer. QuickLook supplies that DLL at runtime. The repository includes its provenance, checksum and license, plus a generated demonstration model. [Reference details](lib/README.md) · [QuickLook license](LICENSES/QuickLook-GPL-3.0.txt) · [Demo model](Samples/README.md)
