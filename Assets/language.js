// SPDX-License-Identifier: GPL-3.0-or-later
const messages = {
  command: ["Command:", "命令:"],
  commands: ["List preview commands", "列出预览命令"],
  commandHelp: ["Type a command", "输入命令"],
  tools: ["Toolbars","工具栏"],
  standard: ["Standard","标准"], display: ["Display","显示"],
  layout: ["Viewport Layout","视口布局"], visibility: ["Visibility","可见性"],
  render: ["Render Tools","渲染工具"], select: ["Select","选择"],
  left: ["Left","左"], back: ["Back","后"], bottom: ["Bottom","底"],
  properties: ["Properties","属性"], concept: ["Concept","概念"],
  layer: ["Layer","图层"], object: ["Object","对象"],
  fourView: ["4 Viewports","四视图"], singleView: ["Maximize viewport","最大化视口"],
  onlyOn: ["Filter visible items","仅显示可见项"],
  expand: ["Expand all layers","展开所有图层"],collapse: ["Collapse all layers","折叠所有图层"],
  lock: ["Lock selection in preview","锁定预览选择"],unlockAll: ["Unlock all in preview","在预览中全部解锁"],
  closePanel: ["Close panel","关闭面板"], resizePanel: ["Resize panel","调整面板大小"],
  pan: ["Pan","平移"], orbit: ["Rotate view","旋转视图"], pointer: ["Select objects","选择对象"],
  zoomIn: ["Zoom in","放大"], zoomOut: ["Zoom out","缩小"], zoomSelected: ["Zoom selected","缩放至选取对象"],
  hide: ["Hide selected object","隐藏选取对象"],clear: ["Deselect all","取消选择"],
  world: ["World","世界"], layerSelected: ["{0} selected","已选 {0} 项"],
  mouseTip: ["Switch mouse controls · Rhino: right-drag to orbit around world Z, Ctrl+Shift+right-drag to orbit at cursor, Shift + right-drag to pan · Classic: left-drag to rotate, right-drag to pan","切换鼠标操作 · Rhino 右键绕世界 Z 轴旋转，Ctrl+Shift+右键绕光标处旋转，Shift+右键平移 · 经典 左键旋转，右键平移"],
  classic: ["Classic","经典"], readOnly: ["Read-only","只读"], noSelection: ["Select an object to see its properties.","请选择对象以查看其属性。"],
  selectFirst: ["Select a visible, unlocked object first.","请先选择未锁定且可见的对象。"],
  objectBounds: ["Bounding box","包围盒"], projection: ["Projection","投影"],
  showLayer: ["Show layer ","显示图层 "], disabledLayer: ["Hidden by parent layer","父图层已隐藏"],
  viewTitleTip: ["Click for viewport settings · Double-click to toggle 4 Viewports","单击设置视口 · 双击切换四视图"],
  immersive: ["Immersive view","沉浸视图"],
  exitImmersive: ["Exit immersive view","退出沉浸视图"],
  decoderDetails: ["Decoder details","解码详情"],
  noVisible: ["No visible geometry","没有可见几何体"],
  nameHeading: ["Name","名称"],
  onHeading: ["On","开"],
  colorHeading: ["Color","颜色"],
  countHeading: ["Count","数量"],
  typeHeading: ["Type","类型"],
  views: ["Viewport views","视图"],
  projectionLabel: ["Projection","投影方式"],
  subtitle: ["Local model preview","本地模型预览"],
  displayModes: ["Display modes","显示模式"],
  displayMode: ["Display mode","显示模式"],
  rendered: ["Rendered","渲染"],
  materialColors: ["Material colors","材质颜色"],
  shaded: ["Shaded","着色"],
  ghosted: ["Ghosted","半透明"],
  saveImage: ["Save image","保存图像"],
  snippetTip: ["Save current view as an image · Ctrl+Shift+S","保存当前视图为图像 · Ctrl+Shift+S"],
  snippetDestination: ["Saves beside {0}","保存至 {0} 所在文件夹"],
  snippetFormat: ["Format","格式"],
  snippetResolution: ["Resolution","分辨率"],
  jpegQuality: ["JPEG quality","JPEG 质量"],
  snippetSave: ["Save","保存"],
  snippetClose: ["Close","关闭"],
  snippetBusy: ["Saving image…","正在保存图像…"],
  snippetSuccess: ["Saved {0}","已保存 {0}"],
  snippetFailed: ["Couldn’t save the image. {0}","无法保存图像。{0}"],
  snippetTooLarge: ["Choose a smaller resolution or reduce the preview window size.","请选择较低分辨率或缩小预览窗口。"],
  lineWeight: ["Line weight","线宽"],
  sun: ["Sun","太阳"],
  azimuthTip: ["Clockwise from +Y toward +X","从 +Y 轴朝 +X 轴顺时针旋转"],
  azimuth: ["Azimuth","方位角"],
  altitude: ["Altitude","高度角"],
  resetSun: ["Reset direction","重置方向"],
  unlitSun: ["Choose a shaded display mode to see the sun.","切换到着色显示模式以查看光照。"],
  noViews: ["No saved views in this model","模型中没有已保存的视图"],
  setView: ["Set view","设置视图"],
  pen: ["Pen","钢笔"],
  viewports: ["Viewports","视口"],
  namedViews: ["Named views","命名视图"],
  savedViews: ["Saved views","已保存视图"],
  arctic: ["Arctic","北极"],
  original: ["Original","原始"],
  originalTip: ["File materials and object colors","文件材质 / 物体色"],
  clay: ["Clay","灰模"],
  clayTip: ["Uniform clay shading","统一灰模"],
  wire: ["Wireframe","线框"],
  wireTip: ["Wireframe · W","线框 · W"],
  objectColors: ["Object colors","彩色"],
  objectColorsTip: ["Color by object · C","自动为不同对象分配颜色 · C"],
  projectionTip: ["Switch between Parallel and Perspective · O","切换正交 / 透视 · O"],
  perspective: ["Perspective","透视"],
  parallel: ["Parallel","正交"],
  themeTip: ["Switch background","切换背景"],
  light: ["Light","浅色"],
  dark: ["Dark","深色"],
  structure: ["Model structure","模型结构"],
  restore: ["Restore","恢复"],
  restoreTip: ["Restore visibility saved in the file","恢复文件原始显隐"],
  layers: ["Layers","图层"],
  objects: ["Objects","对象"],
  search: ["Search","搜索"],
  searchLabel: ["Find layers or objects","查找图层或对象"],
  modelInfo: ["Model info","模型信息"],
  waiting: ["Waiting for model","等待载入"],
  viewport: ["3D model preview","三维模型预览"],
  panel: ["Panels","面板"],
  panelTip: ["Model structure · T","模型结构 · T"],
  iso: ["Iso","等轴"],
  isoTip: ["Perspective view · 1","透视视图 · 1"],
  front: ["Front","前"],
  frontTip: ["Front view · 2","前视 · 2"],
  right: ["Right","右"],
  rightTip: ["Right view · 3","右视 · 3"],
  top: ["Top","顶"],
  topTip: ["Top view · 4","顶视 · 4"],
  fit: ["Zoom extents","适应"],
  fitTip: ["Fit visible geometry · F","适应可见模型 · F"],
  grid: ["Grid","网格"],
  gridTip: ["Ground grid","地面网格"],
  section: ["Clip","剖切"],
  sectionTip: ["Clipping plane · S","剖切 · S"],
  isolate: ["Isolate","独显"],
  isolateTip: ["Show selected object only · I","仅显示选中对象 · I"],
  showAll: ["Show all","全显"],
  showAllTip: ["Show all objects, including those hidden in the file","显示所有对象，包括原始隐藏对象"],
  axis: ["Clipping axis","剖切轴"],
  position: ["Clipping position","剖切位置"],
  uncapped: ["Uncapped","无封口"],
  loading: ["Loading","加载中"],
  init: ["Starting the local renderer…","正在初始化本地渲染组件…"],
  unavailable: ["Unable to preview this model","无法预览此模型"],
  retry: ["Reload","重新载入"],
  dismiss: ["Dismiss warning","收起提示"],
  initialStatus: ["Rhino3DQL v0.3.1 · Preview","Rhino3DQL v0.3.1 · 测试版"],
  navigation: ["Left drag to orbit · Right drag to pan · Scroll to zoom · Double-click to focus · Space to close","左键旋转 · 右键平移 · 滚轮缩放 · 双击聚焦 · 空格关闭"],
  language: ["Language (changing reloads the preview)","语言（切换后重新载入预览）"],
  system: ["System default","跟随系统"],
  parseError: ["The file could not be read or contains unsupported geometry.","文件解析失败或此文件包含尚不支持的几何类型。"],
  previewFailed: ["Preview failed · Close and reopen to try again","3DM v0.3.1 · 预览失败 · 可关闭后重试"],
  contextLost: ["The graphics device lost its rendering context. Close and reopen the preview.","显卡渲染上下文已丢失。请关闭预览后重试。"],
  modelUnits: [" model units"," 模型单位"],
  showObject: ["Show ","显示 "],
  noMatches: ["No matches","没有匹配的条目"],
  treeWaiting: ["Layers and objects appear when the model loads","载入模型后显示图层和对象"],
  fallbackName: ["Rhino model.3dm","Rhino 模型.3dm"],
  reading: ["Reading model…","读取模型…"],
  readFile: ["Reading 3DM file","读取 3DM 文件"],
  localOnly: ["The file is processed on this device.","文件仅在本机解析，不上传到网络。"],
  stillLoading: ["Still reading the model","模型仍在解析"],
  largeModels: ["Large files, complex blocks, and dense SubD objects can take longer. Close the preview to cancel.","大文件、复杂块或高密度 SubD 需要更多时间。可关闭预览取消。"],
  readHost: ["Reading model from QuickLook","从 QuickLook 读取模型"],
  badHeader: ["This file has an invalid Rhino 3DM header.","此文件没有有效的 Rhino 3DM 文件头。"],
  parseMeshes: ["Reading geometry and display meshes","解析模型与显示网格"],
  meshWarning: ["Some surfaces or solids may lack saved display meshes. In Rhino, open a Shaded viewport and save with Save small turned off.","部分曲面或实体没有保存显示网格。请在 Rhino 中切到着色视图，执行 Save，再取消“仅保存几何体 / Save small”。"],
  noGeometry: ["No displayable geometry was found. If the model contains surfaces or solids, open a Shaded viewport in Rhino and save with Save small turned off. Empty documents and unsupported objects can also produce this result.","没有读取到可显示的几何体。\n若模型包含曲面或实体，请在 Rhino 中切换到着色视图，保存文件时取消“仅保存几何体 / Save small”，再试一次。\n空文档、无显示网格或不支持的对象也会出现此提示。"],
  allHidden: ["All objects are hidden in the file. Choose Show all to see them.","模型中的对象初始均不可见。可点击“全显”查看。"],
  denseMesh: ["This model has a dense mesh. Navigation speed depends on your graphics hardware.","模型网格较密，交互速度取决于显卡性能。"],
  decoderFailed: ["Unable to load the local 3DM decoder. Reinstall the full plugin and check that rhino3dm.js and rhino3dm.wasm are available in Assets/rhino.","本地 3DM 解码组件读取失败。请确认已完整安装 v0.3.1，Assets/rhino 中的 rhino3dm.js 和 rhino3dm.wasm 未被拦截或删除。"],
  transferFailed: ["Model transfer failed. Reinstall the full plugin and restart QuickLook.","模型文件传输失败。请安装完整的 v0.3.1 插件并重启 QuickLook。"],
  waitForHost: ["Waiting for QuickLook","等待 QuickLook 载入模型"],
  openInExplorer: ["Select a .3dm file in File Explorer and press Space.","请安装插件后，在资源管理器中选中 .3dm 文件并按空格。"],
  timeout: ["QuickLook timed out while reading the file. Reload and check that the file is available locally.","宿主传输模型超时。请重新载入；若仍失败，请确认文件已下载到本机。"],
  badTransfer: ["Invalid transfer parameters or file larger than 512 MiB. Check the file and plugin installation.","模型传输参数无效，或文件超过 512 MB。请安装完整的 v0.3.1 插件后再试。"],
  hostFailed: ["QuickLook could not read the selected file.","宿主无法读取所选模型文件。"],
  transferOrder: ["The file size or chunk order changed. Reload the preview.","模型文件大小或传输顺序发生变化，请重新载入。"],
  badChunk: ["Invalid model chunk. Reload the preview.","模型分块内容无效，请重新载入。"],
  badLength: ["The model data length is inconsistent. Reload the preview.","模型数据长度不一致，请重新载入。"],
  incomplete: ["Model transfer was incomplete. Reload the preview.","模型传输尚未完整结束，请重新载入。"],
  selection: ["{0} · {1} · Bounds {2}","{0} · {1} · 包围盒 {2}"],
  layerCount: ["Layers: {0}","{0} 个图层"],
  objectCount: ["Previewable objects: {0}","{0} 个可预览对象"],
  transferProgress: ["{0} / {1} MiB · Local transfer","{0} / {1} MiB · 本机分块传输"],
  readFailed: ["Unable to read the file (HTTP {0}). Check that it is still available locally.","无法读取模型文件（{0}）。请确认文件仍在原位置且已下载到本机。"],
  parseProgress: ["{0} MiB · Reading layers, objects, and materials…","{0} MiB · 正在读取图层、对象和材质…"],
  layerName: ["Layer {0}","图层 {0}"],
  summary: ["Objects: {0} · Layers: {1}","{0} 个可预览对象 · {1} 个图层"],
  triangles: ["Mesh triangles: {0}","网格三角面 {0}"],
  bounds: ["Visible bounds: {0}","可见包围盒 {0}"],
  status: ["Objects: {0} · Triangles: {1} · Read-only preview","{0} 对象 · {1} 三角面 · 只读预览"],
  graphicsError: ["Unable to start 3D rendering. {0}\nCheck your WebView2 runtime and graphics driver.","三维渲染初始化失败：{0}\n请更新 WebView2 Runtime 和显卡驱动。"],
  brand: ["Rhino3DQL v0.3.1 · Offline preview","Rhino3DQL v0.3.1 · 离线预览"],
};

const query = new URLSearchParams(location.search);
const host = window.chrome?.webview;
const storageKey = 'Rhino3DQL.language';

function readPreference() {
  if (host) return query.get('language') || 'auto';
  try { return localStorage.getItem(storageKey) || 'auto'; }
  catch { return 'auto'; }
}

const preference = readPreference();
const systemLanguage = (host && query.get('system')) || navigator.language;
export const locale = preference === 'auto'
  ? (/^zh(?:-|$)/i.test(systemLanguage) ? 'zh-CN' : 'en')
  : (preference === 'zh-CN' ? 'zh-CN' : 'en');

export function t(key, ...values) {
  return messages[key][locale === 'zh-CN' ? 1 : 0].replace(/\{(\d+)\}/g, (_, index) => values[index]);
}

export function initializeLanguagePicker() {
  document.documentElement.lang = locale;
  for (const attribute of ['textContent', 'title', 'aria-label', 'placeholder']) {
    const key = attribute === 'textContent' ? 'data-i18n' : 'data-i18n-' + attribute;
    for (const element of document.querySelectorAll('[' + key + ']')) {
      const value = t(element.getAttribute(key));
      if (attribute === 'textContent') element.textContent = value;
      else element.setAttribute(attribute, value);
    }
  }
  const picker = document.getElementById('language');
  picker.value = preference;
  picker.onchange = () => {
    if (host) {
      host.postMessage({ type: 'setLanguage', language: picker.value });
    } else {
      try { localStorage.setItem(storageKey, picker.value); }
      catch { picker.value = preference; return; }
      location.reload();
    }
  };
}
