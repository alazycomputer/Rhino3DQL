# Changelog

## Version index

| Version | Changes |
| --- | --- |
| [v1.0.0 Final](https://github.com/alazycomputer/Rhino3DQL/releases/tag/v1.0.0) | Compare independent viewports, inspect selections, cut sections, take measurements and explore 13 display modes. |
| [v0.3.1 Beta](https://github.com/alazycomputer/Rhino3DQL/releases/tag/v0.3.1) | Keep the horizon level during orbit and pivot around a point under the cursor. |
| [v0.3.0 Beta](https://github.com/alazycomputer/Rhino3DQL/releases/tag/v0.3.0) | Explore four viewports, Concept mode, preview commands and resizable inspection panels in a Rhino 9-style workspace. |
| [v0.2.6 Final](https://github.com/alazycomputer/Rhino3DQL/tree/v0.2.6) | Save the current viewport as PNG, JPEG or TIFF beside the model, with output size and JPEG quality controls. |
| [v0.2.5](https://github.com/alazycomputer/Rhino3DQL/tree/v0.2.5) | Adjust Pen line weight and sun direction, switch cameras in the Named views panel, and read object details at the lower left. Archived package. |
| [v0.2.4](https://github.com/alazycomputer/Rhino3DQL/tree/v0.2.4) | Restore saved Rhino cameras, draw visible contours in Pen mode, and preview materials with lighting tuned against Rhino 9. |
| [v0.2.3](https://github.com/alazycomputer/Rhino3DQL/tree/v0.2.3) | Compare lit materials with unlit material colors, or inspect surfaces in Shaded, Ghosted and Arctic modes. |
| [v0.2.2](https://github.com/alazycomputer/Rhino3DQL/tree/v0.2.2) | Show the Rhino3DQL logo and a minimal progress indicator while the model opens. Archived package. |
| [v0.2.1](https://github.com/alazycomputer/Rhino3DQL/tree/v0.2.1) | Enter borderless immersive view, scroll large object lists, and see bounds update when isolating geometry. |
| [v0.2.0](https://github.com/alazycomputer/Rhino3DQL/tree/v0.2.0) | Navigate a Rhino-style viewport with view tabs, orientation axes, docked Layers and Objects, and light or dark themes. |
| [v0.1.1](https://github.com/alazycomputer/Rhino3DQL/tree/v0.1.1) | Suspended installer beta. The setup program detected existing viewers and backed them up before replacement. |
| [v0.1.0](https://github.com/alazycomputer/Rhino3DQL/tree/v0.1.0) | Preview models in English or Simplified Chinese, follow the Windows language, and remember a manual language choice. |

[Browse all tags](https://github.com/alazycomputer/Rhino3DQL/tags)

## Rhino3DQL 1.0.0 Final

- Added per-viewport history and display modes, draggable dividers, first-drag activation, two-point perspective, Zoom Window and Zoom Target.
- Added window and crossing selection, an overlap picker, multi-object isolation, property copying and temporary layer states.
- Added distance, angle and bounding dimensions with snapping, plus six clipping planes, a section box, cut edges and optional fills for closed meshes.
- Added Technical, X-Ray and Artistic modes. Expanded display controls for exposure, shadows, ambient occlusion, textures and adaptive quality.
- Improved picking and rendering for repeated geometry. Added approximate edge previews when some display meshes are missing and tightened camera depth bounds to reduce surface striping.
- Added a version indicator and optional stable-release checks in QuickLook. Updates open the matching GitHub release for manual installation.
- Updated the [Japanese Village](https://alazycomputer.github.io/Rhino3DQL/?model=village#demo) and [Victoria Memorial](https://alazycomputer.github.io/Rhino3DQL/?model=victoria#demo) demos. The second demo reads a Rhino 8 test file and refreshes its aerial textures after decoding.

[Detailed changes and compatibility](docs/releases/v1.0.0.md) · [User guide](docs/v1.0.md) · [Validation record](VALIDATION.md)

## Rhino3DQL 0.3.1 Beta

- Fixed camera roll when orbiting from a saved view. Horizontal drags rotate around world Z. Vertical drags stop short of flipping the camera.
- Added Ctrl + Shift + right-drag to pivot around visible, unlocked geometry in the plugin and the live village demo.
- Added navigation tests for saved perspective and parallel views, plus a reproducible desktop test model.

## Rhino3DQL 0.3.0 Beta

- Added tabbed toolbars, original vector icons, a compact overflow menu and a preview command line with autocomplete and recall.
- Added four viewports with independent pan and zoom, double-click maximization and a Concept display mode with outlines and softened colors.
- Added a resizable dock, object properties, selection locks, visibility filters, expandable layers and a sun direction dial.
- Changed the default orbit control to right drag. The status bar offers Classic navigation for the previous mouse mapping.
- Updated the [live village demo](https://alazycomputer.github.io/Rhino3DQL/#demo) to use the new workspace.

## Rhino3DQL 0.2.6 Final

- Added viewport export to PNG, JPEG and TIFF with resolution and JPEG quality controls.
- Added adjustable Pen line weight, sun direction controls and a docked Named views panel. Moved selected-object information to the lower left of the viewport.

## Rhino3DQL 0.2.4 — development preview

- Restore the active 3DM viewport and named cameras, including parallel and offset perspective projections.
- Add Pen mode for architectural silhouettes and visible creases.
- Adjust Rendered lighting and surface shadows against a matched Rhino 9.1 capture of the Japanese Village model.

## Rhino3DQL 0.2.1 — UI preview

- Added a borderless immersive view with one exit control.
- Made the full object list scrollable and searchable in large models.
- Preserved decoder diagnostics and updated visible dimensions when hiding or isolating geometry.

## Rhino3DQL 0.2.0 — UI preview

- Added Rhino-style viewport tabs, a projection menu, orientation axes, and a docked Layers and Objects panel.
- Added Windows-aware light and dark themes and improved framing and lighting for the read-only preview.
- Build output is a native QuickLook package.

## Rhino3DQL 0.1.1 — preview

- Added a Windows installer that confirms fresh installs, reinstalls, and replacement of earlier Rhino viewers. It keeps backups and supports rollback and recovery.

## Rhino3DQL 0.1.0 — preview

- Added English and Simplified Chinese across the preview and Windows host.
- Added a persistent language picker with Windows UI language detection. See [release notes](docs/RELEASE-NOTES.md).

# Earlier viewer history

## 1.0.2 — preview

- Add deterministic per-object colors for meshes, curves and points/point clouds.
- Show matching color swatches in the object list.
- Add the C shortcut and verify restoration of original appearances.

## 1.0.1 — preview

- Replace model URL loading with acknowledged host-to-viewer chunks.
- Correct the WebView2 virtual-host/request-interception conflict that caused `Failed to fetch`.
- Add cancellation, bounded chunks, transfer order/length checks, errors and retry coverage.

## 1.0.0 — preview

- Initial Rhino 3DM viewer, layer/object controls, display modes, views and uncapped section planes.
