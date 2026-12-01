# Changelog

## Rhino3DQL 0.2.6 Beta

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

- Forked upstream v1.0.2 and added English and Simplified Chinese across the preview and Windows host.
- Added a persistent language picker with Windows UI language detection. See [release notes](docs/RELEASE-NOTES.md).

# Upstream history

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
