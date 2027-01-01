# Rhino3DQL v1.0.0 正式版

[下载 Windows 正式版（.qlplugin）](https://github.com/alazycomputer/Rhino3DQL/releases/download/v1.0.0/QuickLook.Plugin.Rhino3DQL_v1.0.0.qlplugin) · [安装](#安装) · [使用指南](docs/v1.0.md) · [版本说明](docs/releases/v1.0.0.md) · [English](README.md)

在 Windows 文件资源管理器中选中 Rhino `.3dm` 文件，按**空格**即可打开只读三维预览。无需安装 Rhino。

[在线体验日本村庄](https://alazycomputer.github.io/Rhino3DQL/?model=village#demo) · [在线体验维多利亚纪念堂](https://alazycomputer.github.io/Rhino3DQL/?model=victoria#demo)

按 **/** 聚焦命令行，输入 `4View` 同时查看四个视口。每个视口独立保留相机、显示模式和视图历史。拖动分隔线调整大小，双击视口标题切换单视图和四视图。输入 `ZE` 适应可见模型，`ZS` 聚焦选中对象，`ZW` 窗口缩放，`ZT` 目标缩放，`TwoPoint` 切换两点透视。命令行仅支持预览命令。

![四个独立视口](docs/media/v1-viewports.png)

| 技术模式 · 调节隐藏线浓度 | 剖切 · 查看内部结构 |
| --- | --- |
| [![技术模式](docs/media/v1-technical.png)](docs/media/v1-technical.png) | [![剖切工具](docs/media/v1-clip.png)](docs/media/v1-clip.png) |

Rhino3DQL 是由社区维护的 QuickLook 插件。默认跟随 Windows 界面语言，也可在工具栏选择 English 或简体中文。切换语言会重新载入模型并重置视图，语言选择会保留。如果其他插件也处理 .3dm 文件，请先停用冲突的插件。

日本村庄演示使用压缩的显示网格。维多利亚纪念堂演示直接读取 [30.4 MB 的 Rhino 8 测试文件](https://alazycomputer.github.io/Rhino3DQL/media/codex_victoria.3dm)，包含 2,688 个对象、20 个图层和两张内嵌航拍图。[模型说明及来源](Samples/README.md)

工具栏提供**沉浸视图**。预览会铺满当前显示器，并支持旋转、平移和缩放。点击**退出沉浸视图**或按 **Esc** 可返回原来的模型与视角。

本版会恢复文件中保存的当前视口。点击右侧的**命名视图**可切换已保存的视口和命名视图。没有可用相机时自动缩放至模型范围。在显示模式中选择**钢笔**，可在浅色背景上查看可见轮廓与锐边，并通过**线宽**滑块调整笔画。**太阳**面板可调整光照方位角和高度角。

在 QuickLook 中点击**保存图像**（Ctrl+Shift+S）可将主视口图像保存到模型所在文件夹。支持 PNG、JPEG 和 TIFF，可选择输出分辨率和 JPEG 质量。文件名含原模型名称、`_Snippet_` 和本地日期时间。两个在线演示均通过浏览器下载图像。

## 下载与源代码

- `QuickLook.Plugin.Rhino3DQL_v1.0.0.qlplugin` 可通过 QuickLook 直接安装。
- 仓库包含完整的插件和查看器源代码、离线资源、[构建说明](DEVELOPMENT.md)和第三方许可。
- [Rhino 8 测试模型](Samples/Rhino-Preview-Demo.3dm)带有中文对象名称、嵌套图层、隐藏图层及曲线。
- [验证记录](VALIDATION.md)列出测试结果和已知限制。

## 彩色模式

- “彩色”按对象分配不同的颜色。按 `C` 在彩色和渲染模式间切换。
- 网格、可读取的曲面/实体、曲线、点云都参与分色。对象列表的色块与彩色模式保持一致。
- 同一文件每次打开配色一致，隐藏、独显不会改变配色。编辑模型后对象增删可能使配色变化。
- 彩色模式使用预览材质，不写回 3DM。切回“渲染”恢复原材质或显示色。
- 彩色模式可以与剖切、选择和显隐配合使用。大量对象的颜色可能较为接近，可配合对象名称、选择框及独显辨认。

## 模型传输

QuickLook 通过 WebMessage 分块传输模型，关闭或切换预览时会取消未完成的传输。

## 安装

本插件需要 Windows 10/11、QuickLook、.NET Framework 4.8 或更高版本、Microsoft Edge WebView2 Evergreen Runtime 和支持 WebGL 2 的显卡与驱动。预览时无需安装 Rhino、Node.js、.NET SDK 或其他开发工具。

1. 下载上方的原生 `.qlplugin` 安装包。
2. 启动 QuickLook，确认系统托盘有它的图标。
3. 在**资源管理器**中选中 `.qlplugin` 文件，按空格。
4. 在弹出的插件安装窗口中点 `Install / 安装`。如提示替换旧版，请确认。
5. 退出并重新启动 QuickLook。
6. 选中一个 `.3dm` 文件按空格，在顶部确认版本号为 **Rhino3DQL v1.0.0**。

Windows 插件默认自动检查 GitHub 上的正式版更新，只请求发布信息，模型内容、文件名和路径均保留在本机。可在**显示设置**中取消勾选**自动检查更新**。点击顶部的**插件有可用更新**即可打开发布页，下载新版 `.qlplugin` 后按上述步骤安装。

如果提示缺少 WebView2 Runtime，请从[微软官方下载页面](https://developer.microsoft.com/microsoft-edge/webview2/)安装 **Evergreen Runtime**。

如果选中 `.qlplugin` 后只显示压缩包内容，请确认扩展名仍为 `.qlplugin`，并使用支持第三方插件的 QuickLook 发行版。安装需要完整的插件包，包括 DLL、Assets 和 runtimes 目录。

腾讯桌面整理与 QuickLook 的桌面触发兼容问题是独立问题。本插件扩展的是 3DM 读取和显示能力，不改变 QuickLook 如何取得桌面选中文件。安装和首次测试请在资源管理器中进行。

## 功能

- 本地、只读、离线读取 3DM，运行时不从 CDN 下载脚本和 WASM，也不上传模型。
- 网格、曲线、点/点云，以及具有已保存显示网格的 Brep 曲面/多重曲面/实体、Extrusion。
- 读取组件支持 SubD 和基础块实例处理。复杂嵌套块、链接块及部分 SubD 模型仍需进一步测试。
- 支持 13 种显示模式，包括渲染、材质颜色、着色、线框、半透明、钢笔、概念、北极、技术、X 光、艺术、灰模和彩色。
- **显示设置**可调整曝光、环境光、阴影、环境光遮蔽、内嵌纹理以及移动时的自适应质量。技术模式下可调整隐藏线浓度。
- 旋转、平移、缩放、双击聚焦，支持单视图和四视图、正交和透视投影。
- 可调整宽度的面板支持搜索、折叠子图层、筛选可见项、锁定选择和独显。拖动太阳面板的罗盘可调整光照方位。
- 模型单位、已显示网格三角面数量、可预览对象数量、初始可见模型及选中对象包围盒尺寸。
- 最多可添加六个沿 X、Y 或 Z 轴的剖切平面，也可使用剖切框。支持翻转方向、显示剖切线、填充闭合网格和仅剖切当前视图。开放网格或复杂截面可能出现空隙。
- **分析**工具可测量距离、角度及包围盒尺寸，支持顶点、中点和最近点捕捉，可复制结果并临时保留 16 条测量记录。测量角度时先选角顶点。
- 支持多选、选择重叠对象、成组独显和图层状态。每次预览可保存最多 32 组图层可见性和锁定状态，关闭预览后清除。
- 深浅背景、地面网格开关、错误和缺少显示网格提示。
- 用户关闭预览时释放查看器、工作线程、模型和渲染资源。

## 操作

| 操作 | 功能 |
|---|---|
| 鼠标右键拖动 | 在透视或保存的视图中绕当前目标旋转，水平拖动时绕世界 Z 轴旋转。在标准正交视图中平移 |
| Ctrl + Shift + 鼠标右键拖动 | 在可旋转视图中绕光标下可见且未锁定的几何点旋转，空白处使用当前目标 |
| Shift + 鼠标右键拖动 | 在透视视图中平移 |
| / | 聚焦命令行，按 ↓ 列出命令，按 ↑ 调出上一条命令 |
| F3 / F7 | 显示属性 / 切换网格 |
| 滚轮 | 缩放 |
| 单击 / Shift + 单击 / Ctrl + 单击 | 选择对象 / 加选 / 减选 |
| Rhino 操作模式下按住左键拖动 | 从左向右框选完全包含的对象，从右向左交叉选择 |
| Ctrl + A | 全选可选对象 |
| Home / End | 在当前视口中返回上一视图 / 前进到下一视图 |
| 双击模型 | 聚焦点击的几何对象 |
| F | 适应当前可见模型 |
| 1 / 2 / 3 / 4 | 透视 / 前 / 右 / 顶视图 |
| O | 切换正交/透视 |
| W | 切换线框/渲染模式 |
| C | 切换彩色/渲染模式 |
| T | 显示/收起结构列表 |
| I | 切换选中对象独显 |
| S | 切换剖切 |
| Ctrl+Shift+S | 保存当前视图图像（沉浸视图中也可使用） |
| 空格 / Esc | 视口有焦点时关闭预览。Esc 优先取消当前工具、关闭对话框、菜单、命名视图面板或退出沉浸视图 |
| F11 | 切换 QuickLook 全屏 |

点击状态栏上的 **Rhino** 可切换到经典操作模式（左键拖动旋转，右键拖动平移）。

输入搜索文字时空格仍用于输入。搜索框内按 Esc 先结束输入焦点，再按一次可关闭预览。对象列表展示转换后的可预览几何对象。块会展开显示，列表不等同于 Rhino 原始装配树。

## 为什么某些曲面/实体没有显示

rhino3dm/openNURBS 是文件和几何读取库。Brep 和 Extrusion 的着色显示依赖 3DM 中保存的显示网格。缺少网格时，插件会尝试采样边线，部分曲面可能仅显示轮廓或缺失。

在 Rhino 中打开模型，切换到**着色**或**渲染**视图，等待模型显示完整，再保存。保存选项中不要启用 **Save small / 不保存渲染网格** 一类选项（具体名称随 Rhino 版本和语言变化）。然后关闭 QuickLook 预览并重新按空格。

若模型只有曲线和点，正常预览时不会自动生成曲面。空文件、损坏文件和不受支持的几何对象会给出说明。

## 边界与限制

- 早期浏览器测试使用了 Rhino 5–8 格式样例。v0.3.0 测试版已在 Windows 上打开一个 Rhino 9 格式的村庄模型。复杂嵌套块、链接块和各类 SubD 仍缺少完整验证。
- 默认最大文件 512 MiB。复杂块、高密度 SubD 和大网格可能仍占用较多内存并导致延迟。
- 本插件读取支持的基础材质和内嵌纹理，使用独立的预览照明。效果可能与 Rhino 各渲染插件的专有材质、灯光和环境不同。
- 不读取磁盘上的外部贴图或外部链接文件。缺失资源会提示或忽略。
- 不提供建模、修改文件、真实物性计算、Brep 精确测量、尺寸标注/布局打印或 Grasshopper 执行。
- 包围盒尺寸根据读取出的显示几何计算，不作为制造检验或曲面精度依据。
- 锁定对象可以预览和显隐。本插件不编辑源文件，显隐设置也不会写回 3DM。
- 本版包含 x64/x86/ARM64 的 WebView2 原生加载器，但 Windows 不同架构、QuickLook 商店版、插件共存尚未进行实机验证。

## 排查与卸载

如果一直显示文件信息而没有打开插件，先确认安装完成后重启了 QuickLook，并用仓库中的测试模型验证。若有其他 3DM 预览插件，暂时退出 QuickLook 并停用其他同格式插件再试。

宿主启动错误日志位于 `%LOCALAPPDATA%\QuickLook\Rhino3DQL\viewer.log`。

若渲染进程崩溃，先更新 WebView2 Runtime 和显卡驱动，再关闭预览重试。

如需卸载，请先退出 QuickLook，在其用户插件目录中删除 **QuickLook.Plugin.Rhino3DQL** 文件夹，然后重启 QuickLook。安装版的常见目录是 `%APPDATA%\pooi.moe\QuickLook\QuickLook.Plugin\`。便携版和商店版目录以 QuickLook 的数据位置为准。不要删除其他插件目录。

## 开发与重新构建

仓库根目录已带构建后的网页资源。只改 C# 时无需 Node.js。

在 Windows 上安装 .NET 8 SDK 或兼容 SDK，进入仓库根目录并运行以下命令。

```powershell
powershell -NoProfile -File .\build-plugin.ps1
```

若修改了网页代码，请安装 Node.js 20+ 并重新生成插件及在线演示。

```powershell
powershell -NoProfile -File .\build-plugin.ps1 -RebuildWeb
npm run build:demo
```

脚本会从 NuGet/npm 恢复固定版本的构建依赖，需要联网。**这仅是开发时的要求，安装和使用已打包插件不需要这些开发工具。**

输出在 `dist/`。`lib/QuickLook.Common.dll` 仅供编译，打包时不覆盖用户 QuickLook 自带的 Common DLL。

## 来源与许可

- 集成架构参考 [StepViewer](https://github.com/Mostafa214/QuickLook.Plugin.StepViewer)（MIT）
- [QuickLook 插件接口](https://github.com/QL-Win/QuickLook)（GPL-3.0-or-later）
- 官方几何读取组件 [rhino3dm](https://github.com/mcneel/rhino3dm) 8.35.0（MIT）
- [Three.js](https://github.com/mrdoob/three.js) 0.186.1（MIT）
- Microsoft.Web.WebView2 1.0.2592.51，许可随包附带

本插件原创代码采用 [GPL-3.0-or-later](LICENSE)。第三方组件保持各自许可，详见 [LICENSES](LICENSES)。本插件由社区独立维护，与 McNeel、QuickLook 或微软无官方隶属关系。


[GitHub 发布页](https://github.com/alazycomputer/Rhino3DQL/releases)
