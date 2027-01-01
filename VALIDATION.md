# Rhino3DQL validation

## v1.0.0 release checks

The [1.0 guide](docs/v1.0.md) covers operation and limits. See [DEVELOPMENT.md](DEVELOPMENT.md) for reproducible commands.

- All 16 Node tests passed for saved cameras, mesh snapping, angles, closed and open sections, picking under nested transforms, and batch cleanup. The .NET suite includes 17 host transfer checks and 30 checks of update and release handling. These cover Unicode paths, cancellation, missing files, out-of-order chunks, offline responses and package matching.
- The 12 headless Chrome suites exercise the offline 3DM viewer, both local site models and individual rendering components. A controlled surface test checks 32 regions across projection types and display modes. A generated model with 24 block instances retained a 4 × 4 embedded texture and distinct instance IDs. The viewer rendered 13 distinct display modes, recovered after simulated WebGL context loss, handled malformed input and completed six replacement loads. Mixed and mesh-free models exercised the sampled edge fallback.
- The local village demo contained 845 records and 772,792 triangles. Viewport tests exercised orbit, first-drag activation, maximize and restore, two-point projection, independent history and display modes. A separate layout check covered window widths from 655 to 1,920 pixels.
- A Windows WPF host loaded the DLL and browser assets extracted from the QuickLook archive. With 1,350 generated points it exercised row virtualization, locks, selection, isolation, commands, camera changes, measurement activation, section controls and display reset. The immersive window test exercised the exit button and Escape. The background check skips monitor takeover.
- The export harness decoded 13 images from a scratch copy of the tracked 3DM sample. Checks covered PNG, TIFF, JPEG quality, 0.5× through 3× output, five distinct display styles, an unavailable destination, retry and an unchanged source hash.

The two live models use the same controls. The browser tests change through all 13 modes on both models, measure a distance in model units, open a six-plane section box and compare independent views. They verify PNG, JPEG and TIFF downloads. The TIFF and PNG pixel values matched for both samples. The website was checked at 23 viewport widths from 320 to 1,920 pixels.

The packaged WebView2 test and direct QuickLook installation are separate checks. For an upgrade, open the release package through QuickLook, choose Install, restart QuickLook and open the sample. Confirm the version in the top bar and try an orbit. Store deployment, other graphics drivers and other CPU architectures require separate testing.

The Japanese village uses a GLB. The Victoria Memorial demo decodes the [public Rhino 8 test model](docs/media/codex_victoria.3dm) directly. It checks 2,688 objects, 20 layers, a named view and the two embedded aerial textures. Run `node tests/SiteModels.cjs --live` to check GitHub Pages after a deployment.

## v0.3.0 Beta

- The [packaged WebView2 interaction suite](tests/ViewerInteractionTests.ps1) exercised 1,350 objects, virtualized rows, selection locks, Properties, command aliases, four viewports, Concept mode and immersive view. The village model also exercised named views, lighting, clipping, Pen and PNG, JPEG and TIFF export.
- The [live demo](https://alazycomputer.github.io/Rhino3DQL/#demo) shares the viewer UI and uses a compressed copy of the visible meshes. Browser downloads cover PNG and JPEG. Only the Windows plugin tests exercise the 3DM reader, host transfer and saving beside the source file.
- The screenshots show the preview workspace. Desktop tests use a WebView2 test host. QuickLook installation, upgrade and application-level keyboard handling still need separate verification.

## v0.2.6

- The Windows host transfer suite passed all 17 assertions. Both saved-camera parser tests passed.
- A Windows WPF/WebView2 host loaded the packaged plugin with a scratch copy of a Rhino 9-format village model. PNG, JPEG and TIFF decoded at the requested dimensions. The suite exercised 0.5× through 3× output, JPEG quality, Pen capture, camera preservation and retry after an unavailable destination. The source file hash stayed the same.
- The screenshots show the plugin in QuickLook. The automated export tests use a separate host. Install/upgrade behavior, host-level Space/Esc/F11 handling, Store deployment and native operation across x86, x64 and ARM64 still need a dedicated test matrix.

[Transfer suite](tests/ModelTransferTests.cs) · [Camera suite](tests/saved-views.test.mjs) · [Packaged export suite](tests/SnippetExportTests.ps1) · [Earlier browser and transfer results](docs/validation-results/)

## Development build 0.2.4

- Compared the packaged WebView2 preview with Rhino 9.1.26315.13001 on a scratch copy of Japanese Village (864 preview objects). Both opened the saved aerial viewport. For comparison, both restored **Village - Day** at 1331 × 505 pixels with the same parallel frustum.
- Across the central buildings (pixel rectangle x=380–964, y=145–389), the mean absolute RGB channel difference from native Rendered fell from 37.9 to 20.7 on a 0–255 scale after tuning. Native soft shadows and glass reflections still differ.
- Captured Pen, changed clipping, switched to Top, restored the named camera, and used Zoom Extents. A two-triangle test face concealed the middle of a rear curve and showed no internal diagonal.
- Exercised files without stored views and a named asymmetric perspective camera. Those cases opened at Zoom Extents and the saved perspective projection respectively.


## Historical viewer validation (v1.0.2)

The following Chinese-language record describes the original test environment and its coverage at the time.

### 已完成

- 使用 .NET 8 Roslyn 编译器、.NET Framework 4.8 参考程序集、实际 QuickLook.Common.dll 和 WebView2 程序集编译 C# 插件：通过，无编译警告。
- 在 Chromium 134 无头浏览器中实际运行打包后的网页、rhino3dm WASM 和 Three.js；使用软件 WebGL 渲染。
- 16 项浏览器验证通过：Rhino 8 渲染与交互；Rhino 5/6/7 文件分别读取；McNeel mesh/blocks/file3dm_stuff 官方样例分别读取；空文件/伪造扩展名文件/缺少显示网格文件分别展示错误；浏览器无未处理异常且没有外部网络请求。
- 交互验证包含：中文对象名、对象显示色、图层原始显隐、父图层对后代对象的显隐、线框、正交投影、剖切、剖切后切换显示模式、全显、恢复、选择、独显。
- 官方样例中有不带显示网格的 Brep/Extrusion，测试确认仍显示可读取对象，并提示缺少网格。没有把部分读取当作完整还原。
- 测试使用了连续多次换模型和错误后重新读取，未出现未处理的页面异常。

## v1.0.1 新增回归验证

- C# 分块读取类实际执行 17 条断言：多分块重组后的数据逐字节一致、中文及空格路径、分块大小限制、完成标记、异常顺序、取消后读取、文件不存在、空文件。
- 浏览器模拟 WebView2 的消息通道，强制阻断所有 `.3dm` 网址请求：11 KB 与 4 MB 模型分别通过 1 个及 11 个宿主分块成功载入；没有发起模型网址请求。
- 模拟宿主读取失败，确认显示具体错误；随后重试能够正常载入。
- C# 读取逻辑在 .NET 8 上实际执行验证；交付插件另以 .NET Framework 4.8 参考程序集编译通过。

## v1.0.2 新增验证

- 不同网格和曲线获得不同颜色；同一文件重新读取后的配色保持一致。
- 切回原始模式后，网格显示色、曲线和点云材质均恢复；源材质未被彩色模式改写。
- 验证彩色模式的 `C` 快捷键、对象列表色块、与剖切的配合。
- 在 McNeel 的混合类型样例中验证网格/曲线/点云分色及原始材质恢复。

### v1.0.2 当时尚未验证

- 当前执行环境不是 Windows：未在真实 QuickLook 进程中进行插件安装、WPF/WebView2 嵌入、空格/Esc 关闭及 F11 全屏的端到端实机测试。
- .NET SDK 的完整 MSBuild 命令在当前执行环境因进程信息接口不可用而未运行；交付 DLL 使用上述 Roslyn 直接编译路径构建。Windows 构建脚本和项目文件已提供，仍需在 Windows 上复核。
- 未实机验证 x86/ARM64、商店版、与其他 WebView2 插件共存、腾讯桌面整理内触发、大于样例规模的生产装配、Rhino 9、链接块、复杂嵌套块、全部材质和 SubD 文件。
- 本次没有取得用户的实际 3DM 文件，最终兼容性需要用户样本验证。

## 使用的样例

- 自行生成：3 个网格、1 条 NURBS 圆、3 个图层（含子图层和隐藏图层），分别保存 Rhino 5/6/7/8 格式。
- 自行生成：空 3DM、没有显示网格的球体 Brep、无效文件头。
- McNeel 官方 rhino3dm 仓库：`tests/models/mesh.3dm`、`blocks.3dm`、`file3dm_stuff.3dm`。这些第三方样例仅用于测试，没有放入交付包。
