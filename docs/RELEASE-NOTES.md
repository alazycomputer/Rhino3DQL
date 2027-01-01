# Release notes

## Rhino3DQL v1.0.0 Final

[Download the Windows .qlplugin](https://github.com/alazycomputer/Rhino3DQL/releases/download/v1.0.0/QuickLook.Plugin.Rhino3DQL_v1.0.0.qlplugin) · [Detailed release notes](releases/v1.0.0.md) · [User guide](v1.0.md) · [Validation](../VALIDATION.md)

Compare four independently styled views, select groups of objects and inspect a model with section boxes, distance and angle tools. Technical, X-Ray and Artistic bring the total to 13 display modes. The viewer now adjusts camera depth as you orbit and refreshes embedded textures after decoding.

To install or upgrade, select the downloaded `.qlplugin` in File Explorer with QuickLook running. Press **Space**, choose **Install** and confirm replacement if prompted. Restart QuickLook and open a `.3dm` to verify the version in the top bar. The Windows plugin can check GitHub for stable releases. Disable automatic checks in **Display settings**.

Try [Japanese Village](https://alazycomputer.github.io/Rhino3DQL/?model=village#demo) or [Victoria Memorial](https://alazycomputer.github.io/Rhino3DQL/?model=victoria#demo) in your browser. Both demos download image exports to your device. QuickLook saves them beside your model.

## Rhino3DQL v0.3.1 Beta

[Download the Windows plugin](https://github.com/alazycomputer/Rhino3DQL/releases/download/v0.3.1/QuickLook.Plugin.Rhino3DQL_v0.3.1.qlplugin) · [Try the live demo](https://alazycomputer.github.io/Rhino3DQL/#demo) · [Stable v0.2.6](https://github.com/alazycomputer/Rhino3DQL/releases/tag/v0.2.6)

**Orbit with a level horizon.** Saved views retain their original framing until you orbit. Right-drag horizontally to turn around world Z, or vertically to change elevation without flipping the camera.

**Pivot around a detail.** Hold **Ctrl + Shift** and right-drag on visible, unlocked geometry. Try a roof corner in the village demo. Dragging over empty space uses the current view target.

**Pan and zoom.** Shift + right-drag pans. Scroll to zoom. Standard orthographic views still pan on right-drag.

### Install or update

With QuickLook running, select `QuickLook.Plugin.Rhino3DQL_v0.3.1.qlplugin` in File Explorer, press **Space**, choose **Install** and restart QuickLook.

This Beta uses saved display meshes for Breps and extrusions. [Compatibility and shortcuts](https://github.com/alazycomputer/Rhino3DQL/blob/v0.3.1/README.md#shortcuts)

## Rhino3DQL v0.3.0 Beta

[Try the live Japanese Village demo](https://alazycomputer.github.io/Rhino3DQL/#demo) · [Download the Beta](https://github.com/alazycomputer/Rhino3DQL/releases/download/v0.3.0/QuickLook.Plugin.Rhino3DQL_v0.3.0.qlplugin) · [Stable v0.2.6](https://github.com/alazycomputer/Rhino3DQL/releases/tag/v0.2.6)

Preview Rhino `.3dm` files offline in QuickLook for Windows. This beta introduces a Rhino 9-style workspace with tabbed toolbars and a command line for read-only inspection.

- **Four viewports.** Press **/**, enter `4View` and press **Enter**. Pan and zoom each view independently, or double-click a title to maximize it.
- **Concept mode.** See shaded surfaces with fine outlines and softened colors. Adjust the sun direction with the new compass.
- **Inspection.** Resize the side panel, filter visible items, collapse nested layers and lock objects against selection. Press **F3** to inspect the selected object.
- **Mouse controls.** Right-drag to orbit in Perspective. Hold **Shift** and right-drag to pan. Click **Rhino** in the status bar to restore Classic navigation.

**Install or update.** With QuickLook running, select `QuickLook.Plugin.Rhino3DQL_v0.3.0.qlplugin` in File Explorer, press **Space**, choose **Install** and restart QuickLook.

**Beta limits.** Breps and extrusions need saved display meshes. The four views share one display mode. Image export captures the main viewport. [Compatibility and shortcuts](https://github.com/alazycomputer/Rhino3DQL/blob/v0.3.0/README.md#shortcuts)

## Rhino3DQL v0.2.6 Final

Preview Rhino models in Windows File Explorer with QuickLook. This release adds a Rhino-style viewport with nine display modes, adjustable Pen line weight, saved cameras, sun direction controls and borderless immersive view.

- Inspect layers and objects, isolate a selection, or clip the model along X, Y or Z.
- Use **Save image** or **Ctrl+Shift+S** to export PNG, JPEG or TIFF beside the model. Choose 0.5×, 1×, 2× or 3× resolution within the graphics device limits. JPEG also has a quality setting.
- Brep faces and extrusions need saved display meshes. A Rhino 9-format model was exercised in the packaged Windows viewer. Linked models, advanced materials and cross-architecture installation have limited coverage.

**Install or update.** Select `QuickLook.Plugin.Rhino3DQL_v0.2.6.qlplugin` in File Explorer, press **Space** with QuickLook running, choose **Install**, then restart QuickLook.

[Gallery and shortcuts](https://github.com/alazycomputer/Rhino3DQL/blob/main/README.md) · [Validation](https://github.com/alazycomputer/Rhino3DQL/blob/main/VALIDATION.md)

### Commit history through v0.2.6

#### Viewport and rendering

- **Rhino-style viewport.** Added Perspective, Top, Front and Right tabs, a projection menu and orientation axes. Docked Layers and Objects beside the viewport and added light and dark themes. [f1d7c25](https://github.com/alazycomputer/Rhino3DQL/commit/f1d7c25ba98c7ac0d08081f3aa621b585b768005)
- **Immersive view and large models.** Added a borderless view that returns to the same camera. The object list renders visible rows as you scroll, and the dimensions update when geometry is hidden or isolated. [5bde890](https://github.com/alazycomputer/Rhino3DQL/commit/5bde89030eb1f564ff980cf6b4a6ae3dda00e77e)
- **Loading screen and material display.** Added the Rhino3DQL logo to the native and web loading screens. Rendered and Material colors give separate views of lit surfaces and their base colors. Shaded, Ghosted and Arctic offer additional ways to inspect geometry. [de202a3](https://github.com/alazycomputer/Rhino3DQL/commit/de202a3fd4f40c18ddb19e871a6bad30986d33de)
- **Saved cameras and Pen mode.** Restored the active viewport and named camera projections from the model. Added visible contours and creases in Pen mode, added camera parser tests, and tuned Rendered lighting against a matching Rhino 9 view. [6628e60](https://github.com/alazycomputer/Rhino3DQL/commit/6628e60b43368784c9a27adfd5c7bd5a8d9d8215)
- **Line weight, sunlight and image export.** Added the Pen line-weight slider, sun azimuth and altitude controls, and one-click switching in the Named views panel. Moved object information to the lower left. Added PNG, JPEG and TIFF export beside the model, with resolution and JPEG quality controls and tests for failed saves and retries. [5bf7eca](https://github.com/alazycomputer/Rhino3DQL/commit/5bf7ecac9bc77139cb72fb2a89b30ffd860c68b2)

#### Packaging, gallery and release

- **Package verification.** Recorded the requirement to rebuild the native .qlplugin after each change and check its identity, plugin DLL and offline assets before delivery. [6c15b4a](https://github.com/alazycomputer/Rhino3DQL/commit/6c15b4ab78abdf1db8552d76b17fec97006a7ac9)
- **Screenshot gallery.** Published nine village screenshots in the README, with side-by-side views of Pen and Arctic, sunlight and clipping, and object colors and isolation. Added a direct package download and installation steps. [06b64e1](https://github.com/alazycomputer/Rhino3DQL/commit/06b64e125f19f2fc53b32b41b931ffce31f8f607)
- **Gallery and viewer history.** Merged the gallery commit from main into the viewer branch. Both branches already contained the same gallery, so this merge joined their histories without changing the files. [09545b8](https://github.com/alazycomputer/Rhino3DQL/commit/09545b8fe34d93eca5b7655dc6695716e7f7b8a2)
- **v0.2.6 Beta documentation.** Updated the English and Simplified Chinese guides, shortcuts and download links. Recorded the packaged Windows export tests, the Rhino 9-format sample and the remaining limits on geometry and installation coverage. [974b7b0](https://github.com/alazycomputer/Rhino3DQL/commit/974b7b0f827f3085573aee5a6ef4c4af4f4999f2)

#### Earlier releases and project setup

- **QuickLook host.** Imported the C# preview plugin, model-transfer code, project metadata, build scripts and initial documentation for the initial viewer. [7221d2c](https://github.com/alazycomputer/Rhino3DQL/commit/7221d2c3fb2f045628f1086854c4a57e2e4dcc76)
- **Initial Windows build workflow.** Added the one-time workflow to import the viewer source, obtain the pinned QuickLook reference, generate a sample model and build a preview package on Windows. [2f0b58a](https://github.com/alazycomputer/Rhino3DQL/commit/2f0b58a6c292c4f588c78b62b1bc7aec9d297d96)
- **Offline viewer and test assets.** Checked in the viewer source and browser bundle, the rhino3dm WebAssembly reader, third-party licenses, host transfer tests and a generated .3dm sample. [abe25e4](https://github.com/alazycomputer/Rhino3DQL/commit/abe25e4cc127910ad6fb656bd6e846aa9c855f65)
- **Routine Windows builds.** Replaced the one-time import workflow with a Windows job that tests host transfer, builds the plugin and uploads the .qlplugin artifact. [c33b508](https://github.com/alazycomputer/Rhino3DQL/commit/c33b50868008cd806a3e697f970c0fb701a297ad)
- **v0.1.0 bilingual preview.** Gave Rhino3DQL its own plugin identity and translated the viewer controls, progress and host errors. The language picker follows Windows by default and remembers an English or Simplified Chinese override. [bda23b8](https://github.com/alazycomputer/Rhino3DQL/commit/bda23b866a43e255908bcff7c00706abe56cbe3e)
- **v0.1.1 installer experiment.** Added a Windows setup program that detected existing viewers, prompted before replacement and backed up files for rollback. This was the installer used by the subsequently suspended beta. [51223f1](https://github.com/alazycomputer/Rhino3DQL/commit/51223f1381efdbb5f1806949ae44fe9cf82312f7)
- **Native QuickLook installation.** Marked the v0.1.1 installer beta as suspended. Restored instructions for selecting a .qlplugin in File Explorer, pressing Space and restarting QuickLook after installation. [3d66271](https://github.com/alazycomputer/Rhino3DQL/commit/3d66271b2fd28634ccb32a807d90d90807472f26)

## Rhino3DQL v0.1

> **Release status:** v0.1.1 Beta has been withdrawn. The installation and validation notes below apply to the [v0.1.0 QuickLook package](https://github.com/alazycomputer/Rhino3DQL/releases/tag/v0.1.0).

Rhino3DQL v0.1 brings English and Simplified Chinese controls to offline Rhino previews in QuickLook for Windows.

- The default follows the Windows UI language. Chinese uses Simplified Chinese, and other languages use English.
- Choose **English**, **简体中文**, or **System default** in the top toolbar. Changing the language reloads the preview, resets the current camera and selection, and remembers the preference.
- The controls, tooltips, accessible labels, progress, model statistics, viewer warnings, and plugin-generated startup and transfer errors use the selected language. Model names and third-party diagnostic details retain their original text.
- If QuickLook opens another viewer for `.3dm` files, disable that viewer to use Rhino3DQL.

Download `QuickLook.Plugin.Rhino3DQL_v0.1.0.qlplugin`, select it in File Explorer while QuickLook is running, press Space, install, and restart QuickLook.

The Windows release build passed with zero warnings. All 17 model transfer assertions passed. A Windows WPF test host loaded the packaged DLL and displayed the bundled 3DM through WebView2, switched English → Chinese → English, and verified the model and layer names, statistics, and saved preference. Installation and keyboard handling inside the QuickLook application still need verification.

The original geometry limitations apply, including the need for saved display meshes for surfaces and solids. See [the README](../README.md#display-mesh-limitation).
