# Rhino3DQL

Select a Rhino `.3dm` file in Windows File Explorer and press **Space**. Rhino3DQL opens an interactive, read-only QuickLook preview that runs offline without a Rhino installation.

[Download v1.0.0 for Windows (.qlplugin)](https://github.com/alazycomputer/Rhino3DQL/releases/download/v1.0.0/QuickLook.Plugin.Rhino3DQL_v1.0.0.qlplugin) · [Install](#install) · [User guide](docs/v1.0.md) · [Release notes](docs/releases/v1.0.0.md) · [Version history](CHANGELOG.md#version-index) · [简体中文](README.zh-CN.md)

## Explore in 3D

[Japanese Village](https://alazycomputer.github.io/Rhino3DQL/?model=village#demo) · [Victoria Memorial](https://alazycomputer.github.io/Rhino3DQL/?model=victoria#demo)

Try either model in your browser. Right-drag to orbit with a level horizon. Hold **Ctrl + Shift** and right-drag on a detail to pivot around it. Scroll to zoom.

[![Four independently adjustable viewports in Rhino3DQL](docs/media/v1-viewports.png)](docs/media/v1-viewports.png)

**Compare views.** Double-click a viewport title to switch between one and four views. Each pane keeps its own camera, display mode and history. Choose from 13 modes, including Technical, X-Ray and Artistic.

| Technical · tune hidden lines | Clip · inspect a section |
| --- | --- |
| [![Technical display mode](docs/media/v1-technical.png)](docs/media/v1-technical.png) | [![Inspecting the model with Clip](docs/media/v1-clip.png)](docs/media/v1-clip.png) |

**Inspect details.** Select several objects and press **I** to isolate them. Use **Analyze** to measure distances, angles or bounding dimensions. Press **S** for up to six clipping planes or a section box. Measurements and cuts leave the file unchanged.

**Save the view.** Choose **Save image** for PNG, JPEG or TIFF. The browser downloads the image. In QuickLook, **Ctrl + Shift + S** saves it beside your model with a timestamp.

The village uses compressed display meshes. Victoria Memorial opens a [30.4 MB Rhino 8 test file](https://alazycomputer.github.io/Rhino3DQL/media/codex_victoria.3dm) directly. [Model details and credits](Samples/README.md)

## Install

1. With [QuickLook for Windows](https://github.com/QL-Win/QuickLook) running, select the downloaded `.qlplugin` in File Explorer and press **Space**.
2. Choose **Install** and confirm replacement if prompted. Restart QuickLook.
3. Select a `.3dm` file and press **Space**. Check for **Rhino3DQL v1.0.0** in the top bar. [Try the demo model](Samples/Rhino-Preview-Demo.3dm).

Requires Windows 10 or 11, .NET Framework 4.8+, WebView2 Evergreen Runtime and WebGL 2. If another viewer also handles `.3dm` files, disable it in QuickLook to use Rhino3DQL.

**Updates.** The Windows plugin checks GitHub for stable releases by default. Model data, names and paths stay on your computer. Turn off **Check for updates automatically** in **Display settings** to skip background checks. Click **Plugin update available** to open the release page and install the newer `.qlplugin` using the same steps.

<details>
<summary>Shortcuts, file support and build instructions</summary>

## Display-mesh limitation

The viewer uses saved display meshes to shade Brep faces and extrusions. Without them, some shapes appear as sampled edges or incomplete solids. To restore shading, open the file in Rhino, switch to Shaded or Rendered, wait for the surfaces to appear and save with **Save small** off. [Rhino command reference](https://docs.mcneel.com/rhino/9/help/en-us/commandlist/command_list.htm#SaveSmall)

- **File size.** The input limit is 512 MiB. Dense SubD geometry and large assemblies can need substantially more memory than the file size.
- **File versions.** Earlier browser tests covered Rhino 5–8 samples. The v0.3.0 Beta packaged viewer also opened a Rhino 9-format village model on Windows. Coverage of linked blocks, complex nested blocks and SubD variants is incomplete.
- **Appearance.** The viewer uses embedded materials and textures where supported, with its own lighting. External texture files and linked model files are skipped. Glass, shadows and renderer-specific materials can look different in Rhino.
- **Inspection.** Section fills work on closed meshes and may leave gaps on complex geometry. Measurements are approximate and use the converted display geometry. Blocks can expand into several preview objects, so object counts can differ from Rhino’s.
- **Windows.** The package includes x86, x64 and ARM64 WebView2 loaders. Store deployment, plugin coexistence and native installation across all three architectures still need testing.

## Shortcuts

| Input | Action in the viewport |
|---|---|
| Right drag | Orbit around the current target in Perspective or a saved view. Horizontal movement turns around world Z. Standard orthographic views pan. |
| Ctrl + Shift + right drag | Orbit around visible, unlocked geometry under the cursor in a rotatable view. Empty space uses the current target. |
| Shift + right drag / wheel | Pan in Perspective / zoom |
| Click / Shift + click / Ctrl + click | Select an unlocked object / add to selection / remove from selection |
| Left drag in Rhino navigation | Drag left to right to enclose objects or right to left to include objects crossing the rectangle |
| Ctrl + A | Select all eligible objects |
| Double-click a viewport title | Toggle between one and four views |
| Home / End | Previous / next camera in the active viewport’s history |
| / | Focus the command line. Press ↓ to list commands or ↑ to recall the previous command. |
| F3 / F7 | Show Properties / toggle the grid |
| Double-click geometry / F | Frame the clicked geometry / fit all visible geometry |
| 1 / 2 / 3 / 4 | Perspective / Front / Right / Top |
| O | Toggle parallel and perspective projection |
| W / C | Toggle Wireframe / Object colors. Press the same key again to return to Rendered. |
| T / I / S | Show or hide panels / isolate the selection / toggle section clipping |
| Ctrl+Shift+S | Open **Save image**, including in immersive view |
| Space / Esc | Close the preview when the viewport has focus |
| F11 | Request QuickLook fullscreen |

Click **Rhino** on the status bar to switch to **Classic** navigation (left drag to orbit, right drag to pan). Click **Classic** to switch back.

**Esc** first cancels the active tool, dismisses a dialog or menu, leaves immersive view, or releases focus from an input. In the Layers and Objects lists, **↑ / ↓** move between rows and **Home / End** jump to the first or last row.

Press **/** and try `4View`, `ZE` (Zoom Extents), `ZS` (Zoom Selected), `ZW` (Zoom Window), `ZT` (Zoom Target) or `TwoPoint` (two-point perspective). The command line accepts preview commands only.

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

The [Windows workflow](.github/workflows/build.yml) runs host, update and geometry tests, rebuilds the plugin and demo from source, and uploads the package. The headless browser, packaged WebView2 interaction and image export checks run separately.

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
