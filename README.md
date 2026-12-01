# Rhino3DQL

Select a Rhino `.3dm` file in Windows File Explorer and press **Space**. Rhino3DQL opens an interactive, read-only QuickLook preview that runs offline without a Rhino installation.

[Download v0.1.0 (.qlplugin)](https://github.com/ferelvishal/Rhino3DQL/releases/download/v0.1.0/QuickLook.Plugin.Rhino3DQL_v0.1.0.qlplugin) · [Installation](#install) · [简体中文](README.zh-CN.md)

## Inside the preview

These screenshots show the **v0.2.6 development build**. The public download is v0.1.0.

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

Requires Windows 10 or 11, .NET Framework 4.8+, WebView2 Evergreen Runtime and WebGL 2. If the original viewer also handles `.3dm` files, disable it in QuickLook to use Rhino3DQL. The v0.1.1 beta is suspended. [Release notes](docs/RELEASE-NOTES.md)

<details>
<summary>Shortcuts, file support and build instructions</summary>

## Display-mesh limitation

rhino3dm/openNURBS is a geometry/file-reading library, not the full Rhino meshing kernel. Breps and extrusions require display meshes saved in the document. If they are missing, open the model in Rhino, switch to a shaded/rendered viewport, wait for it to finish and save without `Save small`/geometry-only options.

Other limits:

- Maximum file size: 512 MiB. Dense SubD and large assemblies can consume substantial memory.
- Rhino 5–8-format samples have been exercised. Rhino 9, linked blocks, complex nested blocks and all SubD variants are not verified.
- Materials are approximated by the viewer. External texture references and external linked files are not read. Renderer-specific materials/lighting are not reproduced.
- Section planes do not cap the cut. Bounding boxes use converted display geometry and are not precision CAD measurements.
- Model objects may be expanded during conversion; the object list is not a full Rhino assembly tree.
- x86/x64/ARM64 WebView2 loaders are included, but all Windows architectures, Store deployment and plugin coexistence still need testing.

## Shortcuts

| Input | Action |
|---|---|
| Left drag / right drag / wheel | Orbit / pan / zoom |
| Double-click geometry | Focus that geometry |
| F | Fit visible geometry |
| 1 / 2 / 3 / 4 | Isometric / front / right / top |
| O | Orthographic/perspective |
| W / C | Wireframe/original; automatic colors/original |
| T / I / S | Structure panel / isolate / section |
| Space / Esc / F11 | Close preview / close preview / QuickLook fullscreen |

## Build

Use Windows and the .NET 8 SDK. The browser assets are already built:

```powershell
powershell -NoProfile -File .\build-plugin.ps1
```

To rebuild browser code too, install Node.js 20+:

```powershell
powershell -NoProfile -File .\build-plugin.ps1 -RebuildWeb
```

The package is written to `dist/`. The build-time `lib/QuickLook.Common.dll` is not shipped into the user's QuickLook installation.

The supplied GitHub Actions workflow builds the plugin on Windows and runs the host transfer tests. Windows build and host-transfer checks run in GitHub Actions; interactive desktop validation is a separate check.

## Validation and contribution

See [VALIDATION.md](VALIDATION.md) and [recorded results](docs/validation-results/). These results distinguish browser/transport tests from Windows integration testing.

For bugs, include reproduction steps and error text. If needed, provide a minimal, non-confidential model. Improvements to English localization, Windows compatibility and large-model handling are welcome.

</details>

## License and acknowledgments

Community fork of [Lech-S’s Rhino viewer](https://github.com/Lech-S/QuickLook.Plugin.Rhino3dmViewer), with English and Simplified Chinese interfaces.

Original plugin code is GPL-3.0-or-later; see [LICENSE](LICENSE). Third-party components retain their own licenses in [LICENSES](LICENSES).

- QuickLook plugin interface: [QL-Win/QuickLook](https://github.com/QL-Win/QuickLook).
- Integration approach reference: [Mostafa214/QuickLook.Plugin.StepViewer](https://github.com/Mostafa214/QuickLook.Plugin.StepViewer).
- Geometry reader: [mcneel/rhino3dm](https://github.com/mcneel/rhino3dm), 8.35.0.
- Renderer and 3DM loader: [Three.js](https://github.com/mrdoob/three.js), 0.186.1.
- WebView2 SDK: 1.0.2592.51.

The checked-in QuickLook.Common reference was obtained from the referenced StepViewer repository and is used only for compilation. Its source is available through QuickLook; it is covered by the bundled QuickLook GPL license. `Samples/Rhino-Preview-Demo.3dm` is a generated demonstration, not a user production model.
