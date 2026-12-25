# Rhino3DQL

Select a Rhino `.3dm` file in Windows File Explorer and press **Space**. Rhino3DQL opens an interactive, read-only QuickLook preview that runs offline without a Rhino installation.

[Try the live 3D village](https://alazycomputer.github.io/Rhino3DQL/#demo) · [Download v0.2.6 Final (.qlplugin)](https://github.com/alazycomputer/Rhino3DQL/releases/download/v0.2.6/QuickLook.Plugin.Rhino3DQL_v0.2.6.qlplugin) · [Installation](#install) · [Version history](CHANGELOG.md#version-index) · [简体中文](README.zh-CN.md)

## Inside the preview

Orbit the Japanese village in your browser, switch between nine display modes, and adjust the line weight in Pen. The web demo loads a compressed preview of the visible meshes.

[![Aerial view of the village, mountain river and Layers panel](docs/screenshots/rendered-overview.png)](docs/screenshots/rendered-overview.png)

Orbit the village, toggle its layers, or recall a camera from **Named views**. Select **Save image** to save the current view as PNG, JPEG or TIFF beside the model.

| Pen · Adjust the line weight | Arctic · Read form through shadows |
| --- | --- |
| [![Village facades in Pen mode with line weight set to 0.75 px](docs/screenshots/pen.png)](docs/screenshots/pen.png) | [![The same facades in white Arctic shading with soft shadows](docs/screenshots/arctic.png)](docs/screenshots/arctic.png) |

| Sun · Adjust the light direction | Clip · Look inside a building |
| --- | --- |
| [![Rendered village with azimuth and altitude sliders in the Sun panel](docs/screenshots/sun.png)](docs/screenshots/sun.png) | [![A Y-axis section through a two-storey house reveals both floors](docs/screenshots/clipping.png)](docs/screenshots/clipping.png) |

| Object colors · Distinguish parts | Isolate · Inspect one object |
| --- | --- |
| [![Village buildings and trees distinguished by contrasting object colors](docs/screenshots/object-colors.png)](docs/screenshots/object-colors.png) | [![A single red gate isolated with its bounding box and object information](docs/screenshots/isolation.png)](docs/screenshots/isolation.png) |

<details>
<summary>Immersive view and loading screen</summary>

| Borderless immersive view | Opening a model |
| --- | --- |
| [![Arctic viewport filling the screen with an Exit immersive view button](docs/screenshots/immersive.png)](docs/screenshots/immersive.png) | [![Rhino3DQL mark and progress bar while a model opens](docs/screenshots/loading.png)](docs/screenshots/loading.png) |

</details>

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
- **File versions.** Earlier browser tests covered Rhino 5–8 samples. The v0.2.6 packaged viewer also opened a Rhino 9-format village model on Windows. Coverage of linked blocks, complex nested blocks and SubD variants is incomplete.
- **Appearance.** The viewer uses embedded materials and textures where supported, with its own lighting. External texture files and linked model files are skipped. Glass, shadows and renderer-specific materials can look different in Rhino.
- **Inspection.** Section cuts are uncapped. Dimensions are bounding boxes of converted display geometry. Blocks can expand into several preview objects, so object counts can differ from Rhino’s.
- **Windows.** The package includes x86, x64 and ARM64 WebView2 loaders. Store deployment, plugin coexistence and native installation across all three architectures still need testing.

## Shortcuts

| Input | Action in the viewport |
|---|---|
| Left drag | Orbit in Perspective or a saved view. Pan in the standard Top, Front and Right views. |
| Right drag / wheel | Pan / zoom |
| Double-click geometry / F | Frame the clicked geometry / fit all visible geometry |
| 1 / 2 / 3 / 4 | Perspective / Front / Right / Top |
| O | Toggle parallel and perspective projection |
| W / C | Toggle Wireframe / Object colors. Press the same key again to return to Rendered. |
| T / I / S | Show or hide panels / isolate the selected object / toggle section clipping |
| Ctrl+Shift+S | Open **Save image**, including in immersive view |
| Space / Esc | Close the preview when the viewport has focus |
| F11 | Request QuickLook fullscreen |

**Esc** first dismisses the active dialog, view menu or Named views panel, leaves immersive view, or releases focus from an input. In the Layers and Objects lists, **↑ / ↓** move between rows and **Home / End** jump to the first or last row.

## Build

On Windows, use the .NET 8 SDK or a compatible newer SDK. The default build uses the checked-in browser assets and targets .NET Framework 4.8.

```powershell
powershell -NoProfile -File .\build-plugin.ps1
```

To regenerate the viewer bundle and bundled rhino3dm assets, install Node.js 20+ with npm and run the following command.

```powershell
powershell -NoProfile -File .\build-plugin.ps1 -RebuildWeb
```

To rebuild the GitHub Pages demo after installing the locked dependencies, run `npm run build:demo`. The demo shares the plugin’s display materials and Pen renderer.

The package is written to `dist/`. The build-time `lib/QuickLook.Common.dll` is not shipped into the user's QuickLook installation.

On pushes to main, pull requests and manual runs, GitHub Actions runs the host transfer tests on Windows, builds the plugin and uploads the package. The packaged WebView2 interaction and image export checks run separately. [Windows workflow](.github/workflows/build.yml)

## Validation and contribution

See the [v0.2.6 validation record](VALIDATION.md) for Windows package tests, earlier browser results and remaining coverage.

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
