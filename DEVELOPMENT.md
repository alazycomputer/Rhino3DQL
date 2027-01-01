# Working on Rhino3DQL from another computer

Open [alazycomputer/Rhino3DQL](https://github.com/alazycomputer/Rhino3DQL) in a Codex environment with repository access, or clone it and open the resulting folder in Codex. Start from the latest `main`. Sign in with your own GitHub account for write access. A new session can read [AGENTS.md](AGENTS.md) and this guide without the original chat.

```sh
git clone https://github.com/alazycomputer/Rhino3DQL.git
cd Rhino3DQL
git switch -c feature/my-change
```

## Browser development on any platform

Use Node.js 20 or newer and npm. Allow access to the npm registry for the first install.

```sh
npm ci
npm run build:web
npm run build:demo
npm test
npm run test:browser
```

The browser suite requires Google Chrome. It runs headlessly, uses the local demo and creates its own small textured block model in `dist/`. Run the two build commands first so the suite exercises your current edits. For manual testing, serve `docs` over HTTP, for example with `python -m http.server 8000 --directory docs --bind 127.0.0.1`, and open [the local demo](http://127.0.0.1:8000/#demo).

Edit the shared viewer in `Assets/`, the browser adapter in `demo/`, and the website in `docs/`. The demo uses the tracked `docs/media/village.glb` and `demo/village.json`. The second sample lives at `docs/media/codex_victoria.3dm`. Choose it with `?model=victoria#demo`. The browser loads just the selected file. The Pages build bundles the local 3DM decoder and copies its WebAssembly runtime and license into `docs/preview/rhino/`. The web adapter downloads PNG and JPEG from the browser and uses `demo/tiff.js` for uncompressed RGB TIFF. Run `node tests/SiteModels.cjs --keep-exports` to inspect all six demo downloads in `dist/demo-exports/`. Regenerate and commit the viewer bundle and `docs/preview/` with the source changes. GitHub Pages serves `docs/` on main.

## Windows packaging and testing

Use Windows PowerShell, the .NET 8 SDK, Node.js and npm. NuGet restores the reference assemblies and WebView2 SDK. The compile-time QuickLook reference is included in `lib/`. Run from the repository root.

```powershell
.\build-plugin.ps1 -RebuildWeb
npm run build:demo
dotnet run --project tests/ModelTransferTests.csproj -- ./dist/transfer-tests
```

For desktop checks, install the WebView2 Runtime and run these commands in a Windows desktop session. The generator writes a disposable 1,350-object model under `dist/`.

```powershell
node tests/selection-grid.cjs
$version = ([xml](Get-Content QuickLook.Plugin.Metadata.config -Raw)).Metadata.Version
$pkg = "dist/QuickLook.Plugin.Rhino3DQL_v$version.qlplugin"
powershell.exe -NoProfile -STA -File tests/ViewerInteractionTests.ps1 -Model dist/qa-selection-grid.3dm -Package $pkg -SkipImmersive
powershell.exe -NoProfile -STA -File tests/SnippetExportTests.ps1 -Model Samples/Rhino-Preview-Demo.3dm -Package $pkg
```

Omit `-SkipImmersive` for the additional interactive test that opens a borderless window on the monitor. The [1.0 guide](docs/v1.0.md) explains the new controls and [validation](VALIDATION.md) lists the tested behavior.

Install the resulting `.qlplugin` through QuickLook on Windows. The old `installer/` project is historical. Keep `dist/`, build caches and personal models local.

## Hand off to another machine

Review `git status`, commit your changes and push the branch before switching machines. Open the same branch on the next machine or merge its pull request into main. Uncommitted changes and chat history do not travel with the repository.

For a Windows build from another platform, open a pull request or run [Build Windows plugin](https://github.com/alazycomputer/Rhino3DQL/actions/workflows/build.yml) on your pushed branch. Download the workflow artifact and extract the `.qlplugin`. The workflow checks file transfer, cameras, measurement, sections and spatial indexing. Interactive WebView2 and QuickLook checks require Windows. A build does not publish a release.
