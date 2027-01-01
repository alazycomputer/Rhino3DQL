/*! Rhino3DQL | GPL-3.0-or-later | Notices: ../media/Threejs-MIT.txt and ../media/meshoptimizer-LICENSE.txt, rhino/LICENSE.txt */
var rg={command:["Command:","\u547D\u4EE4:"],commands:["List preview commands","\u5217\u51FA\u9884\u89C8\u547D\u4EE4"],commandHelp:["Type a command","\u8F93\u5165\u547D\u4EE4"],tools:["Toolbars","\u5DE5\u5177\u680F"],standard:["Standard","\u6807\u51C6"],display:["Display","\u663E\u793A"],layout:["Viewport Layout","\u89C6\u53E3\u5E03\u5C40"],visibility:["Visibility","\u53EF\u89C1\u6027"],render:["Render Tools","\u6E32\u67D3\u5DE5\u5177"],select:["Select","\u9009\u62E9"],left:["Left","\u5DE6"],back:["Back","\u540E"],bottom:["Bottom","\u5E95"],properties:["Properties","\u5C5E\u6027"],concept:["Concept","\u6982\u5FF5"],layer:["Layer","\u56FE\u5C42"],object:["Object","\u5BF9\u8C61"],fourView:["4 Viewports","\u56DB\u89C6\u56FE"],singleView:["Maximize viewport","\u6700\u5927\u5316\u89C6\u53E3"],onlyOn:["Filter visible items","\u4EC5\u663E\u793A\u53EF\u89C1\u9879"],expand:["Expand all layers","\u5C55\u5F00\u6240\u6709\u56FE\u5C42"],collapse:["Collapse all layers","\u6298\u53E0\u6240\u6709\u56FE\u5C42"],lock:["Lock selection in preview","\u9501\u5B9A\u9884\u89C8\u9009\u62E9"],unlockAll:["Unlock all in preview","\u5728\u9884\u89C8\u4E2D\u5168\u90E8\u89E3\u9501"],closePanel:["Close panel","\u5173\u95ED\u9762\u677F"],resizePanel:["Resize panel","\u8C03\u6574\u9762\u677F\u5927\u5C0F"],pan:["Pan","\u5E73\u79FB"],orbit:["Rotate view","\u65CB\u8F6C\u89C6\u56FE"],pointer:["Select objects","\u9009\u62E9\u5BF9\u8C61"],zoomIn:["Zoom in","\u653E\u5927"],zoomOut:["Zoom out","\u7F29\u5C0F"],zoomSelected:["Zoom selected","\u7F29\u653E\u81F3\u9009\u53D6\u5BF9\u8C61"],hide:["Hide selected object","\u9690\u85CF\u9009\u53D6\u5BF9\u8C61"],clear:["Deselect all","\u53D6\u6D88\u9009\u62E9"],world:["World","\u4E16\u754C"],layerSelected:["{0} selected","\u5DF2\u9009 {0} \u9879"],mouseTip:["Switch mouse controls \xB7 Rhino: right-drag to orbit around world Z, Ctrl+Shift+right-drag to orbit at cursor, Shift + right-drag to pan \xB7 Classic: left-drag to rotate, right-drag to pan","\u5207\u6362\u9F20\u6807\u64CD\u4F5C \xB7 Rhino \u53F3\u952E\u7ED5\u4E16\u754C Z \u8F74\u65CB\u8F6C\uFF0CCtrl+Shift+\u53F3\u952E\u7ED5\u5149\u6807\u5904\u65CB\u8F6C\uFF0CShift+\u53F3\u952E\u5E73\u79FB \xB7 \u7ECF\u5178 \u5DE6\u952E\u65CB\u8F6C\uFF0C\u53F3\u952E\u5E73\u79FB"],classic:["Classic","\u7ECF\u5178"],readOnly:["Read-only","\u53EA\u8BFB"],noSelection:["Select an object to see its properties.","\u8BF7\u9009\u62E9\u5BF9\u8C61\u4EE5\u67E5\u770B\u5176\u5C5E\u6027\u3002"],selectFirst:["Select a visible, unlocked object first.","\u8BF7\u5148\u9009\u62E9\u672A\u9501\u5B9A\u4E14\u53EF\u89C1\u7684\u5BF9\u8C61\u3002"],objectBounds:["Bounding box","\u5305\u56F4\u76D2"],projection:["Projection","\u6295\u5F71"],showLayer:["Show layer ","\u663E\u793A\u56FE\u5C42 "],disabledLayer:["Hidden by parent layer","\u7236\u56FE\u5C42\u5DF2\u9690\u85CF"],viewTitleTip:["Click for viewport settings \xB7 Double-click to toggle 4 Viewports","\u5355\u51FB\u8BBE\u7F6E\u89C6\u53E3 \xB7 \u53CC\u51FB\u5207\u6362\u56DB\u89C6\u56FE"],immersive:["Immersive view","\u6C89\u6D78\u89C6\u56FE"],exitImmersive:["Exit immersive view","\u9000\u51FA\u6C89\u6D78\u89C6\u56FE"],decoderDetails:["Decoder details","\u89E3\u7801\u8BE6\u60C5"],noVisible:["No visible geometry","\u6CA1\u6709\u53EF\u89C1\u51E0\u4F55\u4F53"],nameHeading:["Name","\u540D\u79F0"],onHeading:["On","\u5F00"],colorHeading:["Color","\u989C\u8272"],countHeading:["Count","\u6570\u91CF"],typeHeading:["Type","\u7C7B\u578B"],views:["Viewport views","\u89C6\u56FE"],projectionLabel:["Projection","\u6295\u5F71\u65B9\u5F0F"],subtitle:["Local model preview","\u672C\u5730\u6A21\u578B\u9884\u89C8"],displayModes:["Display modes","\u663E\u793A\u6A21\u5F0F"],displayMode:["Display mode","\u663E\u793A\u6A21\u5F0F"],rendered:["Rendered","\u6E32\u67D3"],materialColors:["Material colors","\u6750\u8D28\u989C\u8272"],shaded:["Shaded","\u7740\u8272"],ghosted:["Ghosted","\u534A\u900F\u660E"],saveImage:["Save image","\u4FDD\u5B58\u56FE\u50CF"],snippetTip:["Save current view as an image \xB7 Ctrl+Shift+S","\u4FDD\u5B58\u5F53\u524D\u89C6\u56FE\u4E3A\u56FE\u50CF \xB7 Ctrl+Shift+S"],snippetDestination:["Saves beside {0}","\u4FDD\u5B58\u81F3 {0} \u6240\u5728\u6587\u4EF6\u5939"],snippetFormat:["Format","\u683C\u5F0F"],snippetResolution:["Resolution","\u5206\u8FA8\u7387"],jpegQuality:["JPEG quality","JPEG \u8D28\u91CF"],snippetSave:["Save","\u4FDD\u5B58"],snippetClose:["Close","\u5173\u95ED"],snippetBusy:["Saving image\u2026","\u6B63\u5728\u4FDD\u5B58\u56FE\u50CF\u2026"],snippetSuccess:["Saved {0}","\u5DF2\u4FDD\u5B58 {0}"],snippetFailed:["Couldn\u2019t save the image. {0}","\u65E0\u6CD5\u4FDD\u5B58\u56FE\u50CF\u3002{0}"],snippetTooLarge:["Choose a smaller resolution or reduce the preview window size.","\u8BF7\u9009\u62E9\u8F83\u4F4E\u5206\u8FA8\u7387\u6216\u7F29\u5C0F\u9884\u89C8\u7A97\u53E3\u3002"],lineWeight:["Line weight","\u7EBF\u5BBD"],sun:["Sun","\u592A\u9633"],azimuthTip:["Clockwise from +Y toward +X","\u4ECE +Y \u8F74\u671D +X \u8F74\u987A\u65F6\u9488\u65CB\u8F6C"],azimuth:["Azimuth","\u65B9\u4F4D\u89D2"],altitude:["Altitude","\u9AD8\u5EA6\u89D2"],resetSun:["Reset direction","\u91CD\u7F6E\u65B9\u5411"],unlitSun:["Choose a shaded display mode to see the sun.","\u5207\u6362\u5230\u7740\u8272\u663E\u793A\u6A21\u5F0F\u4EE5\u67E5\u770B\u5149\u7167\u3002"],noViews:["No saved views in this model","\u6A21\u578B\u4E2D\u6CA1\u6709\u5DF2\u4FDD\u5B58\u7684\u89C6\u56FE"],setView:["Set view","\u8BBE\u7F6E\u89C6\u56FE"],pen:["Pen","\u94A2\u7B14"],viewports:["Viewports","\u89C6\u53E3"],namedViews:["Named views","\u547D\u540D\u89C6\u56FE"],savedViews:["Saved views","\u5DF2\u4FDD\u5B58\u89C6\u56FE"],arctic:["Arctic","\u5317\u6781"],original:["Original","\u539F\u59CB"],originalTip:["File materials and object colors","\u6587\u4EF6\u6750\u8D28 / \u7269\u4F53\u8272"],clay:["Clay","\u7070\u6A21"],clayTip:["Uniform clay shading","\u7EDF\u4E00\u7070\u6A21"],wire:["Wireframe","\u7EBF\u6846"],wireTip:["Wireframe \xB7 W","\u7EBF\u6846 \xB7 W"],objectColors:["Object colors","\u5F69\u8272"],objectColorsTip:["Color by object \xB7 C","\u81EA\u52A8\u4E3A\u4E0D\u540C\u5BF9\u8C61\u5206\u914D\u989C\u8272 \xB7 C"],projectionTip:["Switch between Parallel and Perspective \xB7 O","\u5207\u6362\u6B63\u4EA4 / \u900F\u89C6 \xB7 O"],perspective:["Perspective","\u900F\u89C6"],parallel:["Parallel","\u6B63\u4EA4"],themeTip:["Switch background","\u5207\u6362\u80CC\u666F"],light:["Light","\u6D45\u8272"],dark:["Dark","\u6DF1\u8272"],structure:["Model structure","\u6A21\u578B\u7ED3\u6784"],restore:["Restore","\u6062\u590D"],restoreTip:["Restore visibility saved in the file","\u6062\u590D\u6587\u4EF6\u539F\u59CB\u663E\u9690"],layers:["Layers","\u56FE\u5C42"],objects:["Objects","\u5BF9\u8C61"],search:["Search","\u641C\u7D22"],searchLabel:["Find layers or objects","\u67E5\u627E\u56FE\u5C42\u6216\u5BF9\u8C61"],modelInfo:["Model info","\u6A21\u578B\u4FE1\u606F"],waiting:["Waiting for model","\u7B49\u5F85\u8F7D\u5165"],viewport:["3D model preview","\u4E09\u7EF4\u6A21\u578B\u9884\u89C8"],panel:["Panels","\u9762\u677F"],panelTip:["Model structure \xB7 T","\u6A21\u578B\u7ED3\u6784 \xB7 T"],iso:["Iso","\u7B49\u8F74"],isoTip:["Perspective view \xB7 1","\u900F\u89C6\u89C6\u56FE \xB7 1"],front:["Front","\u524D"],frontTip:["Front view \xB7 2","\u524D\u89C6 \xB7 2"],right:["Right","\u53F3"],rightTip:["Right view \xB7 3","\u53F3\u89C6 \xB7 3"],top:["Top","\u9876"],topTip:["Top view \xB7 4","\u9876\u89C6 \xB7 4"],fit:["Zoom extents","\u9002\u5E94"],fitTip:["Fit visible geometry \xB7 F","\u9002\u5E94\u53EF\u89C1\u6A21\u578B \xB7 F"],grid:["Grid","\u7F51\u683C"],gridTip:["Ground grid","\u5730\u9762\u7F51\u683C"],section:["Clip","\u5256\u5207"],sectionTip:["Clipping plane \xB7 S","\u5256\u5207 \xB7 S"],isolate:["Isolate","\u72EC\u663E"],isolateTip:["Show selected object only \xB7 I","\u4EC5\u663E\u793A\u9009\u4E2D\u5BF9\u8C61 \xB7 I"],showAll:["Show all","\u5168\u663E"],showAllTip:["Show all objects, including those hidden in the file","\u663E\u793A\u6240\u6709\u5BF9\u8C61\uFF0C\u5305\u62EC\u539F\u59CB\u9690\u85CF\u5BF9\u8C61"],axis:["Clipping axis","\u5256\u5207\u8F74"],position:["Clipping position","\u5256\u5207\u4F4D\u7F6E"],uncapped:["Uncapped","\u65E0\u5C01\u53E3"],loading:["Loading","\u52A0\u8F7D\u4E2D"],init:["Starting the local renderer\u2026","\u6B63\u5728\u521D\u59CB\u5316\u672C\u5730\u6E32\u67D3\u7EC4\u4EF6\u2026"],unavailable:["Unable to preview this model","\u65E0\u6CD5\u9884\u89C8\u6B64\u6A21\u578B"],retry:["Reload","\u91CD\u65B0\u8F7D\u5165"],dismiss:["Dismiss warning","\u6536\u8D77\u63D0\u793A"],initialStatus:["Rhino3DQL v0.3.1 \xB7 Preview","Rhino3DQL v0.3.1 \xB7 \u6D4B\u8BD5\u7248"],navigation:["Left drag to orbit \xB7 Right drag to pan \xB7 Scroll to zoom \xB7 Double-click to focus \xB7 Space to close","\u5DE6\u952E\u65CB\u8F6C \xB7 \u53F3\u952E\u5E73\u79FB \xB7 \u6EDA\u8F6E\u7F29\u653E \xB7 \u53CC\u51FB\u805A\u7126 \xB7 \u7A7A\u683C\u5173\u95ED"],language:["Language (changing reloads the preview)","\u8BED\u8A00\uFF08\u5207\u6362\u540E\u91CD\u65B0\u8F7D\u5165\u9884\u89C8\uFF09"],system:["System default","\u8DDF\u968F\u7CFB\u7EDF"],parseError:["The file could not be read or contains unsupported geometry.","\u6587\u4EF6\u89E3\u6790\u5931\u8D25\u6216\u6B64\u6587\u4EF6\u5305\u542B\u5C1A\u4E0D\u652F\u6301\u7684\u51E0\u4F55\u7C7B\u578B\u3002"],previewFailed:["Preview failed \xB7 Close and reopen to try again","3DM v0.3.1 \xB7 \u9884\u89C8\u5931\u8D25 \xB7 \u53EF\u5173\u95ED\u540E\u91CD\u8BD5"],contextLost:["The graphics device lost its rendering context. Close and reopen the preview.","\u663E\u5361\u6E32\u67D3\u4E0A\u4E0B\u6587\u5DF2\u4E22\u5931\u3002\u8BF7\u5173\u95ED\u9884\u89C8\u540E\u91CD\u8BD5\u3002"],modelUnits:[" model units"," \u6A21\u578B\u5355\u4F4D"],showObject:["Show ","\u663E\u793A "],noMatches:["No matches","\u6CA1\u6709\u5339\u914D\u7684\u6761\u76EE"],treeWaiting:["Layers and objects appear when the model loads","\u8F7D\u5165\u6A21\u578B\u540E\u663E\u793A\u56FE\u5C42\u548C\u5BF9\u8C61"],fallbackName:["Rhino model.3dm","Rhino \u6A21\u578B.3dm"],reading:["Reading model\u2026","\u8BFB\u53D6\u6A21\u578B\u2026"],readFile:["Reading 3DM file","\u8BFB\u53D6 3DM \u6587\u4EF6"],localOnly:["The file is processed on this device.","\u6587\u4EF6\u4EC5\u5728\u672C\u673A\u89E3\u6790\uFF0C\u4E0D\u4E0A\u4F20\u5230\u7F51\u7EDC\u3002"],stillLoading:["Still reading the model","\u6A21\u578B\u4ECD\u5728\u89E3\u6790"],largeModels:["Large files, complex blocks, and dense SubD objects can take longer. Close the preview to cancel.","\u5927\u6587\u4EF6\u3001\u590D\u6742\u5757\u6216\u9AD8\u5BC6\u5EA6 SubD \u9700\u8981\u66F4\u591A\u65F6\u95F4\u3002\u53EF\u5173\u95ED\u9884\u89C8\u53D6\u6D88\u3002"],readHost:["Reading model from QuickLook","\u4ECE QuickLook \u8BFB\u53D6\u6A21\u578B"],badHeader:["This file has an invalid Rhino 3DM header.","\u6B64\u6587\u4EF6\u6CA1\u6709\u6709\u6548\u7684 Rhino 3DM \u6587\u4EF6\u5934\u3002"],parseMeshes:["Reading geometry and display meshes","\u89E3\u6790\u6A21\u578B\u4E0E\u663E\u793A\u7F51\u683C"],meshWarning:["Some surfaces or solids may lack saved display meshes. In Rhino, open a Shaded viewport and save with Save small turned off.","\u90E8\u5206\u66F2\u9762\u6216\u5B9E\u4F53\u6CA1\u6709\u4FDD\u5B58\u663E\u793A\u7F51\u683C\u3002\u8BF7\u5728 Rhino \u4E2D\u5207\u5230\u7740\u8272\u89C6\u56FE\uFF0C\u6267\u884C Save\uFF0C\u518D\u53D6\u6D88\u201C\u4EC5\u4FDD\u5B58\u51E0\u4F55\u4F53 / Save small\u201D\u3002"],noGeometry:["No displayable geometry was found. If the model contains surfaces or solids, open a Shaded viewport in Rhino and save with Save small turned off. Empty documents and unsupported objects can also produce this result.",`\u6CA1\u6709\u8BFB\u53D6\u5230\u53EF\u663E\u793A\u7684\u51E0\u4F55\u4F53\u3002
\u82E5\u6A21\u578B\u5305\u542B\u66F2\u9762\u6216\u5B9E\u4F53\uFF0C\u8BF7\u5728 Rhino \u4E2D\u5207\u6362\u5230\u7740\u8272\u89C6\u56FE\uFF0C\u4FDD\u5B58\u6587\u4EF6\u65F6\u53D6\u6D88\u201C\u4EC5\u4FDD\u5B58\u51E0\u4F55\u4F53 / Save small\u201D\uFF0C\u518D\u8BD5\u4E00\u6B21\u3002
\u7A7A\u6587\u6863\u3001\u65E0\u663E\u793A\u7F51\u683C\u6216\u4E0D\u652F\u6301\u7684\u5BF9\u8C61\u4E5F\u4F1A\u51FA\u73B0\u6B64\u63D0\u793A\u3002`],allHidden:["All objects are hidden in the file. Choose Show all to see them.","\u6A21\u578B\u4E2D\u7684\u5BF9\u8C61\u521D\u59CB\u5747\u4E0D\u53EF\u89C1\u3002\u53EF\u70B9\u51FB\u201C\u5168\u663E\u201D\u67E5\u770B\u3002"],denseMesh:["This model has a dense mesh. Navigation speed depends on your graphics hardware.","\u6A21\u578B\u7F51\u683C\u8F83\u5BC6\uFF0C\u4EA4\u4E92\u901F\u5EA6\u53D6\u51B3\u4E8E\u663E\u5361\u6027\u80FD\u3002"],decoderFailed:["Unable to load the local 3DM decoder. Reinstall the full plugin and check that rhino3dm.js and rhino3dm.wasm are available in Assets/rhino.","\u672C\u5730 3DM \u89E3\u7801\u7EC4\u4EF6\u8BFB\u53D6\u5931\u8D25\u3002\u8BF7\u786E\u8BA4\u5DF2\u5B8C\u6574\u5B89\u88C5 v0.3.1\uFF0CAssets/rhino \u4E2D\u7684 rhino3dm.js \u548C rhino3dm.wasm \u672A\u88AB\u62E6\u622A\u6216\u5220\u9664\u3002"],transferFailed:["Model transfer failed. Reinstall the full plugin and restart QuickLook.","\u6A21\u578B\u6587\u4EF6\u4F20\u8F93\u5931\u8D25\u3002\u8BF7\u5B89\u88C5\u5B8C\u6574\u7684 v0.3.1 \u63D2\u4EF6\u5E76\u91CD\u542F QuickLook\u3002"],waitForHost:["Waiting for QuickLook","\u7B49\u5F85 QuickLook \u8F7D\u5165\u6A21\u578B"],openInExplorer:["Select a .3dm file in File Explorer and press Space.","\u8BF7\u5B89\u88C5\u63D2\u4EF6\u540E\uFF0C\u5728\u8D44\u6E90\u7BA1\u7406\u5668\u4E2D\u9009\u4E2D .3dm \u6587\u4EF6\u5E76\u6309\u7A7A\u683C\u3002"],timeout:["QuickLook timed out while reading the file. Reload and check that the file is available locally.","\u5BBF\u4E3B\u4F20\u8F93\u6A21\u578B\u8D85\u65F6\u3002\u8BF7\u91CD\u65B0\u8F7D\u5165\uFF1B\u82E5\u4ECD\u5931\u8D25\uFF0C\u8BF7\u786E\u8BA4\u6587\u4EF6\u5DF2\u4E0B\u8F7D\u5230\u672C\u673A\u3002"],badTransfer:["Invalid transfer parameters or file larger than 512 MiB. Check the file and plugin installation.","\u6A21\u578B\u4F20\u8F93\u53C2\u6570\u65E0\u6548\uFF0C\u6216\u6587\u4EF6\u8D85\u8FC7 512 MB\u3002\u8BF7\u5B89\u88C5\u5B8C\u6574\u7684 v0.3.1 \u63D2\u4EF6\u540E\u518D\u8BD5\u3002"],hostFailed:["QuickLook could not read the selected file.","\u5BBF\u4E3B\u65E0\u6CD5\u8BFB\u53D6\u6240\u9009\u6A21\u578B\u6587\u4EF6\u3002"],transferOrder:["The file size or chunk order changed. Reload the preview.","\u6A21\u578B\u6587\u4EF6\u5927\u5C0F\u6216\u4F20\u8F93\u987A\u5E8F\u53D1\u751F\u53D8\u5316\uFF0C\u8BF7\u91CD\u65B0\u8F7D\u5165\u3002"],badChunk:["Invalid model chunk. Reload the preview.","\u6A21\u578B\u5206\u5757\u5185\u5BB9\u65E0\u6548\uFF0C\u8BF7\u91CD\u65B0\u8F7D\u5165\u3002"],badLength:["The model data length is inconsistent. Reload the preview.","\u6A21\u578B\u6570\u636E\u957F\u5EA6\u4E0D\u4E00\u81F4\uFF0C\u8BF7\u91CD\u65B0\u8F7D\u5165\u3002"],incomplete:["Model transfer was incomplete. Reload the preview.","\u6A21\u578B\u4F20\u8F93\u5C1A\u672A\u5B8C\u6574\u7ED3\u675F\uFF0C\u8BF7\u91CD\u65B0\u8F7D\u5165\u3002"],selection:["{0} \xB7 {1} \xB7 Bounds {2}","{0} \xB7 {1} \xB7 \u5305\u56F4\u76D2 {2}"],layerCount:["Layers: {0}","{0} \u4E2A\u56FE\u5C42"],objectCount:["Previewable objects: {0}","{0} \u4E2A\u53EF\u9884\u89C8\u5BF9\u8C61"],transferProgress:["{0} / {1} MiB \xB7 Local transfer","{0} / {1} MiB \xB7 \u672C\u673A\u5206\u5757\u4F20\u8F93"],readFailed:["Unable to read the file (HTTP {0}). Check that it is still available locally.","\u65E0\u6CD5\u8BFB\u53D6\u6A21\u578B\u6587\u4EF6\uFF08{0}\uFF09\u3002\u8BF7\u786E\u8BA4\u6587\u4EF6\u4ECD\u5728\u539F\u4F4D\u7F6E\u4E14\u5DF2\u4E0B\u8F7D\u5230\u672C\u673A\u3002"],parseProgress:["{0} MiB \xB7 Reading layers, objects, and materials\u2026","{0} MiB \xB7 \u6B63\u5728\u8BFB\u53D6\u56FE\u5C42\u3001\u5BF9\u8C61\u548C\u6750\u8D28\u2026"],layerName:["Layer {0}","\u56FE\u5C42 {0}"],summary:["Objects: {0} \xB7 Layers: {1}","{0} \u4E2A\u53EF\u9884\u89C8\u5BF9\u8C61 \xB7 {1} \u4E2A\u56FE\u5C42"],triangles:["Mesh triangles: {0}","\u7F51\u683C\u4E09\u89D2\u9762 {0}"],bounds:["Visible bounds: {0}","\u53EF\u89C1\u5305\u56F4\u76D2 {0}"],status:["Objects: {0} \xB7 Triangles: {1} \xB7 Read-only preview","{0} \u5BF9\u8C61 \xB7 {1} \u4E09\u89D2\u9762 \xB7 \u53EA\u8BFB\u9884\u89C8"],graphicsError:[`Unable to start 3D rendering. {0}
Check your WebView2 runtime and graphics driver.`,`\u4E09\u7EF4\u6E32\u67D3\u521D\u59CB\u5316\u5931\u8D25\uFF1A{0}
\u8BF7\u66F4\u65B0 WebView2 Runtime \u548C\u663E\u5361\u9A71\u52A8\u3002`],brand:["Rhino3DQL v0.3.1 \xB7 Offline preview","Rhino3DQL v0.3.1 \xB7 \u79BB\u7EBF\u9884\u89C8"]},tf=new URLSearchParams(location.search),tl=window.chrome?.webview,nf="Rhino3DQL.language";function ag(){if(tl)return tf.get("language")||"auto";try{return localStorage.getItem(nf)||"auto"}catch{return"auto"}}var nl=ag(),og=tl&&tf.get("system")||navigator.language,yi=nl==="auto"?/^zh(?:-|$)/i.test(og)?"zh-CN":"en":nl==="zh-CN"?"zh-CN":"en";function Me(i,...e){return rg[i][yi==="zh-CN"?1:0].replace(/\{(\d+)\}/g,(t,n)=>e[n])}function sf(){document.documentElement.lang=yi;for(let e of["textContent","title","aria-label","placeholder"]){let t=e==="textContent"?"data-i18n":"data-i18n-"+e;for(let n of document.querySelectorAll("["+t+"]")){let s=Me(n.getAttribute(t));e==="textContent"?n.textContent=s:n.setAttribute(e,s)}}let i=document.getElementById("language");i.value=nl,i.onchange=()=>{if(tl)tl.postMessage({type:"setLanguage",language:i.value});else{try{localStorage.setItem(nf,i.value)}catch{i.value=nl;return}location.reload()}}}var An={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},zn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},qf=0,lu=1,Xf=2;var Ks=1,Kf=2,Xr=3,Ii=0,gn=1,bn=2,Li=0,Kr=1,cu=2,hu=3,uu=4,Yf=5;var Ys=100,Jf=101,Zf=102,$f=103,Qf=104,ep=200,tp=201,np=202,ip=203,du=204,fu=205,sp=206,rp=207,ap=208,op=209,lp=210,cp=211,hp=212,up=213,dp=214,Nl=0,Ul=1,Bl=2,Dr=3,Ol=4,kl=5,zl=6,Hl=7,lo=0,fp=1,pp=2,gi=0,co=1,pu=2,mu=3,gu=4,bu=5,xu=6,Yr=7,Yh="attached",mp="detached",vu=300,Ts=301,Js=302,Jr=303,oc=304,ho=306,di=1e3,Zt=1001,Fr=1002,kt=1003,lc=1004;var Zs=1005;var Ct=1006,Zr=1007;var ei=1008;var Hn=1009,_u=1010,yu=1011,$r=1012,cc=1013,Dn=1014,xn=1015,vn=1016,hc=1017,uc=1018,Qr=1020,Su=35902,Mu=35899,wu=1021,Eu=1022,jt=1023,wi=1026,As=1027,ls=1028,dc=1029,Vn=1030,fc=1031;var pc=1033,uo=33776,fo=33777,po=33778,mo=33779,mc=35840,gc=35841,bc=35842,xc=35843,vc=36196,_c=37492,yc=37496,Sc=37488,Mc=37489,go=37490,wc=37491,Ec=37808,Tc=37809,Ac=37810,Rc=37811,Cc=37812,Pc=37813,Ic=37814,Lc=37815,Dc=37816,Fc=37817,Nc=37818,Uc=37819,Bc=37820,Oc=37821,kc=36492,zc=36494,Hc=36495,Vc=36283,Gc=36284,bo=36285,Wc=36286;var ks=2300,zs=2301,Ll=2302,Jh=2303,Zh=2400,$h=2401,Qh=2402,gp=2500;var Tu=0,xo=1,ea=2,bp=3200;var $s=0,xp=1,cs="",Nt="srgb",zt="srgb-linear",Ua="linear",Tt="srgb";var Dl=7680;var vp=519,_p=512,yp=513,Sp=514,jc=515,Mp=516,wp=517,qc=518,Ep=519,Au=35044;var Ru="300 es",hi=2e3,Nr=2001;function lg(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var cg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function il(i,e){return new cg[i](e)}function hg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ur(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Tp(){let i=Ur("canvas");return i.style.display="block",i}var rf={},Br=null;function Ba(...i){let e="THREE."+i.shift();Br?Br("log",e,...i):console.log(e,...i)}function Ap(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Xe(...i){i=Ap(i);let e="THREE."+i.shift();if(Br)Br("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Je(...i){i=Ap(i);let e="THREE."+i.shift();if(Br)Br("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Os(...i){let e=i.join(" ");e in rf||(rf[e]=!0,Xe(...i))}function Rp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Cp={[Nl]:Ul,[Bl]:zl,[Ol]:Hl,[Dr]:kl,[Ul]:Nl,[zl]:Bl,[Hl]:Ol,[kl]:Dr},fi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],af=1234567,Fa=Math.PI/180,Hs=180/Math.PI;function ui(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]+"-"+Sn[e&255]+Sn[e>>8&255]+"-"+Sn[e>>16&15|64]+Sn[e>>24&255]+"-"+Sn[t&63|128]+Sn[t>>8&255]+"-"+Sn[t>>16&255]+Sn[t>>24&255]+Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]).toLowerCase()}function at(i,e,t){return Math.max(e,Math.min(t,i))}function Cu(i,e){return(i%e+e)%e}function ug(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function dg(i,e,t){return i!==e?(t-i)/(e-i):0}function Na(i,e,t){return(1-t)*i+t*e}function fg(i,e,t,n){return Na(i,e,1-Math.exp(-t*n))}function pg(i,e=1){return e-Math.abs(Cu(i,e*2)-e)}function mg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function gg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function bg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function xg(i,e){return i+Math.random()*(e-i)}function vg(i){return i*(.5-Math.random())}function _g(i){i!==void 0&&(af=i);let e=af+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function yg(i){return i*Fa}function Sg(i){return i*Hs}function Mg(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function wg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Eg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Tg(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*f,o*h,o*c);break;default:Xe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ci(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Rt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Rn={DEG2RAD:Fa,RAD2DEG:Hs,generateUUID:ui,clamp:at,euclideanModulo:Cu,mapLinear:ug,inverseLerp:dg,lerp:Na,damp:fg,pingpong:pg,smoothstep:mg,smootherstep:gg,randInt:bg,randFloat:xg,randFloatSpread:vg,seededRandom:_g,degToRad:yg,radToDeg:Sg,isPowerOfTwo:Mg,ceilPowerOfTwo:wg,floorPowerOfTwo:Eg,setQuaternionFromProperEuler:Tg,normalize:Rt,denormalize:ci},Fu=class Fu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Fu.prototype.isVector2=!0;var ke=Fu,$t=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],g=r[a+2],M=r[a+3];if(u!==M||l!==d||c!==f||h!==g){let b=l*d+c*f+h*g+u*M;b<0&&(d=-d,f=-f,g=-g,M=-M,b=-b);let m=1-o;if(b<.9995){let y=Math.acos(b),v=Math.sin(y);m=Math.sin(m*y)/v,o=Math.sin(o*y)/v,l=l*m+d*o,c=c*m+f*o,h=h*m+g*o,u=u*m+M*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+g*o,u=u*m+M*o;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-o*f,e[t+2]=c*g+h*f+o*d-l*u,e[t+3]=h*g-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:Xe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Nu=class Nu{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(of.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(of.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return wh.copy(this).projectOnVector(e),this.sub(wh)}reflect(e){return this.sub(wh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Nu.prototype.isVector3=!0;var U=Nu,wh=new U,of=new $t,Uu=class Uu{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],M=s[0],b=s[3],m=s[6],y=s[1],v=s[4],S=s[7],T=s[2],A=s[5],P=s[8];return r[0]=a*M+o*y+l*T,r[3]=a*b+o*v+l*A,r[6]=a*m+o*S+l*P,r[1]=c*M+h*y+u*T,r[4]=c*b+h*v+u*A,r[7]=c*m+h*S+u*P,r[2]=d*M+f*y+g*T,r[5]=d*b+f*v+g*A,r[8]=d*m+f*S+g*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=t*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/g;return e[0]=u*M,e[1]=(s*c-h*n)*M,e[2]=(o*n-s*a)*M,e[3]=d*M,e[4]=(h*t-s*l)*M,e[5]=(s*r-o*t)*M,e[6]=f*M,e[7]=(n*l-c*t)*M,e[8]=(a*t-n*r)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Os("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Eh.makeScale(e,t)),this}rotate(e){return Os("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Eh.makeRotation(-e)),this}translate(e,t){return Os("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Eh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Uu.prototype.isMatrix3=!0;var tt=Uu,Eh=new tt,lf=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cf=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ag(){let i={enabled:!0,workingColorSpace:zt,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Tt&&(s.r=Zi(s.r),s.g=Zi(s.g),s.b=Zi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Tt&&(s.r=Lr(s.r),s.g=Lr(s.g),s.b=Lr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===cs?Ua:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Os("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Os("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[zt]:{primaries:e,whitePoint:n,transfer:Ua,toXYZ:lf,fromXYZ:cf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Nt},outputColorSpaceConfig:{drawingBufferColorSpace:Nt}},[Nt]:{primaries:e,whitePoint:n,transfer:Tt,toXYZ:lf,fromXYZ:cf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Nt}}}),i}var ht=Ag();function Zi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Lr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var pr,Vl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{pr===void 0&&(pr=Ur("canvas")),pr.width=e.width,pr.height=e.height;let s=pr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=pr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ur("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Zi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Zi(t[n]/255)*255):t[n]=Zi(t[n]);return{data:t,width:e.width,height:e.height}}else return Xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Rg=0,Or=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Rg++}),this.uuid=ui(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Th(s[a].image)):r.push(Th(s[a]))}else r=Th(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Th(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Vl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Xe("Texture: Unable to serialize Texture."),{})}var Cg=0,Ah=new U,Qt=class i extends fi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Zt,s=Zt,r=Ct,a=ei,o=jt,l=Hn,c=i.DEFAULT_ANISOTROPY,h=cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cg++}),this.uuid=ui(),this.name="",this.source=new Or(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ke(0,0),this.repeat=new ke(1,1),this.center=new ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Ah).x}get height(){return this.source.getSize(Ah).y}get depth(){return this.source.getSize(Ah).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Xe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Xe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==vu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case di:e.x=e.x-Math.floor(e.x);break;case Zt:e.x=e.x<0?0:1;break;case Fr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case di:e.y=e.y-Math.floor(e.y);break;case Zt:e.y=e.y<0?0:1;break;case Fr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=vu;Qt.DEFAULT_ANISOTROPY=1;var Bu=class Bu{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],M=l[2],b=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-M)<.01&&Math.abs(g-b)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+M)<.1&&Math.abs(g+b)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,S=(f+1)/2,T=(m+1)/2,A=(h+d)/4,P=(u+M)/4,E=(g+b)/4;return v>S&&v>T?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=A/n,r=P/n):S>T?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=A/s,r=E/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=P/r,s=E/r),this.set(n,s,r,t),this}let y=Math.sqrt((b-g)*(b-g)+(u-M)*(u-M)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(b-g)/y,this.y=(u-M)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Bu.prototype.isVector4=!0;var It=Bu,Gl=class extends fi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ct,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new It(0,0,e,t),this.scissorTest=!1,this.viewport=new It(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:n.depth},r=new Qt(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ct,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Or(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},hn=class extends Gl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Oa=class extends Qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=kt,this.minFilter=kt,this.wrapR=Zt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wl=class extends Qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=kt,this.minFilter=kt,this.wrapR=Zt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ac=class ac{constructor(e,t,n,s,r,a,o,l,c,h,u,d,f,g,M,b){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,f,g,M,b)}set(e,t,n,s,r,a,o,l,c,h,u,d,f,g,M,b){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=M,m[15]=b,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ac().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/mr.setFromMatrixColumn(e,0).length(),r=1/mr.setFromMatrixColumn(e,1).length(),a=1/mr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,g=o*h,M=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-M*c,t[9]=-o*l,t[2]=M-d*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,g=c*h,M=c*u;t[0]=d+M*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=M+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,g=c*h,M=c*u;t[0]=d-M*o,t[4]=-a*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=M-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,g=o*h,M=o*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+M,t[1]=l*u,t[5]=M*c+d,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,g=o*l,M=o*c;t[0]=l*h,t[4]=M-d*u,t[8]=g*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-M*u}else if(e.order==="XZY"){let d=a*l,f=a*c,g=o*l,M=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+M,t[5]=a*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*h,t[10]=M*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Pg,e,Ig)}lookAt(e,t,n){let s=this.elements;return jn.subVectors(e,t),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),ms.crossVectors(n,jn),ms.lengthSq()===0&&(Math.abs(n.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),ms.crossVectors(n,jn)),ms.normalize(),sl.crossVectors(jn,ms),s[0]=ms.x,s[4]=sl.x,s[8]=jn.x,s[1]=ms.y,s[5]=sl.y,s[9]=jn.y,s[2]=ms.z,s[6]=sl.z,s[10]=jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],M=n[6],b=n[10],m=n[14],y=n[3],v=n[7],S=n[11],T=n[15],A=s[0],P=s[4],E=s[8],I=s[12],N=s[1],B=s[5],J=s[9],Y=s[13],V=s[2],$=s[6],re=s[10],ae=s[14],k=s[3],O=s[7],Z=s[11],ee=s[15];return r[0]=a*A+o*N+l*V+c*k,r[4]=a*P+o*B+l*$+c*O,r[8]=a*E+o*J+l*re+c*Z,r[12]=a*I+o*Y+l*ae+c*ee,r[1]=h*A+u*N+d*V+f*k,r[5]=h*P+u*B+d*$+f*O,r[9]=h*E+u*J+d*re+f*Z,r[13]=h*I+u*Y+d*ae+f*ee,r[2]=g*A+M*N+b*V+m*k,r[6]=g*P+M*B+b*$+m*O,r[10]=g*E+M*J+b*re+m*Z,r[14]=g*I+M*Y+b*ae+m*ee,r[3]=y*A+v*N+S*V+T*k,r[7]=y*P+v*B+S*$+T*O,r[11]=y*E+v*J+S*re+T*Z,r[15]=y*I+v*Y+S*ae+T*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],M=e[7],b=e[11],m=e[15],y=l*f-c*d,v=o*f-c*u,S=o*d-l*u,T=a*f-c*h,A=a*d-l*h,P=a*u-o*h;return t*(M*y-b*v+m*S)-n*(g*y-b*T+m*A)+s*(g*v-M*T+m*P)-r*(g*S-M*A+b*P)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],M=e[13],b=e[14],m=e[15],y=t*o-n*a,v=t*l-s*a,S=t*c-r*a,T=n*l-s*o,A=n*c-r*o,P=s*c-r*l,E=h*M-u*g,I=h*b-d*g,N=h*m-f*g,B=u*b-d*M,J=u*m-f*M,Y=d*m-f*b,V=y*Y-v*J+S*B+T*N-A*I+P*E;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let $=1/V;return e[0]=(o*Y-l*J+c*B)*$,e[1]=(s*J-n*Y-r*B)*$,e[2]=(M*P-b*A+m*T)*$,e[3]=(d*A-u*P-f*T)*$,e[4]=(l*N-a*Y-c*I)*$,e[5]=(t*Y-s*N+r*I)*$,e[6]=(b*S-g*P-m*v)*$,e[7]=(h*P-d*S+f*v)*$,e[8]=(a*J-o*N+c*E)*$,e[9]=(n*N-t*J-r*E)*$,e[10]=(g*A-M*S+m*y)*$,e[11]=(u*S-h*A-f*y)*$,e[12]=(o*I-a*B-l*E)*$,e[13]=(t*B-n*I+s*E)*$,e[14]=(M*v-g*T-b*y)*$,e[15]=(h*T-u*v+d*y)*$,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,M=a*h,b=a*u,m=o*u,y=l*c,v=l*h,S=l*u,T=n.x,A=n.y,P=n.z;return s[0]=(1-(M+m))*T,s[1]=(f+S)*T,s[2]=(g-v)*T,s[3]=0,s[4]=(f-S)*A,s[5]=(1-(d+m))*A,s[6]=(b+y)*A,s[7]=0,s[8]=(g+v)*P,s[9]=(b-y)*P,s[10]=(1-(d+M))*P,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=mr.set(s[0],s[1],s[2]).length(),o=mr.set(s[4],s[5],s[6]).length(),l=mr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ai.copy(this);let c=1/a,h=1/o,u=1/l;return ai.elements[0]*=c,ai.elements[1]*=c,ai.elements[2]*=c,ai.elements[4]*=h,ai.elements[5]*=h,ai.elements[6]*=h,ai.elements[8]*=u,ai.elements[9]*=u,ai.elements[10]*=u,t.setFromRotationMatrix(ai),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=hi,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),g,M;if(l)g=r/(a-r),M=a*r/(a-r);else if(o===hi)g=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===Nr)g=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=hi,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),g,M;if(l)g=1/(a-r),M=a/(a-r);else if(o===hi)g=-2/(a-r),M=-(a+r)/(a-r);else if(o===Nr)g=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};ac.prototype.isMatrix4=!0;var et=ac,mr=new U,ai=new et,Pg=new U(0,0,0),Ig=new U(1,1,1),ms=new U,sl=new U,jn=new U,hf=new et,uf=new $t,Kn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-at(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(at(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-at(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return uf.setFromEuler(this),this.setFromQuaternion(uf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Kn.DEFAULT_ORDER="XYZ";var kr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Lg=0,df=new U,gr=new $t,Gi=new et,rl=new U,Ma=new U,Dg=new U,Fg=new $t,ff=new U(1,0,0),pf=new U(0,1,0),mf=new U(0,0,1),gf={type:"added"},Ng={type:"removed"},br={type:"childadded",child:null},Rh={type:"childremoved",child:null},yt=class i extends fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lg++}),this.uuid=ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new Kn,n=new $t,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new et},normalMatrix:{value:new tt}}),this.matrix=new et,this.matrixWorld=new et,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return gr.setFromAxisAngle(e,t),this.quaternion.multiply(gr),this}rotateOnWorldAxis(e,t){return gr.setFromAxisAngle(e,t),this.quaternion.premultiply(gr),this}rotateX(e){return this.rotateOnAxis(ff,e)}rotateY(e){return this.rotateOnAxis(pf,e)}rotateZ(e){return this.rotateOnAxis(mf,e)}translateOnAxis(e,t){return df.copy(e).applyQuaternion(this.quaternion),this.position.add(df.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ff,e)}translateY(e){return this.translateOnAxis(pf,e)}translateZ(e){return this.translateOnAxis(mf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?rl.copy(e):rl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ma.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gi.lookAt(Ma,rl,this.up):Gi.lookAt(rl,Ma,this.up),this.quaternion.setFromRotationMatrix(Gi),s&&(Gi.extractRotation(s.matrixWorld),gr.setFromRotationMatrix(Gi),this.quaternion.premultiply(gr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gf),br.child=e,this.dispatchEvent(br),br.child=null):Je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ng),Rh.child=e,this.dispatchEvent(Rh),Rh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gf),br.child=e,this.dispatchEvent(br),br.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ma,e,Dg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ma,Fg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};yt.DEFAULT_UP=new U(0,1,0);yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xn=class extends yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ug={type:"move"},zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let M of e.hand.values()){let b=t.getJointPose(M,n),m=this._getHandJoint(c,M);b!==null&&(m.matrix.fromArray(b.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=b.radius),m.visible=b!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ug)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Xn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Pp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gs={h:0,s:0,l:0},al={h:0,s:0,l:0};function Ch(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ie=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Nt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,ht.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ht.workingColorSpace){if(e=Cu(e,1),t=at(t,0,1),n=at(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ch(a,r,e+1/3),this.g=Ch(a,r,e),this.b=Ch(a,r,e-1/3)}return ht.colorSpaceToWorking(this,s),this}setStyle(e,t=Nt){function n(r){r!==void 0&&parseFloat(r)<1&&Xe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Xe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Xe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Nt){let n=Pp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Xe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zi(e.r),this.g=Zi(e.g),this.b=Zi(e.b),this}copyLinearToSRGB(e){return this.r=Lr(e.r),this.g=Lr(e.g),this.b=Lr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nt){return ht.workingToColorSpace(Mn.copy(this),e),Math.round(at(Mn.r*255,0,255))*65536+Math.round(at(Mn.g*255,0,255))*256+Math.round(at(Mn.b*255,0,255))}getHexString(e=Nt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(Mn.copy(this),t);let n=Mn.r,s=Mn.g,r=Mn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(Mn.copy(this),t),e.r=Mn.r,e.g=Mn.g,e.b=Mn.b,e}getStyle(e=Nt){ht.workingToColorSpace(Mn.copy(this),e);let t=Mn.r,n=Mn.g,s=Mn.b;return e!==Nt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(gs),this.setHSL(gs.h+e,gs.s+t,gs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(gs),e.getHSL(al);let n=Na(gs.h,al.h,t),s=Na(gs.s,al.s,t),r=Na(gs.l,al.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new Ie;Ie.NAMES=Pp;var $i=class extends yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kn,this.environmentIntensity=1,this.environmentRotation=new Kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},oi=new U,Wi=new U,Ph=new U,ji=new U,xr=new U,vr=new U,bf=new U,Ih=new U,Lh=new U,Dh=new U,Fh=new It,Nh=new It,Uh=new It,Yi=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),oi.subVectors(e,t),s.cross(oi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){oi.subVectors(s,t),Wi.subVectors(n,t),Ph.subVectors(e,t);let a=oi.dot(oi),o=oi.dot(Wi),l=oi.dot(Ph),c=Wi.dot(Wi),h=Wi.dot(Ph),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ji)===null?!1:ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ji.x),l.addScaledVector(a,ji.y),l.addScaledVector(o,ji.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Fh.setScalar(0),Nh.setScalar(0),Uh.setScalar(0),Fh.fromBufferAttribute(e,t),Nh.fromBufferAttribute(e,n),Uh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Fh,r.x),a.addScaledVector(Nh,r.y),a.addScaledVector(Uh,r.z),a}static isFrontFacing(e,t,n,s){return oi.subVectors(n,t),Wi.subVectors(e,t),oi.cross(Wi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return oi.subVectors(this.c,this.b),Wi.subVectors(this.a,this.b),oi.cross(Wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;xr.subVectors(s,n),vr.subVectors(r,n),Ih.subVectors(e,n);let l=xr.dot(Ih),c=vr.dot(Ih);if(l<=0&&c<=0)return t.copy(n);Lh.subVectors(e,s);let h=xr.dot(Lh),u=vr.dot(Lh);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(xr,a);Dh.subVectors(e,r);let f=xr.dot(Dh),g=vr.dot(Dh);if(g>=0&&f<=g)return t.copy(r);let M=f*c-l*g;if(M<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(vr,o);let b=h*g-f*u;if(b<=0&&u-h>=0&&f-g>=0)return bf.subVectors(r,s),o=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(bf,o);let m=1/(b+M+d);return a=M*m,o=d*m,t.copy(n).addScaledVector(xr,a).addScaledVector(vr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Gt=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(li.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(li.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=li.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,li):li.fromBufferAttribute(r,a),li.applyMatrix4(e.matrixWorld),this.expandByPoint(li);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ol.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ol.copy(n.boundingBox)),ol.applyMatrix4(e.matrixWorld),this.union(ol)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,li),li.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(wa),ll.subVectors(this.max,wa),_r.subVectors(e.a,wa),yr.subVectors(e.b,wa),Sr.subVectors(e.c,wa),bs.subVectors(yr,_r),xs.subVectors(Sr,yr),Fs.subVectors(_r,Sr);let t=[0,-bs.z,bs.y,0,-xs.z,xs.y,0,-Fs.z,Fs.y,bs.z,0,-bs.x,xs.z,0,-xs.x,Fs.z,0,-Fs.x,-bs.y,bs.x,0,-xs.y,xs.x,0,-Fs.y,Fs.x,0];return!Bh(t,_r,yr,Sr,ll)||(t=[1,0,0,0,1,0,0,0,1],!Bh(t,_r,yr,Sr,ll))?!1:(cl.crossVectors(bs,xs),t=[cl.x,cl.y,cl.z],Bh(t,_r,yr,Sr,ll))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(li).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},qi=[new U,new U,new U,new U,new U,new U,new U,new U],li=new U,ol=new Gt,_r=new U,yr=new U,Sr=new U,bs=new U,xs=new U,Fs=new U,wa=new U,ll=new U,cl=new U,Ns=new U;function Bh(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ns.fromArray(i,r);let o=s.x*Math.abs(Ns.x)+s.y*Math.abs(Ns.y)+s.z*Math.abs(Ns.z),l=e.dot(Ns),c=t.dot(Ns),h=n.dot(Ns);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ji=Bg();function Bg(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function Og(i){Math.abs(i)>65504&&Xe("DataUtils.toHalfFloat(): Value out of range."),i=at(i,-65504,65504),Ji.floatView[0]=i;let e=Ji.uint32View[0],t=e>>23&511;return Ji.baseTable[t]+((e&8388607)>>Ji.shiftTable[t])}function kg(i){let e=i>>10;return Ji.uint32View[0]=Ji.mantissaTable[Ji.offsetTable[e]+(i&1023)]+Ji.exponentTable[e],Ji.floatView[0]}var pi=class{static toHalfFloat(e){return Og(e)}static fromHalfFloat(e){return kg(e)}},Xt=new U,hl=new ke,zg=0,Pt=class extends fi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Au,this.updateRanges=[],this.gpuType=xn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)hl.fromBufferAttribute(this,t),hl.applyMatrix3(e),this.setXY(t,hl.x,hl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ci(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Rt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ci(t,this.array)),t}setX(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ci(t,this.array)),t}setY(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ci(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ci(t,this.array)),t}setW(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),s=Rt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),s=Rt(s,this.array),r=Rt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var ka=class extends Pt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var za=class extends Pt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var cn=class extends Pt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Hg=new Gt,Ea=new U,Oh=new U,Ln=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Hg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ea.subVectors(e,this.center);let t=Ea.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ea,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Oh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ea.copy(e.center).add(Oh)),this.expandByPoint(Ea.copy(e.center).sub(Oh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Vg=0,Jn=new et,kh=new yt,Mr=new U,qn=new Gt,Ta=new Gt,ln=new U,Ht=class i extends fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vg++}),this.uuid=ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(lg(e)?za:ka)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Jn.makeRotationFromQuaternion(e),this.applyMatrix4(Jn),this}rotateX(e){return Jn.makeRotationX(e),this.applyMatrix4(Jn),this}rotateY(e){return Jn.makeRotationY(e),this.applyMatrix4(Jn),this}rotateZ(e){return Jn.makeRotationZ(e),this.applyMatrix4(Jn),this}translate(e,t,n){return Jn.makeTranslation(e,t,n),this.applyMatrix4(Jn),this}scale(e,t,n){return Jn.makeScale(e,t,n),this.applyMatrix4(Jn),this}lookAt(e){return kh.lookAt(e),kh.updateMatrix(),this.applyMatrix4(kh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mr).negate(),this.translate(Mr.x,Mr.y,Mr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new cn(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];qn.setFromBufferAttribute(r),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,qn.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(qn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ta.setFromBufferAttribute(o),this.morphTargetsRelative?(ln.addVectors(qn.min,Ta.min),qn.expandByPoint(ln),ln.addVectors(qn.max,Ta.max),qn.expandByPoint(ln)):(qn.expandByPoint(Ta.min),qn.expandByPoint(Ta.max))}qn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)ln.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ln));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ln.fromBufferAttribute(o,c),l&&(Mr.fromBufferAttribute(e,c),ln.add(Mr)),s=Math.max(s,n.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Pt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[];for(let E=0;E<n.count;E++)o[E]=new U,l[E]=new U;let c=new U,h=new U,u=new U,d=new ke,f=new ke,g=new ke,M=new U,b=new U;function m(E,I,N){c.fromBufferAttribute(n,E),h.fromBufferAttribute(n,I),u.fromBufferAttribute(n,N),d.fromBufferAttribute(r,E),f.fromBufferAttribute(r,I),g.fromBufferAttribute(r,N),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let B=1/(f.x*g.y-g.x*f.y);isFinite(B)&&(M.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(B),b.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(B),o[E].add(M),o[I].add(M),o[N].add(M),l[E].add(b),l[I].add(b),l[N].add(b))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let E=0,I=y.length;E<I;++E){let N=y[E],B=N.start,J=N.count;for(let Y=B,V=B+J;Y<V;Y+=3)m(e.getX(Y+0),e.getX(Y+1),e.getX(Y+2))}let v=new U,S=new U,T=new U,A=new U;function P(E){T.fromBufferAttribute(s,E),A.copy(T);let I=o[E];v.copy(I),v.sub(T.multiplyScalar(T.dot(I))).normalize(),S.crossVectors(A,I);let B=S.dot(l[E])<0?-1:1;a.setXYZW(E,v.x,v.y,v.z,B)}for(let E=0,I=y.length;E<I;++E){let N=y[E],B=N.start,J=N.count;for(let Y=B,V=B+J;Y<V;Y+=3)P(e.getX(Y+0)),P(e.getX(Y+1)),P(e.getX(Y+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Pt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),M=e.getX(d+1),b=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,M),a.fromBufferAttribute(t,b),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,b),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(b,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ln.fromBufferAttribute(e,t),ln.normalize(),e.setXYZ(t,ln.x,ln.y,ln.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let M=0,b=l.length;M<b;M++){o.isInterleavedBufferAttribute?f=l[M]*o.data.stride+o.offset:f=l[M]*h;for(let m=0;m<h;m++)d[g++]=c[f++]}return new Pt(d,h,u)}if(this.index===null)return Xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ys=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Au,this.updateRanges=[],this.version=0,this.uuid=ui()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ui()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ui()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}},In=new U,Ei=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)In.fromBufferAttribute(this,t),In.applyMatrix4(e),this.setXYZ(t,In.x,In.y,In.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)In.fromBufferAttribute(this,t),In.applyNormalMatrix(e),this.setXYZ(t,In.x,In.y,In.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)In.fromBufferAttribute(this,t),In.transformDirection(e),this.setXYZ(t,In.x,In.y,In.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ci(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Rt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ci(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ci(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ci(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ci(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),s=Rt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),s=Rt(s,this.array),r=Rt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ba("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Pt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ba("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},zh=new U,Gg=new U,Wg=new tt,wn=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=zh.subVectors(n,t).cross(Gg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(zh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Wg.getNormalMatrix(e),s=this.coplanarPoint(zh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},jg=0,en=class extends fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jg++}),this.uuid=ui(),this.name="",this.type="Material",this.blending=Kr,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=du,this.blendDst=fu,this.blendEquation=Ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=Dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Dl,this.stencilZFail=Dl,this.stencilZPass=Dl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Xe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Xe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ie().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new wn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ke().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ke().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Hr=class extends en{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},wr,Aa=new U,Er=new U,Tr=new U,Ar=new ke,Ra=new ke,Ip=new et,ul=new U,Ca=new U,dl=new U,xf=new ke,Hh=new ke,vf=new ke,Ha=class extends yt{constructor(e=new Hr){if(super(),this.isSprite=!0,this.type="Sprite",wr===void 0){wr=new Ht;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ys(t,5);wr.setIndex([0,1,2,0,2,3]),wr.setAttribute("position",new Ei(n,3,0,!1)),wr.setAttribute("uv",new Ei(n,2,3,!1))}this.geometry=wr,this.material=e,this.center=new ke(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Je('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Er.setFromMatrixScale(this.matrixWorld),Ip.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Tr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Er.multiplyScalar(-Tr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;fl(ul.set(-.5,-.5,0),Tr,a,Er,s,r),fl(Ca.set(.5,-.5,0),Tr,a,Er,s,r),fl(dl.set(.5,.5,0),Tr,a,Er,s,r),xf.set(0,0),Hh.set(1,0),vf.set(1,1);let o=e.ray.intersectTriangle(ul,Ca,dl,!1,Aa);if(o===null&&(fl(Ca.set(-.5,.5,0),Tr,a,Er,s,r),Hh.set(0,1),o=e.ray.intersectTriangle(ul,dl,Ca,!1,Aa),o===null))return;let l=e.ray.origin.distanceTo(Aa);l<e.near||l>e.far||t.push({distance:l,point:Aa.clone(),uv:Yi.getInterpolation(Aa,ul,Ca,dl,xf,Hh,vf,new ke),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function fl(i,e,t,n,s,r){Ar.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Ra.x=r*Ar.x-s*Ar.y,Ra.y=s*Ar.x+r*Ar.y):Ra.copy(Ar),i.copy(e),i.x+=Ra.x,i.y+=Ra.y,i.applyMatrix4(Ip)}var Xi=new U,Vh=new U,pl=new U,ml=new U,Ti=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xi.copy(this.origin).addScaledVector(this.direction,t),Xi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Vh.copy(e).add(t).multiplyScalar(.5),pl.copy(t).sub(e).normalize(),ml.copy(this.origin).sub(Vh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(pl),o=ml.dot(this.direction),l=-ml.dot(pl),c=ml.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let M=1/h;u*=M,d*=M,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Vh).addScaledVector(pl,d),f}intersectSphere(e,t){if(e.radius<0)return null;Xi.subVectors(e.center,this.origin);let n=Xi.dot(this.direction),s=Xi.dot(Xi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Xi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,g=t.x-a.x,M=t.y-a.y,b=t.z-a.z,m=n.x-a.x,y=n.y-a.y,v=n.z-a.z,S=Math.abs(l),T=Math.abs(c),A=Math.abs(h),P,E,I,N,B,J,Y,V,$,re,ae,k;if(S>=T&&S>=A?(I=l,J=u,$=g,k=m,l>=0?(P=c,E=h,N=d,B=f,Y=M,V=b,re=y,ae=v):(P=h,E=c,N=f,B=d,Y=b,V=M,re=v,ae=y)):T>=A?(I=c,J=d,$=M,k=y,c>=0?(P=h,E=l,N=f,B=u,Y=b,V=g,re=v,ae=m):(P=l,E=h,N=u,B=f,Y=g,V=b,re=m,ae=v)):(I=h,J=f,$=b,k=v,h>=0?(P=l,E=c,N=u,B=d,Y=g,V=M,re=m,ae=y):(P=c,E=l,N=d,B=u,Y=M,V=g,re=y,ae=m)),I===0)return null;let O=P/I,Z=E/I,ee=1/I,Ve=N-O*J,Re=B-Z*J,ft=Y-O*$,Qe=V-Z*$,ct=re-O*k,Q=ae-Z*k,de=ct*Qe-Q*ft,De=Ve*Q-Re*ct,$e=ft*Re-Qe*Ve;if(s){if(de<0||De<0||$e<0)return null}else if((de<0||De<0||$e<0)&&(de>0||De>0||$e>0))return null;let Be=de+De+$e;if(Be===0)return null;let nt=ee*(de*J+De*$+$e*k);return(Be>0?nt<0:nt>0)?null:this.at(nt/Be,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},On=class extends en{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=lo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},_f=new et,Us=new Ti,gl=new Ln,yf=new U,bl=new U,xl=new U,vl=new U,Gh=new U,_l=new U,Sf=new U,yl=new U,vt=class extends yt{constructor(e=new Ht,t=new On){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){_l.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Gh.fromBufferAttribute(u,e),a?_l.addScaledVector(Gh,h):_l.addScaledVector(Gh.sub(t),h))}t.add(_l)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),gl.copy(n.boundingSphere),gl.applyMatrix4(r),Us.copy(e.ray).recast(e.near),!(gl.containsPoint(Us.origin)===!1&&(Us.intersectSphere(gl,yf)===null||Us.origin.distanceToSquared(yf)>(e.far-e.near)**2))&&(_f.copy(r).invert(),Us.copy(e.ray).applyMatrix4(_f),!(n.boundingBox!==null&&Us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Us)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,M=d.length;g<M;g++){let b=d[g],m=a[b.materialIndex],y=Math.max(b.start,f.start),v=Math.min(o.count,Math.min(b.start+b.count,f.start+f.count));for(let S=y,T=v;S<T;S+=3){let A=o.getX(S),P=o.getX(S+1),E=o.getX(S+2);s=Sl(this,m,e,n,c,h,u,A,P,E),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=b.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),M=Math.min(o.count,f.start+f.count);for(let b=g,m=M;b<m;b+=3){let y=o.getX(b),v=o.getX(b+1),S=o.getX(b+2);s=Sl(this,a,e,n,c,h,u,y,v,S),s&&(s.faceIndex=Math.floor(b/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,M=d.length;g<M;g++){let b=d[g],m=a[b.materialIndex],y=Math.max(b.start,f.start),v=Math.min(l.count,Math.min(b.start+b.count,f.start+f.count));for(let S=y,T=v;S<T;S+=3){let A=S,P=S+1,E=S+2;s=Sl(this,m,e,n,c,h,u,A,P,E),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=b.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),M=Math.min(l.count,f.start+f.count);for(let b=g,m=M;b<m;b+=3){let y=b,v=b+1,S=b+2;s=Sl(this,a,e,n,c,h,u,y,v,S),s&&(s.faceIndex=Math.floor(b/3),t.push(s))}}}};function qg(i,e,t,n,s,r,a,o){let l;if(e.side===gn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Ii,o),l===null)return null;yl.copy(o),yl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(yl);return c<t.near||c>t.far?null:{distance:c,point:yl.clone(),object:i}}function Sl(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,bl),i.getVertexPosition(l,xl),i.getVertexPosition(c,vl);let h=qg(i,e,t,n,bl,xl,vl,Sf);if(h){let u=new U;Yi.getBarycoord(Sf,bl,xl,vl,u),s&&(h.uv=Yi.getInterpolatedAttribute(s,o,l,c,u,new ke)),r&&(h.uv1=Yi.getInterpolatedAttribute(r,o,l,c,u,new ke)),a&&(h.normal=Yi.getInterpolatedAttribute(a,o,l,c,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new U,materialIndex:0};Yi.getNormal(bl,xl,vl,d.normal),h.face=d,h.barycoord=u}return h}var Pa=new It,Mf=new It,wf=new It,Xg=new It,Ef=new et,Ml=new U,Wh=new Ln,Tf=new et,jh=new Ti,Va=class extends vt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Yh,this.bindMatrix=new et,this.bindMatrixInverse=new et,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Gt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ml),this.boundingBox.expandByPoint(Ml)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ln),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ml),this.boundingSphere.expandByPoint(Ml)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wh.copy(this.boundingSphere),Wh.applyMatrix4(s),e.ray.intersectsSphere(Wh)!==!1&&(Tf.copy(s).invert(),jh.copy(e.ray).applyMatrix4(Tf),!(this.boundingBox!==null&&jh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,jh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new It,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Yh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===mp?this.bindMatrixInverse.copy(this.bindMatrix).invert():Xe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Mf.fromBufferAttribute(s.attributes.skinIndex,e),wf.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Pa.copy(t),t.set(0,0,0,0)):(Pa.set(...t,1),t.set(0,0,0)),Pa.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=wf.getComponent(r);if(a!==0){let o=Mf.getComponent(r);Ef.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Xg.copy(Pa).applyMatrix4(Ef),a)}}return t.isVector4&&(t.w=Pa.w),t.applyMatrix4(this.bindMatrixInverse)}},Vr=class extends yt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ss=class extends Qt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=kt,h=kt,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Af=new et,Kg=new et,Ga=class i{constructor(e=[],t=[]){this.uuid=ui(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Xe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new et)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new et;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Kg;Af.multiplyMatrices(o,t[r]),Af.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ss(t,e,e,jt,xn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Xe("Skeleton: No bone found with UUID:",r),a=new Vr),this.bones.push(a),this.boneInverses.push(new et().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},Ai=class extends Pt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Rr=new et,Rf=new et,wl=[],Cf=new Gt,Yg=new et,Ia=new vt,La=new Ln,Vs=class extends vt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ai(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Yg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Gt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Rr),Cf.copy(e.boundingBox).applyMatrix4(Rr),this.boundingBox.union(Cf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ln),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Rr),La.copy(e.boundingSphere).applyMatrix4(Rr),this.boundingSphere.union(La)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ia.geometry=this.geometry,Ia.material=this.material,Ia.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),La.copy(this.boundingSphere),La.applyMatrix4(n),e.ray.intersectsSphere(La)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Rr),Rf.multiplyMatrices(n,Rr),Ia.matrixWorld=Rf,Ia.raycast(e,wl);for(let a=0,o=wl.length;a<o;a++){let l=wl[a];l.instanceId=r,l.object=this,t.push(l)}wl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ai(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ss(new Float32Array(s*this.count),s,this.count,ls,xn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Bs=new Ln,Jg=new ke(.5,.5),El=new U,Gr=class{constructor(e=new wn,t=new wn,n=new wn,s=new wn,r=new wn,a=new wn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=hi,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],M=r[9],b=r[10],m=r[11],y=r[12],v=r[13],S=r[14],T=r[15];if(s[0].setComponents(c-a,f-h,m-g,T-y).normalize(),s[1].setComponents(c+a,f+h,m+g,T+y).normalize(),s[2].setComponents(c+o,f+u,m+M,T+v).normalize(),s[3].setComponents(c-o,f-u,m-M,T-v).normalize(),n)s[4].setComponents(l,d,b,S).normalize(),s[5].setComponents(c-l,f-d,m-b,T-S).normalize();else if(s[4].setComponents(c-l,f-d,m-b,T-S).normalize(),t===hi)s[5].setComponents(c+l,f+d,m+b,T+S).normalize();else if(t===Nr)s[5].setComponents(l,d,b,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Bs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Bs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Bs)}intersectsSprite(e){Bs.center.set(0,0,0);let t=Jg.distanceTo(e.center);return Bs.radius=.7071067811865476+t,Bs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Bs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(El.x=s.normal.x>0?e.max.x:e.min.x,El.y=s.normal.y>0?e.max.y:e.min.y,El.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(El)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ri=class extends en{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ie(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},jl=new U,ql=new U,Pf=new et,Da=new Ti,Tl=new Ln,qh=new U,If=new U,Qi=class extends yt{constructor(e=new Ht,t=new Ri){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)jl.fromBufferAttribute(t,s-1),ql.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=jl.distanceTo(ql);e.setAttribute("lineDistance",new cn(n,1))}else Xe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Tl.copy(n.boundingSphere),Tl.applyMatrix4(s),Tl.radius+=r,e.ray.intersectsSphere(Tl)===!1)return;Pf.copy(s).invert(),Da.copy(e.ray).applyMatrix4(Pf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let M=f,b=g-1;M<b;M+=c){let m=h.getX(M),y=h.getX(M+1),v=Al(this,e,Da,l,m,y,M);v&&t.push(v)}if(this.isLineLoop){let M=h.getX(g-1),b=h.getX(f),m=Al(this,e,Da,l,M,b,g-1);m&&t.push(m)}}else{let f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let M=f,b=g-1;M<b;M+=c){let m=Al(this,e,Da,l,M,M+1,M);m&&t.push(m)}if(this.isLineLoop){let M=Al(this,e,Da,l,g-1,f,g-1);M&&t.push(M)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Al(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(jl.fromBufferAttribute(o,s),ql.fromBufferAttribute(o,r),t.distanceSqToSegment(jl,ql,qh,If)>n)return;qh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(qh);if(!(c<e.near||c>e.far))return{distance:c,point:If.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Lf=new U,Df=new U,Gs=class extends Qi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Lf.fromBufferAttribute(t,s),Df.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Lf.distanceTo(Df);e.setAttribute("lineDistance",new cn(n,1))}else Xe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Wa=class extends Qi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},es=class extends en{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ff=new et,eu=new Ti,Rl=new Ln,Cl=new U,Ws=class extends yt{constructor(e=new Ht,t=new es){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Rl.copy(n.boundingSphere),Rl.applyMatrix4(s),Rl.radius+=r,e.ray.intersectsSphere(Rl)===!1)return;Ff.copy(s).invert(),eu.copy(e.ray).applyMatrix4(Ff);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=d,M=f;g<M;g++){let b=c.getX(g);Cl.fromBufferAttribute(u,b),Nf(Cl,b,l,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,M=f;g<M;g++)Cl.fromBufferAttribute(u,g),Nf(Cl,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Nf(i,e,t,n,s,r,a){let o=eu.distanceSqToPoint(i);if(o<t){let l=new U;eu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ja=class extends Qt{constructor(e=[],t=Ts,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},qa=class extends Qt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Zn=class extends Qt{constructor(e,t,n=Dn,s,r,a,o=kt,l=kt,c,h=wi,u=1){if(h!==wi&&h!==As)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Or(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Xl=class extends Zn{constructor(e,t=Dn,n=Ts,s,r,a=kt,o=kt,l,c=wi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Xa=class extends Qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ms=class i extends Ht{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new cn(c,3)),this.setAttribute("normal",new cn(h,3)),this.setAttribute("uv",new cn(u,2));function g(M,b,m,y,v,S,T,A,P,E,I){let N=S/P,B=T/E,J=S/2,Y=T/2,V=A/2,$=P+1,re=E+1,ae=0,k=0,O=new U;for(let Z=0;Z<re;Z++){let ee=Z*B-Y;for(let Ve=0;Ve<$;Ve++){let Re=Ve*N-J;O[M]=Re*y,O[b]=ee*v,O[m]=V,c.push(O.x,O.y,O.z),O[M]=0,O[b]=0,O[m]=A>0?1:-1,h.push(O.x,O.y,O.z),u.push(Ve/P),u.push(1-Z/E),ae+=1}}for(let Z=0;Z<E;Z++)for(let ee=0;ee<P;ee++){let Ve=d+ee+$*Z,Re=d+ee+$*(Z+1),ft=d+(ee+1)+$*(Z+1),Qe=d+(ee+1)+$*Z;l.push(Ve,Re,Qe),l.push(Re,ft,Qe),k+=6}o.addGroup(f,k,I),f+=k,d+=ae}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var mi=class i extends Ht{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],g=[],M=[],b=[];for(let m=0;m<h;m++){let y=m*d-a;for(let v=0;v<c;v++){let S=v*u-r;g.push(S,-y,0),M.push(0,0,1),b.push(v/o),b.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){let v=y+c*m,S=y+c*(m+1),T=y+1+c*(m+1),A=y+1+c*m;f.push(v,S,A),f.push(S,T,A)}this.setIndex(f),this.setAttribute("position",new cn(g,3)),this.setAttribute("normal",new cn(M,3)),this.setAttribute("uv",new cn(b,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ka=class extends en{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ie(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function Qs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Uf(s))s.isRenderTargetTexture?(Xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Uf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Cn(i){let e={};for(let t=0;t<i.length;t++){let n=Qs(i[t]);for(let s in n)e[s]=n[s]}return e}function Uf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Zg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Pu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}var Lp={clone:Qs,merge:Cn},$g=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pn=class extends en{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$g,this.fragmentShader=Qg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qs(e.uniforms),this.uniformsGroups=Zg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ie().setHex(s.value);break;case"v2":this.uniforms[n].value=new ke().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new It().fromArray(s.value);break;case"m3":this.uniforms[n].value=new tt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new et().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Kl=class extends pn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},En=class extends en{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$s,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Tn=class extends En{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ke(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return at(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Ya=class extends en{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ie(16777215),this.specular=new Ie(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$s,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=lo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ja=class extends en{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$s,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},js=class extends en{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$s,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=lo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Yl=class extends en{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Jl=class extends en{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function _s(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Fl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function e0(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Bf(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function t0(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var Ci=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Zl=class extends Ci{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zh,endingEnd:Zh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case $h:r=e,o=2*t-n;break;case Qh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case $h:a=e,l=2*n-t;break;case Qh:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),M=g*g,b=M*g,m=-d*b+2*d*M-d*g,y=(1+d)*b+(-1.5-2*d)*M+(-.5+d)*g+1,v=(-1-f)*b+(1.5+f)*M+.5*g,S=f*b-f*M;for(let T=0;T!==o;++T)r[T]=m*a[h+T]+y*a[c+T]+v*a[l+T]+S*a[u+T];return r}},$l=class extends Ci{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Ql=class extends Ci{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ec=class extends Ci{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-t)/(s-t),M=1-g;for(let b=0;b!==o;++b)r[b]=a[c+b]*M+a[l+b]*g;return r}let d=o*2,f=e-1;for(let g=0;g!==o;++g){let M=a[c+g],b=a[l+g],m=f*d+g*2,y=u[m],v=u[m+1],S=e*d+g*2,T=h[S],A=h[S+1],P=i0(n,t,y,T,s);r[g]=Dp(P,M,v,A,b)}return r}};function Dp(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function n0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function i0(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Dp(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=n0(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var kn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=_s(t,this.TimeBufferType),this.values=_s(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:_s(e.times,Array),values:_s(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Fl(e.settings)&&(n.settings={inTangents:_s(e.settings.inTangents,Array),outTangents:_s(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ql(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new $l(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Zl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ec(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ks:t=this.InterpolantFactoryMethodDiscrete;break;case zs:t=this.InterpolantFactoryMethodLinear;break;case Ll:t=this.InterpolantFactoryMethodSmooth;break;case Jh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Xe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ks;case this.InterpolantFactoryMethodLinear:return zs;case this.InterpolantFactoryMethodSmooth:return Ll;case this.InterpolantFactoryMethodBezier:return Jh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Fl(this.settings)&&(Of(this.settings.inTangents,e),Of(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Je("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Je("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Je("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Je("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&hg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Je("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ll,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let M=t[u+g];if(M!==t[d+g]||M!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Fl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Of(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}kn.prototype.ValueTypeName="";kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=zs;var ts=class extends kn{constructor(e,t,n){super(e,t,n)}};ts.prototype.ValueTypeName="bool";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=ks;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Za=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}};Za.prototype.ValueTypeName="color";var ns=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}};ns.prototype.ValueTypeName="number";var tc=class extends Ci{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)$t.slerpFlat(r,0,a,c-o,a,c,l);return r}},is=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new tc(this.times,this.values,this.getValueSize(),e)}};is.prototype.ValueTypeName="quaternion";is.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends kn{constructor(e,t,n){super(e,t,n)}};ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=ks;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var ws=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}};ws.prototype.ValueTypeName="vector";var $a=class{constructor(e="",t=-1,n=[],s=gp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ui(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(r0(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(kn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=e0(l);l=Bf(l,1,h),c=Bf(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new ns(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function s0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ns;case"vector":case"vector2":case"vector3":case"vector4":return ws;case"color":return Za;case"quaternion":return is;case"bool":case"boolean":return ts;case"string":return ss}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function r0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=s0(i.type);if(i.times===void 0){let n=[],s=[];t0(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Fl(i.settings)&&(t.settings={inTangents:_s(i.settings.inTangents,Float32Array),outTangents:_s(i.settings.outTangents,Float32Array)}),t}var Mi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(kf(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!kf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function kf(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Wr=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Fp=new Wr,mn=class{constructor(e){this.manager=e!==void 0?e:Fp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};mn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ki={},tu=class extends Error{constructor(e,t){super(e),this.response=t}},$n=class extends mn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Mi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Ki[e]!==void 0){Ki[e].push({onLoad:t,onProgress:n,onError:s});return}Ki[e]=[],Ki[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Xe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Ki[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,M=0,b=new ReadableStream({start(m){y();function y(){u.read().then(({done:v,value:S})=>{if(v)m.close();else{M+=S.byteLength;let T=new ProgressEvent("progress",{lengthComputable:g,loaded:M,total:f});for(let A=0,P=h.length;A<P;A++){let E=h[A];E.onProgress&&E.onProgress(T)}m.enqueue(S),y()}},v=>{m.error(v)})}}});return new Response(b)}else throw new tu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{Mi.add(`file:${e}`,c);let h=Ki[e];delete Ki[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=Ki[e];if(h===void 0)throw this.manager.itemError(e),c;delete Ki[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Cr=new WeakMap,nc=class extends mn{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Mi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=Cr.get(a);u===void 0&&(u=[],Cr.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=Ur("img");function l(){h(),t&&t(this);let u=Cr.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Cr.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),Mi.remove(`image:${e}`);let d=Cr.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(u)}Cr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Mi.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var Qa=class extends mn{constructor(e){super(e)}load(e,t,n,s){let r=this,a=new Ss,o=new $n(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(e,function(l){let c;try{c=r.parse(l)}catch(h){s!==void 0?s(h):Je(h);return}r._applyTexData(a,c),t&&t(a,c)},n,s),a}createDataTexture(e){let t=new Ss;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image!==void 0?e.image=t.image:t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data),e.wrapS=t.wrapS!==void 0?t.wrapS:Zt,e.wrapT=t.wrapT!==void 0?t.wrapT:Zt,e.magFilter=t.magFilter!==void 0?t.magFilter:Ct,e.minFilter=t.minFilter!==void 0?t.minFilter:Ct,e.anisotropy=t.anisotropy!==void 0?t.anisotropy:1,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=ei),t.mipmapCount===1&&(e.minFilter=Ct),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},qs=class extends mn{constructor(e){super(e)}load(e,t,n,s){let r=new Qt,a=new nc(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Es=class extends yt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},eo=class extends Es{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ie(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Xh=new et,zf=new U,Hf=new U,jr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ke(512,512),this.mapType=Hn,this.map=null,this.mapPass=null,this.matrix=new et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gr,this._frameExtents=new ke(1,1),this._viewportCount=1,this._viewports=[new It(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;zf.setFromMatrixPosition(e.matrixWorld),t.position.copy(zf),Hf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Hf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Xh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Xh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Nr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Xh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Pl=new U,Il=new $t,Si=new U,rs=class extends yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new et,this.projectionMatrix=new et,this.projectionMatrixInverse=new et,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Pl,Il,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pl,Il,Si.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Pl,Il,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pl,Il,Si.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},vs=new U,Vf=new ke,Gf=new ke,Kt=class extends rs{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Hs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Fa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Hs*2*Math.atan(Math.tan(Fa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){vs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(vs.x,vs.y).multiplyScalar(-e/vs.z),vs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vs.x,vs.y).multiplyScalar(-e/vs.z)}getViewSize(e,t){return this.getViewBounds(e,Vf,Gf),t.subVectors(Gf,Vf)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Fa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},nu=class extends jr{constructor(){super(new Kt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Hs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Xs=class extends Es{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new nu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},iu=class extends jr{constructor(){super(new Kt(90,1,.5,500)),this.isPointLightShadow=!0}},as=class extends Es{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new iu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Qn=class extends rs{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},su=class extends jr{constructor(){super(new Qn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Pi=class extends Es{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.shadow=new su}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var to=class extends Es{constructor(e,t,n=10,s=10){super(e,t),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=s}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e){return super.copy(e),this.width=e.width,this.height=e.height,this}toJSON(e){let t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}};var os=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},ic=class extends Ht{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},no=class extends mn{constructor(e){super(e)}load(e,t,n,s){let r=this,a=new $n(r.manager);a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(e,function(o){try{t(r.parse(JSON.parse(o)))}catch(l){s?s(l):Je(l),r.manager.itemError(e)}},n,s)}parse(e){let t={},n={};function s(f,g){if(t[g]!==void 0)return t[g];let b=f.interleavedBuffers[g],m=r(f,b.buffer),y=il(b.type,m),v=new ys(y,b.stride);return v.uuid=b.uuid,b.usage!==void 0&&v.setUsage(b.usage),t[g]=v,v}function r(f,g){if(n[g]!==void 0)return n[g];let b=f.arrayBuffers[g],m=new Uint32Array(b).buffer;return n[g]=m,m}let a=e.isInstancedBufferGeometry?new ic:new Ht,o=e.data.index;if(o!==void 0){let f=il(o.type,o.array);a.setIndex(new Pt(f,1))}let l=e.data.attributes;for(let f in l){let g=l[f],M;if(g.isInterleavedBufferAttribute){let b=s(e.data,g.data);M=new Ei(b,g.itemSize,g.offset,g.normalized)}else{let b=il(g.type,g.array),m=g.isInstancedBufferAttribute?Ai:Pt;M=new m(b,g.itemSize,g.normalized)}g.name!==void 0&&(M.name=g.name),g.usage!==void 0&&M.setUsage(g.usage),g.gpuType!==void 0&&(M.gpuType=g.gpuType),a.setAttribute(f,M)}let c=e.data.morphAttributes;if(c)for(let f in c){let g=c[f],M=[];for(let b=0,m=g.length;b<m;b++){let y=g[b],v;if(y.isInterleavedBufferAttribute){let S=s(e.data,y.data);v=new Ei(S,y.itemSize,y.offset,y.normalized)}else{let S=il(y.type,y.array);v=new Pt(S,y.itemSize,y.normalized)}y.name!==void 0&&(v.name=y.name),y.usage!==void 0&&v.setUsage(y.usage),y.gpuType!==void 0&&(v.gpuType=y.gpuType),M.push(v)}a.morphAttributes[f]=M}e.data.morphTargetsRelative&&(a.morphTargetsRelative=!0);let u=e.data.groups||e.data.drawcalls||e.data.offsets;if(u!==void 0)for(let f=0,g=u.length;f!==g;++f){let M=u[f];a.addGroup(M.start,M.count,M.materialIndex)}let d=e.data.boundingSphere;return d!==void 0&&(a.boundingSphere=new Ln().fromJSON(d)),e.name&&(a.name=e.name),e.userData&&(a.userData=e.userData),a}};var Kh=new WeakMap,io=class extends mn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Xe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Xe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Mi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{Kh.has(a)===!0?(s&&s(Kh.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Mi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Kh.set(l,c),Mi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Mi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Pr=-90,Ir=1,sc=class extends yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Kt(Pr,Ir,e,t);s.layers=this.layers,this.add(s);let r=new Kt(Pr,Ir,e,t);r.layers=this.layers,this.add(r);let a=new Kt(Pr,Ir,e,t);a.layers=this.layers,this.add(a);let o=new Kt(Pr,Ir,e,t);o.layers=this.layers,this.add(o);let l=new Kt(Pr,Ir,e,t);l.layers=this.layers,this.add(l);let c=new Kt(Pr,Ir,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===hi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Nr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let b=!1;e.isWebGLRenderer===!0?b=e.state.buffers.depth.getReversed():b=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=M,e.setRenderTarget(n,5,s),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},rc=class extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Iu="\\[\\]\\.:\\/",a0=new RegExp("["+Iu+"]","g"),Lu="[^"+Iu+"]",o0="[^"+Iu.replace("\\.","")+"]",l0=/((?:WC+[\/:])*)/.source.replace("WC",Lu),c0=/(WCOD+)?/.source.replace("WCOD",o0),h0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lu),u0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lu),d0=new RegExp("^"+l0+c0+h0+u0+"$"),f0=["material","materials","bones","map"],ru=class{constructor(e,t,n){let s=n||Ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ft=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(a0,"")}static parseTrackName(e){let t=d0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);f0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Xe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Je("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ft.Composite=ru;Ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ft.prototype.GetterByBindingType=[Ft.prototype._getValue_direct,Ft.prototype._getValue_array,Ft.prototype._getValue_arrayElement,Ft.prototype._getValue_toArray];Ft.prototype.SetterByBindingTypeAndVersioning=[[Ft.prototype._setValue_direct,Ft.prototype._setValue_direct_setNeedsUpdate,Ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_array,Ft.prototype._setValue_array_setNeedsUpdate,Ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_arrayElement,Ft.prototype._setValue_arrayElement_setNeedsUpdate,Ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_fromArray,Ft.prototype._setValue_fromArray_setNeedsUpdate,Ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bS=new Float32Array(1);var Wf=new et,so=class{constructor(e,t,n=0,s=1/0){this.ray=new Ti(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new kr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Je("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Wf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Wf),this}intersectObject(e,t=!0,n=[]){return au(e,this,n,t),n.sort(jf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)au(e[s],this,n,t);return n.sort(jf),n}};function jf(i,e){return i.distance-e.distance}function au(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)au(r[a],e,t,!0)}}var qr=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=at(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(at(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Ou=class Ou{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Ou.prototype.isMatrix2=!0;var ou=Ou;var ro=class extends Gs{constructor(e=10,t=10,n=4473924,s=8947848){n=new Ie(n),s=new Ie(s);let r=t/2,a=e/t,o=e/2,l=[],c=[];for(let d=0,f=0,g=-o;d<=t;d++,g+=a){l.push(-o,0,g,o,0,g),l.push(g,0,-o,g,0,o);let M=d===r?n:s;M.toArray(c,f),f+=3,M.toArray(c,f),f+=3,M.toArray(c,f),f+=3,M.toArray(c,f),f+=3}let h=new Ht;h.setAttribute("position",new cn(l,3)),h.setAttribute("color",new cn(c,3));let u=new Ri({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};var ao=class extends Gs{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new Ht;r.setIndex(new Pt(n,1)),r.setAttribute("position",new cn(s,3)),super(r,new Ri({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};var oo=class extends fi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Du(i,e,t,n){let s=p0(n);switch(t){case wu:return i*e;case ls:return i*e/s.components*s.byteLength;case dc:return i*e/s.components*s.byteLength;case Vn:return i*e*2/s.components*s.byteLength;case fc:return i*e*2/s.components*s.byteLength;case Eu:return i*e*3/s.components*s.byteLength;case jt:return i*e*4/s.components*s.byteLength;case pc:return i*e*4/s.components*s.byteLength;case uo:case fo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case po:case mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case gc:case xc:return Math.max(i,16)*Math.max(e,8)/4;case mc:case bc:return Math.max(i,8)*Math.max(e,8)/2;case vc:case _c:case Sc:case Mc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case yc:case go:case wc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ec:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Tc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ac:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Rc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Cc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Pc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ic:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Lc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Dc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Fc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Nc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Uc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Bc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Oc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case kc:case zc:case Hc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Vc:case Gc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case bo:case Wc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function p0(i){switch(i){case Hn:case _u:return{byteLength:1,components:1};case $r:case yu:case vn:return{byteLength:2,components:1};case hc:case uc:return{byteLength:2,components:4};case Dn:case cc:case xn:return{byteLength:4,components:1};case Su:case Mu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function nm(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function g0(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],M=u[f];M.start<=g.start+g.count+1?g.count=Math.max(g.count,M.start+M.count-g.start):(++d,u[d]=M)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let M=u[f];i.bufferSubData(c,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var b0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,x0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,v0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,y0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,S0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,M0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,w0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,E0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,T0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,A0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,R0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,C0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,P0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,I0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,D0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,F0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,N0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,U0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,B0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,O0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,k0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,z0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,H0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,V0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,G0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,W0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,j0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,q0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,X0="gl_FragColor = linearToOutputTexel( gl_FragColor );",K0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Y0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,J0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Z0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,$0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Q0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,eb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ib=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sb=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,rb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ab=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ob=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lb=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,cb=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,hb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ub=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,db=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fb=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pb=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,mb=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,gb=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,bb=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,xb=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vb=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,_b=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Eb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Ab=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ib=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Lb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Db=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Fb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Ub=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Bb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ob=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,zb=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Hb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qb=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Xb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$b=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qb=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,ex=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,tx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,nx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,ix=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,rx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ax=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,ox=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hx=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,ux=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,dx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,gx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,bx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xx=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_x=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,wx=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Ex=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Tx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cx=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Px=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ix=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Lx=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Dx=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Fx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Nx=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Ux=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bx=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Ox=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,kx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,zx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Vx=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Wx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jx=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,qx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Xx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Kx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Yx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Jx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ot={alphahash_fragment:b0,alphahash_pars_fragment:x0,alphamap_fragment:v0,alphamap_pars_fragment:_0,alphatest_fragment:y0,alphatest_pars_fragment:S0,aomap_fragment:M0,aomap_pars_fragment:w0,batching_pars_vertex:E0,batching_vertex:T0,begin_vertex:A0,beginnormal_vertex:R0,bsdfs:C0,iridescence_fragment:P0,bumpmap_pars_fragment:I0,clipping_planes_fragment:L0,clipping_planes_pars_fragment:D0,clipping_planes_pars_vertex:F0,clipping_planes_vertex:N0,color_fragment:U0,color_pars_fragment:B0,color_pars_vertex:O0,color_vertex:k0,common:z0,cube_uv_reflection_fragment:H0,defaultnormal_vertex:V0,displacementmap_pars_vertex:G0,displacementmap_vertex:W0,emissivemap_fragment:j0,emissivemap_pars_fragment:q0,colorspace_fragment:X0,colorspace_pars_fragment:K0,envmap_fragment:Y0,envmap_common_pars_fragment:J0,envmap_pars_fragment:Z0,envmap_pars_vertex:$0,envmap_physical_pars_fragment:cb,envmap_vertex:Q0,fog_vertex:eb,fog_pars_vertex:tb,fog_fragment:nb,fog_pars_fragment:ib,gradientmap_pars_fragment:sb,lightmap_pars_fragment:rb,lights_lambert_fragment:ab,lights_lambert_pars_fragment:ob,lights_pars_begin:lb,lights_toon_fragment:hb,lights_toon_pars_fragment:ub,lights_phong_fragment:db,lights_phong_pars_fragment:fb,lights_physical_fragment:pb,lights_physical_pars_fragment:mb,lights_fragment_begin:gb,lights_fragment_maps:bb,lights_fragment_end:xb,lightprobes_pars_fragment:vb,logdepthbuf_fragment:_b,logdepthbuf_pars_fragment:yb,logdepthbuf_pars_vertex:Sb,logdepthbuf_vertex:Mb,map_fragment:wb,map_pars_fragment:Eb,map_particle_fragment:Tb,map_particle_pars_fragment:Ab,metalnessmap_fragment:Rb,metalnessmap_pars_fragment:Cb,morphinstance_vertex:Pb,morphcolor_vertex:Ib,morphnormal_vertex:Lb,morphtarget_pars_vertex:Db,morphtarget_vertex:Fb,normal_fragment_begin:Nb,normal_fragment_maps:Ub,normal_pars_fragment:Bb,normal_pars_vertex:Ob,normal_vertex:kb,normalmap_pars_fragment:zb,clearcoat_normal_fragment_begin:Hb,clearcoat_normal_fragment_maps:Vb,clearcoat_pars_fragment:Gb,iridescence_pars_fragment:Wb,opaque_fragment:jb,packing:qb,premultiplied_alpha_fragment:Xb,project_vertex:Kb,dithering_fragment:Yb,dithering_pars_fragment:Jb,roughnessmap_fragment:Zb,roughnessmap_pars_fragment:$b,shadowmap_pars_fragment:Qb,shadowmap_pars_vertex:ex,shadowmap_vertex:tx,shadowmask_pars_fragment:nx,skinbase_vertex:ix,skinning_pars_vertex:sx,skinning_vertex:rx,skinnormal_vertex:ax,specularmap_fragment:ox,specularmap_pars_fragment:lx,tonemapping_fragment:cx,tonemapping_pars_fragment:hx,transmission_fragment:ux,transmission_pars_fragment:dx,uv_pars_fragment:fx,uv_pars_vertex:px,uv_vertex:mx,worldpos_vertex:gx,background_vert:bx,background_frag:xx,backgroundCube_vert:vx,backgroundCube_frag:_x,cube_vert:yx,cube_frag:Sx,depth_vert:Mx,depth_frag:wx,distance_vert:Ex,distance_frag:Tx,equirect_vert:Ax,equirect_frag:Rx,linedashed_vert:Cx,linedashed_frag:Px,meshbasic_vert:Ix,meshbasic_frag:Lx,meshlambert_vert:Dx,meshlambert_frag:Fx,meshmatcap_vert:Nx,meshmatcap_frag:Ux,meshnormal_vert:Bx,meshnormal_frag:Ox,meshphong_vert:kx,meshphong_frag:zx,meshphysical_vert:Hx,meshphysical_frag:Vx,meshtoon_vert:Gx,meshtoon_frag:Wx,points_vert:jx,points_frag:qx,shadow_vert:Xx,shadow_frag:Kx,sprite_vert:Yx,sprite_frag:Jx},Le={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new U},probesMax:{value:new U},probesResolution:{value:new U}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Fi={basic:{uniforms:Cn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:Cn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ie(0)},envMapIntensity:{value:1}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:Cn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:Cn([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:Cn([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new Ie(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:Cn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:Cn([Le.points,Le.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:Cn([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:Cn([Le.common,Le.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:Cn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:Cn([Le.sprite,Le.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:Cn([Le.common,Le.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:Cn([Le.lights,Le.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};Fi.physical={uniforms:Cn([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var Xc={r:0,b:0,g:0},Zx=new et,im=new tt;im.set(-1,0,0,0,1,0,0,0,1);function $x(i,e,t,n,s,r){let a=new Ie(0),o=s===!0?0:1,l,c,h=null,u=0,d=null;function f(y){let v=y.isScene===!0?y.background:null;if(v&&v.isTexture){let S=y.backgroundBlurriness>0;v=e.get(v,S)}return v}function g(y){let v=!1,S=f(y);S===null?b(a,o):S&&S.isColor&&(b(S,1),v=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(y,v){let S=f(v);S&&(S.isCubeTexture||S.mapping===ho)?(c===void 0&&(c=new vt(new Ms(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:Qs(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,A,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Zx.makeRotationFromEuler(v.backgroundRotation)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(im),c.material.toneMapped=ht.getTransfer(S.colorSpace)!==Tt,(h!==S||u!==S.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=S,u=S.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new vt(new mi(2,2),new pn({name:"BackgroundMaterial",uniforms:Qs(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ht.getTransfer(S.colorSpace)!==Tt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||u!==S.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=S,u=S.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function b(y,v){y.getRGB(Xc,Pu(i)),t.buffers.color.setClear(Xc.r,Xc.g,Xc.b,v,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),o=v,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,b(a,o)},render:g,addToRenderList:M,dispose:m}}function Qx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(B,J,Y,V,$){let re=!1,ae=u(B,V,Y,J);r!==ae&&(r=ae,c(r.object)),re=f(B,V,Y,$),re&&g(B,V,Y,$),$!==null&&e.update($,i.ELEMENT_ARRAY_BUFFER),(re||a)&&(a=!1,S(B,J,Y,V),$!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function l(){return i.createVertexArray()}function c(B){return i.bindVertexArray(B)}function h(B){return i.deleteVertexArray(B)}function u(B,J,Y,V){let $=V.wireframe===!0,re=n[J.id];re===void 0&&(re={},n[J.id]=re);let ae=B.isInstancedMesh===!0?B.id:0,k=re[ae];k===void 0&&(k={},re[ae]=k);let O=k[Y.id];O===void 0&&(O={},k[Y.id]=O);let Z=O[$];return Z===void 0&&(Z=d(l()),O[$]=Z),Z}function d(B){let J=[],Y=[],V=[];for(let $=0;$<t;$++)J[$]=0,Y[$]=0,V[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:J,enabledAttributes:Y,attributeDivisors:V,object:B,attributes:{},index:null}}function f(B,J,Y,V){let $=r.attributes,re=J.attributes,ae=0,k=Y.getAttributes();for(let O in k)if(k[O].location>=0){let ee=$[O],Ve=re[O];if(Ve===void 0&&(O==="instanceMatrix"&&B.instanceMatrix&&(Ve=B.instanceMatrix),O==="instanceColor"&&B.instanceColor&&(Ve=B.instanceColor)),ee===void 0||ee.attribute!==Ve||Ve&&ee.data!==Ve.data)return!0;ae++}return r.attributesNum!==ae||r.index!==V}function g(B,J,Y,V){let $={},re=J.attributes,ae=0,k=Y.getAttributes();for(let O in k)if(k[O].location>=0){let ee=re[O];ee===void 0&&(O==="instanceMatrix"&&B.instanceMatrix&&(ee=B.instanceMatrix),O==="instanceColor"&&B.instanceColor&&(ee=B.instanceColor));let Ve={};Ve.attribute=ee,ee&&ee.data&&(Ve.data=ee.data),$[O]=Ve,ae++}r.attributes=$,r.attributesNum=ae,r.index=V}function M(){let B=r.newAttributes;for(let J=0,Y=B.length;J<Y;J++)B[J]=0}function b(B){m(B,0)}function m(B,J){let Y=r.newAttributes,V=r.enabledAttributes,$=r.attributeDivisors;Y[B]=1,V[B]===0&&(i.enableVertexAttribArray(B),V[B]=1),$[B]!==J&&(i.vertexAttribDivisor(B,J),$[B]=J)}function y(){let B=r.newAttributes,J=r.enabledAttributes;for(let Y=0,V=J.length;Y<V;Y++)J[Y]!==B[Y]&&(i.disableVertexAttribArray(Y),J[Y]=0)}function v(B,J,Y,V,$,re,ae){ae===!0?i.vertexAttribIPointer(B,J,Y,$,re):i.vertexAttribPointer(B,J,Y,V,$,re)}function S(B,J,Y,V){M();let $=V.attributes,re=Y.getAttributes(),ae=J.defaultAttributeValues;for(let k in re){let O=re[k];if(O.location>=0){let Z=$[k];if(Z===void 0&&(k==="instanceMatrix"&&B.instanceMatrix&&(Z=B.instanceMatrix),k==="instanceColor"&&B.instanceColor&&(Z=B.instanceColor)),Z!==void 0){let ee=Z.normalized,Ve=Z.itemSize,Re=e.get(Z);if(Re===void 0)continue;let ft=Re.buffer,Qe=Re.type,ct=Re.bytesPerElement,Q=Qe===i.INT||Qe===i.UNSIGNED_INT||Z.gpuType===cc;if(Z.isInterleavedBufferAttribute){let de=Z.data,De=de.stride,$e=Z.offset;if(de.isInstancedInterleavedBuffer){for(let Be=0;Be<O.locationSize;Be++)m(O.location+Be,de.meshPerAttribute);B.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Be=0;Be<O.locationSize;Be++)b(O.location+Be);i.bindBuffer(i.ARRAY_BUFFER,ft);for(let Be=0;Be<O.locationSize;Be++)v(O.location+Be,Ve/O.locationSize,Qe,ee,De*ct,($e+Ve/O.locationSize*Be)*ct,Q)}else{if(Z.isInstancedBufferAttribute){for(let de=0;de<O.locationSize;de++)m(O.location+de,Z.meshPerAttribute);B.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let de=0;de<O.locationSize;de++)b(O.location+de);i.bindBuffer(i.ARRAY_BUFFER,ft);for(let de=0;de<O.locationSize;de++)v(O.location+de,Ve/O.locationSize,Qe,ee,Ve*ct,Ve/O.locationSize*de*ct,Q)}}else if(ae!==void 0){let ee=ae[k];if(ee!==void 0)switch(ee.length){case 2:i.vertexAttrib2fv(O.location,ee);break;case 3:i.vertexAttrib3fv(O.location,ee);break;case 4:i.vertexAttrib4fv(O.location,ee);break;default:i.vertexAttrib1fv(O.location,ee)}}}}y()}function T(){I();for(let B in n){let J=n[B];for(let Y in J){let V=J[Y];for(let $ in V){let re=V[$];for(let ae in re)h(re[ae].object),delete re[ae];delete V[$]}}delete n[B]}}function A(B){if(n[B.id]===void 0)return;let J=n[B.id];for(let Y in J){let V=J[Y];for(let $ in V){let re=V[$];for(let ae in re)h(re[ae].object),delete re[ae];delete V[$]}}delete n[B.id]}function P(B){for(let J in n){let Y=n[J];for(let V in Y){let $=Y[V];if($[B.id]===void 0)continue;let re=$[B.id];for(let ae in re)h(re[ae].object),delete re[ae];delete $[B.id]}}}function E(B){for(let J in n){let Y=n[J],V=B.isInstancedMesh===!0?B.id:0,$=Y[V];if($!==void 0){for(let re in $){let ae=$[re];for(let k in ae)h(ae[k].object),delete ae[k];delete $[re]}delete Y[V],Object.keys(Y).length===0&&delete n[J]}}}function I(){N(),a=!0,r!==s&&(r=s,c(r.object))}function N(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:N,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfObject:E,releaseStatesOfProgram:P,initAttributes:M,enableAttribute:b,disableUnusedAttributes:y}}function ev(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function tv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let P=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(P){return!(P!==jt&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){let E=P===vn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==Hn&&P!==xn&&!E&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Xe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&d===!1&&Xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),b=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:b,maxAttributes:m,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:S,maxSamples:T,samples:A}}function nv(i){let e=this,t=null,n=0,s=!1,r=!1,a=new wn,o=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,M=u.clipIntersection,b=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!b)r?h(null):c();else{let y=r?0:n,v=y*4,S=m.clippingState||null;l.value=S,S=h(g,d,v,f);for(let T=0;T!==v;++T)S[T]=t[T];m.clippingState=S,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let M=u!==null?u.length:0,b=null;if(M!==0){if(b=l.value,g!==!0||b===null){let m=f+M*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(b===null||b.length<m)&&(b=new Float32Array(m));for(let v=0,S=f;v!==M;++v,S+=4)a.copy(u[v]).applyMatrix4(y,o),a.normal.toArray(b,S),b[S+3]=a.constant}l.value=b,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,b}}var na=4,iv=6,sv=20,rv=256,vo=new Qn,Np=new Ie,ku=null,zu=0,Hu=0,Vu=!1,av=new U,er=new U,sa=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=av}=r;ku=this._renderer.getRenderTarget(),zu=this._renderer.getActiveCubeFace(),Hu=this._renderer.getActiveMipmapLevel(),Vu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Op(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(ku,zu,Hu),this._renderer.xr.enabled=Vu,e.scissorTest=!1,ta(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ts||e.mapping===Js?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ku=this._renderer.getRenderTarget(),zu=this._renderer.getActiveCubeFace(),Hu=this._renderer.getActiveMipmapLevel(),Vu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ct,minFilter:Ct,generateMipmaps:!1,type:vn,format:jt,colorSpace:zt,depthBuffer:!1},s=Up(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Up(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=ov(r)),this._blurMaterial=cv(r,e,t),this._ggxMaterial=lv(r,e,t)}return s}_compileMaterial(e){let t=new vt(new Ht,e);this._renderer.compile(t,vo)}_sceneToCubeUV(e,t,n,s,r){let l=new Kt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Np),u.toneMapping=gi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new vt(new Ms,new On({name:"PMREM.Background",side:gn,depthWrite:!1,depthTest:!1})));let M=this._backgroundBox,b=M.material,m=!1,y=e.background;y?y.isColor&&(b.color.copy(y),e.background=null,m=!0):(b.color.copy(Np),m=!0);for(let v=0;v<6;v++){let S=v%3;S===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[v],r.y,r.z)):S===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[v]));let T=this._cubeSize;ta(s,S*T,v>2?T:0,T,T),u.setRenderTarget(s),m&&u.render(M,l),u.render(e,l)}u.toneMapping=f,u.autoClear=d,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ts||e.mapping===Js;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Op()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bp());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;ta(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,vo)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-h*h),d=c*1.25,f=u*d,{_lodMax:g}=this,M=this._sizeLods[n],b=3*M*(n>g-na?n-g+na:0),m=4*(this._cubeSize-M);l.envMap.value=e.texture,l.roughness.value=f,l.mipInt.value=g-t,ta(r,b,m,3*M,2*M),s.setRenderTarget(r),s.render(o,vo),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=g-n,ta(e,b,m,3*M,2*M),s.setRenderTarget(e),s.render(o,vo)}_blur(e,t,n,s){let r=this._pingPongRenderTarget,a=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,n,a),this._blurPass(r,e,n,n,a)}_blurPass(e,t,n,s,r){let a=this._renderer,o=this._blurMaterial,l=this._lodMeshes[s];l.material=o;let c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-n;let h=this._sizeLods[s],u=3*h*(s>this._lodMax-na?s-this._lodMax+na:0),d=4*(this._cubeSize-h);ta(t,u,d,3*h,2*h),a.setRenderTarget(t),a.render(l,vo)}};function ov(i){let e=[],t=[],n=i,s=i-na+1+iv;for(let r=0;r<s;r++){let a=Math.pow(2,n);e.push(a);let o=1/(a-2),l=-o,c=1+o,h=[l,l,c,l,c,c,l,l,c,c,l,c],u=6,d=6,f=3,g=new Float32Array(f*d*u),M=new Float32Array(f*d*u);for(let m=0;m<u;m++){let y=m%3*2/3-1,v=m>2?0:-1,S=[y,v,0,y+2/3,v,0,y+2/3,v+1,0,y,v,0,y+2/3,v+1,0,y,v+1,0];g.set(S,f*d*m);for(let T=0;T<d;T++){let A=h[T*2]*2-1,P=h[T*2+1]*2-1;m===0?er.set(1,P,A):m===1?er.set(-A,1,-P):m===2?er.set(-A,P,1):m===3?er.set(-1,P,-A):m===4?er.set(-A,-1,P):er.set(A,P,-1),er.toArray(M,(m*d+T)*f)}}let b=new Ht;b.setAttribute("position",new Pt(g,f)),b.setAttribute("outputDirection",new Pt(M,f)),t.push(new vt(b,null)),n>na&&n--}return{lodMeshes:t,sizeLods:e}}function Up(i,e,t){let n=new hn(i,e,t);return n.texture.mapping=ho,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ta(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function lv(i,e,t){return new pn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:rv,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Zc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Li,depthTest:!1,depthWrite:!1})}function cv(i,e,t){return new pn({name:"SphericalGaussianBlur",defines:{SAMPLES:sv,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Zc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

				vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, outputDirection ) );
				vec3 bitangent = cross( outputDirection, tangent );

				// Truncate the kernel at three standard deviations or at the antipode.
				float thetaMax = min( 3.0 * sigma, PI );
				float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

				vec3 accumColor = vec3( 0.0 );
				float accumWeight = 0.0;

				for ( int i = 0; i < SAMPLES; i ++ ) {

					// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
					float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
					float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
					float phi = float( i ) * GOLDEN_ANGLE;

					vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
					vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

					// Correct the planar sample density to solid angle.
					float weight = sin( theta ) / theta;

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Bp(){return new pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Op(){return new pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Zc(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Yc=class extends hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ja(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Ms(5,5,5),r=new pn({name:"CubemapFromEquirect",uniforms:Qs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:Li});r.uniforms.tEquirect.value=t;let a=new vt(s,r),o=t.minFilter;return t.minFilter===ei&&(t.minFilter=Ct),new sc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}};function hv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Jr||f===oc)if(e.has(d)){let g=e.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let M=new Yc(g.height);return M.fromEquirectangularTexture(i,d),e.set(d,M),d.addEventListener("dispose",c),o(M.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture){let f=d.mapping,g=f===Jr||f===oc,M=f===Ts||f===Js;if(g||M){let b=t.get(d),m=b!==void 0?b.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new sa(i)),b=g?n.fromEquirectangular(d,b):n.fromCubemap(d,b),b.texture.pmremVersion=d.pmremVersion,t.set(d,b),b.texture;if(b!==void 0)return b.texture;{let y=d.image;return g&&y&&y.height>0||M&&y&&l(y)?(n===null&&(n=new sa(i)),b=g?n.fromEquirectangular(d):n.fromCubemap(d),b.texture.pmremVersion=d.pmremVersion,t.set(d,b),d.addEventListener("dispose",h),b.texture):null}}}return d}function o(d,f){return f===Jr?d.mapping=Ts:f===oc&&(d.mapping=Js),d}function l(d){let f=0,g=6;for(let M=0;M<g;M++)d[M]!==void 0&&f++;return f===g}function c(d){let f=d.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function uv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Os("WebGLRenderer: "+n+" extension not supported."),s}}}function dv(i,e,t,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,g=u.attributes.position,M=0;if(g===void 0)return;if(f!==null){let y=f.array;M=f.version;for(let v=0,S=y.length;v<S;v+=3){let T=y[v+0],A=y[v+1],P=y[v+2];d.push(T,A,A,P,P,T)}}else{let y=g.array;M=g.version;for(let v=0,S=y.length/3-1;v<S;v+=3){let T=v+0,A=v+1,P=v+2;d.push(T,A,A,P,P,T)}}let b=new(g.count>=65535?za:ka)(d,1);b.version=M;let m=r.get(u);m&&e.remove(m),r.set(u,b)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function fv(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let M=0;for(let b=0;b<f;b++)M+=d[b];t.update(M,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function pv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Je("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function mv(i,e,t){let n=new WeakMap,s=new It;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let I=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,b=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],v=0;f===!0&&(v=1),g===!0&&(v=2),M===!0&&(v=3);let S=o.attributes.position.count*v,T=1;S>e.maxTextureSize&&(T=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let A=new Float32Array(S*T*4*u),P=new Oa(A,S,T,u);P.type=xn,P.needsUpdate=!0;let E=v*4;for(let N=0;N<u;N++){let B=b[N],J=m[N],Y=y[N],V=S*T*4*N;for(let $=0;$<B.count;$++){let re=$*E;f===!0&&(s.fromBufferAttribute(B,$),A[V+re+0]=s.x,A[V+re+1]=s.y,A[V+re+2]=s.z,A[V+re+3]=0),g===!0&&(s.fromBufferAttribute(J,$),A[V+re+4]=s.x,A[V+re+5]=s.y,A[V+re+6]=s.z,A[V+re+7]=0),M===!0&&(s.fromBufferAttribute(Y,$),A[V+re+8]=s.x,A[V+re+9]=s.y,A[V+re+10]=s.z,A[V+re+11]=Y.itemSize===4?s.w:1)}}d={count:u,texture:P,size:new ke(S,T)},n.set(o,d),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let M=0;M<c.length;M++)f+=c[M];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function gv(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var bv={[co]:"LINEAR_TONE_MAPPING",[pu]:"REINHARD_TONE_MAPPING",[mu]:"CINEON_TONE_MAPPING",[gu]:"ACES_FILMIC_TONE_MAPPING",[xu]:"AGX_TONE_MAPPING",[Yr]:"NEUTRAL_TONE_MAPPING",[bu]:"CUSTOM_TONE_MAPPING"};function xv(i,e,t,n,s,r){let a=new hn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=new Ht;c.setAttribute("position",new cn([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new cn([0,2,0,0,2,0],2));let h=new Kl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new vt(c,h),d=new Qn(-1,1,1,-1,0,1),f=null,g=null,M=!1,b,m=null,y=[],v=!1;this.setSize=function(S,T){a.setSize(S,T),o!==null&&o.setSize(S,T),l!==null&&l.setSize(S,T);for(let A=0;A<y.length;A++){let P=y[A];P.setSize&&P.setSize(S,T)}},this.setEffects=function(S){y=S,v=y.length>0&&y[0].isRenderPass===!0;let T=a.width,A=a.height;y.length>0&&o===null&&(o=new hn(T,A,{type:vn,depthBuffer:!1,stencilBuffer:!1}),l=new hn(T,A,{type:vn,depthBuffer:!1,stencilBuffer:!1}));for(let P=0;P<y.length;P++){let E=y[P];E.setSize&&E.setSize(T,A)}},this.begin=function(S,T){if(M||S.toneMapping===gi&&y.length===0)return!1;if(m=T,T!==null){let A=T.width,P=T.height;(a.width!==A||a.height!==P)&&this.setSize(A,P)}return v===!1&&S.setRenderTarget(a),b=S.toneMapping,S.toneMapping=gi,!0},this.hasRenderPass=function(){return v},this.end=function(S,T){S.toneMapping=b,M=!0;let A=a,P=o;for(let E=0;E<y.length;E++){let I=y[E];I.enabled!==!1&&(I.render(S,P,A,T),I.needsSwap!==!1&&(A=P,P=P===o?l:o))}if(f!==S.outputColorSpace||g!==S.toneMapping){f=S.outputColorSpace,g=S.toneMapping,h.defines={},ht.getTransfer(f)===Tt&&(h.defines.SRGB_TRANSFER="");let E=bv[g];E&&(h.defines[E]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=A.texture,S.setRenderTarget(m),S.render(u,d),m=null,M=!1},this.isCompositing=function(){return M},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}var sm=new Qt,ju=new Zn(1,1),rm=new Oa,am=new Wl,om=new ja,kp=[],zp=[],Hp=new Float32Array(16),Vp=new Float32Array(9),Gp=new Float32Array(4);function ra(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=kp[s];if(r===void 0&&(r=new Float32Array(s),kp[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function tn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function nn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function $c(i,e){let t=zp[e];t===void 0&&(t=new Int32Array(e),zp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function vv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function _v(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2fv(this.addr,e),nn(t,e)}}function yv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(tn(t,e))return;i.uniform3fv(this.addr,e),nn(t,e)}}function Sv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4fv(this.addr,e),nn(t,e)}}function Mv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;Gp.set(n),i.uniformMatrix2fv(this.addr,!1,Gp),nn(t,n)}}function wv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;Vp.set(n),i.uniformMatrix3fv(this.addr,!1,Vp),nn(t,n)}}function Ev(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;Hp.set(n),i.uniformMatrix4fv(this.addr,!1,Hp),nn(t,n)}}function Tv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Av(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2iv(this.addr,e),nn(t,e)}}function Rv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;i.uniform3iv(this.addr,e),nn(t,e)}}function Cv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4iv(this.addr,e),nn(t,e)}}function Pv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Iv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2uiv(this.addr,e),nn(t,e)}}function Lv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;i.uniform3uiv(this.addr,e),nn(t,e)}}function Dv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4uiv(this.addr,e),nn(t,e)}}function Fv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ju.compareFunction=t.isReversedDepthBuffer()?qc:jc,r=ju):r=sm,t.setTexture2D(e||r,s)}function Nv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||am,s)}function Uv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||om,s)}function Bv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||rm,s)}function Ov(i){switch(i){case 5126:return vv;case 35664:return _v;case 35665:return yv;case 35666:return Sv;case 35674:return Mv;case 35675:return wv;case 35676:return Ev;case 5124:case 35670:return Tv;case 35667:case 35671:return Av;case 35668:case 35672:return Rv;case 35669:case 35673:return Cv;case 5125:return Pv;case 36294:return Iv;case 36295:return Lv;case 36296:return Dv;case 35678:case 36198:case 36298:case 36306:case 35682:return Fv;case 35679:case 36299:case 36307:return Nv;case 35680:case 36300:case 36308:case 36293:return Uv;case 36289:case 36303:case 36311:case 36292:return Bv}}function kv(i,e){i.uniform1fv(this.addr,e)}function zv(i,e){let t=ra(e,this.size,2);i.uniform2fv(this.addr,t)}function Hv(i,e){let t=ra(e,this.size,3);i.uniform3fv(this.addr,t)}function Vv(i,e){let t=ra(e,this.size,4);i.uniform4fv(this.addr,t)}function Gv(i,e){let t=ra(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Wv(i,e){let t=ra(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function jv(i,e){let t=ra(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function qv(i,e){i.uniform1iv(this.addr,e)}function Xv(i,e){i.uniform2iv(this.addr,e)}function Kv(i,e){i.uniform3iv(this.addr,e)}function Yv(i,e){i.uniform4iv(this.addr,e)}function Jv(i,e){i.uniform1uiv(this.addr,e)}function Zv(i,e){i.uniform2uiv(this.addr,e)}function $v(i,e){i.uniform3uiv(this.addr,e)}function Qv(i,e){i.uniform4uiv(this.addr,e)}function e_(i,e,t){let n=this.cache,s=e.length,r=$c(t,s);tn(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ju:a=sm;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function t_(i,e,t){let n=this.cache,s=e.length,r=$c(t,s);tn(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||am,r[a])}function n_(i,e,t){let n=this.cache,s=e.length,r=$c(t,s);tn(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||om,r[a])}function i_(i,e,t){let n=this.cache,s=e.length,r=$c(t,s);tn(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||rm,r[a])}function s_(i){switch(i){case 5126:return kv;case 35664:return zv;case 35665:return Hv;case 35666:return Vv;case 35674:return Gv;case 35675:return Wv;case 35676:return jv;case 5124:case 35670:return qv;case 35667:case 35671:return Xv;case 35668:case 35672:return Kv;case 35669:case 35673:return Yv;case 5125:return Jv;case 36294:return Zv;case 36295:return $v;case 36296:return Qv;case 35678:case 36198:case 36298:case 36306:case 35682:return e_;case 35679:case 36299:case 36307:return t_;case 35680:case 36300:case 36308:case 36293:return n_;case 36289:case 36303:case 36311:case 36292:return i_}}var qu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ov(t.type)}},Xu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=s_(t.type)}},Ku=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Gu=/(\w+)(\])?(\[|\.)?/g;function Wp(i,e){i.seq.push(e),i.map[e.id]=e}function r_(i,e,t){let n=i.name,s=n.length;for(Gu.lastIndex=0;;){let r=Gu.exec(n),a=Gu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Wp(t,c===void 0?new qu(o,i,e):new Xu(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Ku(o),Wp(t,u)),t=u}}}var ia=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);r_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function jp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var a_=37297,o_=0;function l_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var qp=new tt;function c_(i){ht._getMatrix(qp,ht.workingColorSpace,i);let e=`mat3( ${qp.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(i)){case Ua:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return Xe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Xp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+l_(i.getShaderSource(e),o)}else return r}function h_(i,e){let t=c_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var u_={[co]:"Linear",[pu]:"Reinhard",[mu]:"Cineon",[gu]:"ACESFilmic",[xu]:"AgX",[Yr]:"Neutral",[bu]:"Custom"};function d_(i,e){let t=u_[e];return t===void 0?(Xe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Kc=new U;function f_(){ht.getLuminanceCoefficients(Kc);let i=Kc.x.toFixed(4),e=Kc.y.toFixed(4),t=Kc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function p_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yo).join(`
`)}function m_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function g_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function yo(i){return i!==""}function Kp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Yp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var b_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yu(i){return i.replace(b_,v_)}var x_=new Map;function v_(i,e){let t=ot[e];if(t===void 0){let n=x_.get(e);if(n!==void 0)t=ot[n],Xe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Yu(t)}var __=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jp(i){return i.replace(__,y_)}function y_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Zp(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var S_={[Ks]:"SHADOWMAP_TYPE_PCF",[Xr]:"SHADOWMAP_TYPE_VSM"};function M_(i){return S_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var w_={[Ts]:"ENVMAP_TYPE_CUBE",[Js]:"ENVMAP_TYPE_CUBE",[ho]:"ENVMAP_TYPE_CUBE_UV"};function E_(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":w_[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var T_={[Js]:"ENVMAP_MODE_REFRACTION"};function A_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":T_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var R_={[lo]:"ENVMAP_BLENDING_MULTIPLY",[fp]:"ENVMAP_BLENDING_MIX",[pp]:"ENVMAP_BLENDING_ADD"};function C_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":R_[i.combine]||"ENVMAP_BLENDING_NONE"}function P_(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function I_(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=M_(t),c=E_(t),h=A_(t),u=C_(t),d=P_(t),f=p_(t),g=m_(r),M=s.createProgram(),b,m,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(yo).join(`
`),b.length>0&&(b+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(yo).join(`
`),m.length>0&&(m+=`
`)):(b=[Zp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yo).join(`
`),m=[Zp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==gi?"#define TONE_MAPPING":"",t.toneMapping!==gi?ot.tonemapping_pars_fragment:"",t.toneMapping!==gi?d_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,h_("linearToOutputTexel",t.outputColorSpace),f_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(yo).join(`
`)),a=Yu(a),a=Kp(a,t),a=Yp(a,t),o=Yu(o),o=Kp(o,t),o=Yp(o,t),a=Jp(a),o=Jp(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,b=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,m=["#define varying in",t.glslVersion===Ru?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ru?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=y+b+a,S=y+m+o,T=jp(s,s.VERTEX_SHADER,v),A=jp(s,s.FRAGMENT_SHADER,S);s.attachShader(M,T),s.attachShader(M,A),t.index0AttributeName!==void 0?s.bindAttribLocation(M,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function P(B){if(i.debug.checkShaderErrors){let J=s.getProgramInfoLog(M)||"",Y=s.getShaderInfoLog(T)||"",V=s.getShaderInfoLog(A)||"",$=J.trim(),re=Y.trim(),ae=V.trim(),k=!0,O=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,M,T,A);else{let Z=Xp(s,T,"vertex"),ee=Xp(s,A,"fragment");Je("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+$+`
`+Z+`
`+ee)}else $!==""?Xe("WebGLProgram: Program Info Log:",$):(re===""||ae==="")&&(O=!1);O&&(B.diagnostics={runnable:k,programLog:$,vertexShader:{log:re,prefix:b},fragmentShader:{log:ae,prefix:m}})}s.deleteShader(T),s.deleteShader(A),E=new ia(s,M),I=g_(s,M)}let E;this.getUniforms=function(){return E===void 0&&P(this),E};let I;this.getAttributes=function(){return I===void 0&&P(this),I};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(M,a_)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=o_++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=T,this.fragmentShader=A,this}var L_=0,Ju=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Zu(e),t.set(e,n)),n}},Zu=class{constructor(e){this.id=L_++,this.code=e,this.usedTimes=0}};function D_(i){return i===Vn||i===go||i===bo}function F_(i,e,t,n,s,r){let a=new kr,o=new Ju,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d=n.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(E){return l.add(E),E===0?"uv":`uv${E}`}function M(E,I,N,B,J,Y){let V=B.fog,$=J.geometry,re=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?B.environment:null,ae=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap,k=e.get(E.envMap||re,ae),O=k&&k.mapping===ho?k.image.height:null,Z=f[E.type];E.precision!==null&&(d=n.getMaxPrecision(E.precision),d!==E.precision&&Xe("WebGLProgram.getParameters:",E.precision,"not supported, using",d,"instead."));let ee=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Ve=ee!==void 0?ee.length:0,Re=0;$.morphAttributes.position!==void 0&&(Re=1),$.morphAttributes.normal!==void 0&&(Re=2),$.morphAttributes.color!==void 0&&(Re=3);let ft,Qe,ct,Q;if(Z){let Dt=Fi[Z];ft=Dt.vertexShader,Qe=Dt.fragmentShader}else{ft=E.vertexShader,Qe=E.fragmentShader;let Dt=o.getVertexShaderStage(E),_t=o.getFragmentShaderStage(E);o.update(E,Dt,_t),ct=Dt.id,Q=_t.id}let de=i.getRenderTarget(),De=i.state.buffers.depth.getReversed(),$e=J.isInstancedMesh===!0,Be=J.isBatchedMesh===!0,nt=!!E.map,Ot=!!E.matcap,it=!!k,pt=!!E.aoMap,Et=!!E.lightMap,ut=!!E.bumpMap&&E.wireframe===!1,Ut=!!E.normalMap,Wt=!!E.displacementMap,dn=!!E.emissiveMap,Bt=!!E.metalnessMap,Vt=!!E.roughnessMap,W=E.anisotropy>0,an=E.clearcoat>0,xt=E.dispersion>0,F=E.retroreflectivity>0,w=E.iridescence>0,X=E.sheen>0,te=E.transmission>0,le=W&&!!E.anisotropyMap,Se=an&&!!E.clearcoatMap,Ee=an&&!!E.clearcoatNormalMap,he=an&&!!E.clearcoatRoughnessMap,fe=w&&!!E.iridescenceMap,Ce=w&&!!E.iridescenceThicknessMap,Ue=X&&!!E.sheenColorMap,ye=X&&!!E.sheenRoughnessMap,Ae=!!E.specularMap,Ge=!!E.specularColorMap,ze=!!E.specularIntensityMap,je=te&&!!E.transmissionMap,H=te&&!!E.thicknessMap,ne=!!E.gradientMap,ue=!!E.alphaMap,Pe=E.alphaTest>0,Fe=!!E.alphaHash,me=!!E.extensions,Ke=gi;E.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(Ke=i.toneMapping);let We={shaderID:Z,shaderType:E.type,shaderName:E.name,vertexShader:ft,fragmentShader:Qe,defines:E.defines,customVertexShaderID:ct,customFragmentShaderID:Q,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:d,batching:Be,batchingColor:Be&&J._colorsTexture!==null,instancing:$e,instancingColor:$e&&J.instanceColor!==null,instancingMorph:$e&&J.morphTexture!==null,outputColorSpace:de===null?i.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:ht.workingColorSpace,alphaToCoverage:!!E.alphaToCoverage,map:nt,matcap:Ot,envMap:it,envMapMode:it&&k.mapping,envMapCubeUVHeight:O,aoMap:pt,lightMap:Et,bumpMap:ut,normalMap:Ut,displacementMap:Wt,emissiveMap:dn,normalMapObjectSpace:Ut&&E.normalMapType===xp,normalMapTangentSpace:Ut&&E.normalMapType===$s,packedNormalMap:Ut&&E.normalMapType===$s&&D_(E.normalMap.format),metalnessMap:Bt,roughnessMap:Vt,anisotropy:W,anisotropyMap:le,clearcoat:an,clearcoatMap:Se,clearcoatNormalMap:Ee,clearcoatRoughnessMap:he,dispersion:xt,retroreflection:F,iridescence:w,iridescenceMap:fe,iridescenceThicknessMap:Ce,sheen:X,sheenColorMap:Ue,sheenRoughnessMap:ye,specularMap:Ae,specularColorMap:Ge,specularIntensityMap:ze,transmission:te,transmissionMap:je,thicknessMap:H,gradientMap:ne,opaque:E.transparent===!1&&E.blending===Kr&&E.alphaToCoverage===!1,alphaMap:ue,alphaTest:Pe,alphaHash:Fe,combine:E.combine,mapUv:nt&&g(E.map.channel),aoMapUv:pt&&g(E.aoMap.channel),lightMapUv:Et&&g(E.lightMap.channel),bumpMapUv:ut&&g(E.bumpMap.channel),normalMapUv:Ut&&g(E.normalMap.channel),displacementMapUv:Wt&&g(E.displacementMap.channel),emissiveMapUv:dn&&g(E.emissiveMap.channel),metalnessMapUv:Bt&&g(E.metalnessMap.channel),roughnessMapUv:Vt&&g(E.roughnessMap.channel),anisotropyMapUv:le&&g(E.anisotropyMap.channel),clearcoatMapUv:Se&&g(E.clearcoatMap.channel),clearcoatNormalMapUv:Ee&&g(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&g(E.clearcoatRoughnessMap.channel),iridescenceMapUv:fe&&g(E.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&g(E.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&g(E.sheenColorMap.channel),sheenRoughnessMapUv:ye&&g(E.sheenRoughnessMap.channel),specularMapUv:Ae&&g(E.specularMap.channel),specularColorMapUv:Ge&&g(E.specularColorMap.channel),specularIntensityMapUv:ze&&g(E.specularIntensityMap.channel),transmissionMapUv:je&&g(E.transmissionMap.channel),thicknessMapUv:H&&g(E.thicknessMap.channel),alphaMapUv:ue&&g(E.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(Ut||W),vertexNormals:!!$.attributes.normal,vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:J.isPoints===!0&&!!$.attributes.uv&&(nt||ue),fog:!!V,useFog:E.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:E.wireframe===!1&&(E.flatShading===!0||$.attributes.normal===void 0&&Ut===!1&&(E.isMeshLambertMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isMeshPhysicalMaterial)),sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:De,skinning:J.isSkinnedMesh===!0,hasPositionAttribute:$.attributes.position!==void 0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:Ve,morphTextureStride:Re,numSunLights:I.sun.length,numDirLights:I.directional.length,numPointLights:I.point.length,numSpotLights:I.spot.length,numSpotLightMaps:I.spotLightMap.length,numRectAreaLights:I.rectArea.length,numHemiLights:I.hemi.length,numSunLightShadows:I.sunShadowMap.length,numDirLightShadows:I.directionalShadowMap.length,numPointLightShadows:I.pointShadowMap.length,numSpotLightShadows:I.spotShadowMap.length,numSpotLightShadowsWithMaps:I.numSpotLightShadowsWithMaps,numLightProbes:I.numLightProbes,numLightProbeGrids:Y.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ke,decodeVideoTexture:nt&&E.map.isVideoTexture===!0&&ht.getTransfer(E.map.colorSpace)===Tt,decodeVideoTextureEmissive:dn&&E.emissiveMap.isVideoTexture===!0&&ht.getTransfer(E.emissiveMap.colorSpace)===Tt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===bn,flipSided:E.side===gn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:me&&E.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(me&&E.extensions.multiDraw===!0||Be)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return We.vertexUv1s=l.has(1),We.vertexUv2s=l.has(2),We.vertexUv3s=l.has(3),l.clear(),We}function b(E){let I=[];if(E.shaderID?I.push(E.shaderID):(I.push(E.customVertexShaderID),I.push(E.customFragmentShaderID)),E.defines!==void 0)for(let N in E.defines)I.push(N),I.push(E.defines[N]);return E.isRawShaderMaterial===!1&&(m(I,E),y(I,E),I.push(i.outputColorSpace)),I.push(E.customProgramCacheKey),I.join()}function m(E,I){E.push(I.precision),E.push(I.outputColorSpace),E.push(I.envMapMode),E.push(I.envMapCubeUVHeight),E.push(I.mapUv),E.push(I.alphaMapUv),E.push(I.lightMapUv),E.push(I.aoMapUv),E.push(I.bumpMapUv),E.push(I.normalMapUv),E.push(I.displacementMapUv),E.push(I.emissiveMapUv),E.push(I.metalnessMapUv),E.push(I.roughnessMapUv),E.push(I.anisotropyMapUv),E.push(I.clearcoatMapUv),E.push(I.clearcoatNormalMapUv),E.push(I.clearcoatRoughnessMapUv),E.push(I.iridescenceMapUv),E.push(I.iridescenceThicknessMapUv),E.push(I.sheenColorMapUv),E.push(I.sheenRoughnessMapUv),E.push(I.specularMapUv),E.push(I.specularColorMapUv),E.push(I.specularIntensityMapUv),E.push(I.transmissionMapUv),E.push(I.thicknessMapUv),E.push(I.combine),E.push(I.fogExp2),E.push(I.sizeAttenuation),E.push(I.morphTargetsCount),E.push(I.morphAttributeCount),E.push(I.numSunLights),E.push(I.numDirLights),E.push(I.numPointLights),E.push(I.numSpotLights),E.push(I.numSpotLightMaps),E.push(I.numHemiLights),E.push(I.numRectAreaLights),E.push(I.numSunLightShadows),E.push(I.numDirLightShadows),E.push(I.numPointLightShadows),E.push(I.numSpotLightShadows),E.push(I.numSpotLightShadowsWithMaps),E.push(I.numLightProbes),E.push(I.shadowMapType),E.push(I.toneMapping),E.push(I.numClippingPlanes),E.push(I.numClipIntersection),E.push(I.depthPacking)}function y(E,I){a.disableAll(),I.instancing&&a.enable(0),I.instancingColor&&a.enable(1),I.instancingMorph&&a.enable(2),I.matcap&&a.enable(3),I.envMap&&a.enable(4),I.normalMapObjectSpace&&a.enable(5),I.normalMapTangentSpace&&a.enable(6),I.clearcoat&&a.enable(7),I.iridescence&&a.enable(8),I.alphaTest&&a.enable(9),I.vertexColors&&a.enable(10),I.vertexAlphas&&a.enable(11),I.vertexUv1s&&a.enable(12),I.vertexUv2s&&a.enable(13),I.vertexUv3s&&a.enable(14),I.vertexTangents&&a.enable(15),I.anisotropy&&a.enable(16),I.alphaHash&&a.enable(17),I.batching&&a.enable(18),I.dispersion&&a.enable(19),I.retroreflection&&a.enable(24),I.batchingColor&&a.enable(20),I.gradientMap&&a.enable(21),I.packedNormalMap&&a.enable(22),I.vertexNormals&&a.enable(23),E.push(a.mask),a.disableAll(),I.fog&&a.enable(0),I.useFog&&a.enable(1),I.flatShading&&a.enable(2),I.logarithmicDepthBuffer&&a.enable(3),I.reversedDepthBuffer&&a.enable(4),I.skinning&&a.enable(5),I.morphTargets&&a.enable(6),I.morphNormals&&a.enable(7),I.morphColors&&a.enable(8),I.premultipliedAlpha&&a.enable(9),I.shadowMapEnabled&&a.enable(10),I.doubleSided&&a.enable(11),I.flipSided&&a.enable(12),I.useDepthPacking&&a.enable(13),I.dithering&&a.enable(14),I.transmission&&a.enable(15),I.sheen&&a.enable(16),I.opaque&&a.enable(17),I.pointsUvs&&a.enable(18),I.decodeVideoTexture&&a.enable(19),I.decodeVideoTextureEmissive&&a.enable(20),I.alphaToCoverage&&a.enable(21),I.numLightProbeGrids>0&&a.enable(22),I.hasPositionAttribute&&a.enable(23),E.push(a.mask)}function v(E){let I=f[E.type],N;if(I){let B=Fi[I];N=Lp.clone(B.uniforms)}else N=E.uniforms;return N}function S(E,I){let N=h.get(I);return N!==void 0?++N.usedTimes:(N=new I_(i,I,E,s),c.push(N),h.set(I,N)),N}function T(E){if(--E.usedTimes===0){let I=c.indexOf(E);c[I]=c[c.length-1],c.pop(),h.delete(E.cacheKey),E.destroy()}}function A(E){o.remove(E)}function P(){o.dispose()}return{getParameters:M,getProgramCacheKey:b,getUniforms:v,acquireProgram:S,releaseProgram:T,releaseShaderCache:A,programs:c,dispose:P}}function N_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function U_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function $p(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Qp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,M,b,m){let y=i[e];return y===void 0?(y={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:M,renderOrder:d.renderOrder,z:b,group:m},i[e]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=g,y.materialVariant=a(d),y.groupOrder=M,y.renderOrder=d.renderOrder,y.z=b,y.group=m),e++,y}function l(d,f,g,M,b,m,y){y.reversedDepth===!0&&(b=-b);let v=o(d,f,g,M,b,m);g.transmission>0?n.push(v):g.transparent===!0?s.push(v):t.push(v)}function c(d,f,g,M,b,m){let y=o(d,f,g,M,b,m);g.transmission>0?n.unshift(y):g.transparent===!0?s.unshift(y):t.unshift(y)}function h(d,f){t.length>1&&t.sort(d||U_),n.length>1&&n.sort(f||$p),s.length>1&&s.sort(f||$p)}function u(){for(let d=e,f=i.length;d<f;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function B_(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Qp,i.set(n,[a])):s>=r.length?(a=new Qp,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function O_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new Ie};break;case"SpotLight":t={position:new U,direction:new U,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":t={color:new Ie,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function k_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var z_=0;function H_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function V_(i){let e=new O_,t=k_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let s=new U,r=new et,a=new et;function o(c){let h=0,u=0,d=0;for(let J=0;J<9;J++)n.probe[J].set(0,0,0);let f=0,g=0,M=0,b=0,m=0,y=0,v=0,S=0,T=0,A=0,P=0,E=0,I=0,N=0;c.sort(H_);for(let J=0,Y=c.length;J<Y;J++){let V=c[J],$=V.color,re=V.intensity,ae=V.distance,k=null;if(V.shadow&&V.shadow.map&&(V.shadow.map.texture.format===Vn?k=V.shadow.map.texture:k=V.shadow.map.depthTexture||V.shadow.map.texture),V.isAmbientLight)h+=$.r*re,u+=$.g*re,d+=$.b*re;else if(V.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(V.sh.coefficients[O],re);N++}else if(V.isSunLight){let O=e.get(V);if(O.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){let Z=V.shadow,ee=t.get(V);ee.shadowIntensity=Z.intensity,ee.shadowBias=Z.bias,ee.shadowNormalBias=Z.normalBias,ee.shadowRadius=Z.radius,ee.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[g]=ee,n.sunShadowMap[g]=k;let Ve=Z.getViewportCount();for(let Re=0;Re<Ve;Re++)n.sunShadowMatrix[M+Re]=Z.getMatrix(Re),n.sunShadowCascade[M+Re]=Z._cascadeData[Re];M+=Ve,g++}n.sun[f]=O,f++}else if(V.isDirectionalLight){let O=e.get(V);if(O.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){let Z=V.shadow,ee=t.get(V);ee.shadowIntensity=Z.intensity,ee.shadowBias=Z.bias,ee.shadowNormalBias=Z.normalBias,ee.shadowRadius=Z.radius,ee.shadowMapSize=Z.mapSize,n.directionalShadow[b]=ee,n.directionalShadowMap[b]=k,n.directionalShadowMatrix[b]=V.shadow.matrix,T++}n.directional[b]=O,b++}else if(V.isSpotLight){let O=e.get(V);O.position.setFromMatrixPosition(V.matrixWorld),O.color.copy($).multiplyScalar(re),O.distance=ae,O.coneCos=Math.cos(V.angle),O.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),O.decay=V.decay,n.spot[y]=O;let Z=V.shadow;if(V.map&&(n.spotLightMap[E]=V.map,E++,Z.updateMatrices(V),V.castShadow&&I++),n.spotLightMatrix[y]=Z.matrix,V.castShadow){let ee=t.get(V);ee.shadowIntensity=Z.intensity,ee.shadowBias=Z.bias,ee.shadowNormalBias=Z.normalBias,ee.shadowRadius=Z.radius,ee.shadowMapSize=Z.mapSize,n.spotShadow[y]=ee,n.spotShadowMap[y]=k,P++}y++}else if(V.isRectAreaLight){let O=e.get(V);O.color.copy($).multiplyScalar(re),O.halfWidth.set(V.width*.5,0,0),O.halfHeight.set(0,V.height*.5,0),n.rectArea[v]=O,v++}else if(V.isPointLight){let O=e.get(V);if(O.color.copy(V.color).multiplyScalar(V.intensity),O.distance=V.distance,O.decay=V.decay,V.castShadow){let Z=V.shadow,ee=t.get(V);ee.shadowIntensity=Z.intensity,ee.shadowBias=Z.bias,ee.shadowNormalBias=Z.normalBias,ee.shadowRadius=Z.radius,ee.shadowMapSize=Z.mapSize,ee.shadowCameraNear=Z.camera.near,ee.shadowCameraFar=Z.camera.far,n.pointShadow[m]=ee,n.pointShadowMap[m]=k,n.pointShadowMatrix[m]=V.shadow.matrix,A++}n.point[m]=O,m++}else if(V.isHemisphereLight){let O=e.get(V);O.skyColor.copy(V.color).multiplyScalar(re),O.groundColor.copy(V.groundColor).multiplyScalar(re),n.hemi[S]=O,S++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Le.LTC_FLOAT_1,n.rectAreaLTC2=Le.LTC_FLOAT_2):(n.rectAreaLTC1=Le.LTC_HALF_1,n.rectAreaLTC2=Le.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let B=n.hash;(B.sunLength!==f||B.directionalLength!==b||B.pointLength!==m||B.spotLength!==y||B.rectAreaLength!==v||B.hemiLength!==S||B.numSunShadows!==g||B.numDirectionalShadows!==T||B.numPointShadows!==A||B.numSpotShadows!==P||B.numSpotMaps!==E||B.numLightProbes!==N)&&(n.sun.length=f,n.directional.length=b,n.spot.length=y,n.rectArea.length=v,n.point.length=m,n.hemi.length=S,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=P,n.spotShadowMap.length=P,n.spotLightMatrix.length=P+E-I,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=N,B.sunLength=f,B.directionalLength=b,B.pointLength=m,B.spotLength=y,B.rectAreaLength=v,B.hemiLength=S,B.numSunShadows=g,B.numDirectionalShadows=T,B.numPointShadows=A,B.numSpotShadows=P,B.numSpotMaps=E,B.numLightProbes=N,n.version=z_++)}function l(c,h){let u=0,d=0,f=0,g=0,M=0,b=0,m=h.matrixWorldInverse;for(let y=0,v=c.length;y<v;y++){let S=c[y];if(S.isSunLight){let T=n.sun[u];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(m),u++}else if(S.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),d++}else if(S.isSpotLight){let T=n.spot[g];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),g++}else if(S.isRectAreaLight){let T=n.rectArea[M];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),T.halfWidth.set(S.width*.5,0,0),T.halfHeight.set(0,S.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),M++}else if(S.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){let T=n.hemi[b];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(m),b++}}}return{setup:o,setupView:l,state:n}}function em(i){let e=new V_(i),t=[],n=[],s=[];function r(d){u.camera=d,t.length=0,n.length=0,s.length=0}function a(d){t.push(d)}function o(d){n.push(d)}function l(d){s.push(d)}function c(){e.setup(t)}function h(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function G_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new em(i),e.set(s,[o])):r>=a.length?(o=new em(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var W_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,j_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,q_=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],X_=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],tm=new et,_o=new U,Wu=new U;function K_(i,e,t){let n=new Gr,s=new ke,r=new ke,a=new It,o=new Yl,l=new Jl,c={},h=t.maxTextureSize,u={[Ii]:gn,[gn]:Ii,[bn]:bn},d=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ke},radius:{value:4}},vertexShader:W_,fragmentShader:j_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Ht;g.setAttribute("position",new Pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new vt(g,d),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ks;let m=this.type;this.render=function(A,P,E){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||A.length===0)return;this.type===Kf&&(Xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ks);let I=i.getRenderTarget(),N=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),J=i.state;J.setBlending(Li),J.buffers.depth.getReversed()===!0?J.buffers.color.setClear(0,0,0,0):J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);let Y=m!==this.type;Y&&P.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach($=>$.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,$=A.length;V<$;V++){let re=A[V],ae=re.shadow;if(ae===void 0){Xe("WebGLShadowMap:",re,"has no shadow.");continue}if(ae.autoUpdate===!1&&ae.needsUpdate===!1)continue;s.copy(ae.mapSize);let k=ae.getFrameExtents();s.multiply(k),r.copy(ae.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/k.x),s.x=r.x*k.x,ae.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/k.y),s.y=r.y*k.y,ae.mapSize.y=r.y));let O=i.state.buffers.depth.getReversed();if(ae.camera._reversedDepth=O,ae.map===null||Y===!0){if(ae.map!==null&&(ae.map.depthTexture!==null&&(ae.map.depthTexture.dispose(),ae.map.depthTexture=null),ae.map.dispose()),this.type===Xr){if(re.isPointLight){Xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}ae.map=new hn(s.x,s.y,{format:Vn,type:vn,minFilter:Ct,magFilter:Ct,generateMipmaps:!1}),ae.map.texture.name=re.name+".shadowMap",ae.map.depthTexture=new Zn(s.x,s.y,xn),ae.map.depthTexture.name=re.name+".shadowMapDepth",ae.map.depthTexture.format=wi,ae.map.depthTexture.compareFunction=null,ae.map.depthTexture.minFilter=kt,ae.map.depthTexture.magFilter=kt}else re.isPointLight?(ae.map=new Yc(s.x),ae.map.depthTexture=new Xl(s.x,Dn)):(ae.map=new hn(s.x,s.y),ae.map.depthTexture=new Zn(s.x,s.y,Dn)),ae.map.depthTexture.name=re.name+".shadowMap",ae.map.depthTexture.format=wi,this.type===Ks?(ae.map.depthTexture.compareFunction=O?qc:jc,ae.map.depthTexture.minFilter=Ct,ae.map.depthTexture.magFilter=Ct):(ae.map.depthTexture.compareFunction=null,ae.map.depthTexture.minFilter=kt,ae.map.depthTexture.magFilter=kt);ae.camera.updateProjectionMatrix()}ae.map.isWebGLCubeRenderTarget!==!0&&(ae.map.width!==s.x||ae.map.height!==s.y)&&ae.map.setSize(s.x,s.y);let Z=ae.map.isWebGLCubeRenderTarget?6:ae.getViewportCount();re.isPointLight!==!0&&ae.updateMatrices(re,E);for(let ee=0;ee<Z;ee++){let Ve=ae.getCamera(ee);if(re.isPointLight){let Re=ae.camera,ft=ae.matrix,Qe=re.distance||Re.far;Qe!==Re.far&&(Re.far=Qe,Re.updateProjectionMatrix()),_o.setFromMatrixPosition(re.matrixWorld),Re.position.copy(_o),Wu.copy(Re.position),Wu.add(q_[ee]),Re.up.copy(X_[ee]),Re.lookAt(Wu),Re.updateMatrixWorld(),ft.makeTranslation(-_o.x,-_o.y,-_o.z),tm.multiplyMatrices(Re.projectionMatrix,Re.matrixWorldInverse),ae._frustum.setFromProjectionMatrix(tm,Re.coordinateSystem,Re.reversedDepth)}if(ae.map.isWebGLCubeRenderTarget)i.setRenderTarget(ae.map,ee),i.clear();else{ee===0&&(i.setRenderTarget(ae.map),i.clear());let Re=ae.getViewport(ee);a.set(r.x*Re.x,r.y*Re.y,r.x*Re.z,r.y*Re.w),J.viewport(a)}n=ae.getFrustum(ee),S(P,E,Ve,re,this.type)}ae.isPointLightShadow!==!0&&this.type===Xr&&y(ae,E),ae.needsUpdate=!1}m=this.type,b.needsUpdate=!1,i.setRenderTarget(I,N,B)};function y(A,P){let E=e.update(M);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null?A.mapPass=new hn(s.x,s.y,{format:Vn,type:vn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),d.uniforms.shadow_pass.value=A.map.depthTexture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(P,null,E,d,M,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(P,null,E,f,M,null)}function v(A,P,E,I){let N=null,B=E.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(B!==void 0)N=B;else if(N=E.isPointLight===!0?l:o,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let J=N.uuid,Y=P.uuid,V=c[J];V===void 0&&(V={},c[J]=V);let $=V[Y];$===void 0&&($=N.clone(),V[Y]=$,P.addEventListener("dispose",T)),N=$}if(N.visible=P.visible,N.wireframe=P.wireframe,I===Xr?N.side=P.shadowSide!==null?P.shadowSide:P.side:N.side=P.shadowSide!==null?P.shadowSide:u[P.side],N.alphaMap=P.alphaMap,N.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,N.map=P.map,N.clipShadows=P.clipShadows,N.clippingPlanes=P.clippingPlanes,N.clipIntersection=P.clipIntersection,N.displacementMap=P.displacementMap,N.displacementScale=P.displacementScale,N.displacementBias=P.displacementBias,N.wireframeLinewidth=P.wireframeLinewidth,N.linewidth=P.linewidth,E.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let J=i.properties.get(N);J.light=E}return N}function S(A,P,E,I,N){if(A.visible===!1)return;if(A.layers.test(P.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&N===Xr)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,A.matrixWorld);let Y=e.update(A),V=A.material;if(Array.isArray(V)){let $=Y.groups;for(let re=0,ae=$.length;re<ae;re++){let k=$[re],O=V[k.materialIndex];if(O&&O.visible){let Z=v(A,O,I,N);A.onBeforeShadow(i,A,P,E,Y,Z,k),i.renderBufferDirect(E,null,Y,Z,A,k),A.onAfterShadow(i,A,P,E,Y,Z,k)}}}else if(V.visible){let $=v(A,V,I,N);A.onBeforeShadow(i,A,P,E,Y,$,null),i.renderBufferDirect(E,null,Y,$,A,null),A.onAfterShadow(i,A,P,E,Y,$,null)}}let J=A.children;for(let Y=0,V=J.length;Y<V;Y++)S(J[Y],P,E,I,N)}function T(A){A.target.removeEventListener("dispose",T);for(let E in c){let I=c[E],N=A.target.uuid;N in I&&(I[N].dispose(),delete I[N])}}}function Y_(i,e){function t(){let H=!1,ne=new It,ue=null,Pe=new It(0,0,0,0);return{setMask:function(Fe){ue!==Fe&&!H&&(i.colorMask(Fe,Fe,Fe,Fe),ue=Fe)},setLocked:function(Fe){H=Fe},setClear:function(Fe,me,Ke,We,Dt){Dt===!0&&(Fe*=We,me*=We,Ke*=We),ne.set(Fe,me,Ke,We),Pe.equals(ne)===!1&&(i.clearColor(Fe,me,Ke,We),Pe.copy(ne))},reset:function(){H=!1,ue=null,Pe.set(-1,0,0,0)}}}function n(){let H=!1,ne=!1,ue=null,Pe=null,Fe=null;return{setReversed:function(me){if(ne!==me){let Ke=e.get("EXT_clip_control");me?Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT):Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT),ne=me;let We=Fe;Fe=null,this.setClear(We)}},getReversed:function(){return ne},setTest:function(me){me?de(i.DEPTH_TEST):De(i.DEPTH_TEST)},setMask:function(me){ue!==me&&!H&&(i.depthMask(me),ue=me)},setFunc:function(me){if(ne&&(me=Cp[me]),Pe!==me){switch(me){case Nl:i.depthFunc(i.NEVER);break;case Ul:i.depthFunc(i.ALWAYS);break;case Bl:i.depthFunc(i.LESS);break;case Dr:i.depthFunc(i.LEQUAL);break;case Ol:i.depthFunc(i.EQUAL);break;case kl:i.depthFunc(i.GEQUAL);break;case zl:i.depthFunc(i.GREATER);break;case Hl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Pe=me}},setLocked:function(me){H=me},setClear:function(me){Fe!==me&&(Fe=me,ne&&(me=1-me),i.clearDepth(me))},reset:function(){H=!1,ue=null,Pe=null,Fe=null,ne=!1}}}function s(){let H=!1,ne=null,ue=null,Pe=null,Fe=null,me=null,Ke=null,We=null,Dt=null;return{setTest:function(_t){H||(_t?de(i.STENCIL_TEST):De(i.STENCIL_TEST))},setMask:function(_t){ne!==_t&&!H&&(i.stencilMask(_t),ne=_t)},setFunc:function(_t,Wn,Yn){(ue!==_t||Pe!==Wn||Fe!==Yn)&&(i.stencilFunc(_t,Wn,Yn),ue=_t,Pe=Wn,Fe=Yn)},setOp:function(_t,Wn,Yn){(me!==_t||Ke!==Wn||We!==Yn)&&(i.stencilOp(_t,Wn,Yn),me=_t,Ke=Wn,We=Yn)},setLocked:function(_t){H=_t},setClear:function(_t){Dt!==_t&&(i.clearStencil(_t),Dt=_t)},reset:function(){H=!1,ne=null,ue=null,Pe=null,Fe=null,me=null,Ke=null,We=null,Dt=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},d={},f=new WeakMap,g=[],M=null,b=!1,m=null,y=null,v=null,S=null,T=null,A=null,P=null,E=new Ie(0,0,0),I=0,N=!1,B=null,J=null,Y=null,V=null,$=null,re=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ae=!1,k=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(O)[1]),ae=k>=1):O.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),ae=k>=2);let Z=null,ee={},Ve=i.getParameter(i.SCISSOR_BOX),Re=i.getParameter(i.VIEWPORT),ft=new It().fromArray(Ve),Qe=new It().fromArray(Re);function ct(H,ne,ue,Pe){let Fe=new Uint8Array(4),me=i.createTexture();i.bindTexture(H,me),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ke=0;Ke<ue;Ke++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(ne,0,i.RGBA,1,1,Pe,0,i.RGBA,i.UNSIGNED_BYTE,Fe):i.texImage2D(ne+Ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Fe);return me}let Q={};Q[i.TEXTURE_2D]=ct(i.TEXTURE_2D,i.TEXTURE_2D,1),Q[i.TEXTURE_CUBE_MAP]=ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[i.TEXTURE_2D_ARRAY]=ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Q[i.TEXTURE_3D]=ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),de(i.DEPTH_TEST),a.setFunc(Dr),ut(!1),Ut(lu),de(i.CULL_FACE),pt(Li);function de(H){h[H]!==!0&&(i.enable(H),h[H]=!0)}function De(H){h[H]!==!1&&(i.disable(H),h[H]=!1)}function $e(H,ne){return d[H]!==ne?(i.bindFramebuffer(H,ne),d[H]=ne,H===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ne),H===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ne),!0):!1}function Be(H,ne){let ue=g,Pe=!1;if(H){ue=f.get(ne),ue===void 0&&(ue=[],f.set(ne,ue));let Fe=H.textures;if(ue.length!==Fe.length||ue[0]!==i.COLOR_ATTACHMENT0){for(let me=0,Ke=Fe.length;me<Ke;me++)ue[me]=i.COLOR_ATTACHMENT0+me;ue.length=Fe.length,Pe=!0}}else ue[0]!==i.BACK&&(ue[0]=i.BACK,Pe=!0);Pe&&i.drawBuffers(ue)}function nt(H){return M!==H?(i.useProgram(H),M=H,!0):!1}let Ot={[Ys]:i.FUNC_ADD,[Jf]:i.FUNC_SUBTRACT,[Zf]:i.FUNC_REVERSE_SUBTRACT};Ot[$f]=i.MIN,Ot[Qf]=i.MAX;let it={[ep]:i.ZERO,[tp]:i.ONE,[np]:i.SRC_COLOR,[du]:i.SRC_ALPHA,[lp]:i.SRC_ALPHA_SATURATE,[ap]:i.DST_COLOR,[sp]:i.DST_ALPHA,[ip]:i.ONE_MINUS_SRC_COLOR,[fu]:i.ONE_MINUS_SRC_ALPHA,[op]:i.ONE_MINUS_DST_COLOR,[rp]:i.ONE_MINUS_DST_ALPHA,[cp]:i.CONSTANT_COLOR,[hp]:i.ONE_MINUS_CONSTANT_COLOR,[up]:i.CONSTANT_ALPHA,[dp]:i.ONE_MINUS_CONSTANT_ALPHA};function pt(H,ne,ue,Pe,Fe,me,Ke,We,Dt,_t){if(H===Li){b===!0&&(De(i.BLEND),b=!1);return}if(b===!1&&(de(i.BLEND),b=!0),H!==Yf){if(H!==m||_t!==N){if((y!==Ys||T!==Ys)&&(i.blendEquation(i.FUNC_ADD),y=Ys,T=Ys),_t)switch(H){case Kr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cu:i.blendFunc(i.ONE,i.ONE);break;case hu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case uu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Je("WebGLState: Invalid blending: ",H);break}else switch(H){case Kr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case hu:Je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case uu:Je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Je("WebGLState: Invalid blending: ",H);break}v=null,S=null,A=null,P=null,E.set(0,0,0),I=0,m=H,N=_t}return}Fe=Fe||ne,me=me||ue,Ke=Ke||Pe,(ne!==y||Fe!==T)&&(i.blendEquationSeparate(Ot[ne],Ot[Fe]),y=ne,T=Fe),(ue!==v||Pe!==S||me!==A||Ke!==P)&&(i.blendFuncSeparate(it[ue],it[Pe],it[me],it[Ke]),v=ue,S=Pe,A=me,P=Ke),(We.equals(E)===!1||Dt!==I)&&(i.blendColor(We.r,We.g,We.b,Dt),E.copy(We),I=Dt),m=H,N=!1}function Et(H,ne){H.side===bn?De(i.CULL_FACE):de(i.CULL_FACE);let ue=H.side===gn;ne&&(ue=!ue),ut(ue),H.blending===Kr&&H.transparent===!1?pt(Li):pt(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),r.setMask(H.colorWrite);let Pe=H.stencilWrite;o.setTest(Pe),Pe&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),dn(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?de(i.SAMPLE_ALPHA_TO_COVERAGE):De(i.SAMPLE_ALPHA_TO_COVERAGE)}function ut(H){B!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),B=H)}function Ut(H){H!==qf?(de(i.CULL_FACE),H!==J&&(H===lu?i.cullFace(i.BACK):H===Xf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):De(i.CULL_FACE),J=H}function Wt(H){H!==Y&&(ae&&i.lineWidth(H),Y=H)}function dn(H,ne,ue){H?(de(i.POLYGON_OFFSET_FILL),(V!==ne||$!==ue)&&(V=ne,$=ue,a.getReversed()&&(ne=-ne),i.polygonOffset(ne,ue))):De(i.POLYGON_OFFSET_FILL)}function Bt(H){H?de(i.SCISSOR_TEST):De(i.SCISSOR_TEST)}function Vt(H){H===void 0&&(H=i.TEXTURE0+re-1),Z!==H&&(i.activeTexture(H),Z=H)}function W(H,ne,ue){ue===void 0&&(Z===null?ue=i.TEXTURE0+re-1:ue=Z);let Pe=ee[ue];Pe===void 0&&(Pe={type:void 0,texture:void 0},ee[ue]=Pe),(Pe.type!==H||Pe.texture!==ne)&&(Z!==ue&&(i.activeTexture(ue),Z=ue),i.bindTexture(H,ne||Q[H]),Pe.type=H,Pe.texture=ne)}function an(){let H=ee[Z];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function xt(){try{i.compressedTexImage2D(...arguments)}catch(H){Je("WebGLState:",H)}}function F(){try{i.compressedTexImage3D(...arguments)}catch(H){Je("WebGLState:",H)}}function w(){try{i.texSubImage2D(...arguments)}catch(H){Je("WebGLState:",H)}}function X(){try{i.texSubImage3D(...arguments)}catch(H){Je("WebGLState:",H)}}function te(){try{i.compressedTexSubImage2D(...arguments)}catch(H){Je("WebGLState:",H)}}function le(){try{i.compressedTexSubImage3D(...arguments)}catch(H){Je("WebGLState:",H)}}function Se(){try{i.texStorage2D(...arguments)}catch(H){Je("WebGLState:",H)}}function Ee(){try{i.texStorage3D(...arguments)}catch(H){Je("WebGLState:",H)}}function he(){try{i.texImage2D(...arguments)}catch(H){Je("WebGLState:",H)}}function fe(){try{i.texImage3D(...arguments)}catch(H){Je("WebGLState:",H)}}function Ce(H){return u[H]!==void 0?u[H]:i.getParameter(H)}function Ue(H,ne){u[H]!==ne&&(i.pixelStorei(H,ne),u[H]=ne)}function ye(H){ft.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),ft.copy(H))}function Ae(H){Qe.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),Qe.copy(H))}function Ge(H,ne){let ue=c.get(ne);ue===void 0&&(ue=new WeakMap,c.set(ne,ue));let Pe=ue.get(H);Pe===void 0&&(Pe=i.getUniformBlockIndex(ne,H.name),ue.set(H,Pe))}function ze(H,ne){let Pe=c.get(ne).get(H);l.get(ne)!==Pe&&(i.uniformBlockBinding(ne,Pe,H.__bindingPointIndex),l.set(ne,Pe))}function je(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},Z=null,ee={},d={},f=new WeakMap,g=[],M=null,b=!1,m=null,y=null,v=null,S=null,T=null,A=null,P=null,E=new Ie(0,0,0),I=0,N=!1,B=null,J=null,Y=null,V=null,$=null,ft.set(0,0,i.canvas.width,i.canvas.height),Qe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:de,disable:De,bindFramebuffer:$e,drawBuffers:Be,useProgram:nt,setBlending:pt,setMaterial:Et,setFlipSided:ut,setCullFace:Ut,setLineWidth:Wt,setPolygonOffset:dn,setScissorTest:Bt,activeTexture:Vt,bindTexture:W,unbindTexture:an,compressedTexImage2D:xt,compressedTexImage3D:F,texImage2D:he,texImage3D:fe,pixelStorei:Ue,getParameter:Ce,updateUBOMapping:Ge,uniformBlockBinding:ze,texStorage2D:Se,texStorage3D:Ee,texSubImage2D:w,texSubImage3D:X,compressedTexSubImage2D:te,compressedTexSubImage3D:le,scissor:ye,viewport:Ae,reset:je}}function J_(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ke,h=new WeakMap,u=new Set,d,f=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(F,w){return g?new OffscreenCanvas(F,w):Ur("canvas")}function b(F,w,X){let te=1,le=xt(F);if((le.width>X||le.height>X)&&(te=X/Math.max(le.width,le.height)),te<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let Se=Math.floor(te*le.width),Ee=Math.floor(te*le.height);d===void 0&&(d=M(Se,Ee));let he=w?M(Se,Ee):d;return he.width=Se,he.height=Ee,he.getContext("2d").drawImage(F,0,0,Se,Ee),Xe("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+Se+"x"+Ee+")."),he}else return"data"in F&&Xe("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),F;return F}function m(F){return F.generateMipmaps}function y(F){i.generateMipmap(F)}function v(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(F,w,X,te,le,Se=!1){if(F!==null){if(i[F]!==void 0)return i[F];Xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let Ee;te&&(Ee=e.get("EXT_texture_norm16"),Ee||Xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let he=w;if(w===i.RED&&(X===i.FLOAT&&(he=i.R32F),X===i.HALF_FLOAT&&(he=i.R16F),X===i.UNSIGNED_BYTE&&(he=i.R8),X===i.UNSIGNED_SHORT&&Ee&&(he=Ee.R16_EXT),X===i.SHORT&&Ee&&(he=Ee.R16_SNORM_EXT)),w===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(he=i.R8UI),X===i.UNSIGNED_SHORT&&(he=i.R16UI),X===i.UNSIGNED_INT&&(he=i.R32UI),X===i.BYTE&&(he=i.R8I),X===i.SHORT&&(he=i.R16I),X===i.INT&&(he=i.R32I)),w===i.RG&&(X===i.FLOAT&&(he=i.RG32F),X===i.HALF_FLOAT&&(he=i.RG16F),X===i.UNSIGNED_BYTE&&(he=i.RG8),X===i.UNSIGNED_SHORT&&Ee&&(he=Ee.RG16_EXT),X===i.SHORT&&Ee&&(he=Ee.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(he=i.RG8UI),X===i.UNSIGNED_SHORT&&(he=i.RG16UI),X===i.UNSIGNED_INT&&(he=i.RG32UI),X===i.BYTE&&(he=i.RG8I),X===i.SHORT&&(he=i.RG16I),X===i.INT&&(he=i.RG32I)),w===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(he=i.RGB8UI),X===i.UNSIGNED_SHORT&&(he=i.RGB16UI),X===i.UNSIGNED_INT&&(he=i.RGB32UI),X===i.BYTE&&(he=i.RGB8I),X===i.SHORT&&(he=i.RGB16I),X===i.INT&&(he=i.RGB32I)),w===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(he=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(he=i.RGBA16UI),X===i.UNSIGNED_INT&&(he=i.RGBA32UI),X===i.BYTE&&(he=i.RGBA8I),X===i.SHORT&&(he=i.RGBA16I),X===i.INT&&(he=i.RGBA32I)),w===i.RGB&&(X===i.UNSIGNED_SHORT&&Ee&&(he=Ee.RGB16_EXT),X===i.SHORT&&Ee&&(he=Ee.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(he=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(he=i.R11F_G11F_B10F)),w===i.RGBA){let fe=Se?Ua:ht.getTransfer(le);X===i.FLOAT&&(he=i.RGBA32F),X===i.HALF_FLOAT&&(he=i.RGBA16F),X===i.UNSIGNED_BYTE&&(he=fe===Tt?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&Ee&&(he=Ee.RGBA16_EXT),X===i.SHORT&&Ee&&(he=Ee.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(he=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(he=i.RGB5_A1)}return(he===i.R16F||he===i.R32F||he===i.RG16F||he===i.RG32F||he===i.RGBA16F||he===i.RGBA32F)&&e.get("EXT_color_buffer_float"),he}function T(F,w){let X;return F?w===null||w===Dn||w===Qr?X=i.DEPTH24_STENCIL8:w===xn?X=i.DEPTH32F_STENCIL8:w===$r&&(X=i.DEPTH24_STENCIL8,Xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Dn||w===Qr?X=i.DEPTH_COMPONENT24:w===xn?X=i.DEPTH_COMPONENT32F:w===$r&&(X=i.DEPTH_COMPONENT16),X}function A(F,w){return m(F)===!0||F.isFramebufferTexture&&F.minFilter!==kt&&F.minFilter!==Ct?Math.log2(Math.max(w.width,w.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?w.mipmaps.length:1}function P(F){let w=F.target;w.removeEventListener("dispose",P),I(w),w.isVideoTexture&&h.delete(w),w.isHTMLTexture&&u.delete(w)}function E(F){let w=F.target;w.removeEventListener("dispose",E),B(w)}function I(F){let w=n.get(F);if(w.__webglInit===void 0)return;let X=F.source,te=f.get(X);if(te){let le=te[w.__cacheKey];le.usedTimes--,le.usedTimes===0&&N(F),Object.keys(te).length===0&&f.delete(X)}n.remove(F)}function N(F){let w=n.get(F);i.deleteTexture(w.__webglTexture);let X=F.source,te=f.get(X);delete te[w.__cacheKey],a.memory.textures--}function B(F){let w=n.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),n.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(w.__webglFramebuffer[te]))for(let le=0;le<w.__webglFramebuffer[te].length;le++)i.deleteFramebuffer(w.__webglFramebuffer[te][le]);else i.deleteFramebuffer(w.__webglFramebuffer[te]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[te])}else{if(Array.isArray(w.__webglFramebuffer))for(let te=0;te<w.__webglFramebuffer.length;te++)i.deleteFramebuffer(w.__webglFramebuffer[te]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let te=0;te<w.__webglColorRenderbuffer.length;te++)w.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[te]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let X=F.textures;for(let te=0,le=X.length;te<le;te++){let Se=n.get(X[te]);Se.__webglTexture&&(i.deleteTexture(Se.__webglTexture),a.memory.textures--),n.remove(X[te])}n.remove(F)}let J=0;function Y(){J=0}function V(){return J}function $(F){J=F}function re(){let F=J;return F>=s.maxTextures&&Xe("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+s.maxTextures),J+=1,F}function ae(F){let w=[];return w.push(F.wrapS),w.push(F.wrapT),w.push(F.wrapR||0),w.push(F.magFilter),w.push(F.minFilter),w.push(F.anisotropy),w.push(F.internalFormat),w.push(F.format),w.push(F.type),w.push(F.generateMipmaps),w.push(F.premultiplyAlpha),w.push(F.flipY),w.push(F.unpackAlignment),w.push(F.colorSpace),w.join()}function k(F,w){let X=n.get(F);if(F.isVideoTexture&&W(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&X.__version!==F.version){let te=F.image;if(te===null)Xe("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)Xe("WebGLRenderer: Texture marked for update but image is incomplete");else{De(X,F,w);return}}else F.isExternalTexture&&(X.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+w)}function O(F,w){let X=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&X.__version!==F.version){De(X,F,w);return}else F.isExternalTexture&&(X.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+w)}function Z(F,w){let X=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&X.__version!==F.version){De(X,F,w);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+w)}function ee(F,w){let X=n.get(F);if(F.isCubeDepthTexture!==!0&&F.version>0&&X.__version!==F.version){$e(X,F,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+w)}let Ve={[di]:i.REPEAT,[Zt]:i.CLAMP_TO_EDGE,[Fr]:i.MIRRORED_REPEAT},Re={[kt]:i.NEAREST,[lc]:i.NEAREST_MIPMAP_NEAREST,[Zs]:i.NEAREST_MIPMAP_LINEAR,[Ct]:i.LINEAR,[Zr]:i.LINEAR_MIPMAP_NEAREST,[ei]:i.LINEAR_MIPMAP_LINEAR},ft={[_p]:i.NEVER,[Ep]:i.ALWAYS,[yp]:i.LESS,[jc]:i.LEQUAL,[Sp]:i.EQUAL,[qc]:i.GEQUAL,[Mp]:i.GREATER,[wp]:i.NOTEQUAL};function Qe(F,w){if(w.type===xn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Ct||w.magFilter===Zr||w.magFilter===Zs||w.magFilter===ei||w.minFilter===Ct||w.minFilter===Zr||w.minFilter===Zs||w.minFilter===ei)&&Xe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(F,i.TEXTURE_WRAP_S,Ve[w.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,Ve[w.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,Ve[w.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,Re[w.magFilter]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,Re[w.minFilter]),w.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,ft[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===kt||w.minFilter!==Zs&&w.minFilter!==ei||w.type===xn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");i.texParameterf(F,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ct(F,w){let X=!1;F.__webglInit===void 0&&(F.__webglInit=!0,w.addEventListener("dispose",P));let te=w.source,le=f.get(te);le===void 0&&(le={},f.set(te,le));let Se=ae(w);if(Se!==F.__cacheKey){le[Se]===void 0&&(le[Se]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,X=!0),le[Se].usedTimes++;let Ee=le[F.__cacheKey];Ee!==void 0&&(le[F.__cacheKey].usedTimes--,Ee.usedTimes===0&&N(w)),F.__cacheKey=Se,F.__webglTexture=le[Se].texture}return X}function Q(F,w,X){return Math.floor(Math.floor(F/X)/w)}function de(F,w,X,te){let Se=F.updateRanges;if(Se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,X,te,w.data);else{Se.sort((Ue,ye)=>Ue.start-ye.start);let Ee=0;for(let Ue=1;Ue<Se.length;Ue++){let ye=Se[Ee],Ae=Se[Ue],Ge=ye.start+ye.count,ze=Q(Ae.start,w.width,4),je=Q(ye.start,w.width,4);Ae.start<=Ge+1&&ze===je&&Q(Ae.start+Ae.count-1,w.width,4)===ze?ye.count=Math.max(ye.count,Ae.start+Ae.count-ye.start):(++Ee,Se[Ee]=Ae)}Se.length=Ee+1;let he=t.getParameter(i.UNPACK_ROW_LENGTH),fe=t.getParameter(i.UNPACK_SKIP_PIXELS),Ce=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let Ue=0,ye=Se.length;Ue<ye;Ue++){let Ae=Se[Ue],Ge=Math.floor(Ae.start/4),ze=Math.ceil(Ae.count/4),je=Ge%w.width,H=Math.floor(Ge/w.width),ne=ze,ue=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,je),t.pixelStorei(i.UNPACK_SKIP_ROWS,H),t.texSubImage2D(i.TEXTURE_2D,0,je,H,ne,ue,X,te,w.data)}F.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,he),t.pixelStorei(i.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ce)}}function De(F,w,X){let te=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(te=i.TEXTURE_3D);let le=ct(F,w),Se=w.source;t.bindTexture(te,F.__webglTexture,i.TEXTURE0+X);let Ee=n.get(Se);if(Se.version!==Ee.__version||le===!0){if(t.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let ue=ht.getPrimaries(ht.workingColorSpace),Pe=w.colorSpace===cs?null:ht.getPrimaries(w.colorSpace),Fe=w.colorSpace===cs||ue===Pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let fe=b(w.image,!1,s.maxTextureSize);fe=an(w,fe);let Ce=r.convert(w.format,w.colorSpace),Ue=r.convert(w.type),ye=S(w.internalFormat,Ce,Ue,w.normalized,w.colorSpace,w.isVideoTexture);Qe(te,w);let Ae,Ge=w.mipmaps,ze=w.isVideoTexture!==!0,je=Ee.__version===void 0||le===!0,H=Se.dataReady,ne=A(w,fe);if(w.isDepthTexture)ye=T(w.format===As,w.type),je&&(ze?t.texStorage2D(i.TEXTURE_2D,1,ye,fe.width,fe.height):t.texImage2D(i.TEXTURE_2D,0,ye,fe.width,fe.height,0,Ce,Ue,null));else if(w.isDataTexture)if(Ge.length>0){ze&&je&&t.texStorage2D(i.TEXTURE_2D,ne,ye,Ge[0].width,Ge[0].height);for(let ue=0,Pe=Ge.length;ue<Pe;ue++)Ae=Ge[ue],ze?H&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,Ae.width,Ae.height,Ce,Ue,Ae.data):t.texImage2D(i.TEXTURE_2D,ue,ye,Ae.width,Ae.height,0,Ce,Ue,Ae.data);w.generateMipmaps=!1}else ze?(je&&t.texStorage2D(i.TEXTURE_2D,ne,ye,fe.width,fe.height),H&&de(w,fe,Ce,Ue)):t.texImage2D(i.TEXTURE_2D,0,ye,fe.width,fe.height,0,Ce,Ue,fe.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ze&&je&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ne,ye,Ge[0].width,Ge[0].height,fe.depth);for(let ue=0,Pe=Ge.length;ue<Pe;ue++)if(Ae=Ge[ue],w.format!==jt)if(Ce!==null)if(ze){if(H)if(w.layerUpdates.size>0){let Fe=Du(Ae.width,Ae.height,w.format,w.type);for(let me of w.layerUpdates){let Ke=Ae.data.subarray(me*Fe/Ae.data.BYTES_PER_ELEMENT,(me+1)*Fe/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,me,Ae.width,Ae.height,1,Ce,Ke)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,Ae.width,Ae.height,fe.depth,Ce,Ae.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ue,ye,Ae.width,Ae.height,fe.depth,0,Ae.data,0,0);else Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ze?H&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,Ae.width,Ae.height,fe.depth,Ce,Ue,Ae.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ue,ye,Ae.width,Ae.height,fe.depth,0,Ce,Ue,Ae.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ze&&je&&t.texStorage2D(i.TEXTURE_2D,ne,ye,Ge[0].width,Ge[0].height);for(let ue=0,Pe=Ge.length;ue<Pe;ue++)Ae=Ge[ue],w.format!==jt?Ce!==null?ze?H&&t.compressedTexSubImage2D(i.TEXTURE_2D,ue,0,0,Ae.width,Ae.height,Ce,Ae.data):t.compressedTexImage2D(i.TEXTURE_2D,ue,ye,Ae.width,Ae.height,0,Ae.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ze?H&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,Ae.width,Ae.height,Ce,Ue,Ae.data):t.texImage2D(i.TEXTURE_2D,ue,ye,Ae.width,Ae.height,0,Ce,Ue,Ae.data)}else if(w.isDataArrayTexture)if(ze){if(je&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ne,ye,fe.width,fe.height,fe.depth),H)if(w.layerUpdates.size>0){let ue=Du(fe.width,fe.height,w.format,w.type);for(let Pe of w.layerUpdates){let Fe=fe.data.subarray(Pe*ue/fe.data.BYTES_PER_ELEMENT,(Pe+1)*ue/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Pe,fe.width,fe.height,1,Ce,Ue,Fe)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,Ce,Ue,fe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ye,fe.width,fe.height,fe.depth,0,Ce,Ue,fe.data);else if(w.isData3DTexture)ze?(je&&t.texStorage3D(i.TEXTURE_3D,ne,ye,fe.width,fe.height,fe.depth),H&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,Ce,Ue,fe.data)):t.texImage3D(i.TEXTURE_3D,0,ye,fe.width,fe.height,fe.depth,0,Ce,Ue,fe.data);else if(w.isFramebufferTexture){if(je)if(ze)t.texStorage2D(i.TEXTURE_2D,ne,ye,fe.width,fe.height);else{let ue=fe.width,Pe=fe.height;for(let Fe=0;Fe<ne;Fe++)t.texImage2D(i.TEXTURE_2D,Fe,ye,ue,Pe,0,Ce,Ue,null),ue>>=1,Pe>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in i){let ue=i.canvas;if(ue.hasAttribute("layoutsubtree")||ue.setAttribute("layoutsubtree","true"),fe.parentNode!==ue){ue.appendChild(fe),u.add(w),ue.onpaint=Pe=>{let Fe=Pe.changedElements;for(let me of u)Fe.includes(me.image)&&(me.needsUpdate=!0)},ue.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,fe);else{let Fe=i.RGBA,me=i.RGBA,Ke=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Fe,me,Ke,fe)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ge.length>0){if(ze&&je){let ue=xt(Ge[0]);t.texStorage2D(i.TEXTURE_2D,ne,ye,ue.width,ue.height)}for(let ue=0,Pe=Ge.length;ue<Pe;ue++)Ae=Ge[ue],ze?H&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,Ce,Ue,Ae):t.texImage2D(i.TEXTURE_2D,ue,ye,Ce,Ue,Ae);w.generateMipmaps=!1}else if(ze){if(je){let ue=xt(fe);t.texStorage2D(i.TEXTURE_2D,ne,ye,ue.width,ue.height)}H&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ce,Ue,fe)}else t.texImage2D(i.TEXTURE_2D,0,ye,Ce,Ue,fe);m(w)&&y(te),Ee.__version=Se.version,w.onUpdate&&w.onUpdate(w)}F.__version=w.version}function $e(F,w,X){if(w.image.length!==6)return;let te=ct(F,w),le=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+X);let Se=n.get(le);if(le.version!==Se.__version||te===!0){t.activeTexture(i.TEXTURE0+X);let Ee=ht.getPrimaries(ht.workingColorSpace),he=w.colorSpace===cs?null:ht.getPrimaries(w.colorSpace),fe=w.colorSpace===cs||Ee===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let Ce=w.isCompressedTexture||w.image[0].isCompressedTexture,Ue=w.image[0]&&w.image[0].isDataTexture,ye=[];for(let me=0;me<6;me++)!Ce&&!Ue?ye[me]=b(w.image[me],!0,s.maxCubemapSize):ye[me]=Ue?w.image[me].image:w.image[me],ye[me]=an(w,ye[me]);let Ae=ye[0],Ge=r.convert(w.format,w.colorSpace),ze=r.convert(w.type),je=S(w.internalFormat,Ge,ze,w.normalized,w.colorSpace),H=w.isVideoTexture!==!0,ne=Se.__version===void 0||te===!0,ue=le.dataReady,Pe=A(w,Ae);Qe(i.TEXTURE_CUBE_MAP,w);let Fe;if(Ce){H&&ne&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Pe,je,Ae.width,Ae.height);for(let me=0;me<6;me++){Fe=ye[me].mipmaps;for(let Ke=0;Ke<Fe.length;Ke++){let We=Fe[Ke];w.format!==jt?Ge!==null?H?ue&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ke,0,0,We.width,We.height,Ge,We.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ke,je,We.width,We.height,0,We.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ke,0,0,We.width,We.height,Ge,ze,We.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ke,je,We.width,We.height,0,Ge,ze,We.data)}}}else{if(Fe=w.mipmaps,H&&ne){Fe.length>0&&Pe++;let me=xt(ye[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Pe,je,me.width,me.height)}for(let me=0;me<6;me++)if(Ue){H?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,ye[me].width,ye[me].height,Ge,ze,ye[me].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,je,ye[me].width,ye[me].height,0,Ge,ze,ye[me].data);for(let Ke=0;Ke<Fe.length;Ke++){let Dt=Fe[Ke].image[me].image;H?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ke+1,0,0,Dt.width,Dt.height,Ge,ze,Dt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ke+1,je,Dt.width,Dt.height,0,Ge,ze,Dt.data)}}else{H?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,Ge,ze,ye[me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,je,Ge,ze,ye[me]);for(let Ke=0;Ke<Fe.length;Ke++){let We=Fe[Ke];H?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ke+1,0,0,Ge,ze,We.image[me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ke+1,je,Ge,ze,We.image[me])}}}m(w)&&y(i.TEXTURE_CUBE_MAP),Se.__version=le.version,w.onUpdate&&w.onUpdate(w)}F.__version=w.version}function Be(F,w,X,te,le,Se){let Ee=r.convert(X.format,X.colorSpace),he=r.convert(X.type),fe=S(X.internalFormat,Ee,he,X.normalized,X.colorSpace),Ce=n.get(w),Ue=n.get(X);if(Ue.__renderTarget=w,!Ce.__hasExternalTextures){let ye=Math.max(1,w.width>>Se),Ae=Math.max(1,w.height>>Se);le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?t.texImage3D(le,Se,fe,ye,Ae,w.depth,0,Ee,he,null):t.texImage2D(le,Se,fe,ye,Ae,0,Ee,he,null)}t.bindFramebuffer(i.FRAMEBUFFER,F),Vt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,le,Ue.__webglTexture,0,Bt(w)):(le===i.TEXTURE_2D||le>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,le,Ue.__webglTexture,Se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function nt(F,w,X){if(i.bindRenderbuffer(i.RENDERBUFFER,F),w.depthBuffer){let te=w.depthTexture,le=te&&te.isDepthTexture?te.type:null,Se=T(w.stencilBuffer,le),Ee=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Vt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Bt(w),Se,w.width,w.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt(w),Se,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Se,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ee,i.RENDERBUFFER,F)}else{let te=w.textures;for(let le=0;le<te.length;le++){let Se=te[le],Ee=r.convert(Se.format,Se.colorSpace),he=r.convert(Se.type),fe=S(Se.internalFormat,Ee,he,Se.normalized,Se.colorSpace);Vt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Bt(w),fe,w.width,w.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt(w),fe,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,fe,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ot(F,w,X){let te=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,F),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let le=n.get(w.depthTexture);if(le.__renderTarget=w,(!le.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),te){if(le.__webglInit===void 0&&(le.__webglInit=!0,w.depthTexture.addEventListener("dispose",P)),le.__webglTexture===void 0){le.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,le.__webglTexture),Qe(i.TEXTURE_CUBE_MAP,w.depthTexture);let Ce=r.convert(w.depthTexture.format),Ue=r.convert(w.depthTexture.type),ye;w.depthTexture.format===wi?ye=i.DEPTH_COMPONENT24:w.depthTexture.format===As&&(ye=i.DEPTH24_STENCIL8);for(let Ae=0;Ae<6;Ae++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,ye,w.width,w.height,0,Ce,Ue,null)}}else k(w.depthTexture,0);let Se=le.__webglTexture,Ee=Bt(w),he=te?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,fe=w.depthTexture.format===As?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===wi)Vt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,he,Se,0,Ee):i.framebufferTexture2D(i.FRAMEBUFFER,fe,he,Se,0);else if(w.depthTexture.format===As)Vt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,he,Se,0,Ee):i.framebufferTexture2D(i.FRAMEBUFFER,fe,he,Se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function it(F){let w=n.get(F),X=F.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==F.depthTexture){let te=F.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),te){let le=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,te.removeEventListener("dispose",le)};te.addEventListener("dispose",le),w.__depthDisposeCallback=le}w.__boundDepthTexture=te}if(F.depthTexture&&!w.__autoAllocateDepthBuffer)if(X)for(let te=0;te<6;te++)Ot(w.__webglFramebuffer[te],F,te);else{let te=F.texture.mipmaps;te&&te.length>0?Ot(w.__webglFramebuffer[0],F,0):Ot(w.__webglFramebuffer,F,0)}else if(X){w.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[te]),w.__webglDepthbuffer[te]===void 0)w.__webglDepthbuffer[te]=i.createRenderbuffer(),nt(w.__webglDepthbuffer[te],F,!1);else{let le=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=w.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,Se),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,Se)}}else{let te=F.texture.mipmaps;if(te&&te.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),nt(w.__webglDepthbuffer,F,!1);else{let le=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Se),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,Se)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(F,w,X){let te=n.get(F);w!==void 0&&Be(te.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&it(F)}function Et(F){let w=F.texture,X=n.get(F),te=n.get(w);F.addEventListener("dispose",E);let le=F.textures,Se=F.isWebGLCubeRenderTarget===!0,Ee=le.length>1;if(Ee||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=w.version,a.memory.textures++),Se){X.__webglFramebuffer=[];for(let he=0;he<6;he++)if(w.mipmaps&&w.mipmaps.length>0){X.__webglFramebuffer[he]=[];for(let fe=0;fe<w.mipmaps.length;fe++)X.__webglFramebuffer[he][fe]=i.createFramebuffer()}else X.__webglFramebuffer[he]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){X.__webglFramebuffer=[];for(let he=0;he<w.mipmaps.length;he++)X.__webglFramebuffer[he]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(Ee)for(let he=0,fe=le.length;he<fe;he++){let Ce=n.get(le[he]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=i.createTexture(),a.memory.textures++)}if(F.samples>0&&Vt(F)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let he=0;he<le.length;he++){let fe=le[he];X.__webglColorRenderbuffer[he]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[he]);let Ce=r.convert(fe.format,fe.colorSpace),Ue=r.convert(fe.type),ye=S(fe.internalFormat,Ce,Ue,fe.normalized,fe.colorSpace,F.isXRRenderTarget===!0),Ae=Bt(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae,ye,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,X.__webglColorRenderbuffer[he])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),nt(X.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Se){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),Qe(i.TEXTURE_CUBE_MAP,w);for(let he=0;he<6;he++)if(w.mipmaps&&w.mipmaps.length>0)for(let fe=0;fe<w.mipmaps.length;fe++)Be(X.__webglFramebuffer[he][fe],F,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,fe);else Be(X.__webglFramebuffer[he],F,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);m(w)&&y(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ee){for(let he=0,fe=le.length;he<fe;he++){let Ce=le[he],Ue=n.get(Ce),ye=i.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(ye=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ye,Ue.__webglTexture),Qe(ye,Ce),Be(X.__webglFramebuffer,F,Ce,i.COLOR_ATTACHMENT0+he,ye,0),m(Ce)&&y(ye)}t.unbindTexture()}else{let he=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(he=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,te.__webglTexture),Qe(he,w),w.mipmaps&&w.mipmaps.length>0)for(let fe=0;fe<w.mipmaps.length;fe++)Be(X.__webglFramebuffer[fe],F,w,i.COLOR_ATTACHMENT0,he,fe);else Be(X.__webglFramebuffer,F,w,i.COLOR_ATTACHMENT0,he,0);m(w)&&y(he),t.unbindTexture()}F.depthBuffer&&it(F)}function ut(F){let w=F.textures;for(let X=0,te=w.length;X<te;X++){let le=w[X];if(m(le)){let Se=v(F),Ee=n.get(le).__webglTexture;t.bindTexture(Se,Ee),y(Se),t.unbindTexture()}}}let Ut=[],Wt=[];function dn(F){if(F.samples>0){if(Vt(F)===!1){let w=F.textures,X=F.width,te=F.height,le=i.COLOR_BUFFER_BIT,Se=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=n.get(F),he=w.length>1;if(he)for(let Ce=0;Ce<w.length;Ce++)t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer);let fe=F.texture.mipmaps;fe&&fe.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Ce=0;Ce<w.length;Ce++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(le|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(le|=i.STENCIL_BUFFER_BIT)),he){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[Ce]);let Ue=n.get(w[Ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ue,0)}i.blitFramebuffer(0,0,X,te,0,0,X,te,le,i.NEAREST),l===!0&&(Ut.length=0,Wt.length=0,Ut.push(i.COLOR_ATTACHMENT0+Ce),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&(Ut.push(Se),Wt.push(Se),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Wt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ut))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),he)for(let Ce=0;Ce<w.length;Ce++){t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[Ce]);let Ue=n.get(w[Ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,Ue,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&l){let w=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Bt(F){return Math.min(s.maxSamples,F.samples)}function Vt(F){let w=n.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function W(F){let w=a.render.frame;h.get(F)!==w&&(h.set(F,w),F.update())}function an(F,w){let X=F.colorSpace,te=F.format,le=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||X!==zt&&X!==cs&&(ht.getTransfer(X)===Tt?(te!==jt||le!==Hn)&&Xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Je("WebGLTextures: Unsupported texture color space:",X)),w}function xt(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=re,this.resetTextureUnits=Y,this.getTextureUnits=V,this.setTextureUnits=$,this.setTexture2D=k,this.setTexture2DArray=O,this.setTexture3D=Z,this.setTextureCube=ee,this.rebindTextures=pt,this.setupRenderTarget=Et,this.updateRenderTargetMipmap=ut,this.updateMultisampleRenderTarget=dn,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=Be,this.useMultisampledRTT=Vt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Z_(i,e){function t(n,s=cs){let r,a=ht.getTransfer(s);if(n===Hn)return i.UNSIGNED_BYTE;if(n===hc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===uc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Su)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Mu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===_u)return i.BYTE;if(n===yu)return i.SHORT;if(n===$r)return i.UNSIGNED_SHORT;if(n===cc)return i.INT;if(n===Dn)return i.UNSIGNED_INT;if(n===xn)return i.FLOAT;if(n===vn)return i.HALF_FLOAT;if(n===wu)return i.ALPHA;if(n===Eu)return i.RGB;if(n===jt)return i.RGBA;if(n===wi)return i.DEPTH_COMPONENT;if(n===As)return i.DEPTH_STENCIL;if(n===ls)return i.RED;if(n===dc)return i.RED_INTEGER;if(n===Vn)return i.RG;if(n===fc)return i.RG_INTEGER;if(n===pc)return i.RGBA_INTEGER;if(n===uo||n===fo||n===po||n===mo)if(a===Tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===uo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===uo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===mo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===mc||n===gc||n===bc||n===xc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===mc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===gc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===bc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vc||n===_c||n===yc||n===Sc||n===Mc||n===go||n===wc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===vc||n===_c)return a===Tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===yc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Sc)return r.COMPRESSED_R11_EAC;if(n===Mc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===go)return r.COMPRESSED_RG11_EAC;if(n===wc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ec||n===Tc||n===Ac||n===Rc||n===Cc||n===Pc||n===Ic||n===Lc||n===Dc||n===Fc||n===Nc||n===Uc||n===Bc||n===Oc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ec)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Tc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ac)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Rc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Cc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Pc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ic)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Lc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Dc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Nc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Uc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Bc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Oc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===kc||n===zc||n===Hc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===kc)return a===Tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===zc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Hc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Vc||n===Gc||n===bo||n===Wc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Vc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Gc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===bo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var $_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Q_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,$u=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Xa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new pn({vertexShader:$_,fragmentShader:Q_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new vt(new mi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qu=class extends fi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,M=typeof XRWebGLBinding<"u",b=new $u,m={},y=t.getContextAttributes(),v=null,S=null,T=[],A=[],P=new ke,E=null,I=null,N=new Kt;N.viewport=new It;let B=new Kt;B.viewport=new It;let J=[N,B],Y=new rc,V=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let de=T[Q];return de===void 0&&(de=new zr,T[Q]=de),de.getTargetRaySpace()},this.getControllerGrip=function(Q){let de=T[Q];return de===void 0&&(de=new zr,T[Q]=de),de.getGripSpace()},this.getHand=function(Q){let de=T[Q];return de===void 0&&(de=new zr,T[Q]=de),de.getHandSpace()};function re(Q){let de=A.indexOf(Q.inputSource);if(de===-1)return;let De=T[de];De!==void 0&&(De.update(Q.inputSource,Q.frame,c||a),De.dispatchEvent({type:Q.type,data:Q.inputSource}))}function ae(){s.removeEventListener("select",re),s.removeEventListener("selectstart",re),s.removeEventListener("selectend",re),s.removeEventListener("squeeze",re),s.removeEventListener("squeezestart",re),s.removeEventListener("squeezeend",re),s.removeEventListener("end",ae),s.removeEventListener("inputsourceschange",k);for(let Q=0;Q<T.length;Q++){let de=A[Q];de!==null&&(A[Q]=null,T[Q].disconnect(de))}V=null,$=null,b.reset();for(let Q in m)delete m[Q];if(e.setRenderTarget(v),f=null,d=null,u=null,s=null,S=null,ct.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(P.width,P.height,!1),I!==null){let Q=I.camera;Q.fov=I.fov,Q.zoom=I.zoom,Q.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&Xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,n.isPresenting===!0&&Xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&M&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",re),s.addEventListener("selectstart",re),s.addEventListener("selectend",re),s.addEventListener("squeeze",re),s.addEventListener("squeezestart",re),s.addEventListener("squeezeend",re),s.addEventListener("end",ae),s.addEventListener("inputsourceschange",k),y.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(P),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let De=null,$e=null,Be=null;y.depth&&(Be=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,De=y.stencil?As:wi,$e=y.stencil?Qr:Dn);let nt={colorFormat:t.RGBA8,depthFormat:Be,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(nt),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new hn(d.textureWidth,d.textureHeight,{format:jt,type:Hn,depthTexture:new Zn(d.textureWidth,d.textureHeight,$e,void 0,void 0,void 0,void 0,void 0,void 0,De),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let De={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,De),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new hn(f.framebufferWidth,f.framebufferHeight,{format:jt,type:Hn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ct.setContext(s),ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function k(Q){for(let de=0;de<Q.removed.length;de++){let De=Q.removed[de],$e=A.indexOf(De);$e>=0&&(A[$e]=null,T[$e].disconnect(De))}for(let de=0;de<Q.added.length;de++){let De=Q.added[de],$e=A.indexOf(De);if($e===-1){for(let nt=0;nt<T.length;nt++)if(nt>=A.length){A.push(De),$e=nt;break}else if(A[nt]===null){A[nt]=De,$e=nt;break}if($e===-1)break}let Be=T[$e];Be&&Be.connect(De)}}let O=new U,Z=new U;function ee(Q,de,De){O.setFromMatrixPosition(de.matrixWorld),Z.setFromMatrixPosition(De.matrixWorld);let $e=O.distanceTo(Z),Be=de.projectionMatrix.elements,nt=De.projectionMatrix.elements,Ot=Be[14]/(Be[10]-1),it=Be[14]/(Be[10]+1),pt=(Be[9]+1)/Be[5],Et=(Be[9]-1)/Be[5],ut=(Be[8]-1)/Be[0],Ut=(nt[8]+1)/nt[0],Wt=Ot*ut,dn=Ot*Ut,Bt=$e/(-ut+Ut),Vt=Bt*-ut;if(de.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(Vt),Q.translateZ(Bt),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Be[10]===-1)Q.projectionMatrix.copy(de.projectionMatrix),Q.projectionMatrixInverse.copy(de.projectionMatrixInverse);else{let W=Ot+Bt,an=it+Bt,xt=Wt-Vt,F=dn+($e-Vt),w=pt*it/an*W,X=Et*it/an*W;Q.projectionMatrix.makePerspective(xt,F,w,X,W,an),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function Ve(Q,de){de===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(de.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let de=Q.near,De=Q.far;b.texture!==null&&(b.depthNear>0&&(de=b.depthNear),b.depthFar>0&&(De=b.depthFar)),Y.near=B.near=N.near=de,Y.far=B.far=N.far=De,(V!==Y.near||$!==Y.far)&&(s.updateRenderState({depthNear:Y.near,depthFar:Y.far}),V=Y.near,$=Y.far),Y.layers.mask=Q.layers.mask|6,N.layers.mask=Y.layers.mask&-5,B.layers.mask=Y.layers.mask&-3;let $e=Q.parent,Be=Y.cameras;Ve(Y,$e);for(let nt=0;nt<Be.length;nt++)Ve(Be[nt],$e);Be.length===2?ee(Y,N,B):Y.projectionMatrix.copy(N.projectionMatrix),I===null&&Q.isPerspectiveCamera&&(I={camera:Q,fov:Q.fov,zoom:Q.zoom}),Re(Q,Y,$e)};function Re(Q,de,De){De===null?Q.matrix.copy(de.matrixWorld):(Q.matrix.copy(De.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(de.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(de.projectionMatrix),Q.projectionMatrixInverse.copy(de.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Hs*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return Y},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Q){l=Q,d!==null&&(d.fixedFoveation=Q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Q)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(Y)},this.getCameraTexture=function(Q){return m[Q]};let ft=null;function Qe(Q,de){if(h=de.getViewerPose(c||a),g=de,h!==null){let De=h.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let $e=!1;De.length!==Y.cameras.length&&(Y.cameras.length=0,$e=!0);for(let it=0;it<De.length;it++){let pt=De[it],Et=null;if(f!==null)Et=f.getViewport(pt);else{let Ut=u.getViewSubImage(d,pt);Et=Ut.viewport,it===0&&(e.setRenderTargetTextures(S,Ut.colorTexture,Ut.depthStencilTexture),e.setRenderTarget(S))}let ut=J[it];ut===void 0&&(ut=new Kt,ut.layers.enable(it),ut.viewport=new It,J[it]=ut),ut.matrix.fromArray(pt.transform.matrix),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.projectionMatrix.fromArray(pt.projectionMatrix),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert(),ut.viewport.set(Et.x,Et.y,Et.width,Et.height),it===0&&(Y.matrix.copy(ut.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale)),$e===!0&&Y.cameras.push(ut)}let Be=s.enabledFeatures;if(Be&&Be.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){u=n.getBinding();let it=u.getDepthInformation(De[0]);it&&it.isValid&&it.texture&&b.init(it,s.renderState)}if(Be&&Be.includes("camera-access")&&M){e.state.unbindTexture(),u=n.getBinding();for(let it=0;it<De.length;it++){let pt=De[it].camera;if(pt){let Et=m[pt];Et||(Et=new Xa,m[pt]=Et);let ut=u.getCameraImage(pt);Et.sourceTexture=ut}}}}for(let De=0;De<T.length;De++){let $e=A[De],Be=T[De];$e!==null&&Be!==void 0&&Be.update($e,de,c||a)}ft&&ft(Q,de),de.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:de}),g=null}let ct=new nm;ct.setAnimationLoop(Qe),this.setAnimationLoop=function(Q){ft=Q},this.dispose=function(){}}},ey=new et,lm=new tt;lm.set(-1,0,0,0,1,0,0,0,1);function ty(i,e){function t(b,m){b.matrixAutoUpdate===!0&&b.updateMatrix(),m.value.copy(b.matrix)}function n(b,m){m.color.getRGB(b.fogColor.value,Pu(i)),m.isFog?(b.fogNear.value=m.near,b.fogFar.value=m.far):m.isFogExp2&&(b.fogDensity.value=m.density)}function s(b,m,y,v,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(b,m):m.isMeshLambertMaterial?(r(b,m),m.envMap&&(b.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(b,m),u(b,m)):m.isMeshPhongMaterial?(r(b,m),h(b,m),m.envMap&&(b.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(b,m),d(b,m),m.isMeshPhysicalMaterial&&f(b,m,S)):m.isMeshMatcapMaterial?(r(b,m),g(b,m)):m.isMeshDepthMaterial?r(b,m):m.isMeshDistanceMaterial?(r(b,m),M(b,m)):m.isMeshNormalMaterial?r(b,m):m.isLineBasicMaterial?(a(b,m),m.isLineDashedMaterial&&o(b,m)):m.isPointsMaterial?l(b,m,y,v):m.isSpriteMaterial?c(b,m):m.isShadowMaterial?(b.color.value.copy(m.color),b.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(b,m){b.opacity.value=m.opacity,m.color&&b.diffuse.value.copy(m.color),m.emissive&&b.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(b.map.value=m.map,t(m.map,b.mapTransform)),m.alphaMap&&(b.alphaMap.value=m.alphaMap,t(m.alphaMap,b.alphaMapTransform)),m.bumpMap&&(b.bumpMap.value=m.bumpMap,t(m.bumpMap,b.bumpMapTransform),b.bumpScale.value=m.bumpScale,m.side===gn&&(b.bumpScale.value*=-1)),m.normalMap&&(b.normalMap.value=m.normalMap,t(m.normalMap,b.normalMapTransform),b.normalScale.value.copy(m.normalScale),m.side===gn&&b.normalScale.value.negate()),m.displacementMap&&(b.displacementMap.value=m.displacementMap,t(m.displacementMap,b.displacementMapTransform),b.displacementScale.value=m.displacementScale,b.displacementBias.value=m.displacementBias),m.emissiveMap&&(b.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,b.emissiveMapTransform)),m.specularMap&&(b.specularMap.value=m.specularMap,t(m.specularMap,b.specularMapTransform)),m.alphaTest>0&&(b.alphaTest.value=m.alphaTest);let y=e.get(m),v=y.envMap,S=y.envMapRotation;v&&(b.envMap.value=v,b.envMapRotation.value.setFromMatrix4(ey.makeRotationFromEuler(S)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&b.envMapRotation.value.premultiply(lm),b.reflectivity.value=m.reflectivity,b.ior.value=m.ior,b.refractionRatio.value=m.refractionRatio),m.lightMap&&(b.lightMap.value=m.lightMap,b.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,b.lightMapTransform)),m.aoMap&&(b.aoMap.value=m.aoMap,b.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,b.aoMapTransform))}function a(b,m){b.diffuse.value.copy(m.color),b.opacity.value=m.opacity,m.map&&(b.map.value=m.map,t(m.map,b.mapTransform))}function o(b,m){b.dashSize.value=m.dashSize,b.totalSize.value=m.dashSize+m.gapSize,b.scale.value=m.scale}function l(b,m,y,v){b.diffuse.value.copy(m.color),b.opacity.value=m.opacity,b.size.value=m.size*y,b.scale.value=v*.5,m.map&&(b.map.value=m.map,t(m.map,b.uvTransform)),m.alphaMap&&(b.alphaMap.value=m.alphaMap,t(m.alphaMap,b.alphaMapTransform)),m.alphaTest>0&&(b.alphaTest.value=m.alphaTest)}function c(b,m){b.diffuse.value.copy(m.color),b.opacity.value=m.opacity,b.rotation.value=m.rotation,m.map&&(b.map.value=m.map,t(m.map,b.mapTransform)),m.alphaMap&&(b.alphaMap.value=m.alphaMap,t(m.alphaMap,b.alphaMapTransform)),m.alphaTest>0&&(b.alphaTest.value=m.alphaTest)}function h(b,m){b.specular.value.copy(m.specular),b.shininess.value=Math.max(m.shininess,1e-4)}function u(b,m){m.gradientMap&&(b.gradientMap.value=m.gradientMap)}function d(b,m){b.metalness.value=m.metalness,m.metalnessMap&&(b.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,b.metalnessMapTransform)),b.roughness.value=m.roughness,m.roughnessMap&&(b.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,b.roughnessMapTransform)),m.envMap&&(b.envMapIntensity.value=m.envMapIntensity)}function f(b,m,y){b.ior.value=m.ior,m.sheen>0&&(b.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),b.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(b.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,b.sheenColorMapTransform)),m.sheenRoughnessMap&&(b.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,b.sheenRoughnessMapTransform))),m.clearcoat>0&&(b.clearcoat.value=m.clearcoat,b.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(b.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,b.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(b.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,b.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(b.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,b.clearcoatNormalMapTransform),b.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===gn&&b.clearcoatNormalScale.value.negate())),m.dispersion>0&&(b.dispersion.value=m.dispersion),m.retroreflectivity>0&&(b.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(b.iridescence.value=m.iridescence,b.iridescenceIOR.value=m.iridescenceIOR,b.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],b.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(b.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,b.iridescenceMapTransform)),m.iridescenceThicknessMap&&(b.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,b.iridescenceThicknessMapTransform))),m.transmission>0&&(b.transmission.value=m.transmission,b.transmissionSamplerMap.value=y.texture,b.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(b.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,b.transmissionMapTransform)),b.thickness.value=m.thickness,m.thicknessMap&&(b.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,b.thicknessMapTransform)),b.attenuationDistance.value=m.attenuationDistance,b.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(b.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(b.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,b.anisotropyMapTransform))),b.specularIntensity.value=m.specularIntensity,b.specularColor.value.copy(m.specularColor),m.specularColorMap&&(b.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,b.specularColorMapTransform)),m.specularIntensityMap&&(b.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,b.specularIntensityMapTransform))}function g(b,m){m.matcap&&(b.matcap.value=m.matcap)}function M(b,m){let y=e.get(m).light;b.referencePosition.value.setFromMatrixPosition(y.matrixWorld),b.nearDistance.value=y.shadow.camera.near,b.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ny(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,T){let A=T.program;n.uniformBlockBinding(S,A)}function c(S,T){let A=s[S.id];A===void 0&&(b(S),A=h(S),s[S.id]=A,S.addEventListener("dispose",y));let P=T.program;n.updateUBOMapping(S,P);let E=e.render.frame;r[S.id]!==E&&(d(S),r[S.id]=E)}function h(S){let T=u();S.__bindingPointIndex=T;let A=i.createBuffer(),P=S.__size,E=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,P,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,A),A}function u(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return Je("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){let T=s[S.id],A=S.uniforms,P=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let E=0,I=A.length;E<I;E++){let N=A[E];if(Array.isArray(N))for(let B=0,J=N.length;B<J;B++)f(N[B],E,B,P);else f(N,E,0,P)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(S,T,A,P){if(M(S,T,A,P)===!0){let E=S.__offset,I=S.value;if(Array.isArray(I)){let N=0;for(let B=0;B<I.length;B++){let J=I[B],Y=m(J);g(J,S.__data,N),typeof J!="number"&&typeof J!="boolean"&&!J.isMatrix3&&!ArrayBuffer.isView(J)&&(N+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(I,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,S.__data)}}function g(S,T,A){typeof S=="number"||typeof S=="boolean"?T[0]=S:S.isMatrix3?(T[0]=S.elements[0],T[1]=S.elements[1],T[2]=S.elements[2],T[3]=0,T[4]=S.elements[3],T[5]=S.elements[4],T[6]=S.elements[5],T[7]=0,T[8]=S.elements[6],T[9]=S.elements[7],T[10]=S.elements[8],T[11]=0):ArrayBuffer.isView(S)?T.set(new S.constructor(S.buffer,S.byteOffset,T.length)):S.toArray(T,A)}function M(S,T,A,P){let E=S.value,I=T+"_"+A;if(P[I]===void 0)return typeof E=="number"||typeof E=="boolean"?P[I]=E:ArrayBuffer.isView(E)?P[I]=E.slice():P[I]=E.clone(),!0;{let N=P[I];if(typeof E=="number"||typeof E=="boolean"){if(N!==E)return P[I]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(N.equals(E)===!1)return N.copy(E),!0}}return!1}function b(S){let T=S.uniforms,A=0,P=16;for(let I=0,N=T.length;I<N;I++){let B=Array.isArray(T[I])?T[I]:[T[I]];for(let J=0,Y=B.length;J<Y;J++){let V=B[J],$=Array.isArray(V.value)?V.value:[V.value];for(let re=0,ae=$.length;re<ae;re++){let k=$[re],O=m(k),Z=A%P,ee=Z%O.boundary,Ve=Z+ee;A+=ee,Ve!==0&&P-Ve<O.storage&&(A+=P-Ve),V.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=A,A+=O.storage}}}let E=A%P;return E>0&&(A+=P-E),S.__size=A,S.__cache={},this}function m(S){let T={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(T.boundary=4,T.storage=4):S.isVector2?(T.boundary=8,T.storage=8):S.isVector3||S.isColor?(T.boundary=16,T.storage=12):S.isVector4?(T.boundary=16,T.storage=16):S.isMatrix3?(T.boundary=48,T.storage=48):S.isMatrix4?(T.boundary=64,T.storage=64):S.isTexture?Xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(T.boundary=16,T.storage=S.byteLength):Xe("WebGLRenderer: Unsupported uniform value type.",S),T}function y(S){let T=S.target;T.removeEventListener("dispose",y);let A=a.indexOf(T.__bindingPointIndex);a.splice(A,1),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function v(){for(let S in s)i.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:l,update:c,dispose:v}}var iy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Di=null;function sy(){return Di===null&&(Di=new Ss(iy,16,16,Vn,vn),Di.name="DFG_LUT",Di.minFilter=Ct,Di.magFilter=Ct,Di.wrapS=Zt,Di.wrapT=Zt,Di.generateMipmaps=!1,Di.needsUpdate=!0),Di}var Jc=class{constructor(e={}){let{canvas:t=Tp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Hn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let M=f,b=new Set([pc,fc,dc]),m=new Set([Hn,Dn,$r,Qr,hc,uc]),y=new Uint32Array(4),v=new Int32Array(4),S=new U,T=null,A=null,P=[],E=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,B=!1,J=null,Y=null,V=null,$=null;this._outputColorSpace=Nt;let re=0,ae=0,k=null,O=-1,Z=null,ee=new It,Ve=new It,Re=null,ft=new Ie(0),Qe=0,ct=t.width,Q=t.height,de=1,De=null,$e=null,Be=new It(0,0,ct,Q),nt=new It(0,0,ct,Q),Ot=!1,it=new Gr,pt=!1,Et=!1,ut=new et,Ut=new U,Wt=new It,dn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Bt=!1;function Vt(){return k===null?de:1}let W=n;function an(p,_){return t.getContext(p,_)}let xt,F,w,X,te,le,Se,Ee,he,fe,Ce,Ue,ye,Ae,Ge,ze,je,H,ne,ue,Pe,Fe,me;try{let p={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",Dt,!1),t.addEventListener("webglcontextrestored",_t,!1),t.addEventListener("webglcontextcreationerror",Wn,!1),W===null){let _="webgl2";if(W=an(_,p),W===null)throw an(_)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ke()}catch(p){throw t.removeEventListener("webglcontextlost",Dt,!1),t.removeEventListener("webglcontextrestored",_t,!1),t.removeEventListener("webglcontextcreationerror",Wn,!1),Je("WebGLRenderer: "+p.message),p}function Ke(){xt=new uv(W),xt.init(),Pe=new Z_(W,xt),F=new tv(W,xt,e,Pe),w=new Y_(W,xt),F.reversedDepthBuffer&&d&&w.buffers.depth.setReversed(!0),Y=W.createFramebuffer(),V=W.createFramebuffer(),$=W.createFramebuffer(),X=new pv(W),te=new N_,le=new J_(W,xt,w,te,F,Pe,X),Se=new hv(N),Ee=new g0(W),Fe=new Qx(W,Ee),he=new dv(W,Ee,X,Fe),fe=new gv(W,he,Ee,Fe,X),H=new mv(W,F,le),Ge=new nv(te),Ce=new F_(N,Se,xt,F,Fe,Ge),Ue=new ty(N,te),ye=new B_,Ae=new G_(xt),je=new $x(N,Se,w,fe,g,l),ze=new K_(N,fe,F),me=new ny(W,X,F,w),ne=new ev(W,xt,X),ue=new fv(W,xt,X),X.programs=Ce.programs,N.capabilities=F,N.extensions=xt,N.properties=te,N.renderLists=ye,N.shadowMap=ze,N.state=w,N.info=X}M!==Hn&&(I=new xv(M,t.width,t.height,o,s,r));let We=new Qu(N,W);this.xr=We,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let p=xt.get("WEBGL_lose_context");p&&p.loseContext()},this.forceContextRestore=function(){let p=xt.get("WEBGL_lose_context");p&&p.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(p){p!==void 0&&(de=p,this.setSize(ct,Q,!1))},this.getSize=function(p){return p.set(ct,Q)},this.setSize=function(p,_,R=!0){if(We.isPresenting){Xe("WebGLRenderer: Can't change size while VR device is presenting.");return}ct=p,Q=_,t.width=Math.floor(p*de),t.height=Math.floor(_*de),R===!0&&(t.style.width=p+"px",t.style.height=_+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,p,_)},this.getDrawingBufferSize=function(p){return p.set(ct*de,Q*de).floor()},this.setDrawingBufferSize=function(p,_,R){ct=p,Q=_,de=R,t.width=Math.floor(p*R),t.height=Math.floor(_*R),this.setViewport(0,0,p,_)},this.setEffects=function(p){if(M===Hn){Je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(p){for(let _=0;_<p.length;_++)if(p[_].isOutputPass===!0){Xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(p||[])},this.getCurrentViewport=function(p){return p.copy(ee)},this.getViewport=function(p){return p.copy(Be)},this.setViewport=function(p,_,R,C){p.isVector4?Be.set(p.x,p.y,p.z,p.w):Be.set(p,_,R,C),w.viewport(ee.copy(Be).multiplyScalar(de).round())},this.getScissor=function(p){return p.copy(nt)},this.setScissor=function(p,_,R,C){p.isVector4?nt.set(p.x,p.y,p.z,p.w):nt.set(p,_,R,C),w.scissor(Ve.copy(nt).multiplyScalar(de).round())},this.getScissorTest=function(){return Ot},this.setScissorTest=function(p){w.setScissorTest(Ot=p)},this.setOpaqueSort=function(p){De=p},this.setTransparentSort=function(p){$e=p},this.getClearColor=function(p){return p.copy(je.getClearColor())},this.setClearColor=function(){je.setClearColor(...arguments)},this.getClearAlpha=function(){return je.getClearAlpha()},this.setClearAlpha=function(){je.setClearAlpha(...arguments)},this.clear=function(p=!0,_=!0,R=!0){let C=0;if(p){let D=!1;if(k!==null){let L=k.texture.format;D=b.has(L)}if(D){let L=k.texture.type,j=m.has(L),z=je.getClearColor(),q=je.getClearAlpha(),K=z.r,ce=z.g,ie=z.b;j?(y[0]=K,y[1]=ce,y[2]=ie,y[3]=q,W.clearBufferuiv(W.COLOR,0,y)):(v[0]=K,v[1]=ce,v[2]=ie,v[3]=q,W.clearBufferiv(W.COLOR,0,v))}else C|=W.COLOR_BUFFER_BIT}_&&(C|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),R&&(C|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C!==0&&W.clear(C)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(p){p.setRenderer(this),J=p},this.dispose=function(){t.removeEventListener("webglcontextlost",Dt,!1),t.removeEventListener("webglcontextrestored",_t,!1),t.removeEventListener("webglcontextcreationerror",Wn,!1),je.dispose(),ye.dispose(),Ae.dispose(),te.dispose(),Se.dispose(),fe.dispose(),Fe.dispose(),me.dispose(),Ce.dispose(),We.dispose(),We.removeEventListener("sessionstart",qo),We.removeEventListener("sessionend",Xo),zi.stop()};function Dt(p){p.preventDefault(),Ba("WebGLRenderer: Context Lost."),B=!0}function _t(){Ba("WebGLRenderer: Context Restored."),B=!1;let p=X.autoReset,_=ze.enabled,R=ze.autoUpdate,C=ze.needsUpdate,D=ze.type;Ke(),X.autoReset=p,ze.enabled=_,ze.autoUpdate=R,ze.needsUpdate=C,ze.type=D}function Wn(p){Je("WebGLRenderer: A WebGL context could not be created. Reason: ",p.statusMessage)}function Yn(p){let _=p.target;_.removeEventListener("dispose",Yn),Sh(_)}function Sh(p){Mh(p),te.remove(p)}function Mh(p){let _=te.get(p).programs;_!==void 0&&(_.forEach(function(R){Ce.releaseProgram(R)}),p.isShaderMaterial&&Ce.releaseShaderCache(p))}this.renderBufferDirect=function(p,_,R,C,D,L){_===null&&(_=dn);let j=D.isMesh&&D.matrixWorld.determinantAffine()<0,z=Zo(p,_,R,C,D);w.setMaterial(C,j);let q=R.index,K=1;if(C.wireframe===!0){if(q=he.getWireframeAttribute(R),q===void 0)return;K=2}let ce=R.drawRange,ie=R.attributes.position,se=ce.start*K,xe=(ce.start+ce.count)*K;L!==null&&(se=Math.max(se,L.start*K),xe=Math.min(xe,(L.start+L.count)*K)),q!==null?(se=Math.max(se,0),xe=Math.min(xe,q.count)):ie!=null&&(se=Math.max(se,0),xe=Math.min(xe,ie.count));let ge=xe-se;if(ge<0||ge===1/0)return;Fe.setup(D,C,z,R,q);let be,we=ne;if(q!==null&&(be=Ee.get(q),we=ue,we.setIndex(be)),D.isMesh)C.wireframe===!0?(w.setLineWidth(C.wireframeLinewidth*Vt()),we.setMode(W.LINES)):we.setMode(W.TRIANGLES);else if(D.isLine){let Ye=C.linewidth;Ye===void 0&&(Ye=1),w.setLineWidth(Ye*Vt()),D.isLineSegments?we.setMode(W.LINES):D.isLineLoop?we.setMode(W.LINE_LOOP):we.setMode(W.LINE_STRIP)}else D.isPoints?we.setMode(W.POINTS):D.isSprite&&we.setMode(W.TRIANGLES);if(D.isBatchedMesh)if(xt.get("WEBGL_multi_draw"))we.renderMultiDraw(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount);else{let Ye=D._multiDrawStarts,pe=D._multiDrawCounts,Ze=D._multiDrawCount,_e=q?Ee.get(q).bytesPerElement:1,Te=te.get(C).currentProgram.getUniforms();for(let Oe=0;Oe<Ze;Oe++)Te.setValue(W,"_gl_DrawID",Oe),we.render(Ye[Oe]/_e,pe[Oe])}else if(D.isInstancedMesh)we.renderInstances(se,ge,D.count);else if(R.isInstancedBufferGeometry){let Ye=R._maxInstanceCount!==void 0?R._maxInstanceCount:1/0,pe=Math.min(R.instanceCount,Ye);we.renderInstances(se,ge,pe)}else we.render(se,ge)};function Wo(p,_,R,C){J!==null&&p.isNodeMaterial&&J.setObject(C,p),pt===!0&&Ge.setState(p,R,!1),p.transparent===!0&&p.side===bn&&p.forceSinglePass===!1?(p.side=gn,p.needsUpdate=!0,Hi(p,_,C),p.side=Ii,p.needsUpdate=!0,Hi(p,_,C),p.side=bn):Hi(p,_,C)}this.compile=function(p,_,R=null){R===null&&(R=p),J!==null&&J.renderStart(p,_,R),A=Ae.get(R),A.init(_),E.push(A),R.traverseVisible(function(D){D.isLight&&D.layers.test(_.layers)&&(A.pushLight(D),D.castShadow&&A.pushShadow(D))}),p!==R&&p.traverseVisible(function(D){D.isLight&&D.layers.test(_.layers)&&(A.pushLight(D),D.castShadow&&A.pushShadow(D))}),A.setupLights(),J!==null&&J.updateLights(A.state.lightsArray),Et=this.localClippingEnabled,pt=Ge.init(this.clippingPlanes,Et),pt===!0&&Ge.setGlobalState(this.clippingPlanes,_),J!==null&&ze.render(A.state.shadowsArray,R,_);let C=new Set;return p.traverse(function(D){if(!(D.isMesh||D.isPoints||D.isLine||D.isSprite))return;let L=D.material;if(L)if(Array.isArray(L))for(let j=0;j<L.length;j++){let z=L[j];Wo(z,R,_,D),C.add(z)}else Wo(L,R,_,D),C.add(L)}),A=E.pop(),J!==null&&J.renderEnd(),C},this.compileAsync=function(p,_,R=null){let C=this.compile(p,_,R);return new Promise(D=>{function L(){if(C.forEach(function(j){let q=te.get(j).currentProgram;(q===void 0||q.isReady())&&C.delete(j)}),C.size===0){D(p);return}setTimeout(L,10)}xt.get("KHR_parallel_shader_compile")!==null?L():setTimeout(L,10)})};let va=null;function jo(p){va&&va(p)}function qo(){zi.stop()}function Xo(){zi.start()}let zi=new nm;zi.setAnimationLoop(jo),typeof self<"u"&&zi.setContext(self),this.setAnimationLoop=function(p){va=p,We.setAnimationLoop(p),p===null?zi.stop():zi.start()},We.addEventListener("sessionstart",qo),We.addEventListener("sessionend",Xo),this.render=function(p,_){if(_!==void 0&&_.isCamera!==!0){Je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;J!==null&&J.renderStart(p,_);let R=We.enabled===!0&&We.isPresenting===!0,C=I!==null&&(k===null||R)&&I.begin(N,k);if(p.matrixWorldAutoUpdate===!0&&p.updateMatrixWorld(),_.parent===null&&_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),We.enabled===!0&&We.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(We.cameraAutoUpdate===!0&&We.updateCamera(_),_=We.getCamera()),p.isScene===!0&&p.onBeforeRender(N,p,_,k),A=Ae.get(p,E.length),A.init(_),A.state.textureUnits=le.getTextureUnits(),E.push(A),ut.multiplyMatrices(_.projectionMatrix,_.matrixWorldInverse),it.setFromProjectionMatrix(ut,hi,_.reversedDepth),Et=this.localClippingEnabled,pt=Ge.init(this.clippingPlanes,Et),T=ye.get(p,P.length),T.init(),P.push(T),We.enabled===!0&&We.isPresenting===!0){let j=N.xr.getDepthSensingMesh();j!==null&&hr(j,_,-1/0,N.sortObjects)}hr(p,_,0,N.sortObjects),T.finish(),J!==null&&J.updateLights(A.state.lightsArray),N.sortObjects===!0&&T.sort(De,$e),Bt=We.enabled===!1||We.isPresenting===!1||We.hasDepthSensing()===!1,Bt&&je.addToRenderList(T,p),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),pt===!0&&Ge.beginShadows();let D=A.state.shadowsArray;if(ze.render(D,p,_),pt===!0&&Ge.endShadows(),(C&&I.hasRenderPass())===!1){let j=T.opaque,z=T.transmissive;if(A.setupLights(),_.isArrayCamera){let q=_.cameras;if(z.length>0)for(let K=0,ce=q.length;K<ce;K++){let ie=q[K];_a(j,z,p,ie)}Bt&&je.render(p);for(let K=0,ce=q.length;K<ce;K++){let ie=q[K];Ko(T,p,ie,ie.viewport)}}else z.length>0&&_a(j,z,p,_),Bt&&je.render(p),Ko(T,p,_)}k!==null&&ae===0&&(le.updateMultisampleRenderTarget(k),le.updateRenderTargetMipmap(k)),C&&I.end(N),p.isScene===!0&&p.onAfterRender(N,p,_),Fe.resetDefaultState(),O=-1,Z=null,E.pop(),E.length>0?(A=E[E.length-1],le.setTextureUnits(A.state.textureUnits),pt===!0&&Ge.setGlobalState(N.clippingPlanes,A.state.camera)):A=null,P.pop(),P.length>0?T=P[P.length-1]:T=null,J!==null&&J.renderEnd()};function hr(p,_,R,C){if(p.visible===!1)return;if(p.layers.test(_.layers)){if(p.isGroup)R=p.renderOrder;else if(p.isLOD)p.autoUpdate===!0&&p.update(_);else if(p.isLightProbeGrid)A.pushLightProbeGrid(p);else if(p.isLight)A.pushLight(p),p.castShadow&&A.pushShadow(p);else if(p.isSprite){if(!p.frustumCulled||p.intersectsFrustum(it)){C&&Wt.setFromMatrixPosition(p.matrixWorld).applyMatrix4(ut);let j=fe.update(p),z=p.material;z.visible&&T.push(p,j,z,R,Wt.z,null,_)}}else if((p.isMesh||p.isLine||p.isPoints)&&(!p.frustumCulled||p.intersectsFrustum(it))){let j=fe.update(p),z=p.material;if(C&&(p.boundingSphere!==void 0?(p.boundingSphere===null&&p.computeBoundingSphere(),Wt.copy(p.boundingSphere.center)):(j.boundingSphere===null&&j.computeBoundingSphere(),Wt.copy(j.boundingSphere.center)),Wt.applyMatrix4(p.matrixWorld).applyMatrix4(ut)),Array.isArray(z)){let q=j.groups;for(let K=0,ce=q.length;K<ce;K++){let ie=q[K],se=z[ie.materialIndex];se&&se.visible&&T.push(p,j,se,R,Wt.z,ie,_)}}else z.visible&&T.push(p,j,z,R,Wt.z,null,_)}}let L=p.children;for(let j=0,z=L.length;j<z;j++)hr(L[j],_,R,C)}function Ko(p,_,R,C){let{opaque:D,transmissive:L,transparent:j}=p;A.setupLightsView(R),pt===!0&&Ge.setGlobalState(N.clippingPlanes,R),C&&w.viewport(ee.copy(C)),D.length>0&&ur(D,_,R),L.length>0&&ur(L,_,R),j.length>0&&ur(j,_,R),w.buffers.depth.setTest(!0),w.buffers.depth.setMask(!0),w.buffers.color.setMask(!0),w.setPolygonOffset(!1)}function _a(p,_,R,C){if((R.isScene===!0?R.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[C.id]===void 0){let se=xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[C.id]=new hn(1,1,{generateMipmaps:!0,type:se?vn:Hn,minFilter:ei,samples:Math.max(4,F.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ht.workingColorSpace})}let L=A.state.transmissionRenderTarget[C.id],j=C.viewport||ee;L.setSize(j.z*N.transmissionResolutionScale,j.w*N.transmissionResolutionScale);let z=N.getRenderTarget(),q=N.getActiveCubeFace(),K=N.getActiveMipmapLevel();N.setRenderTarget(L),N.getClearColor(ft),Qe=N.getClearAlpha(),Qe<1&&N.setClearColor(16777215,.5),N.clear(),Bt&&je.render(R);let ce=N.toneMapping;N.toneMapping=gi;let ie=C.viewport;if(C.viewport!==void 0&&(C.viewport=void 0),A.setupLightsView(C),pt===!0&&Ge.setGlobalState(N.clippingPlanes,C),ur(p,R,C),le.updateMultisampleRenderTarget(L),le.updateRenderTargetMipmap(L),xt.has("WEBGL_multisampled_render_to_texture")===!1){let se=!1;for(let xe=0,ge=_.length;xe<ge;xe++){let be=_[xe],{object:we,geometry:Ye,material:pe,group:Ze}=be;if(pe.side===bn&&we.layers.test(C.layers)){let _e=pe.side;pe.side=gn,pe.needsUpdate=!0,Yo(we,R,C,Ye,pe,Ze),pe.side=_e,pe.needsUpdate=!0,se=!0}}se===!0&&(le.updateMultisampleRenderTarget(L),le.updateRenderTargetMipmap(L))}N.setRenderTarget(z,q,K),N.setClearColor(ft,Qe),ie!==void 0&&(C.viewport=ie),N.toneMapping=ce}function ur(p,_,R){let C=_.isScene===!0?_.overrideMaterial:null;for(let D=0,L=p.length;D<L;D++){let j=p[D],{object:z,geometry:q,group:K}=j,ce=j.material;ce.allowOverride===!0&&C!==null&&(ce=C),z.layers.test(R.layers)&&Yo(z,_,R,q,ce,K)}}function Yo(p,_,R,C,D,L){J!==null&&D.isNodeMaterial&&J.setObject(p,D),p.onBeforeRender(N,_,R,C,D,L),p.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,p.matrixWorld),p.normalMatrix.getNormalMatrix(p.modelViewMatrix),D.onBeforeRender(N,_,R,C,p,L),D.transparent===!0&&D.side===bn&&D.forceSinglePass===!1?(D.side=gn,D.needsUpdate=!0,N.renderBufferDirect(R,_,C,D,p,L),D.side=Ii,D.needsUpdate=!0,N.renderBufferDirect(R,_,C,D,p,L),D.side=bn):N.renderBufferDirect(R,_,C,D,p,L),p.onAfterRender(N,_,R,C,D,L)}function Hi(p,_,R){_.isScene!==!0&&(_=dn);let C=te.get(p),D=A.state.lights,L=A.state.shadowsArray,j=D.state.version,z=Ce.getParameters(p,D.state,L,_,R,A.state.lightProbeGridArray),q=Ce.getProgramCacheKey(z),K=C.programs;C.environment=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?_.environment:null,C.fog=_.fog;let ce=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap;C.envMap=Se.get(p.envMap||C.environment,ce),C.envMapRotation=C.environment!==null&&p.envMap===null?_.environmentRotation:p.envMapRotation,K===void 0&&(p.addEventListener("dispose",Yn),K=new Map,C.programs=K);let ie=K.get(q);if(ie!==void 0){if(C.currentProgram===ie&&C.lightsStateVersion===j)return Jo(p,z),ie}else z.uniforms=Ce.getUniforms(p),J!==null&&p.isNodeMaterial&&J.build(p,R,z),p.onBeforeCompile(z,N),ie=Ce.acquireProgram(z,q),K.set(q,ie),C.uniforms=z.uniforms;let se=C.uniforms;return(!p.isShaderMaterial&&!p.isRawShaderMaterial||p.clipping===!0)&&(se.clippingPlanes=Ge.uniform),Jo(p,z),C.needsLights=Bn(p),C.lightsStateVersion=j,C.needsLights&&(se.ambientLightColor.value=D.state.ambient,se.lightProbe.value=D.state.probe,se.sunLights.value=D.state.sun,se.sunLightShadows.value=D.state.sunShadow,se.directionalLights.value=D.state.directional,se.directionalLightShadows.value=D.state.directionalShadow,se.spotLights.value=D.state.spot,se.spotLightShadows.value=D.state.spotShadow,se.rectAreaLights.value=D.state.rectArea,se.ltc_1.value=D.state.rectAreaLTC1,se.ltc_2.value=D.state.rectAreaLTC2,se.pointLights.value=D.state.point,se.pointLightShadows.value=D.state.pointShadow,se.hemisphereLights.value=D.state.hemi,se.sunShadowMatrix.value=D.state.sunShadowMatrix,se.sunShadowCascade.value=D.state.sunShadowCascade,se.directionalShadowMatrix.value=D.state.directionalShadowMatrix,se.spotLightMatrix.value=D.state.spotLightMatrix,se.spotLightMap.value=D.state.spotLightMap,se.pointShadowMatrix.value=D.state.pointShadowMatrix),C.lightProbeGrid=A.state.lightProbeGridArray.length>0,C.currentProgram=ie,C.uniformsList=null,ie}function Ls(p){if(p.uniformsList===null){let _=p.currentProgram.getUniforms();p.uniformsList=ia.seqWithValue(_.seq,p.uniforms)}return p.uniformsList}function Jo(p,_){let R=te.get(p);R.outputColorSpace=_.outputColorSpace,R.batching=_.batching,R.batchingColor=_.batchingColor,R.instancing=_.instancing,R.instancingColor=_.instancingColor,R.instancingMorph=_.instancingMorph,R.skinning=_.skinning,R.morphTargets=_.morphTargets,R.morphNormals=_.morphNormals,R.morphColors=_.morphColors,R.morphTargetsCount=_.morphTargetsCount,R.numClippingPlanes=_.numClippingPlanes,R.numIntersection=_.numClipIntersection,R.vertexAlphas=_.vertexAlphas,R.vertexTangents=_.vertexTangents,R.toneMapping=_.toneMapping}function dr(p,_){if(p.length===0)return null;if(p.length===1)return p[0].texture!==null?p[0]:null;S.setFromMatrixPosition(_.matrixWorld);for(let R=0,C=p.length;R<C;R++){let D=p[R];if(D.texture!==null&&D.boundingBox.containsPoint(S))return D}return null}function Zo(p,_,R,C,D){_.isScene!==!0&&(_=dn),le.resetTextureUnits();let L=_.fog,j=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?_.environment:null,z=k===null?N.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:ht.workingColorSpace,q=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap,K=Se.get(C.envMap||j,q),ce=C.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,ie=!!R.attributes.tangent&&(!!C.normalMap||C.anisotropy>0),se=!!R.morphAttributes.position,xe=!!R.morphAttributes.normal,ge=!!R.morphAttributes.color,be=gi;C.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(be=N.toneMapping);let we=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,Ye=we!==void 0?we.length:0,pe=te.get(C),Ze=A.state.lights;if(pt===!0&&(Et===!0||p!==Z)){let rt=p===Z&&C.id===O;Ge.setState(C,p,rt)}let _e=!1;C.version===pe.__version?(pe.needsLights&&pe.lightsStateVersion!==Ze.state.version||pe.outputColorSpace!==z||D.isBatchedMesh&&pe.batching===!1||!D.isBatchedMesh&&pe.batching===!0||D.isBatchedMesh&&pe.batchingColor===!0&&D._colorsTexture===null||D.isBatchedMesh&&pe.batchingColor===!1&&D._colorsTexture!==null||D.isInstancedMesh&&pe.instancing===!1||!D.isInstancedMesh&&pe.instancing===!0||D.isSkinnedMesh&&pe.skinning===!1||!D.isSkinnedMesh&&pe.skinning===!0||D.isInstancedMesh&&pe.instancingColor===!0&&D.instanceColor===null||D.isInstancedMesh&&pe.instancingColor===!1&&D.instanceColor!==null||D.isInstancedMesh&&pe.instancingMorph===!0&&D.morphTexture===null||D.isInstancedMesh&&pe.instancingMorph===!1&&D.morphTexture!==null||pe.envMap!==K||C.fog===!0&&pe.fog!==L||pe.numClippingPlanes!==void 0&&(pe.numClippingPlanes!==Ge.numPlanes||pe.numIntersection!==Ge.numIntersection)||pe.vertexAlphas!==ce||pe.vertexTangents!==ie||pe.morphTargets!==se||pe.morphNormals!==xe||pe.morphColors!==ge||pe.toneMapping!==be||pe.morphTargetsCount!==Ye||!!pe.lightProbeGrid!=A.state.lightProbeGridArray.length>0)&&(_e=!0):(_e=!0,pe.__version=C.version);let Te=pe.currentProgram;_e===!0&&(Te=Hi(C,_,D),J&&C.isNodeMaterial&&J.onUpdateProgram(C,Te,pe));let Oe=!1,mt=!1,st=!1,Ne=Te.getUniforms(),qe=pe.uniforms;if(w.useProgram(Te.program)&&(Oe=!0,mt=!0,st=!0),C.id!==O&&(O=C.id,mt=!0),pe.needsLights){let rt=dr(A.state.lightProbeGridArray,D);pe.lightProbeGrid!==rt&&(pe.lightProbeGrid=rt,mt=!0)}if(Oe||Z!==p){w.buffers.depth.getReversed()&&p.reversedDepth!==!0&&(p._reversedDepth=!0,p.updateProjectionMatrix()),Ne.setValue(W,"projectionMatrix",p.projectionMatrix),Ne.setValue(W,"viewMatrix",p.matrixWorldInverse);let bt=Ne.map.cameraPosition;bt!==void 0&&bt.setValue(W,Ut.setFromMatrixPosition(p.matrixWorld)),F.logarithmicDepthBuffer&&Ne.setValue(W,"logDepthBufFC",2/(Math.log(p.far+1)/Math.LN2)),(C.isMeshPhongMaterial||C.isMeshToonMaterial||C.isMeshLambertMaterial||C.isMeshBasicMaterial||C.isMeshStandardMaterial||C.isShaderMaterial)&&Ne.setValue(W,"isOrthographic",p.isOrthographicCamera===!0),Z!==p&&(Z=p,mt=!0,st=!0)}if(pe.needsLights&&(Ze.state.sunShadowMap.length>0&&Ne.setValue(W,"sunShadowMap",Ze.state.sunShadowMap,le),Ze.state.directionalShadowMap.length>0&&Ne.setValue(W,"directionalShadowMap",Ze.state.directionalShadowMap,le),Ze.state.spotShadowMap.length>0&&Ne.setValue(W,"spotShadowMap",Ze.state.spotShadowMap,le),Ze.state.pointShadowMap.length>0&&Ne.setValue(W,"pointShadowMap",Ze.state.pointShadowMap,le)),D.isSkinnedMesh){Ne.setOptional(W,D,"bindMatrix"),Ne.setOptional(W,D,"bindMatrixInverse");let rt=D.skeleton;rt&&(rt.boneTexture===null&&rt.computeBoneTexture(),Ne.setValue(W,"boneTexture",rt.boneTexture,le))}D.isBatchedMesh&&(Ne.setOptional(W,D,"batchingTexture"),Ne.setValue(W,"batchingTexture",D._matricesTexture,le),Ne.setOptional(W,D,"batchingIdTexture"),Ne.setValue(W,"batchingIdTexture",D._indirectTexture,le),Ne.setOptional(W,D,"batchingColorTexture"),D._colorsTexture!==null&&Ne.setValue(W,"batchingColorTexture",D._colorsTexture,le));let At=R.morphAttributes;if((At.position!==void 0||At.normal!==void 0||At.color!==void 0)&&H.update(D,R,Te),(mt||pe.receiveShadow!==D.receiveShadow)&&(pe.receiveShadow=D.receiveShadow,Ne.setValue(W,"receiveShadow",D.receiveShadow)),(C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial)&&C.envMap===null&&_.environment!==null&&(qe.envMapIntensity.value=_.environmentIntensity),qe.dfgLUT!==void 0&&(qe.dfgLUT.value=sy()),mt){if(Ne.setValue(W,"toneMappingExposure",N.toneMappingExposure),pe.needsLights&&on(qe,st),L&&C.fog===!0&&Ue.refreshFogUniforms(qe,L),Ue.refreshMaterialUniforms(qe,C,de,Q,A.state.transmissionRenderTarget[p.id]),pe.needsLights&&pe.lightProbeGrid){let rt=pe.lightProbeGrid;qe.probesSH.value=rt.texture,qe.probesMin.value.copy(rt.boundingBox.min),qe.probesMax.value.copy(rt.boundingBox.max),qe.probesResolution.value.copy(rt.resolution)}ia.upload(W,Ls(pe),qe,le)}if(C.isShaderMaterial&&C.uniformsNeedUpdate===!0&&(ia.upload(W,Ls(pe),qe,le),C.uniformsNeedUpdate=!1),C.isSpriteMaterial&&Ne.setValue(W,"center",D.center),Ne.setValue(W,"modelViewMatrix",D.modelViewMatrix),Ne.setValue(W,"normalMatrix",D.normalMatrix),Ne.setValue(W,"modelMatrix",D.matrixWorld),C.uniformsGroups!==void 0){let rt=C.uniformsGroups;for(let bt=0,fn=rt.length;bt<fn;bt++){let Vi=rt[bt];me.update(Vi,Te),me.bind(Vi,Te)}}return Te}function on(p,_){p.ambientLightColor.needsUpdate=_,p.lightProbe.needsUpdate=_,p.sunLights.needsUpdate=_,p.sunLightShadows.needsUpdate=_,p.directionalLights.needsUpdate=_,p.directionalLightShadows.needsUpdate=_,p.pointLights.needsUpdate=_,p.pointLightShadows.needsUpdate=_,p.spotLights.needsUpdate=_,p.spotLightShadows.needsUpdate=_,p.rectAreaLights.needsUpdate=_,p.hemisphereLights.needsUpdate=_}function Bn(p){return p.isMeshLambertMaterial||p.isMeshToonMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isShadowMaterial||p.isShaderMaterial&&p.lights===!0}this.getActiveCubeFace=function(){return re},this.getActiveMipmapLevel=function(){return ae},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(p,_,R){let C=te.get(p);C.__autoAllocateDepthBuffer=p.resolveDepthBuffer===!1,C.__autoAllocateDepthBuffer===!1&&(C.__useRenderToTexture=!1),te.get(p.texture).__webglTexture=_,te.get(p.depthTexture).__webglTexture=C.__autoAllocateDepthBuffer?void 0:R,C.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(p,_){let R=te.get(p);R.__webglFramebuffer=_,R.__useDefaultFramebuffer=_===void 0},this.setRenderTarget=function(p,_=0,R=0){k=p,re=_,ae=R;let C=null,D=!1,L=!1;if(p){let z=te.get(p);if(z.__useDefaultFramebuffer!==void 0){w.bindFramebuffer(W.FRAMEBUFFER,z.__webglFramebuffer),ee.copy(p.viewport),Ve.copy(p.scissor),Re=p.scissorTest,w.viewport(ee),w.scissor(Ve),w.setScissorTest(Re),O=-1;return}else if(z.__webglFramebuffer===void 0)le.setupRenderTarget(p);else if(z.__hasExternalTextures)le.rebindTextures(p,te.get(p.texture).__webglTexture,te.get(p.depthTexture).__webglTexture);else if(p.depthBuffer){let ce=p.depthTexture;if(z.__boundDepthTexture!==ce){if(ce!==null&&te.has(ce)&&(p.width!==ce.image.width||p.height!==ce.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");le.setupDepthRenderbuffer(p)}}let q=p.texture;(q.isData3DTexture||q.isDataArrayTexture||q.isCompressedArrayTexture)&&(L=!0);let K=te.get(p).__webglFramebuffer;p.isWebGLCubeRenderTarget?(Array.isArray(K[_])?C=K[_][R]:C=K[_],D=!0):p.samples>0&&le.useMultisampledRTT(p)===!1?C=te.get(p).__webglMultisampledFramebuffer:Array.isArray(K)?C=K[R]:C=K,ee.copy(p.viewport),Ve.copy(p.scissor),Re=p.scissorTest}else ee.copy(Be).multiplyScalar(de).floor(),Ve.copy(nt).multiplyScalar(de).floor(),Re=Ot;if(R!==0&&(C=Y),w.bindFramebuffer(W.FRAMEBUFFER,C)&&w.drawBuffers(p,C),w.viewport(ee),w.scissor(Ve),w.setScissorTest(Re),D){let z=te.get(p.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+_,z.__webglTexture,R)}else if(L){let z=_;for(let q=0;q<p.textures.length;q++){let K=te.get(p.textures[q]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+q,K.__webglTexture,R,z)}}else if(p!==null&&R!==0){let z=te.get(p.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,z.__webglTexture,R)}O=-1};function x(p){let _=te.get(p);return(_.__readFormat!==p.format||_.__readType!==p.type)&&(_.__readFormat=p.format,_.__readType=p.type,_.__formatReadable=F.textureFormatReadable(p.format),_.__typeReadable=F.textureTypeReadable(p.type)),_}this.readRenderTargetPixels=function(p,_,R,C,D,L,j,z=0){if(!(p&&p.isWebGLRenderTarget)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let q=te.get(p).__webglFramebuffer;if(p.isWebGLCubeRenderTarget&&j!==void 0&&(q=q[j]),q){w.bindFramebuffer(W.FRAMEBUFFER,q);try{let K=p.textures[z],ce=K.format,ie=K.type;p.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+z);let se=x(K);if(se.__formatReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(se.__typeReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}_>=0&&_<=p.width-C&&R>=0&&R<=p.height-D&&W.readPixels(_,R,C,D,Pe.convert(ce),Pe.convert(ie),L)}finally{let K=k!==null?te.get(k).__webglFramebuffer:null;w.bindFramebuffer(W.FRAMEBUFFER,K)}}},this.readRenderTargetPixelsAsync=async function(p,_,R,C,D,L,j,z=0){if(!(p&&p.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let q=te.get(p).__webglFramebuffer;if(p.isWebGLCubeRenderTarget&&j!==void 0&&(q=q[j]),q)if(_>=0&&_<=p.width-C&&R>=0&&R<=p.height-D){w.bindFramebuffer(W.FRAMEBUFFER,q);let K=p.textures[z],ce=K.format,ie=K.type;p.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+z);let se=x(K);if(se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xe=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,xe),W.bufferData(W.PIXEL_PACK_BUFFER,L.byteLength,W.STREAM_READ),W.readPixels(_,R,C,D,Pe.convert(ce),Pe.convert(ie),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null);let ge=k!==null?te.get(k).__webglFramebuffer:null;w.bindFramebuffer(W.FRAMEBUFFER,ge);let be=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Rp(W,be,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,xe),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,L),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(xe),W.deleteSync(be),L}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(p,_=null,R=0){let C=Math.pow(2,-R),D=Math.floor(p.image.width*C),L=Math.floor(p.image.height*C),j=_!==null?_.x:0,z=_!==null?_.y:0;le.setTexture2D(p,0),W.copyTexSubImage2D(W.TEXTURE_2D,R,0,0,j,z,D,L),w.unbindTexture()},this.copyTextureToTexture=function(p,_,R=null,C=null,D=0,L=0){let j,z,q,K,ce,ie,se,xe,ge,be=p.isCompressedTexture?p.mipmaps[L]:p.image;if(R!==null)j=R.max.x-R.min.x,z=R.max.y-R.min.y,q=R.isBox3?R.max.z-R.min.z:1,K=R.min.x,ce=R.min.y,ie=R.isBox3?R.min.z:0;else{let qe=Math.pow(2,-D);j=Math.floor(be.width*qe),z=Math.floor(be.height*qe),p.isDataArrayTexture?q=be.depth:p.isData3DTexture?q=Math.floor(be.depth*qe):q=1,K=0,ce=0,ie=0}C!==null?(se=C.x,xe=C.y,ge=C.z):(se=0,xe=0,ge=0);let we=Pe.convert(_.format),Ye=Pe.convert(_.type),pe;_.isData3DTexture?(le.setTexture3D(_,0),pe=W.TEXTURE_3D):_.isDataArrayTexture||_.isCompressedArrayTexture?(le.setTexture2DArray(_,0),pe=W.TEXTURE_2D_ARRAY):(le.setTexture2D(_,0),pe=W.TEXTURE_2D),w.activeTexture(W.TEXTURE0),w.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,_.flipY),w.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),w.pixelStorei(W.UNPACK_ALIGNMENT,_.unpackAlignment);let Ze=w.getParameter(W.UNPACK_ROW_LENGTH),_e=w.getParameter(W.UNPACK_IMAGE_HEIGHT),Te=w.getParameter(W.UNPACK_SKIP_PIXELS),Oe=w.getParameter(W.UNPACK_SKIP_ROWS),mt=w.getParameter(W.UNPACK_SKIP_IMAGES);w.pixelStorei(W.UNPACK_ROW_LENGTH,be.width),w.pixelStorei(W.UNPACK_IMAGE_HEIGHT,be.height),w.pixelStorei(W.UNPACK_SKIP_PIXELS,K),w.pixelStorei(W.UNPACK_SKIP_ROWS,ce),w.pixelStorei(W.UNPACK_SKIP_IMAGES,ie);let st=p.isDataArrayTexture||p.isData3DTexture,Ne=_.isDataArrayTexture||_.isData3DTexture;if(p.isDepthTexture){let qe=te.get(p),At=te.get(_),rt=te.get(qe.__renderTarget),bt=te.get(At.__renderTarget);w.bindFramebuffer(W.READ_FRAMEBUFFER,rt.__webglFramebuffer),w.bindFramebuffer(W.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let fn=0;fn<q;fn++)st&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,te.get(p).__webglTexture,D,ie+fn),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,te.get(_).__webglTexture,L,ge+fn)),W.blitFramebuffer(K,ce,j,z,se,xe,j,z,W.DEPTH_BUFFER_BIT,W.NEAREST);w.bindFramebuffer(W.READ_FRAMEBUFFER,null),w.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(D!==0||p.isRenderTargetTexture||te.has(p)){let qe=te.get(p),At=te.get(_);w.bindFramebuffer(W.READ_FRAMEBUFFER,V),w.bindFramebuffer(W.DRAW_FRAMEBUFFER,$);for(let rt=0;rt<q;rt++)st?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,qe.__webglTexture,D,ie+rt):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,qe.__webglTexture,D),Ne?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,At.__webglTexture,L,ge+rt):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,At.__webglTexture,L),D!==0?W.blitFramebuffer(K,ce,j,z,se,xe,j,z,W.COLOR_BUFFER_BIT,W.NEAREST):Ne?W.copyTexSubImage3D(pe,L,se,xe,ge+rt,K,ce,j,z):W.copyTexSubImage2D(pe,L,se,xe,K,ce,j,z);w.bindFramebuffer(W.READ_FRAMEBUFFER,null),w.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Ne?p.isDataTexture||p.isData3DTexture?W.texSubImage3D(pe,L,se,xe,ge,j,z,q,we,Ye,be.data):_.isCompressedArrayTexture?W.compressedTexSubImage3D(pe,L,se,xe,ge,j,z,q,we,be.data):W.texSubImage3D(pe,L,se,xe,ge,j,z,q,we,Ye,be):p.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,L,se,xe,j,z,we,Ye,be.data):p.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,L,se,xe,be.width,be.height,we,be.data):W.texSubImage2D(W.TEXTURE_2D,L,se,xe,j,z,we,Ye,be);w.pixelStorei(W.UNPACK_ROW_LENGTH,Ze),w.pixelStorei(W.UNPACK_IMAGE_HEIGHT,_e),w.pixelStorei(W.UNPACK_SKIP_PIXELS,Te),w.pixelStorei(W.UNPACK_SKIP_ROWS,Oe),w.pixelStorei(W.UNPACK_SKIP_IMAGES,mt),L===0&&_.generateMipmaps&&W.generateMipmap(pe),w.unbindTexture()},this.initRenderTarget=function(p){te.get(p).__webglFramebuffer===void 0&&le.setupRenderTarget(p)},this.initTexture=function(p){p.isCubeTexture?le.setTextureCube(p,0):p.isData3DTexture?le.setTexture3D(p,0):p.isDataArrayTexture||p.isCompressedArrayTexture?le.setTexture2DArray(p,0):le.setTexture2D(p,0),w.unbindTexture()},this.resetState=function(){re=0,ae=0,k=null,w.reset(),Fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}};var cm={type:"change"},td={type:"start"},um={type:"end"},Qc=new Ti,hm=new wn,ry=Math.cos(70*Rn.DEG2RAD),sn=new U,Gn=2*Math.PI,Lt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ed=1e-6,oa=class extends oo{constructor(e,t=null){super(e,t),this.state=Lt.NONE,this.target=new U,this.cursor=new U,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:An.ROTATE,MIDDLE:An.DOLLY,RIGHT:An.PAN},this.touches={ONE:zn.ROTATE,TWO:zn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new U,this._lastQuaternion=new $t,this._lastTargetPosition=new U,this._quat=new $t().setFromUnitVectors(e.up,new U(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new qr,this._sphericalDelta=new qr,this._scale=1,this._panOffset=new U,this._rotateStart=new ke,this._rotateEnd=new ke,this._rotateDelta=new ke,this._panStart=new ke,this._panEnd=new ke,this._panDelta=new ke,this._dollyStart=new ke,this._dollyEnd=new ke,this._dollyDelta=new ke,this._dollyDirection=new U,this._mouse=new ke,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=oy.bind(this),this._onPointerDown=ay.bind(this),this._onPointerUp=ly.bind(this),this._onContextMenu=my.bind(this),this._onMouseWheel=uy.bind(this),this._onKeyDown=dy.bind(this),this._onTouchStart=fy.bind(this),this._onTouchMove=py.bind(this),this._onMouseDown=cy.bind(this),this._onMouseMove=hy.bind(this),this._interceptControlDown=gy.bind(this),this._interceptControlUp=by.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Lt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents();let e=this.domElement.getRootNode();e.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),e.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(cm),this.update(),this.state=Lt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;sn.copy(t).sub(this.target),sn.applyQuaternion(this._quat),this._spherical.setFromVector3(sn),this.autoRotate&&this.state===Lt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Gn:n>Math.PI&&(n-=Gn),s<-Math.PI?s+=Gn:s>Math.PI&&(s-=Gn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(sn.setFromSpherical(this._spherical),sn.applyQuaternion(this._quatInverse),t.copy(this.target).add(sn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=sn.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new U(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new U(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=sn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Qc.origin.copy(this.object.position),Qc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Qc.direction))<ry?this.object.lookAt(this.target):(hm.setFromNormalAndCoplanarPoint(this.object.up,this.target),Qc.intersectPlane(hm,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>ed||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ed||this._lastTargetPosition.distanceToSquared(this.target)>ed?(this.dispatchEvent(cm),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Gn/60*this.autoRotateSpeed*e:Gn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){sn.setFromMatrixColumn(t,0),sn.multiplyScalar(-e),this._panOffset.add(sn)}_panUp(e,t){this.screenSpacePanning===!0?sn.setFromMatrixColumn(t,1):(sn.setFromMatrixColumn(t,0),sn.crossVectors(this.object.up,sn)),sn.multiplyScalar(e),this._panOffset.add(sn)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;sn.copy(s).sub(this.target);let r=sn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Gn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Gn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Gn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Gn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ke,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function ay(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function oy(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function ly(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(um),this.state=Lt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function cy(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case An.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Lt.DOLLY;break;case An.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Lt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Lt.ROTATE}break;case An.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Lt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Lt.PAN}break;default:this.state=Lt.NONE}this.state!==Lt.NONE&&this.dispatchEvent(td)}function hy(i){switch(this.state){case Lt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Lt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Lt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function uy(i){this.enabled===!1||this.enableZoom===!1||this.state!==Lt.NONE||(i.preventDefault(),this.dispatchEvent(td),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(um))}function dy(i){this.enabled!==!1&&this._handleKeyDown(i)}function fy(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case zn.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Lt.TOUCH_ROTATE;break;case zn.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Lt.TOUCH_PAN;break;default:this.state=Lt.NONE}break;case 2:switch(this.touches.TWO){case zn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Lt.TOUCH_DOLLY_PAN;break;case zn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Lt.TOUCH_DOLLY_ROTATE;break;default:this.state=Lt.NONE}break;default:this.state=Lt.NONE}this.state!==Lt.NONE&&this.dispatchEvent(td)}function py(i){switch(this._trackPointer(i),this.state){case Lt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Lt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Lt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Lt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Lt.NONE}}function my(i){this.enabled!==!1&&i.preventDefault()}function gy(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function by(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var eh=class extends $i{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Ms;e.deleteAttribute("uv");let t=new En({side:gn}),n=new En,s=new as(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new vt(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Vs(e,n,6),o=new yt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new vt(e,la(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new vt(e,la(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new vt(e,la(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new vt(e,la(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new vt(e,la(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new vt(e,la(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function la(i){return new js({color:0,emissive:16777215,emissiveIntensity:i})}var ti=Uint8Array,ca=Uint16Array,xy=Int32Array,dm=new ti([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),fm=new ti([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),vy=new ti([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),pm=function(i,e){for(var t=new ca(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var s=new xy(t[30]),n=1;n<30;++n)for(var r=t[n];r<t[n+1];++r)s[r]=r-t[n]<<5|n;return{b:t,r:s}},mm=pm(dm,2),gm=mm.b,_y=mm.r;gm[28]=258,_y[258]=28;var bm=pm(fm,0),yy=bm.b,dw=bm.r,sd=new ca(32768);for(Mt=0;Mt<32768;++Mt)hs=(Mt&43690)>>1|(Mt&21845)<<1,hs=(hs&52428)>>2|(hs&13107)<<2,hs=(hs&61680)>>4|(hs&3855)<<4,sd[Mt]=((hs&65280)>>8|(hs&255)<<8)>>1;var hs,Mt,So=(function(i,e,t){for(var n=i.length,s=0,r=new ca(e);s<n;++s)i[s]&&++r[i[s]-1];var a=new ca(e);for(s=1;s<e;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(t){o=new ca(1<<e);var l=15-e;for(s=0;s<n;++s)if(i[s])for(var c=s<<4|i[s],h=e-i[s],u=a[i[s]-1]++<<h,d=u|(1<<h)-1;u<=d;++u)o[sd[u]>>l]=c}else for(o=new ca(n),s=0;s<n;++s)i[s]&&(o[s]=sd[a[i[s]-1]++]>>15-i[s]);return o}),Mo=new ti(288);for(Mt=0;Mt<144;++Mt)Mo[Mt]=8;var Mt;for(Mt=144;Mt<256;++Mt)Mo[Mt]=9;var Mt;for(Mt=256;Mt<280;++Mt)Mo[Mt]=7;var Mt;for(Mt=280;Mt<288;++Mt)Mo[Mt]=8;var Mt,xm=new ti(32);for(Mt=0;Mt<32;++Mt)xm[Mt]=5;var Mt;var Sy=So(Mo,9,1);var My=So(xm,5,1),nd=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},bi=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},id=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},wy=function(i){return(i+7)/8|0},Ey=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new ti(i.subarray(e,t))};var Ty=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],xi=function(i,e,t){var n=new Error(e||Ty[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,xi),!t)throw n;return n},Ay=function(i,e,t,n){var s=i.length,r=n?n.length:0;if(!s||e.f&&!e.l)return t||new ti(0);var a=!t,o=a||e.i!=2,l=e.i;a&&(t=new ti(s*3));var c=function(Be){var nt=t.length;if(Be>nt){var Ot=new ti(Math.max(nt*2,Be));Ot.set(t),t=Ot}},h=e.f||0,u=e.p||0,d=e.b||0,f=e.l,g=e.d,M=e.m,b=e.n,m=s*8;do{if(!f){h=bi(i,u,1);var y=bi(i,u+1,3);if(u+=3,y)if(y==1)f=Sy,g=My,M=9,b=5;else if(y==2){var A=bi(i,u,31)+257,P=bi(i,u+10,15)+4,E=A+bi(i,u+5,31)+1;u+=14;for(var I=new ti(E),N=new ti(19),B=0;B<P;++B)N[vy[B]]=bi(i,u+B*3,7);u+=P*3;for(var J=nd(N),Y=(1<<J)-1,V=So(N,J,1),B=0;B<E;){var $=V[bi(i,u,Y)];u+=$&15;var v=$>>4;if(v<16)I[B++]=v;else{var re=0,ae=0;for(v==16?(ae=3+bi(i,u,3),u+=2,re=I[B-1]):v==17?(ae=3+bi(i,u,7),u+=3):v==18&&(ae=11+bi(i,u,127),u+=7);ae--;)I[B++]=re}}var k=I.subarray(0,A),O=I.subarray(A);M=nd(k),b=nd(O),f=So(k,M,1),g=So(O,b,1)}else xi(1);else{var v=wy(u)+4,S=i[v-4]|i[v-3]<<8,T=v+S;if(T>s){l&&xi(0);break}o&&c(d+S),t.set(i.subarray(v,T),d),e.b=d+=S,e.p=u=T*8,e.f=h;continue}if(u>m){l&&xi(0);break}}o&&c(d+131072);for(var Z=(1<<M)-1,ee=(1<<b)-1,Ve=u;;Ve=u){var re=f[id(i,u)&Z],Re=re>>4;if(u+=re&15,u>m){l&&xi(0);break}if(re||xi(2),Re<256)t[d++]=Re;else if(Re==256){Ve=u,f=null;break}else{var ft=Re-254;if(Re>264){var B=Re-257,Qe=dm[B];ft=bi(i,u,(1<<Qe)-1)+gm[B],u+=Qe}var ct=g[id(i,u)&ee],Q=ct>>4;ct||xi(3),u+=ct&15;var O=yy[Q];if(Q>3){var Qe=fm[Q];O+=id(i,u)&(1<<Qe)-1,u+=Qe}if(u>m){l&&xi(0);break}o&&c(d+131072);var de=d+ft;if(d<O){var De=r-O,$e=Math.min(O,de);for(De+d<0&&xi(3);d<$e;++d)t[d]=n[De+d]}for(;d<de;++d)t[d]=t[d-O]}}e.l=f,e.p=Ve,e.b=d,e.f=h,f&&(h=1,e.m=M,e.d=g,e.n=b)}while(!h);return d!=t.length&&a?Ey(t,0,d):t.subarray(0,d)};var Ry=new ti(0);var Cy=function(i,e){return((i[0]&15)!=8||i[0]>>4>7||(i[0]<<8|i[1])%31)&&xi(6,"invalid zlib data"),(i[1]>>5&1)==+!e&&xi(6,"invalid zlib data: "+(i[1]&32?"need":"unexpected")+" dictionary"),(i[1]>>3&4)+2};function ha(i,e){return Ay(i.subarray(Cy(i,e&&e.dictionary),-4),{i:2},e&&e.out,e&&e.dictionary)}var Py=typeof TextDecoder<"u"&&new TextDecoder,Iy=0;try{Py.decode(Ry,{stream:!0}),Iy=1}catch{}var th=class extends Qa{constructor(e){super(e),this.type=vn,this.outputFormat=jt,this.part=0}parse(e){let I=Math.pow(2.7182818,2.2),N=null;function B(x,p){let _=0;for(let C=0;C<65536;++C)(C==0||x[C>>3]&1<<(C&7))&&(p[_++]=C);let R=_-1;for(;_<65536;)p[_++]=0;return R}function J(x){for(let p=0;p<16384;p++)x[p]={},x[p].len=0,x[p].lit=0,x[p].p=null}let Y={l:0,c:0,lc:0};function V(x,p,_,R,C){for(;_<x;)p=p<<8|Ae(R,C),_+=8;_-=x,Y.l=p>>_&(1<<x)-1,Y.c=p,Y.lc=_}let $=new Array(59);function re(x){for(let _=0;_<=58;++_)$[_]=0;for(let _=0;_<65537;++_)$[x[_]]+=1;let p=0;for(let _=58;_>0;--_){let R=p+$[_]>>1;$[_]=p,p=R}for(let _=0;_<65537;++_){let R=x[_];R>0&&(x[_]=R|$[R]++<<6)}}function ae(x,p,_,R,C,D){let L=p,j=0,z=0;for(;R<=C;R++){if(L.value-p.value>_)return!1;V(6,j,z,x,L);let q=Y.l;if(j=Y.c,z=Y.lc,D[R]=q,q==63){if(L.value-p.value>_)throw new Error("THREE.EXRLoader: Something wrong with hufUnpackEncTable");V(8,j,z,x,L);let K=Y.l+6;if(j=Y.c,z=Y.lc,R+K>C+1)throw new Error("THREE.EXRLoader: Something wrong with hufUnpackEncTable");for(;K--;)D[R++]=0;R--}else if(q>=59){let K=q-59+2;if(R+K>C+1)throw new Error("THREE.EXRLoader: Something wrong with hufUnpackEncTable");for(;K--;)D[R++]=0;R--}}re(D)}function k(x){return x&63}function O(x){return x>>6}function Z(x,p,_,R){for(;p<=_;p++){let C=O(x[p]),D=k(x[p]);if(C>>D)throw new Error("THREE.EXRLoader: Invalid table entry");if(D>14){let L=R[C>>D-14];if(L.len)throw new Error("THREE.EXRLoader: Invalid table entry");if(L.lit++,L.p){let j=L.p;L.p=new Array(L.lit);for(let z=0;z<L.lit-1;++z)L.p[z]=j[z]}else L.p=new Array(1);L.p[L.lit-1]=p}else if(D){let L=0;for(let j=1<<14-D;j>0;j--){let z=R[(C<<14-D)+L];if(z.len||z.p)throw new Error("THREE.EXRLoader: Invalid table entry");z.len=D,z.lit=p,L++}}}return!0}let ee={c:0,lc:0};function Ve(x,p,_,R){x=x<<8|Ae(_,R),p+=8,ee.c=x,ee.lc=p}let Re={c:0,lc:0};function ft(x,p,_,R,C,D,L,j,z){if(x==p){R<8&&(Ve(_,R,C,D),_=ee.c,R=ee.lc),R-=8;let q=_>>R;if(q=new Uint8Array([q])[0],j.value+q>z)return!1;let K=L[j.value-1];for(;q-- >0;)L[j.value++]=K}else if(j.value<z)L[j.value++]=x;else return!1;Re.c=_,Re.lc=R}function Qe(x){return x&65535}function ct(x){let p=Qe(x);return p>32767?p-65536:p}let Q={a:0,b:0};function de(x,p){let _=ct(x),C=ct(p),D=_+(C&1)+(C>>1),L=D,j=D-C;Q.a=L,Q.b=j}function De(x,p){let _=Qe(x),R=Qe(p),C=_-(R>>1)&65535,D=R+C-32768&65535;Q.a=D,Q.b=C}function $e(x,p,_,R,C,D,L){let j=L<16384,z=_>C?C:_,q=1,K,ce;for(;q<=z;)q<<=1;for(q>>=1,K=q,q>>=1;q>=1;){ce=0;let ie=ce+D*(C-K),se=D*q,xe=D*K,ge=R*q,be=R*K,we,Ye,pe,Ze;for(;ce<=ie;ce+=xe){let _e=ce,Te=ce+R*(_-K);for(;_e<=Te;_e+=be){let Oe=_e+ge,mt=_e+se,st=mt+ge;j?(de(x[_e+p],x[mt+p]),we=Q.a,pe=Q.b,de(x[Oe+p],x[st+p]),Ye=Q.a,Ze=Q.b,de(we,Ye),x[_e+p]=Q.a,x[Oe+p]=Q.b,de(pe,Ze),x[mt+p]=Q.a,x[st+p]=Q.b):(De(x[_e+p],x[mt+p]),we=Q.a,pe=Q.b,De(x[Oe+p],x[st+p]),Ye=Q.a,Ze=Q.b,De(we,Ye),x[_e+p]=Q.a,x[Oe+p]=Q.b,De(pe,Ze),x[mt+p]=Q.a,x[st+p]=Q.b)}if(_&q){let Oe=_e+se;j?de(x[_e+p],x[Oe+p]):De(x[_e+p],x[Oe+p]),we=Q.a,x[Oe+p]=Q.b,x[_e+p]=we}}if(C&q){let _e=ce,Te=ce+R*(_-K);for(;_e<=Te;_e+=be){let Oe=_e+ge;j?de(x[_e+p],x[Oe+p]):De(x[_e+p],x[Oe+p]),we=Q.a,x[Oe+p]=Q.b,x[_e+p]=we}}K=q,q>>=1}return ce}function Be(x,p,_,R,C,D,L,j,z){let q=0,K=0,ce=L,ie=Math.trunc(R.value+(C+7)/8);for(;R.value<ie;)for(Ve(q,K,_,R),q=ee.c,K=ee.lc;K>=14;){let xe=q>>K-14&16383,ge=p[xe];if(ge.len)K-=ge.len,ft(ge.lit,D,q,K,_,R,j,z,ce),q=Re.c,K=Re.lc;else{if(!ge.p)throw new Error("THREE.EXRLoader: hufDecode issues");let be;for(be=0;be<ge.lit;be++){let we=k(x[ge.p[be]]);for(;K<we&&R.value<ie;)Ve(q,K,_,R),q=ee.c,K=ee.lc;if(K>=we&&O(x[ge.p[be]])==(q>>K-we&(1<<we)-1)){K-=we,ft(ge.p[be],D,q,K,_,R,j,z,ce),q=Re.c,K=Re.lc;break}}if(be==ge.lit)throw new Error("THREE.EXRLoader: hufDecode issues")}}let se=8-C&7;for(q>>=se,K-=se;K>0;){let xe=p[q<<14-K&16383];if(xe.len)K-=xe.len,ft(xe.lit,D,q,K,_,R,j,z,ce),q=Re.c,K=Re.lc;else throw new Error("THREE.EXRLoader: hufDecode issues")}return!0}function nt(x,p,_,R,C,D){let L={value:0},j=_.value,z=ye(p,_),q=ye(p,_);_.value+=4;let K=ye(p,_);if(_.value+=4,z<0||z>=65537||q<0||q>=65537)throw new Error("THREE.EXRLoader: Something wrong with HUF_ENCSIZE");let ce=new Array(65537),ie=new Array(16384);J(ie);let se=R-(_.value-j);if(ae(x,_,se,z,q,ce),K>8*(R-(_.value-j)))throw new Error("THREE.EXRLoader: Something wrong with hufUncompress");Z(ce,z,q,ie),Be(ce,ie,x,_,K,q,D,C,L)}function Ot(x,p,_){for(let R=0;R<_;++R)p[R]=x[p[R]]}function it(x){for(let p=1;p<x.length;p++){let _=x[p-1]+x[p]-128;x[p]=_}}function pt(x,p){let _=0,R=Math.floor((x.length+1)/2),C=0,D=x.length-1;for(;!(C>D||(p[C++]=x[_++],C>D));)p[C++]=x[R++]}function Et(x){let p=x.byteLength,_=new Array,R=0,C=new DataView(x);for(;p>0;){let D=C.getInt8(R++);if(D<0){let L=-D;p-=L+1;for(let j=0;j<L;j++)_.push(C.getUint8(R++))}else{let L=D;p-=2;let j=C.getUint8(R++);for(let z=0;z<L+1;z++)_.push(j)}}return _}function ut(x,p,_,R,C,D){let L=new DataView(D.buffer),j=_[x.idx[0]].width,z=_[x.idx[0]].height,q=3,K=Math.floor(j/8),ce=Math.ceil(j/8),ie=Math.ceil(z/8),se=j-(ce-1)*8,xe=z-(ie-1)*8,ge={value:0},be=new Array(q),we=new Array(q),Ye=new Array(q),pe=new Array(q),Ze=new Array(q);for(let Te=0;Te<q;++Te)Ze[Te]=p[x.idx[Te]],be[Te]=Te<1?0:be[Te-1]+ce*ie,we[Te]=new Float32Array(64),Ye[Te]=new Uint16Array(64),pe[Te]=new Uint16Array(ce*64);for(let Te=0;Te<ie;++Te){let Oe=8;Te==ie-1&&(Oe=xe);let mt=8;for(let Ne=0;Ne<ce;++Ne){Ne==ce-1&&(mt=se);for(let qe=0;qe<q;++qe)Ye[qe].fill(0),Ye[qe][0]=C[be[qe]++],Wt(ge,R,Ye[qe]),dn(Ye[qe],we[qe]),Bt(we[qe]);q==3&&Vt(we);for(let qe=0;qe<q;++qe)W(we[qe],pe[qe],Ne*64)}let st=0;for(let Ne=0;Ne<q;++Ne){let qe=_[x.idx[Ne]].type;for(let At=8*Te;At<8*Te+Oe;++At){st=Ze[Ne][At];for(let rt=0;rt<K;++rt){let bt=rt*64+(At&7)*8;L.setUint16(st+0*qe,pe[Ne][bt+0],!0),L.setUint16(st+2*qe,pe[Ne][bt+1],!0),L.setUint16(st+4*qe,pe[Ne][bt+2],!0),L.setUint16(st+6*qe,pe[Ne][bt+3],!0),L.setUint16(st+8*qe,pe[Ne][bt+4],!0),L.setUint16(st+10*qe,pe[Ne][bt+5],!0),L.setUint16(st+12*qe,pe[Ne][bt+6],!0),L.setUint16(st+14*qe,pe[Ne][bt+7],!0),st+=16*qe}}if(K!=ce)for(let At=8*Te;At<8*Te+Oe;++At){let rt=Ze[Ne][At]+8*K*2*qe,bt=K*64+(At&7)*8;for(let fn=0;fn<mt;++fn)L.setUint16(rt+fn*2*qe,pe[Ne][bt+fn],!0)}}}let _e=new Uint16Array(j);L=new DataView(D.buffer);for(let Te=0;Te<q;++Te){_[x.idx[Te]].decoded=!0;let Oe=_[x.idx[Te]].type;if(_[Te].type==2)for(let mt=0;mt<z;++mt){let st=Ze[Te][mt];for(let Ne=0;Ne<j;++Ne)_e[Ne]=L.getUint16(st+Ne*2*Oe,!0);for(let Ne=0;Ne<j;++Ne)L.setFloat32(st+Ne*2*Oe,ne(_e[Ne]),!0)}}}function Ut(x,p,_,R,C,D){let L=new DataView(D.buffer),j=_[x],z=j.width,q=j.height,K=Math.ceil(z/8),ce=Math.ceil(q/8),ie=Math.floor(z/8),se=z-(K-1)*8,xe=q-(ce-1)*8,ge={value:0},be=0,we=new Float32Array(64),Ye=new Uint16Array(64),pe=new Uint16Array(K*64);for(let Ze=0;Ze<ce;++Ze){let _e=8;Ze==ce-1&&(_e=xe);for(let Te=0;Te<K;++Te)Ye.fill(0),Ye[0]=C[be++],Wt(ge,R,Ye),dn(Ye,we),Bt(we),W(we,pe,Te*64);for(let Te=8*Ze;Te<8*Ze+_e;++Te){let Oe=p[x][Te];for(let mt=0;mt<ie;++mt){let st=mt*64+(Te&7)*8;for(let Ne=0;Ne<8;++Ne)L.setUint16(Oe+Ne*2*j.type,pe[st+Ne],!0);Oe+=16*j.type}if(K!=ie){let mt=ie*64+(Te&7)*8;for(let st=0;st<se;++st)L.setUint16(Oe+st*2*j.type,pe[mt+st],!0)}}}j.decoded=!0}function Wt(x,p,_){let R,C=1;for(;C<64;)R=p[x.value],R==65280?C=64:R>>8==255?C+=R&255:(_[C]=R,C++),x.value++}function dn(x,p){p[0]=ne(x[0]),p[1]=ne(x[1]),p[2]=ne(x[5]),p[3]=ne(x[6]),p[4]=ne(x[14]),p[5]=ne(x[15]),p[6]=ne(x[27]),p[7]=ne(x[28]),p[8]=ne(x[2]),p[9]=ne(x[4]),p[10]=ne(x[7]),p[11]=ne(x[13]),p[12]=ne(x[16]),p[13]=ne(x[26]),p[14]=ne(x[29]),p[15]=ne(x[42]),p[16]=ne(x[3]),p[17]=ne(x[8]),p[18]=ne(x[12]),p[19]=ne(x[17]),p[20]=ne(x[25]),p[21]=ne(x[30]),p[22]=ne(x[41]),p[23]=ne(x[43]),p[24]=ne(x[9]),p[25]=ne(x[11]),p[26]=ne(x[18]),p[27]=ne(x[24]),p[28]=ne(x[31]),p[29]=ne(x[40]),p[30]=ne(x[44]),p[31]=ne(x[53]),p[32]=ne(x[10]),p[33]=ne(x[19]),p[34]=ne(x[23]),p[35]=ne(x[32]),p[36]=ne(x[39]),p[37]=ne(x[45]),p[38]=ne(x[52]),p[39]=ne(x[54]),p[40]=ne(x[20]),p[41]=ne(x[22]),p[42]=ne(x[33]),p[43]=ne(x[38]),p[44]=ne(x[46]),p[45]=ne(x[51]),p[46]=ne(x[55]),p[47]=ne(x[60]),p[48]=ne(x[21]),p[49]=ne(x[34]),p[50]=ne(x[37]),p[51]=ne(x[47]),p[52]=ne(x[50]),p[53]=ne(x[56]),p[54]=ne(x[59]),p[55]=ne(x[61]),p[56]=ne(x[35]),p[57]=ne(x[36]),p[58]=ne(x[48]),p[59]=ne(x[49]),p[60]=ne(x[57]),p[61]=ne(x[58]),p[62]=ne(x[62]),p[63]=ne(x[63])}function Bt(x){let p=.5*Math.cos(.7853975),_=.5*Math.cos(3.14159/16),R=.5*Math.cos(3.14159/8),C=.5*Math.cos(3*3.14159/16),D=.5*Math.cos(5*3.14159/16),L=.5*Math.cos(3*3.14159/8),j=.5*Math.cos(7*3.14159/16),z=new Array(4),q=new Array(4),K=new Array(4),ce=new Array(4);for(let ie=0;ie<8;++ie){let se=ie*8;z[0]=R*x[se+2],z[1]=L*x[se+2],z[2]=R*x[se+6],z[3]=L*x[se+6],q[0]=_*x[se+1]+C*x[se+3]+D*x[se+5]+j*x[se+7],q[1]=C*x[se+1]-j*x[se+3]-_*x[se+5]-D*x[se+7],q[2]=D*x[se+1]-_*x[se+3]+j*x[se+5]+C*x[se+7],q[3]=j*x[se+1]-D*x[se+3]+C*x[se+5]-_*x[se+7],K[0]=p*(x[se+0]+x[se+4]),K[3]=p*(x[se+0]-x[se+4]),K[1]=z[0]+z[3],K[2]=z[1]-z[2],ce[0]=K[0]+K[1],ce[1]=K[3]+K[2],ce[2]=K[3]-K[2],ce[3]=K[0]-K[1],x[se+0]=ce[0]+q[0],x[se+1]=ce[1]+q[1],x[se+2]=ce[2]+q[2],x[se+3]=ce[3]+q[3],x[se+4]=ce[3]-q[3],x[se+5]=ce[2]-q[2],x[se+6]=ce[1]-q[1],x[se+7]=ce[0]-q[0]}for(let ie=0;ie<8;++ie)z[0]=R*x[16+ie],z[1]=L*x[16+ie],z[2]=R*x[48+ie],z[3]=L*x[48+ie],q[0]=_*x[8+ie]+C*x[24+ie]+D*x[40+ie]+j*x[56+ie],q[1]=C*x[8+ie]-j*x[24+ie]-_*x[40+ie]-D*x[56+ie],q[2]=D*x[8+ie]-_*x[24+ie]+j*x[40+ie]+C*x[56+ie],q[3]=j*x[8+ie]-D*x[24+ie]+C*x[40+ie]-_*x[56+ie],K[0]=p*(x[ie]+x[32+ie]),K[3]=p*(x[ie]-x[32+ie]),K[1]=z[0]+z[3],K[2]=z[1]-z[2],ce[0]=K[0]+K[1],ce[1]=K[3]+K[2],ce[2]=K[3]-K[2],ce[3]=K[0]-K[1],x[0+ie]=ce[0]+q[0],x[8+ie]=ce[1]+q[1],x[16+ie]=ce[2]+q[2],x[24+ie]=ce[3]+q[3],x[32+ie]=ce[3]-q[3],x[40+ie]=ce[2]-q[2],x[48+ie]=ce[1]-q[1],x[56+ie]=ce[0]-q[0]}function Vt(x){for(let p=0;p<64;++p){let _=x[0][p],R=x[1][p],C=x[2][p];x[0][p]=_+1.5747*C,x[1][p]=_-.1873*R-.4682*C,x[2][p]=_+1.8556*R}}function W(x,p,_){for(let R=0;R<64;++R)p[_+R]=pi.toHalfFloat(an(x[R]))}function an(x){return x<=1?Math.sign(x)*Math.pow(Math.abs(x),2.2):Math.sign(x)*Math.pow(I,Math.abs(x)-1)}function xt(x){return new DataView(x.array.buffer,x.offset.value,x.size)}function F(x){let p=x.viewer.buffer.slice(x.offset.value,x.offset.value+x.size),_=new Uint8Array(Et(p)),R=new Uint8Array(_.length);return it(_),pt(_,R),new DataView(R.buffer)}function w(x){let p=x.array.slice(x.offset.value,x.offset.value+x.size),_=ha(p),R=new Uint8Array(_.length);return it(_),pt(_,R),new DataView(R.buffer)}function X(x){let p=x.viewer,_={value:x.offset.value},R=new Uint16Array(x.columns*x.lines*(x.inputChannels.length*x.type)),C=new Uint8Array(8192),D=0,L=new Array(x.inputChannels.length);for(let xe=0,ge=x.inputChannels.length;xe<ge;xe++)L[xe]={},L[xe].start=D,L[xe].end=L[xe].start,L[xe].nx=x.columns,L[xe].ny=x.lines,L[xe].size=x.type,D+=L[xe].nx*L[xe].ny*L[xe].size;let j=ue(p,_),z=ue(p,_);if(z>=8192)throw new Error("THREE.EXRLoader: Something is wrong with PIZ_COMPRESSION BITMAP_SIZE");if(j<=z)for(let xe=0;xe<z-j+1;xe++)C[xe+j]=Ge(p,_);let q=new Uint16Array(65536),K=B(C,q),ce=ye(p,_);nt(x.array,p,_,ce,R,D);for(let xe=0;xe<x.inputChannels.length;++xe){let ge=L[xe];for(let be=0;be<L[xe].size;++be)$e(R,ge.start+be,ge.nx,ge.size,ge.ny,ge.nx*ge.size,K)}Ot(q,R,D);let ie=0,se=new Uint8Array(R.buffer.byteLength);for(let xe=0;xe<x.lines;xe++)for(let ge=0;ge<x.inputChannels.length;ge++){let be=L[ge],we=be.nx*be.size,Ye=new Uint8Array(R.buffer,be.end*2,we*2);se.set(Ye,ie),ie+=we*2,be.end+=we}return new DataView(se.buffer)}function te(x){let p=x.array.slice(x.offset.value,x.offset.value+x.size),_=ha(p),R=x.inputChannels.length*x.lines*x.columns*x.totalBytes,C=new ArrayBuffer(R),D=new DataView(C),L=0,j=0,z=new Array(4);for(let q=0;q<x.lines;q++)for(let K=0;K<x.inputChannels.length;K++){let ce=0;switch(x.inputChannels[K].pixelType){case 1:z[0]=L,z[1]=z[0]+x.columns,L=z[1]+x.columns;for(let se=0;se<x.columns;++se){let xe=_[z[0]++]<<8|_[z[1]++];ce+=xe,D.setUint16(j,ce,!0),j+=2}break;case 2:z[0]=L,z[1]=z[0]+x.columns,z[2]=z[1]+x.columns,L=z[2]+x.columns;for(let se=0;se<x.columns;++se){let xe=_[z[0]++]<<24|_[z[1]++]<<16|_[z[2]++]<<8;ce+=xe,D.setUint32(j,ce,!0),j+=4}break}}return D}function le(x){let p=x.array,_=x.offset.value,R=x.columns,C=x.lines,D=x.inputChannels,L=x.totalBytes,j=on.compression==="B44A_COMPRESSION",z=new Uint8Array(C*R*L),q=new Uint16Array(16),K=0;for(let ce=0;ce<D.length;ce++){let ie=D[ce],se=ie.pixelType*2,xe=Math.ceil(R/ie.xSampling),ge=Math.ceil(C/ie.ySampling),be=ie.xSampling===1&&ie.ySampling===1;if(ie.pixelType!==1){for(let pe=0;pe<ge;pe++)if(be){let Ze=pe*R*L+K*R;for(let _e=0;_e<xe*se;_e++)z[Ze+_e]=p[_++]}else _+=xe*se;K+=se;continue}let we=Math.ceil(xe/4),Ye=Math.ceil(ge/4);for(let pe=0;pe<Ye;pe++)for(let Ze=0;Ze<we;Ze++){if(j&&p[_+2]>=52){let _e=p[_]<<8|p[_+1],Te=_e&32768?_e&32767:~_e&65535;q.fill(Te),_+=3}else{let _e=p[_]<<8|p[_+1],Te=p[_+2]>>2,Oe=32<<Te,mt=_e+((p[_+2]<<4|p[_+3]>>4)&63)*(1<<Te)-Oe&65535,st=mt+((p[_+3]<<2|p[_+4]>>6)&63)*(1<<Te)-Oe&65535,Ne=st+(p[_+4]&63)*(1<<Te)-Oe&65535,qe=_e+(p[_+5]>>2&63)*(1<<Te)-Oe&65535,At=mt+((p[_+5]<<4|p[_+6]>>4)&63)*(1<<Te)-Oe&65535,rt=st+((p[_+6]<<2|p[_+7]>>6)&63)*(1<<Te)-Oe&65535,bt=Ne+(p[_+7]&63)*(1<<Te)-Oe&65535,fn=qe+(p[_+8]>>2&63)*(1<<Te)-Oe&65535,Vi=At+((p[_+8]<<4|p[_+9]>>4)&63)*(1<<Te)-Oe&65535,ya=rt+((p[_+9]<<2|p[_+10]>>6)&63)*(1<<Te)-Oe&65535,_i=bt+(p[_+10]&63)*(1<<Te)-Oe&65535,Ds=fn+(p[_+11]>>2&63)*(1<<Te)-Oe&65535,$o=Vi+((p[_+11]<<4|p[_+12]>>4)&63)*(1<<Te)-Oe&65535,Qo=ya+((p[_+12]<<2|p[_+13]>>6)&63)*(1<<Te)-Oe&65535,el=_i+(p[_+13]&63)*(1<<Te)-Oe&65535,Sa=[_e,qe,fn,Ds,mt,At,Vi,$o,st,rt,ya,Qo,Ne,bt,_i,el];for(let fr=0;fr<16;fr++)q[fr]=Sa[fr]&32768?Sa[fr]&32767:~Sa[fr]&65535;_+=14}if(ie.pLinear){if(N===null){N=new Uint16Array(65536);for(let _e=0;_e<65536;_e++)if((_e&31744)===31744||_e>32768)N[_e]=0;else{let Te=ne(_e);N[_e]=Te<=0?0:pi.toHalfFloat(8*Math.log(Te))}}for(let _e=0;_e<16;_e++)q[_e]=N[q[_e]]}for(let _e=0;_e<4;_e++){let Te=pe*4+_e;if(!(Te>=ge))for(let Oe=0;Oe<4;Oe++){let mt=Ze*4+Oe;if(mt>=xe)continue;let st=q[_e*4+Oe];for(let Ne=0;Ne<ie.ySampling;Ne++){let qe=Te*ie.ySampling+Ne;if(!(qe>=C))for(let At=0;At<ie.xSampling;At++){let rt=mt*ie.xSampling+At;if(rt>=R)continue;let bt=qe*R*L+K*R+rt*2;z[bt]=st&255,z[bt+1]=st>>8&255}}}}}K+=2}return new DataView(z.buffer)}function Se(x){let p=x.viewer,_={value:x.offset.value},R=new Uint8Array(x.columns*x.lines*(x.inputChannels.length*x.type*2)),C={version:ze(p,_),unknownUncompressedSize:ze(p,_),unknownCompressedSize:ze(p,_),acCompressedSize:ze(p,_),dcCompressedSize:ze(p,_),rleCompressedSize:ze(p,_),rleUncompressedSize:ze(p,_),rleRawSize:ze(p,_),totalAcUncompressedCount:ze(p,_),totalDcUncompressedCount:ze(p,_),acCompression:ze(p,_)};if(C.version<2)throw new Error("THREE.EXRLoader: "+on.compression+" version "+C.version+" is unsupported");let D=new Array,L=ue(p,_)-2;for(;L>0;){let ge=Ee(p.buffer,_),be=Ge(p,_),we=be>>2&3,Ye=(be>>4)-1,pe=new Int8Array([Ye])[0],Ze=Ge(p,_);D.push({name:ge,index:pe,type:Ze,compression:we}),L-=ge.length+3}let j=on.channels,z=new Array(x.inputChannels.length);for(let ge=0;ge<x.inputChannels.length;++ge){let be=z[ge]={},we=j[ge];be.name=we.name,be.compression=0,be.decoded=!1,be.type=we.pixelType,be.pLinear=we.pLinear,be.width=x.columns,be.height=x.lines}let q={idx:new Array(3)};for(let ge=0;ge<x.inputChannels.length;++ge){let be=z[ge],we=be.name.lastIndexOf("."),Ye=we>=0?be.name.substring(we+1):be.name;for(let pe=0;pe<D.length;++pe){let Ze=D[pe];Ye===Ze.name&&be.type===Ze.type&&(be.compression=Ze.compression,Ze.index>=0&&(q.idx[Ze.index]=ge),be.offset=ge)}}let K,ce,ie;if(C.acCompressedSize>0)switch(C.acCompression){case 0:K=new Uint16Array(C.totalAcUncompressedCount),nt(x.array,p,_,C.acCompressedSize,K,C.totalAcUncompressedCount);break;case 1:let ge=x.array.slice(_.value,_.value+C.totalAcUncompressedCount),be=ha(ge);K=new Uint16Array(be.buffer),_.value+=C.totalAcUncompressedCount;break}if(C.dcCompressedSize>0){let ge={array:x.array,offset:_,size:C.dcCompressedSize};ce=new Uint16Array(w(ge).buffer),_.value+=C.dcCompressedSize}if(C.rleRawSize>0){let ge=x.array.slice(_.value,_.value+C.rleCompressedSize),be=ha(ge);ie=Et(be.buffer),_.value+=C.rleCompressedSize}let se=0,xe=new Array(z.length);for(let ge=0;ge<xe.length;++ge)xe[ge]=new Array;for(let ge=0;ge<x.lines;++ge)for(let be=0;be<z.length;++be)xe[be].push(se),se+=z[be].width*x.type*2;q.idx[0]!==void 0&&z[q.idx[0]]&&ut(q,xe,z,K,ce,R);for(let ge=0;ge<z.length;++ge){let be=z[ge];if(!be.decoded)switch(be.compression){case 2:let we=0,Ye=0;for(let pe=0;pe<x.lines;++pe){let Ze=xe[ge][we];for(let _e=0;_e<be.width;++_e){for(let Te=0;Te<2*be.type;++Te)R[Ze++]=ie[Ye+Te*be.width*be.height];Ye++}we++}break;case 1:Ut(ge,xe,z,K,ce,R);break;default:throw new Error("THREE.EXRLoader: unsupported channel compression")}}return new DataView(R.buffer)}function Ee(x,p){let _=new Uint8Array(x),R=0;for(;_[p.value+R]!=0;)R+=1;let C=new TextDecoder().decode(_.slice(p.value,p.value+R));return p.value=p.value+R+1,C}function he(x,p,_){let R=new TextDecoder().decode(new Uint8Array(x).slice(p.value,p.value+_));return p.value=p.value+_,R}function fe(x,p){let _=Ue(x,p),R=ye(x,p);return[_,R]}function Ce(x,p){let _=ye(x,p),R=ye(x,p);return[_,R]}function Ue(x,p){let _=x.getInt32(p.value,!0);return p.value=p.value+4,_}function ye(x,p){let _=x.getUint32(p.value,!0);return p.value=p.value+4,_}function Ae(x,p){let _=x[p.value];return p.value=p.value+1,_}function Ge(x,p){let _=x.getUint8(p.value);return p.value=p.value+1,_}let ze=function(x,p){let _=Number(x.getBigInt64(p.value,!0));return p.value+=8,_};function je(x,p){let _=x.getFloat32(p.value,!0);return p.value+=4,_}function H(x,p){return pi.toHalfFloat(je(x,p))}function ne(x){let p=(x&31744)>>10,_=x&1023;return(x>>15?-1:1)*(p?p===31?_?NaN:1/0:Math.pow(2,p-15)*(1+_/1024):6103515625e-14*(_/1024))}function ue(x,p){let _=x.getUint16(p.value,!0);return p.value+=2,_}function Pe(x,p){return ne(ue(x,p))}function Fe(x,p,_,R){let C=_.value,D=[];for(;_.value<C+R-1;){let L=Ee(p,_),j=Ue(x,_),z=Ge(x,_);_.value+=3;let q=Ue(x,_),K=Ue(x,_);D.push({name:L,pixelType:j,pLinear:z,xSampling:q,ySampling:K})}return _.value+=1,D}function me(x,p){let _=je(x,p),R=je(x,p),C=je(x,p),D=je(x,p),L=je(x,p),j=je(x,p),z=je(x,p),q=je(x,p);return{redX:_,redY:R,greenX:C,greenY:D,blueX:L,blueY:j,whiteX:z,whiteY:q}}function Ke(x,p){let _=["NO_COMPRESSION","RLE_COMPRESSION","ZIPS_COMPRESSION","ZIP_COMPRESSION","PIZ_COMPRESSION","PXR24_COMPRESSION","B44_COMPRESSION","B44A_COMPRESSION","DWAA_COMPRESSION","DWAB_COMPRESSION"],R=Ge(x,p);return _[R]}function We(x,p){let _=Ue(x,p),R=Ue(x,p),C=Ue(x,p),D=Ue(x,p);return{xMin:_,yMin:R,xMax:C,yMax:D}}function Dt(x,p){let _=["INCREASING_Y","DECREASING_Y","RANDOM_Y"],R=Ge(x,p);return _[R]}function _t(x,p){let _=["ENVMAP_LATLONG","ENVMAP_CUBE"],R=Ge(x,p);return _[R]}function Wn(x,p){let _=["ONE_LEVEL","MIPMAP_LEVELS","RIPMAP_LEVELS"],R=["ROUND_DOWN","ROUND_UP"],C=ye(x,p),D=ye(x,p),L=Ge(x,p);return{xSize:C,ySize:D,levelMode:_[L&15],roundingMode:R[L>>4]}}function Yn(x,p){let _=je(x,p),R=je(x,p);return[_,R]}function Sh(x,p){let _=je(x,p),R=je(x,p),C=je(x,p);return[_,R,C]}function Mh(x,p,_,R,C){if(R==="string"||R==="stringvector"||R==="iccProfile")return he(p,_,C);if(R==="chlist")return Fe(x,p,_,C);if(R==="chromaticities")return me(x,_);if(R==="compression")return Ke(x,_);if(R==="box2i")return We(x,_);if(R==="envmap")return _t(x,_);if(R==="tiledesc")return Wn(x,_);if(R==="lineOrder")return Dt(x,_);if(R==="float")return je(x,_);if(R==="v2f")return Yn(x,_);if(R==="v3f")return Sh(x,_);if(R==="int")return Ue(x,_);if(R==="rational")return fe(x,_);if(R==="timecode")return Ce(x,_);if(R==="preview"||R==="deepImageState"||R==="idmanifest")return _.value+=C,"skipped";_.value+=C}function Wo(x,p){let _=Math.log2(x);return p=="ROUND_DOWN"?Math.floor(_):Math.ceil(_)}function va(x,p,_){let R=0;switch(x.levelMode){case"ONE_LEVEL":R=1;break;case"MIPMAP_LEVELS":R=Wo(Math.max(p,_),x.roundingMode)+1;break;case"RIPMAP_LEVELS":throw new Error("THREE.EXRLoader: RIPMAP_LEVELS tiles currently unsupported.")}return R}function jo(x,p,_,R){let C=new Array(x);for(let D=0;D<x;D++){let L=1<<D,j=p/L|0;R=="ROUND_UP"&&j*L<p&&(j+=1);let z=Math.max(j,1);C[D]=(z+_-1)/_|0}return C}function qo(){let x=this,p=x.offset,_={value:0};for(let R=0;R<x.tileCount;R++){let C=Ue(x.viewer,p),D=Ue(x.viewer,p);p.value+=8,x.size=ye(x.viewer,p);let L=C*x.blockWidth,j=D*x.blockHeight;x.columns=L+x.blockWidth>x.width?x.width-L:x.blockWidth,x.lines=j+x.blockHeight>x.height?x.height-j:x.blockHeight;let z=x.columns*x.totalBytes,K=x.size<x.lines*z?x.uncompress(x):xt(x);p.value+=x.size;for(let ce=0;ce<x.lines;ce++){let ie=ce*x.columns*x.totalBytes;for(let se=0;se<x.inputChannels.length;se++){let xe=on.channels[se].name,ge=x.channelByteOffsets[xe]*x.columns,be=x.decodeChannels[xe];if(be===void 0)continue;_.value=ie+ge;let we=(x.height-(1+j+ce))*x.outLineWidth;for(let Ye=0;Ye<x.columns;Ye++){let pe=we+(Ye+L)*x.outputChannels+be;x.byteArray[pe]=x.getter(K,_)}}}}}function Xo(){let x=this,p=x.offset,_={value:0};for(let R=0;R<x.height/x.blockHeight;R++){let C=Ue(x.viewer,p)-on.dataWindow.yMin;x.size=ye(x.viewer,p),x.lines=C+x.blockHeight>x.height?x.height-C:x.blockHeight;let D=x.columns*x.totalBytes,j=x.size<x.lines*D?x.uncompress(x):xt(x);p.value+=x.size;for(let z=0;z<x.lines;z++){let q=C+z,K=z*D,ce=(x.height-1-q)*x.outLineWidth;for(let ie=0;ie<x.inputChannels.length;ie++){let se=on.channels[ie].name,xe=x.channelByteOffsets[se]*x.columns,ge=x.decodeChannels[se];if(ge!==void 0){_.value=K+xe;for(let be=0;be<x.columns;be++){let we=ce+be*x.outputChannels+ge;x.byteArray[we]=x.getter(j,_)}}}}}}function zi(){let x=this,p=x.chunkOffsets,_={value:0};for(let R=0;R<p.length;R++){let C={value:p[R]};C.value+=4;let D=Ue(x.viewer,C)-on.dataWindow.yMin;x.size=ye(x.viewer,C),x.lines=D+x.blockHeight>x.height?x.height-D:x.blockHeight;let L=x.columns*x.totalBytes,j=x.size<x.lines*L,z=x.offset;x.offset=C;let q=j?x.uncompress(x):xt(x);x.offset=z;for(let K=0;K<x.lines;K++){let ce=D+K,ie=K*L,se=(x.height-1-ce)*x.outLineWidth;for(let xe=0;xe<x.inputChannels.length;xe++){let ge=on.channels[xe].name,be=x.channelByteOffsets[ge]*x.columns,we=x.decodeChannels[ge];if(we!==void 0){_.value=ie+be;for(let Ye=0;Ye<x.columns;Ye++){let pe=se+Ye*x.outputChannels+we;x.byteArray[pe]=x.getter(q,_)}}}}}}function hr(x,p,_,R){if(_===0)return null;let C=x.slice(p,p+_);switch(R){case"NO_COMPRESSION":return new DataView(C.buffer,C.byteOffset,C.byteLength);case"RLE_COMPRESSION":{let D=new Uint8Array(Et(C.buffer.slice(C.byteOffset,C.byteOffset+C.byteLength))),L=new Uint8Array(D.length);return it(D),pt(D,L),new DataView(L.buffer)}case"ZIPS_COMPRESSION":{let D=ha(C),L=new Uint8Array(D.length);return it(D),pt(D,L),new DataView(L.buffer)}default:throw new Error("THREE.EXRLoader: "+R+" is unsupported for deep data")}}function Ko(){let x=this,p=x.chunkOffsets,_=x.width,R=x.height,C=x.deepChannels,D=on.compression,L=x.multiPart,j=x.decodeChannels,z=x.outputChannels,q=x.byteArray instanceof Uint16Array,K=-1;for(let ce=0;ce<C.length;ce++)if(C[ce].name==="A"){K=ce;break}for(let ce=0;ce<p.length;ce++){let ie={value:p[ce]};L&&(ie.value+=4);let se=Ue(x.viewer,ie)-on.dataWindow.yMin,xe=ze(x.viewer,ie),ge=ze(x.viewer,ie);ze(x.viewer,ie);let be=hr(x.array,ie.value,xe,D);if(ie.value+=xe,be===null)continue;let we=new Uint32Array(_);for(let Oe=0;Oe<_;Oe++)we[Oe]=be.getUint32(Oe*4,!0);let Ye=we[_-1];if(Ye===0){ie.value+=ge;continue}let pe=hr(x.array,ie.value,ge,D),Ze=[],_e=0;for(let Oe=0;Oe<C.length;Oe++)Ze.push(_e),_e+=Ye*C[Oe].bytesPerSample;let Te=(R-1-se)*x.outLineWidth;for(let Oe=0;Oe<_;Oe++){let mt=Oe===0?0:we[Oe-1],Ne=we[Oe]-mt;if(Ne===0)continue;let qe=new Float32Array(z),At=0;for(let bt=0;bt<Ne;bt++){let fn=mt+bt,Vi=1-At;if(Vi<=0)break;let ya=1;if(K>=0){let _i=C[K].bytesPerSample,Ds=Ze[K]+fn*_i;ya=_i===2?ne(pe.getUint16(Ds,!0)):pe.getFloat32(Ds,!0)}for(let _i=0;_i<C.length;_i++){let Ds=C[_i],$o=j[Ds.name];if($o===void 0)continue;let Qo=Ds.bytesPerSample,el=Ze[_i]+fn*Qo,Sa=Qo===2?ne(pe.getUint16(el,!0)):pe.getFloat32(el,!0);qe[$o]+=Sa*Vi}At+=ya*Vi}j.A!==void 0&&(qe[j.A]=At);let rt=Te+Oe*z;for(let bt=0;bt<z;bt++)x.byteArray[rt+bt]=q?pi.toHalfFloat(qe[bt]):qe[bt]}}}function _a(x,p,_){let R={},C=!1;for(;;){let D=Ee(p,_);if(D==="")break;C=!0;let L=Ee(p,_),j=ye(x,_),z=Mh(x,p,_,L,j);z===void 0?console.warn(`THREE.EXRLoader: Skipped unknown header attribute type '${L}'.`):R[D]=z}return C?R:null}function ur(x,p,_){if(x.getUint32(0,!0)!=20000630)throw new Error("THREE.EXRLoader: Provided file doesn't appear to be in OpenEXR format.");let R=x.getUint8(4),C=x.getUint8(5),D={singleTile:!!(C&2),longName:!!(C&4),deepFormat:!!(C&8),multiPart:!!(C&16)};_.value=8;let L=[];if(D.multiPart){for(;;){let j=_a(x,p,_);if(j===null)break;j.version=R,j.spec=D,L.push(j)}if(L.length===0)throw new Error("THREE.EXRLoader: No valid part headers found.")}else{let j=_a(x,p,_);j.version=R,j.spec=D,L.push(j)}return L}function Yo(x,p,_,R,C,D){let L={size:0,viewer:p,array:_,offset:R,width:x.dataWindow.xMax-x.dataWindow.xMin+1,height:x.dataWindow.yMax-x.dataWindow.yMin+1,inputChannels:x.channels,channelByteOffsets:{},shouldExpand:!1,yCbCr:!1,totalBytes:null,columns:null,lines:null,type:null,uncompress:null,getter:null,format:null,colorSpace:zt};switch(x.compression){case"NO_COMPRESSION":L.blockHeight=1,L.uncompress=xt;break;case"RLE_COMPRESSION":L.blockHeight=1,L.uncompress=F;break;case"ZIPS_COMPRESSION":L.blockHeight=1,L.uncompress=w;break;case"ZIP_COMPRESSION":L.blockHeight=16,L.uncompress=w;break;case"PIZ_COMPRESSION":L.blockHeight=32,L.uncompress=X;break;case"PXR24_COMPRESSION":L.blockHeight=16,L.uncompress=te;break;case"B44_COMPRESSION":case"B44A_COMPRESSION":L.blockHeight=32,L.uncompress=le;break;case"DWAA_COMPRESSION":L.blockHeight=32,L.uncompress=Se;break;case"DWAB_COMPRESSION":L.blockHeight=256,L.uncompress=Se;break;default:throw new Error("THREE.EXRLoader: "+x.compression+" is unsupported")}let j={};for(let ie of x.channels)switch(ie.name){case"BY":case"RY":case"Y":case"R":case"G":case"B":case"A":j[ie.name]=!0,L.type=ie.pixelType}let z=!1,q=!1;if(j.Y&&j.RY&&j.BY)L.outputChannels=4,L.yCbCr=!0;else if(j.R&&j.G&&j.B)L.outputChannels=4;else if(j.Y)L.outputChannels=1;else throw new Error("THREE.EXRLoader: file contains unsupported data channels.");switch(L.outputChannels){case 4:D==jt?(z=!j.A,L.format=jt,L.colorSpace=zt,L.outputChannels=4,L.decodeChannels={R:0,G:1,B:2,A:3}):D==Vn?(L.format=Vn,L.colorSpace=zt,L.outputChannels=2,L.decodeChannels={R:0,G:1}):D==ls?(L.format=ls,L.colorSpace=zt,L.outputChannels=1,L.decodeChannels={R:0}):q=!0;break;case 1:D==jt?(z=!0,L.format=jt,L.colorSpace=zt,L.outputChannels=4,L.shouldExpand=!0,L.decodeChannels={Y:0}):D==Vn?(L.format=Vn,L.colorSpace=zt,L.outputChannels=2,L.shouldExpand=!0,L.decodeChannels={Y:0}):D==ls?(L.format=ls,L.colorSpace=zt,L.outputChannels=1,L.decodeChannels={Y:0}):q=!0;break;default:q=!0}if(q)throw new Error("THREE.EXRLoader: invalid output format for specified file.");if(L.yCbCr&&(L.format=jt,L.outputChannels=4,L.decodeChannels={Y:0,RY:1,BY:2},z=!0),L.type==1)switch(C){case xn:L.getter=Pe;break;case vn:L.getter=ue;break}else if(L.type==2)switch(C){case xn:L.getter=je;break;case vn:L.getter=H}else throw new Error("THREE.EXRLoader: unsupported pixelType "+L.type+" for "+x.compression+".");L.columns=L.width;let K=L.width*L.height*L.outputChannels;switch(C){case xn:L.byteArray=new Float32Array(K),z&&L.byteArray.fill(1,0,K);break;case vn:L.byteArray=new Uint16Array(K),z&&L.byteArray.fill(15360,0,K);break;default:console.error("THREE.EXRLoader: unsupported type: ",C);break}let ce=0;for(let ie of x.channels)L.decodeChannels[ie.name]!==void 0&&(L.channelByteOffsets[ie.name]=ce),ce+=ie.pixelType*2;if(L.totalBytes=ce,L.outLineWidth=L.width*L.outputChannels,x.spec.deepFormat){L.deepChannels=[];let ie=0;for(let se of x.channels){let xe=se.pixelType===0?4:se.pixelType*2;L.deepChannels.push({name:se.name,pixelType:se.pixelType,bytesPerSample:xe}),ie+=xe}L.deepBytesPerSample=ie,L.chunkOffsets=x._chunkOffsets,L.multiPart=x.spec.multiPart,L.decode=Ko.bind(L)}else if(x.spec.singleTile){L.blockHeight=x.tiles.ySize,L.blockWidth=x.tiles.xSize;let ie=va(x.tiles,L.width,L.height),se=jo(ie,L.width,x.tiles.xSize,x.tiles.roundingMode),xe=jo(ie,L.height,x.tiles.ySize,x.tiles.roundingMode);L.tileCount=se[0]*xe[0];for(let ge=0;ge<ie;ge++)for(let be=0;be<xe[ge];be++)for(let we=0;we<se[ge];we++)ze(p,R);L.decode=qo.bind(L)}else if(x.spec.multiPart)L.blockWidth=L.width,L.chunkOffsets=x._chunkOffsets,L.decode=zi.bind(L);else{L.blockWidth=L.width;let ie=Math.ceil(L.height/L.blockHeight);for(let se=0;se<ie;se++)ze(p,R);L.decode=Xo.bind(L)}return L}let Hi={value:0},Ls=new DataView(e),Jo=new Uint8Array(e),dr=ur(Ls,e,Hi),Zo=Math.max(0,Math.min(this.part,dr.length-1)),on=dr[Zo];if(on.spec.multiPart||on.spec.deepFormat)for(let x=0;x<dr.length;x++){let p=dr[x].chunkCount;if(x===Zo){on._chunkOffsets=[];for(let _=0;_<p;_++)on._chunkOffsets.push(ze(Ls,Hi))}else for(let _=0;_<p;_++)ze(Ls,Hi)}let Bn=Yo(on,Ls,Jo,Hi,this.type,this.outputFormat);if(Bn.decode(),Bn.shouldExpand){let x=Bn.byteArray;if(this.outputFormat==jt)for(let p=0;p<x.length;p+=4)x[p+2]=x[p+1]=x[p];else if(this.outputFormat==Vn)for(let p=0;p<x.length;p+=2)x[p+1]=x[p]}if(Bn.yCbCr){let x=Bn.byteArray,p=Bn.width*Bn.height;if(this.type===vn)for(let _=0;_<p;_++){let R=_*4,C=ne(x[R]),D=ne(x[R+1]),L=ne(x[R+2]),j=(1+D)*C,z=(1+L)*C,q=(C-j*.2126-z*.0722)/.7152;x[R]=pi.toHalfFloat(Math.max(0,j)),x[R+1]=pi.toHalfFloat(Math.max(0,q)),x[R+2]=pi.toHalfFloat(Math.max(0,z))}else for(let _=0;_<p;_++){let R=_*4,C=x[R],D=x[R+1],L=x[R+2],j=(1+D)*C,z=(1+L)*C;x[R]=Math.max(0,j),x[R+1]=Math.max(0,(C-j*.2126-z*.0722)/.7152),x[R+2]=Math.max(0,z)}}return{header:on,width:Bn.width,height:Bn.height,data:Bn.byteArray,format:Bn.format,colorSpace:Bn.colorSpace,type:this.type,minFilter:Ct,magFilter:Ct,generateMipmaps:!1,flipY:!1}}setDataType(e){return this.type=e,this}setOutputFormat(e){return this.outputFormat=e,this}setPart(e){return this.part=e,this}};var rd=new WeakMap,Ly=new no,nh=class extends mn{constructor(e){super(e),this.libraryPath="",this.libraryPending=null,this.libraryBinary=null,this.libraryConfig={},this.url="",this.workerLimit=4,this.workerPool=[],this.workerNextTaskID=1,this.workerSourceURL="",this.workerConfig={},this.subdivisionLevel=3,this.materials=[],this.warnings=[]}setLibraryPath(e){return this.libraryPath=e,this}setWorkerLimit(e){return this.workerLimit=e,this}setSubdivisionLevel(e){return this.subdivisionLevel=e,this}load(e,t,n,s){let r=new $n(this.manager);r.setPath(this.path),r.setResponseType("arraybuffer"),r.setRequestHeader(this.requestHeader),this.url=e,r.load(e,a=>{if(rd.has(a))return rd.get(a).promise.then(t).catch(s);this.decodeObjects(a,e).then(o=>{o.userData.warnings=this.warnings,t(o)}).catch(o=>s(o))},n,s)}debug(){console.log("Task load: ",this.workerPool.map(e=>e._taskLoad))}decodeObjects(e,t){let n,s,r=e.byteLength,a=this._getWorker(r).then(o=>(n=o,s=this.workerNextTaskID++,new Promise((l,c)=>{n._callbacks[s]={resolve:l,reject:c},n.postMessage({type:"decode",id:s,buffer:e,subdivisionLevel:this.subdivisionLevel},[e])}))).then(o=>this._createGeometry(o.data)).catch(o=>{throw o});return a.catch(()=>!0).then(()=>{n&&s&&this._releaseTask(n,s)}),rd.set(e,{url:t,promise:a}),a}parse(e,t,n){this.parseAsync(e).then(t).catch(n)}parseAsync(e){return this.decodeObjects(e,"").then(t=>(t.userData.warnings=this.warnings,t))}_compareMaterials(e){let t={};t.name=e.name,t.color={},t.color.r=e.color.r,t.color.g=e.color.g,t.color.b=e.color.b,t.type=e.type,t.vertexColors=e.vertexColors;let n=JSON.stringify(t);for(let s=0;s<this.materials.length;s++){let r=this.materials[s],a={};if(a.name=r.name,a.color={},a.color.r=r.color.r,a.color.g=r.color.g,a.color.b=r.color.b,a.type=r.type,a.vertexColors=r.vertexColors,JSON.stringify(a)===n)return r}return this.materials.push(e),e}_createMaterial(e,t){if(e===void 0)return new En({color:new Ie(1,1,1),metalness:.8,name:mn.DEFAULT_MATERIAL_NAME,side:bn});let n=new Tn({color:new Ie(e.diffuseColor.r/255,e.diffuseColor.g/255,e.diffuseColor.b/255),emissive:new Ie(e.emissionColor.r/255,e.emissionColor.g/255,e.emissionColor.b/255),flatShading:e.disableLighting,ior:e.indexOfRefraction,name:e.name,reflectivity:e.reflectivity,opacity:1-e.transparency,side:bn,specularColor:new Ie(e.specularColor.r/255,e.specularColor.g/255,e.specularColor.b/255),transparent:e.transparency>0});if(n.userData.id=e.id,e.pbrSupported){let r=e.pbr;n.anisotropy=r.anisotropic,n.anisotropyRotation=r.anisotropicRotation,n.color=new Ie(r.baseColor.r,r.baseColor.g,r.baseColor.b),n.clearcoat=r.clearcoat,n.clearcoatRoughness=r.clearcoatRoughness,n.metalness=r.metallic,n.roughness=r.roughness,n.sheen=r.sheen,n.specularIntensity=r.specular,n.thickness=r.subsurface,n.opacity=r.opacity,n.transparent=r.opacity<1}let s=new qs(this.manager);for(let r=0;r<e.textures.length;r++){let a=e.textures[r];if(a.image!==null){let o=s.load(a.image);switch(a.type){case"Bump":n.bumpMap=o;break;case"Diffuse":n.map=o;break;case"Emap":n.envMap=o;break;case"Opacity":n.transmissionMap=o;break;case"Transparency":n.alphaMap=o,n.transparent=!0;break;case"PBR_Alpha":n.alphaMap=o,n.transparent=!0;break;case"PBR_AmbientOcclusion":n.aoMap=o;break;case"PBR_Anisotropic":n.anisotropyMap=o;break;case"PBR_BaseColor":n.map=o;break;case"PBR_Clearcoat":n.clearcoatMap=o;break;case"PBR_ClearcoatBump":n.clearcoatNormalMap=o;break;case"PBR_ClearcoatRoughness":n.clearcoatRoughnessMap=o;break;case"PBR_Displacement":n.displacementMap=o;break;case"PBR_Emission":n.emissiveMap=o;break;case"PBR_Metallic":n.metalnessMap=o;break;case"PBR_Roughness":n.roughnessMap=o;break;case"PBR_Sheen":n.sheenColorMap=o;break;case"PBR_Specular":n.specularColorMap=o;break;case"PBR_Subsurface":n.thicknessMap=o;break;default:this.warnings.push({message:`THREE.3DMLoader: No conversion exists for 3dm ${a.type}.`,type:"no conversion"});break}o.wrapS=a.wrapU===0?di:Zt,o.wrapT=a.wrapV===0?di:Zt,a.repeat&&o.repeat.set(a.repeat[0],a.repeat[1])}}return t&&new th().load(t.image,function(r){r.mapping=Jr,n.envMap=r}),n}_createGeometry(e){let t=new yt,n=[],s=[],r=[];t.userData.layers=e.layers,t.userData.views=e.views,t.userData.namedViews=e.namedViews,t.userData.groups=e.groups,t.userData.strings=e.strings,t.userData.settings=e.settings,t.userData.settings.renderSettings=e.renderSettings,t.userData.objectType="File3dm",t.name=this.url;let a=e.objects,o=e.materials;for(let l=0;l<a.length;l++){let c=a[l],h=c.attributes;switch(c.objectType){case"InstanceDefinition":s.push(c);break;case"InstanceReference":r.push(c);break;default:let u=null;switch(h.materialSource.name){case"ObjectMaterialSource_MaterialFromLayer":h.layerIndex>=0&&(u=e.layers[h.layerIndex].renderMaterialIndex);break;case"ObjectMaterialSource_MaterialFromObject":h.materialIndex>=0&&(u=h.materialIndex);break}let d=null;if(u>=0){let M=o[u];d=this._createMaterial(M,e.renderEnvironment)}let f=this._createObject(c,d);if(f===void 0)continue;let g=e.layers[h.layerIndex];f.visible=g?e.layers[h.layerIndex].visible:!0,h.isInstanceDefinitionObject?n.push(f):t.add(f);break}}for(let l=0;l<s.length;l++){let c=s[l];a=[];for(let h=0;h<c.attributes.objectIds.length;h++){let u=c.attributes.objectIds[h];for(let d=0;d<n.length;d++){let f=n[d].userData.attributes.id;u===f&&a.push(n[d])}}for(let h=0;h<r.length;h++){let u=r[h];if(u.geometry.parentIdefId===c.attributes.id){let d=new yt,f=u.geometry.xform.array,g=new et;g.set(...f),d.applyMatrix4(g);for(let M=0;M<a.length;M++)d.add(a[M].clone(!0));t.add(d)}}}return t.name="",t}_geometryFromData(e){if(e&&e.format==="buffers"){let t=new Ht;return e.position&&e.position.length&&t.setAttribute("position",new Pt(e.position,3)),e.normal&&e.normal.length&&t.setAttribute("normal",new Pt(e.normal,3)),e.uv&&e.uv.length&&t.setAttribute("uv",new Pt(e.uv,2)),e.color&&e.color.length&&t.setAttribute("color",new Pt(e.color,3)),e.index&&e.index.length&&t.setIndex(new Pt(e.index,1)),t}return Ly.parse(e)}_createObject(e,t){let n=e.attributes,s,r,a,o;switch(e.objectType){case"Point":case"PointSet":s=this._geometryFromData(e.geometry),s.hasAttribute("color")?r=new es({vertexColors:!0,sizeAttenuation:!1,size:2}):(a=n.drawColor,o=new Ie(a.r/255,a.g/255,a.b/255),r=new es({color:o,sizeAttenuation:!1,size:2})),r=this._compareMaterials(r);let l=new Ws(s,r);return l.userData.attributes=n,l.userData.objectType=e.objectType,n.name&&(l.name=n.name),l;case"Mesh":case"Extrusion":case"SubD":case"Brep":if(e.geometry===null)return;s=this._geometryFromData(e.geometry),t===null&&(t=this._createMaterial()),s.hasAttribute("color")&&(t.vertexColors=!0),t=this._compareMaterials(t);let c=new vt(s,t);return c.castShadow=n.castsShadows,c.receiveShadow=n.receivesShadows,c.userData.attributes=n,c.userData.objectType=e.objectType,n.name&&(c.name=n.name),c;case"Curve":s=this._geometryFromData(e.geometry),a=n.drawColor,o=new Ie(a.r/255,a.g/255,a.b/255),r=new Ri({color:o}),r=this._compareMaterials(r);let h=new Qi(s,r);return h.userData.attributes=n,h.userData.objectType=e.objectType,n.name&&(h.name=n.name),h;case"TextDot":s=e.geometry;let u=document.createElement("canvas").getContext("2d"),d=`${s.fontHeight}px ${s.fontFace}`;u.font=d;let f=u.measureText(s.text).width+10,g=s.fontHeight+10,M=window.devicePixelRatio;u.canvas.width=f*M,u.canvas.height=g*M,u.canvas.style.width=f+"px",u.canvas.style.height=g+"px",u.setTransform(M,0,0,M,0,0),u.font=d,u.textBaseline="middle",u.textAlign="center",o=n.drawColor,u.fillStyle=`rgba(${o.r},${o.g},${o.b},${o.a})`,u.fillRect(0,0,f,g),u.fillStyle="white",u.fillText(s.text,f/2,g/2);let b=new qa(u.canvas);b.minFilter=Ct,b.generateMipmaps=!1,b.wrapS=Zt,b.wrapT=Zt,r=new Hr({map:b,depthTest:!1});let m=new Ha(r);return m.position.set(s.point[0],s.point[1],s.point[2]),m.scale.set(f/10,g/10,1),m.userData.attributes=n,m.userData.objectType=e.objectType,n.name&&(m.name=n.name),m;case"Light":s=e.geometry;let y;switch(s.lightStyle.name){case"LightStyle_WorldPoint":y=new as,y.castShadow=n.castsShadows,y.position.set(s.location[0],s.location[1],s.location[2]),y.shadow.normalBias=.1;break;case"LightStyle_WorldSpot":y=new Xs,y.castShadow=n.castsShadows,y.position.set(s.location[0],s.location[1],s.location[2]),y.target.position.set(s.direction[0],s.direction[1],s.direction[2]),y.angle=s.spotAngleRadians,y.shadow.normalBias=.1;break;case"LightStyle_WorldRectangular":y=new to;let v=Math.abs(s.width[2]),S=Math.abs(s.length[0]);y.position.set(s.location[0]-S/2,s.location[1],s.location[2]-v/2),y.height=S,y.width=v,y.lookAt(s.direction[0],s.direction[1],s.direction[2]);break;case"LightStyle_WorldDirectional":y=new Pi,y.castShadow=n.castsShadows,y.position.set(s.location[0],s.location[1],s.location[2]),y.target.position.set(s.direction[0],s.direction[1],s.direction[2]),y.shadow.normalBias=.1;break;case"LightStyle_WorldLinear":break;default:break}return y&&(y.intensity=s.intensity,a=s.diffuse,o=new Ie(a.r/255,a.g/255,a.b/255),y.color=o,y.userData.attributes=n,y.userData.objectType=e.objectType),y}}_initLibrary(){if(!this.libraryPending){let e=new $n(this.manager);e.setPath(this.libraryPath);let t=new Promise((r,a)=>{e.load("rhino3dm.js",r,void 0,a)}),n=new $n(this.manager);n.setPath(this.libraryPath),n.setResponseType("arraybuffer");let s=new Promise((r,a)=>{n.load("rhino3dm.wasm",r,void 0,a)});this.libraryPending=Promise.all([t,s]).then(([r,a])=>{this.libraryConfig.wasmBinary=a;let o=Dy.toString(),l=["/* rhino3dm.js */",r,"/* worker */",o.substring(o.indexOf("{")+1,o.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([l]))})}return this.libraryPending}_getWorker(e){return this._initLibrary().then(()=>{if(this.workerPool.length<this.workerLimit){let n=new Worker(this.workerSourceURL);n._callbacks={},n._taskCosts={},n._taskLoad=0,n.postMessage({type:"init",libraryConfig:this.libraryConfig}),n.onmessage=s=>{let r=s.data;switch(r.type){case"warning":this.warnings.push(r.data),console.warn(r.data);break;case"decode":n._callbacks[r.id].resolve(r);break;case"error":n._callbacks[r.id].reject(r);break;default:console.error('THREE.Rhino3dmLoader: Unexpected message, "'+r.type+'"')}},this.workerPool.push(n)}else this.workerPool.sort(function(n,s){return n._taskLoad>s._taskLoad?-1:1});let t=this.workerPool[this.workerPool.length-1];return t._taskLoad+=e,t})}_releaseTask(e,t){e._taskLoad-=e._taskCosts[t],delete e._callbacks[t],delete e._taskCosts[t]}dispose(){for(let e=0;e<this.workerPool.length;++e)this.workerPool[e].terminate();this.workerPool.length=0}};function Dy(){let i,e,t,n;onmessage=function(f){let g=f.data;switch(g.type){case"init":e=g.libraryConfig;let M=e.wasmBinary,b;i=new Promise(function(v){b={wasmBinary:M,onRuntimeInitialized:v},rhino3dm(b)}).then(()=>{t=b});break;case"decode":n=g.id;let m=g.buffer,y=g.subdivisionLevel;i.then(()=>{try{let v=a(t,m,y);self.postMessage({type:"decode",id:g.id,data:v},r(v))}catch(v){self.postMessage({type:"error",id:g.id,error:{message:v.message,stack:v.stack}})}});break}};function s(f){if(typeof f.toThreejsBuffers=="function"){let g=f.toThreejsBuffers(!1),M={format:"buffers",position:g.position};return g.normal&&(M.normal=g.normal),g.index&&(M.index=g.index),g.uv&&(M.uv=g.uv),g.color&&(M.color=g.color),M}return f.toThreejsJSON()}function r(f){let g=new Set;if(f&&f.objects)for(let M of f.objects){let b=M.geometry;if(b&&b.format==="buffers")for(let m of["position","normal","uv","color","index"])b[m]&&b[m].buffer&&g.add(b[m].buffer)}return Array.from(g)}function a(f,g,M){let b=new Uint8Array(g),m=f.File3dm.fromByteArray(b),y=[],v=[],S=[],T=[],A=[],P=[],E=[],I=m.objects(),N=I.count;for(let O=0;O<N;O++){let Z=I.get(O),ee=c(Z,m,M);Z.delete(),ee&&y.push(ee)}for(let O=0;O<m.instanceDefinitions().count;O++){let Z=m.instanceDefinitions().get(O),ee=u(Z);ee.objectIds=Z.getObjectIds(),y.push({geometry:null,attributes:ee,objectType:"InstanceDefinition"})}let B=[f.TextureType.Diffuse,f.TextureType.Bump,f.TextureType.Transparency,f.TextureType.Opacity,f.TextureType.Emap],J=[f.TextureType.PBR_BaseColor,f.TextureType.PBR_Subsurface,f.TextureType.PBR_SubsurfaceScattering,f.TextureType.PBR_SubsurfaceScatteringRadius,f.TextureType.PBR_Metallic,f.TextureType.PBR_Specular,f.TextureType.PBR_SpecularTint,f.TextureType.PBR_Roughness,f.TextureType.PBR_Anisotropic,f.TextureType.PBR_Anisotropic_Rotation,f.TextureType.PBR_Sheen,f.TextureType.PBR_SheenTint,f.TextureType.PBR_Clearcoat,f.TextureType.PBR_ClearcoatBump,f.TextureType.PBR_ClearcoatRoughness,f.TextureType.PBR_OpacityIor,f.TextureType.PBR_OpacityRoughness,f.TextureType.PBR_Emission,f.TextureType.PBR_AmbientOcclusion,f.TextureType.PBR_Displacement];for(let O=0;O<m.materials().count;O++){let Z=m.materials().get(O),ee=u(Z),Ve=[];Ve.push(...o(Z,B,m)),ee.pbrSupported=Z.physicallyBased().supported,ee.pbrSupported&&(Ve.push(...o(Z,J,m)),ee.pbr=u(Z.physicallyBased())),ee.textures=Ve,v.push(ee),Z.delete()}for(let O=0;O<m.layers().count;O++){let Z=m.layers().get(O),ee=u(Z);S.push(ee),Z.delete()}for(let O=0;O<m.views().count;O++){let Z=m.views().get(O),ee=h(Z);T.push(ee),Z.delete()}for(let O=0;O<m.namedViews().count;O++){let Z=m.namedViews().get(O),ee=h(Z);A.push(ee),Z.delete()}for(let O=0;O<m.groups().count;O++){let Z=m.groups().get(O),ee=u(Z);P.push(ee),Z.delete()}let Y=u(m.settings()),V=m.strings().count;for(let O=0;O<V;O++)E.push(m.strings().get(O));let $=m.settings().renderSettings().renderEnvironments.reflectionId,re=m.renderContent(),ae=null;for(let O=0;O<re.count;O++){let Z=re.get(O);switch(Z.kind){case"environment":if(Z.id!==$)break;let Re=Z.findChild("texture").fileName;for(let ft=0;ft<m.embeddedFiles().count;ft++){let Qe=m.embeddedFiles().get(ft).fileName;Re===Qe&&(ae={type:"renderEnvironment",image:"data:image/png;base64,"+m.getEmbeddedFileAsBase64(Re),name:Re})}break}}let k={ambientLight:m.settings().renderSettings().ambientLight,backgroundColorTop:m.settings().renderSettings().backgroundColorTop,backgroundColorBottom:m.settings().renderSettings().backgroundColorBottom,useHiddenLights:m.settings().renderSettings().useHiddenLights,depthCue:m.settings().renderSettings().depthCue,flatShade:m.settings().renderSettings().flatShade,renderBackFaces:m.settings().renderSettings().renderBackFaces,renderPoints:m.settings().renderSettings().renderPoints,renderCurves:m.settings().renderSettings().renderCurves,renderIsoParams:m.settings().renderSettings().renderIsoParams,renderMeshEdges:m.settings().renderSettings().renderMeshEdges,renderAnnotations:m.settings().renderSettings().renderAnnotations,useViewportSize:m.settings().renderSettings().useViewportSize,scaleBackgroundToFit:m.settings().renderSettings().scaleBackgroundToFit,transparentBackground:m.settings().renderSettings().transparentBackground,imageDpi:m.settings().renderSettings().imageDpi,shadowMapLevel:m.settings().renderSettings().shadowMapLevel,namedView:m.settings().renderSettings().namedView,snapShot:m.settings().renderSettings().snapShot,specificViewport:m.settings().renderSettings().specificViewport,groundPlane:u(m.settings().renderSettings().groundPlane),safeFrame:u(m.settings().renderSettings().safeFrame),dithering:u(m.settings().renderSettings().dithering),skylight:u(m.settings().renderSettings().skylight),linearWorkflow:u(m.settings().renderSettings().linearWorkflow),renderChannels:u(m.settings().renderSettings().renderChannels),sun:u(m.settings().renderSettings().sun),renderEnvironments:u(m.settings().renderSettings().renderEnvironments),postEffects:u(m.settings().renderSettings().postEffects)};return m.delete(),{objects:y,materials:v,layers:S,views:T,namedViews:A,groups:P,strings:E,settings:Y,renderSettings:k,renderEnvironment:ae}}function o(f,g,M){let b=[];for(let m=0;m<g.length;m++){let y=f.getTexture(g[m]);if(y){let v=g[m].constructor.name;v=v.substring(12,v.length);let S=l(y,v,M);b.push(S),y.delete()}}return b}function l(f,g,M){let b={type:g},m=M.getEmbeddedFileAsBase64(f.fileName);b.wrapU=f.wrapU,b.wrapV=f.wrapV,b.wrapW=f.wrapW;let y=f.uvwTransform.toFloatArray(!0);return b.repeat=[y[0],y[5]],m?b.image="data:image/png;base64,"+m:(self.postMessage({type:"warning",id:n,data:{message:`THREE.3DMLoader: Image for ${g} texture not embedded in file.`,type:"missing resource"}}),b.image=null),b}function c(f,g,M){let b=f.geometry(),m=f.attributes(),y=b.objectType,v,S,T,A,P;switch(y){case t.ObjectType.Curve:let E=d(b,100);T={},S={},A={},T.itemSize=3,T.type="Float32Array",T.array=[];for(let Y=0;Y<E.length;Y++)T.array.push(E[Y][0]),T.array.push(E[Y][1]),T.array.push(E[Y][2]);S.position=T,A.attributes=S,v={data:A};break;case t.ObjectType.Point:let I=b.location;T={};let N={};S={},A={},T.itemSize=3,T.type="Float32Array",T.array=[I[0],I[1],I[2]];let B=m.drawColor(g);N.itemSize=3,N.type="Float32Array",N.array=[B.r/255,B.g/255,B.b/255],S.position=T,S.color=N,A.attributes=S,v={data:A};break;case t.ObjectType.PointSet:case t.ObjectType.Mesh:v=s(b);break;case t.ObjectType.Brep:let J=b.faces();P=new t.Mesh;for(let Y=0;Y<J.count;Y++){let V=J.get(Y),$=V.getMesh(t.MeshType.Any);$&&(P.append($),$.delete()),V.delete()}P.faces().count>0&&(P.compact(),v=s(P),J.delete()),P.delete();break;case t.ObjectType.Extrusion:P=b.getMesh(t.MeshType.Any),P&&(v=s(P),P.delete());break;case t.ObjectType.TextDot:v=u(b);break;case t.ObjectType.Light:v=u(b),v.lightStyle.name==="LightStyle_WorldLinear"&&self.postMessage({type:"warning",id:n,data:{message:`THREE.3DMLoader: No conversion exists for ${y.constructor.name} ${v.lightStyle.name}`,type:"no conversion",guid:m.id}});break;case t.ObjectType.InstanceReference:v=u(b),v.xform=u(b.xform),v.xform.array=b.xform.toFloatArray(!0);break;case t.ObjectType.SubD:b.subdivide(M),P=t.Mesh.createFromSubDControlNet(b,!1),P&&(v=s(P),P.delete());break;default:self.postMessage({type:"warning",id:n,data:{message:`THREE.3DMLoader: Conversion not implemented for ${y.constructor.name}`,type:"not implemented",guid:m.id}});break}if(v)return S=u(m),S.geometry=u(b),m.groupCount>0&&(S.groupIds=m.getGroupList()),m.userStringCount>0&&(S.userStrings=m.getUserStrings()),b.userStringCount>0&&(S.geometry.userStrings=b.getUserStrings()),m.decals().count>0&&self.postMessage({type:"warning",id:n,data:{message:"THREE.3DMLoader: No conversion exists for the decals associated with this object.",type:"no conversion",guid:m.id}}),S.drawColor=m.drawColor(g),y=y.constructor.name,y=y.substring(11,y.length),{geometry:v,attributes:S,objectType:y};self.postMessage({type:"warning",id:n,data:{message:`THREE.3DMLoader: ${y.constructor.name} has no associated mesh geometry.`,type:"missing mesh",guid:m.id}})}function h(f){let g=f.getViewport();return!g||!g.isValidCamera||!g.isValidFrustum?{name:f.name}:{name:f.name,id:g.id,parallel:g.isParallelProjection,location:g.cameraLocation,direction:g.cameraDirection,up:g.cameraUp,target:g.targetPoint,frustum:g.getFrustum()}}function u(f){let g={};for(let M in f){let b=f[M];typeof b!="function"&&(typeof b=="object"&&b!==null&&b.hasOwnProperty("constructor")?g[M]={name:b.constructor.name,value:b.value}:typeof b=="object"&&b!==null?g[M]=u(b):g[M]=b)}return g}function d(f,g){let M=g,b=[],m=[];if(f instanceof t.LineCurve)return[f.pointAtStart,f.pointAtEnd];if(f instanceof t.PolylineCurve){M=f.pointCount;for(let S=0;S<M;S++)b.push(f.point(S));return b}if(f instanceof t.PolyCurve){let S=f.segmentCount;for(let T=0;T<S;T++){let A=f.segmentCurve(T),P=d(A,M);b=b.concat(P),A.delete()}return b}if(f instanceof t.ArcCurve&&(M=Math.floor(f.angleDegrees/5),M=M<2?2:M),f instanceof t.NurbsCurve&&f.degree===1){let S=f.tryGetPolyline();for(let T=0;T<S.count;T++)b.push(S.get(T));return S.delete(),b}let y=f.domain,v=M-1;for(let S=0;S<M;S++){let T=y[0]+S/v*(y[1]-y[0]);if(T===y[0]||T===y[1]){m.push(T);continue}let A=f.tangentAt(T),P=f.tangentAt(m.slice(-1)[0]),E=A[0]*A[0]+A[1]*A[1]+A[2]*A[2],I=P[0]*P[0]+P[1]*P[1]+P[2]*P[2],N=Math.sqrt(E*I),B;if(N===0)B=Math.PI/2;else{let J=(A.x*P.x+A.y*P.y+A.z*P.z)/N;B=Math.acos(Math.max(-1,Math.min(1,J)))}B<.1||m.push(T)}return b=m.map(S=>f.pointAt(S)),b}}function vm(i,e){let t=new DataView(i),n=e>=50?12:8;function s(f,g){if(f+n>g)return null;let M=t.getUint32(f,!0),b=f+n,m=0;if(!(M&2147483648)){if(n===12&&t.getUint32(f+8,!0)!==0)return null;m=t.getUint32(f+4,!0)}return b+m<=g?{type:M,start:b,end:b+m}:null}function r(f,g,M){for(;g<M;){let b=s(g,M);if(!b||b.type===4294967295)break;if(b.type===f)return b;g=b.end}}let a=r(268435477,32,t.byteLength),o=a&&r(536903988,a.start,a.end);if(!o||o.end-o.start<25)return null;let l=t.getUint8(o.start);if(l<18||l>=32)return null;let c=s(o.start+25,o.end);if(!c||c.type!==1073774592||c.end+16>o.end)return null;let h=new Uint8Array(i,c.end,16),u=Array.from(h,f=>f.toString(16).padStart(2,"0")),d=(...f)=>f.map(g=>u[g]).join("");return[d(3,2,1,0),d(5,4),d(7,6),d(8,9),d(10,11,12,13,14,15)].join("-")}function ad(i){let e=c=>Array.isArray(c)&&c.length===3&&c.every(h=>Number.isFinite(h)&&Math.abs(h)<1e30);if(!i||!e(i.location)||!e(i.direction)||!e(i.up))return!1;let[t,n,s]=i.direction,[r,a,o]=i.up;if(Math.hypot(n*o-s*a,s*r-t*o,t*a-n*r)<1e-10)return!1;let l=i.frustum;return l&&["left","right","top","bottom","near","far"].every(c=>Number.isFinite(l[c]))&&l.right>l.left&&l.top>l.bottom&&l.near>0&&l.far>l.near}var ih=class{constructor(){this.size=new ke,this.target=new hn(1,1,{minFilter:kt,magFilter:kt,depthTexture:new Zn(1,1,Dn)}),this.material=new pn({depthTest:!1,depthWrite:!1,uniforms:{normals:{value:this.target.texture},depths:{value:this.target.depthTexture},texel:{value:new ke},radius:{value:1},supersampled:{value:!1},nearFar:{value:new ke},parallel:{value:!1}},vertexShader:`varying vec2 vUv;
        void main() { vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`,fragmentShader:`varying vec2 vUv;
        uniform sampler2D normals, depths;
        uniform vec2 texel, nearFar;
        uniform float radius;
        uniform bool parallel, supersampled;
        float distanceAt(vec2 uv) {
          float z = texture2D(depths, uv).r;
          return parallel ? mix(nearFar.x,nearFar.y,z)
            : nearFar.x * nearFar.y / (nearFar.y - z * (nearFar.y-nearFar.x));
        }
        float edgeAlong(vec2 uv, vec2 delta, vec4 center, float depth) {
          vec4 a = texture2D(normals,uv-delta), b = texture2D(normals,uv+delta);
          float silhouette = max(abs(a.a-center.a),abs(b.a-center.a));
          float crease = max(length(a.rgb-center.rgb),length(b.rgb-center.rgb));
          float jump = abs(distanceAt(uv-delta) + distanceAt(uv+delta) - 2.*depth);
          return max(silhouette,max(smoothstep(.15,.34,crease), smoothstep(.001,.006,jump/max(depth,.01))));
        }
        float atRadius(vec2 uv, vec4 center, float depth, float r) {
          if (r < .5) return 0.;
          return max(edgeAlong(uv,vec2(r*texel.x,0.),center,depth),
                     edgeAlong(uv,vec2(0.,r*texel.y),center,depth));
        }
        float ink(vec2 uv) {
          vec4 surface = texture2D(normals,uv);
          float depth = distanceAt(uv);
          if (surface.a > .95 && length(surface.rgb)<.08) return 1.;
          float base = floor(radius), fraction = fract(radius);
          float edge = atRadius(uv,surface,depth,base);
          if (fraction > .001) edge = mix(edge,atRadius(uv,surface,depth,base+1.),fraction);
          return edge;
        }
        void main() {
          float edge;
          if (supersampled) {
            vec2 d = .5*texel;
            edge = .25*(ink(vUv-d) + ink(vUv+d) +
                        ink(vUv+vec2(d.x,-d.y)) + ink(vUv+vec2(-d.x,d.y)));
          } else edge = ink(vUv);
          gl_FragColor = vec4(mix(vec3(.977,.969,.947),vec3(.16,.17,.18),edge),1.);
        }`}),this.scene=new $i,this.quad=new vt(new mi(2,2),this.material),this.quad.frustumCulled=!1,this.scene.add(this.quad),this.camera=new rs}render(e,t,n,s){e.getDrawingBufferSize(this.size);let{x:r,y:a}=this.size,o=e.getPixelRatio(),l=e.capabilities.maxTextureSize,c=o<1.5&&4*r*a<=8388608&&2*Math.max(r,a)<=l?2:1;this.target.setSize(c*r,c*a);let h=this.material.uniforms;h.texel.value.set(1/(c*r),1/(c*a)),h.radius.value=.5*s*o*c,h.supersampled.value=c===2,h.nearFar.value.set(n.near,n.far),h.parallel.value=n.isOrthographicCamera===!0;let u=e.getRenderTarget();e.setRenderTarget(this.target);try{e.render(t,n)}finally{e.setRenderTarget(u)}e.render(this.scene,this.camera)}dispose(){this.target.dispose(),this.quad.geometry.dispose(),this.material.dispose()}};function od(i,e){if(e===Tu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===ea||e===xo){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===ea)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function _m(i){let e=new Map,t=new Map,n=i.clone();return ym(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function ym(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)ym(i.children[n],e.children[n],t)}var sh=class extends mn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new pd(t)}),this.register(function(t){return new md(t)}),this.register(function(t){return new wd(t)}),this.register(function(t){return new Ed(t)}),this.register(function(t){return new Td(t)}),this.register(function(t){return new bd(t)}),this.register(function(t){return new xd(t)}),this.register(function(t){return new vd(t)}),this.register(function(t){return new _d(t)}),this.register(function(t){return new fd(t)}),this.register(function(t){return new yd(t)}),this.register(function(t){return new gd(t)}),this.register(function(t){return new Md(t)}),this.register(function(t){return new Sd(t)}),this.register(function(t){return new ud(t)}),this.register(function(t){return new rh(t,dt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new rh(t,dt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Ad(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=os.extractUrlBase(e);a=os.resolveURL(c,this.path)}else a=os.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new $n(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Tm){try{a[dt.KHR_BINARY_GLTF]=new Rd(e)}catch(u){s&&s(u);return}r=JSON.parse(a[dt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Nd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case dt.KHR_MATERIALS_UNLIT:a[u]=new dd;break;case dt.KHR_DRACO_MESH_COMPRESSION:a[u]=new Cd(r,this.dracoLoader);break;case dt.KHR_TEXTURE_TRANSFORM:a[u]=new Pd;break;case dt.KHR_MESH_QUANTIZATION:a[u]=new Id;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function Fy(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function qt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var dt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},ud=class{constructor(e){this.parser=e,this.name=dt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Ie(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],zt);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Pi(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new as(h),c.distance=u;break;case"spot":c=new Xs(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Ni(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},dd=class{constructor(){this.name=dt.KHR_MATERIALS_UNLIT}getMaterialType(){return On}extendParams(e,t,n){let s=[];e.color=new Ie(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],zt),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Nt))}return Promise.all(s)}},fd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},pd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Tn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ke(r,r)}return Promise.all(s)}},md=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Tn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},gd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Tn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},bd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SHEEN}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Tn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ie(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],zt)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Nt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},xd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Tn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},vd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_VOLUME}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Tn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ie().setRGB(r[0],r[1],r[2],zt),Promise.all(s)}},_d=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IOR}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Tn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},yd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Tn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ie().setRGB(r[0],r[1],r[2],zt),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Nt)),Promise.all(s)}},Sd=class{constructor(e){this.parser=e,this.name=dt.EXT_MATERIALS_BUMP}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Tn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Md=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Tn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},wd=class{constructor(e){this.parser=e,this.name=dt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Ed=class{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Td=class{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},rh=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},Ad=class{constructor(e){this.name=dt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==ni.TRIANGLES&&c.mode!==ni.TRIANGLE_STRIP&&c.mode!==ni.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let g of u){let M=new et,b=new U,m=new $t,y=new U(1,1,1),v=new Vs(g.geometry,g.material,d);for(let T=0;T<d;T++)l.TRANSLATION&&b.fromBufferAttribute(l.TRANSLATION,T),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,T),l.SCALE&&y.fromBufferAttribute(l.SCALE,T),v.setMatrixAt(T,M.compose(b,m,y));let S=null;for(let T in l)if(T==="_COLOR_0"){let A=l[T];v.instanceColor=new Ai(A.array,A.itemSize,A.normalized)}else if(T!=="TRANSLATION"&&T!=="ROTATION"&&T!=="SCALE"){if(S===null){let P=v.geometry;S=new Ht,S.name=P.name;for(let E in P.attributes)S.setAttribute(E,P.attributes[E]);for(let E in P.morphAttributes)S.morphAttributes[E]=P.morphAttributes[E];P.index!==null&&S.setIndex(P.index),S.morphTargetsRelative=P.morphTargetsRelative;for(let E of P.groups)S.addGroup(E.start,E.count,E.materialIndex);P.boundingBox!==null&&(S.boundingBox=P.boundingBox.clone()),P.boundingSphere!==null&&(S.boundingSphere=P.boundingSphere.clone()),S.drawRange.start=P.drawRange.start,S.drawRange.count=P.drawRange.count,S.userData=Object.assign({},P.userData),v.geometry=S}let A=l[T];S.setAttribute(T,new Ai(A.array,A.itemSize,A.normalized))}yt.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),f.push(v)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Tm="glTF",wo=12,Sm={JSON:1313821514,BIN:5130562},Rd=class{constructor(e){this.name=dt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,wo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Tm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-wo,r=new DataView(e,wo),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===Sm.JSON){let c=new Uint8Array(e,wo+a,o);this.content=n.decode(c)}else if(l===Sm.BIN){let c=wo+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Cd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=dt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=Dd[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=Dd[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],f=ua[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let g in f.attributes){let M=f.attributes[g],b=l[g];b!==void 0&&(M.normalized=b)}u(f)},o,c,zt,d)})})}},Pd=class{constructor(){this.name=dt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Id=class{constructor(){this.name=dt.KHR_MESH_QUANTIZATION}},ah=class extends Ci{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-t,u=(n-t)/h,d=u*u,f=d*u,g=e*c,M=g-c,b=-2*f+3*d,m=f-d,y=1-b,v=m-d+u;for(let S=0;S!==o;S++){let T=a[M+S+o],A=a[M+S+l]*h,P=a[g+S+o],E=a[g+S]*h;r[S]=y*T+v*A+b*P+m*E}return r}},Ny=new $t,Ld=class extends ah{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Ny.fromArray(r).normalize().toArray(r),r}},ni={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ua={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Mm={9728:kt,9729:Ct,9984:lc,9985:Zr,9986:Zs,9987:ei},wm={33071:Zt,33648:Fr,10497:di},ld={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Dd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Rs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Uy={CUBICSPLINE:void 0,LINEAR:zs,STEP:ks},cd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function By(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new En({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ii})),i.DefaultMaterial}function tr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ni(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Oy(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function ky(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function zy(i){let e,t=i.extensions&&i.extensions[dt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+hd(t.attributes):e=i.indices+":"+hd(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+hd(i.targets[n]);return e}function hd(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Fd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Hy(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Vy=new et,Nd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Fy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new qs(this.options.manager):this.textureLoader=new io(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new $n(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return tr(r,o,s),Ni(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[dt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(os.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=ld[s.type],o=ua[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new Pt(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=ld[s.type],c=ua[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,M,b;if(f&&f!==u){let m=Math.floor(d/f),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,v=t.cache.get(y);v||(M=new c(o,m*f,s.count*f/h),v=new ys(M,f/h),t.cache.add(y,v)),b=new Ei(v,l,d%f/h,g)}else o===null?M=new c(s.count*l):M=new c(o,d,s.count*l),b=new Pt(M,l,g);if(s.sparse!==void 0){let m=ld.SCALAR,y=ua[s.sparse.indices.componentType],v=s.sparse.indices.byteOffset||0,S=s.sparse.values.byteOffset||0,T=new y(a[1],v,s.sparse.count*m),A=new c(a[2],S,s.sparse.count*l);o!==null&&(b=new Pt(b.array.slice(),b.itemSize,b.normalized)),b.normalized=!1;for(let P=0,E=T.length;P<E;P++){let I=T[P];if(b.setX(I,A[P*l]),l>=2&&b.setY(I,A[P*l+1]),l>=3&&b.setZ(I,A[P*l+2]),l>=4&&b.setW(I,A[P*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}b.normalized=g}return b})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=Mm[d.magFilter]||Ct,h.minFilter=Mm[d.minFilter]||ei,h.wrapS=wm[d.wrapS]||di,h.wrapT=wm[d.wrapT]||di,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==kt&&h.minFilter!==Ct,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(M){let b=new Qt(M);b.needsUpdate=!0,d(b)}),t.load(os.resolveURL(u,r.path),g,void 0,f)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),Ni(u,a),u.userData.mimeType=a.mimeType||Hy(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[dt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[dt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[dt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new es,en.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Ri,en.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return En}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[dt.KHR_MATERIALS_UNLIT]){let u=s[dt.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new Ie(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],zt),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,Nt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=bn);let h=r.alphaMode||cd.OPAQUE;if(h===cd.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===cd.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==On&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new ke(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==On&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==On){let u=r.emissiveFactor;o.emissive=new Ie().setRGB(u[0],u[1],u[2],zt)}return r.emissiveTexture!==void 0&&a!==On&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Nt)),Promise.all(c).then(function(){let u=new a(o);return r.name&&(u.name=r.name),Ni(u,r),t.associations.set(u,{materials:e}),r.extensions&&tr(s,u,r),u})}createUniqueName(e){let t=Ft.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[dt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Em(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=zy(c),u=s[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[dt.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Em(new Ht,c,t),c.mode===ni.TRIANGLE_STRIP?d=d.then(f=>od(f,xo)):c.mode===ni.TRIANGLE_FAN&&(d=d.then(f=>od(f,ea))),s[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?By(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,g=h.length;f<g;f++){let M=h[f],b=a[f],m,y=c[f];if(b.mode===ni.TRIANGLES||b.mode===ni.TRIANGLE_STRIP||b.mode===ni.TRIANGLE_FAN||b.mode===void 0){let v=r.isSkinnedMesh===!0,S=M.hasAttribute("skinIndex")&&M.hasAttribute("skinWeight");v&&S===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=v&&S?new Va(M,y):new vt(M,y),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(b.mode===ni.LINES)m=new Gs(M,y);else if(b.mode===ni.LINE_STRIP)m=new Qi(M,y);else if(b.mode===ni.LINE_LOOP)m=new Wa(M,y);else if(b.mode===ni.POINTS)m=new Ws(M,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+b.mode);Object.keys(m.geometry.morphAttributes).length>0&&ky(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Ni(m,r),b.extensions&&tr(s,m,b),t.assignFinalMaterial(m),u.push(m)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&tr(s,u[0],r),u[0];let d=new Xn;r.extensions&&tr(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Kt(Rn.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Qn(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ni(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let d=new et;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ga(o,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],g=s.samplers[f.sampler],M=f.target,b=M.node,m=s.parameters!==void 0?s.parameters[g.input]:g.input,y=s.parameters!==void 0?s.parameters[g.output]:g.output;M.node!==void 0&&(a.push(this.getDependency("node",b)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",y)),c.push(g),h.push(M))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],g=u[2],M=u[3],b=u[4],m=[];for(let v=0,S=d.length;v<S;v++){let T=d[v],A=f[v],P=g[v],E=M[v],I=b[v];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();let N=n._createAnimationTracks(T,A,P,E,I);if(N)for(let B=0;B<N.length;B++)m.push(N[B])}let y=new $a(r,void 0,m);return Ni(y,s),y})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Vy)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,g=u[0];h.pivot=new U().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],g.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new Vr:c.length>1?h=new Xn:c.length===1?h=c[0]:h=new yt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Ni(h,r),r.extensions&&tr(n,h,r),r.matrix!==void 0){let u=new et;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Xn;n.name&&(r.name=s.createUniqueName(n.name)),Ni(r,n),n.extensions&&tr(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++){let d=l[h];d.parent!==null?r.add(_m(d)):r.add(d)}let c=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof en||d instanceof Qt)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}Rs[r.path]===Rs.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(Rs[r.path]){case Rs.weights:h=ns;break;case Rs.rotation:h=is;break;case Rs.translation:case Rs.scale:h=ws;break;default:switch(n.itemSize){case 1:h=ns;break;case 2:case 3:default:h=ws;break}break}let u=s.interpolation!==void 0?Uy[s.interpolation]:zs,d=this._getArrayFromAccessor(n);for(let f=0,g=l.length;f<g;f++){let M=new h(l[f]+"."+Rs[r.path],t.array,d,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(M),a.push(M)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Fd(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof is?Ld:ah;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Gy(i,e,t){let n=e.attributes,s=new Gt;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new U(l[0],l[1],l[2]),new U(c[0],c[1],c[2])),o.normalized){let h=Fd(ua[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new U,l=new U;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let M=Fd(ua[d.componentType]);l.multiplyScalar(M)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new Ln;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Em(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=Dd[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return ht.workingColorSpace!==zt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ht.workingColorSpace}" not supported.`),Ni(i,e),Gy(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Oy(i,e.targets,t):i})}var Am=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(m){r=m.instance,r.exports.__wasm_call_ctors()});function o(m){for(var y=new Uint8Array(m.length),v=0;v<m.length;++v){var S=m.charCodeAt(v);y[v]=S>96?S-97:S>64?S-39:S+4}for(var T=0,v=0;v<m.length;++v)y[T++]=y[v]<60?n[y[v]]:(y[v]-60)*64+y[++v];return y.buffer.slice(0,T)}function l(m,y,v,S,T,A,P){var E=m.exports.sbrk,I=S+3&-4,N=E(I*T),B=E(A.length),J=new Uint8Array(m.exports.memory.buffer);J.set(A,B);var Y=y(N,S,T,B,A.length);if(Y==0&&P&&P(N,I,T),v.set(J.subarray(N,N+S*T)),E(N-E(0)),Y!=0)throw new Error("Malformed buffer data: "+Y)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function f(m){var y={object:new Worker(m),pending:0,requests:{}};return y.object.onmessage=function(v){var S=v.data;y.pending-=S.count,y.requests[S.id][S.action](S.value),delete y.requests[S.id]},y}function g(m){for(var y="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+b.name+";"+l.toString()+b.toString(),v=new Blob([y],{type:"text/javascript"}),S=URL.createObjectURL(v),T=u.length;T<m;++T)u[T]=f(S);for(var T=m;T<u.length;++T)u[T].object.postMessage({});u.length=m,URL.revokeObjectURL(S)}function M(m,y,v,S,T){for(var A=u[0],P=1;P<u.length;++P)u[P].pending<A.pending&&(A=u[P]);return new Promise(function(E,I){var N=new Uint8Array(v),B=++d;A.pending+=m,A.requests[B]={resolve:E,reject:I},A.object.postMessage({id:B,count:m,size:y,source:N,mode:S,filter:T},[N.buffer])})}function b(m){var y=m.data;self.ready.then(function(v){if(!y.id)return self.close();try{var S=new Uint8Array(y.count*y.size);l(v,v.exports[y.mode],S,y.count,y.size,y.source,v.exports[y.filter]),self.postMessage({id:y.id,count:y.count,action:"resolve",value:S},[S.buffer])}catch(T){self.postMessage({id:y.id,count:y.count,action:"reject",value:T})}})}return{ready:a,supported:!0,useWorkers:function(m){g(m)},decodeVertexBuffer:function(m,y,v,S,T){l(r,r.exports.meshopt_decodeVertexBuffer,m,y,v,S,r.exports[c[T]])},decodeIndexBuffer:function(m,y,v,S){l(r,r.exports.meshopt_decodeIndexBuffer,m,y,v,S)},decodeIndexSequence:function(m,y,v,S){l(r,r.exports.meshopt_decodeIndexSequence,m,y,v,S)},decodeGltfBuffer:function(m,y,v,S,T,A){l(r,r.exports[h[T]],m,y,v,S,r.exports[c[A]])},decodeGltfBufferAsync:function(m,y,v,S,T){return u.length>0?M(m,y,v,h[S],c[T]):a.then(function(){var A=new Uint8Array(m*y);return l(r,r.exports[h[S]],A,m,y,v,r.exports[c[T]]),A})}}})();var Rm={scale:.034782608695652174,offset:[0,-1.1304347826086956,-1.1452121278514034],layers:[{name:"Default",color:{r:0,g:0,b:0,a:255}},{name:"House - Cedar",color:{r:125,g:78,b:47,a:255}},{name:"House - Dark timber",color:{r:64,g:47,b:39,a:255}},{name:"House - Washi",color:{r:233,g:221,b:191,a:255}},{name:"House - Plaster",color:{r:213,g:201,b:175,a:255}},{name:"House - Roof",color:{r:78,g:81,b:80,a:255}},{name:"House - Stone",color:{r:142,g:138,b:126,a:255}},{name:"Village - streets",color:{r:0,g:0,b:0,a:255}},{name:"Village - 01 dwelling",color:{r:0,g:0,b:0,a:255}},{name:"Village - 02 dwelling",color:{r:0,g:0,b:0,a:255}},{name:"Village - 03 dwelling",color:{r:0,g:0,b:0,a:255}},{name:"Village - 04 dwelling",color:{r:0,g:0,b:0,a:255}},{name:"Village - 05 dwelling",color:{r:0,g:0,b:0,a:255}},{name:"Village - 06 dwelling",color:{r:0,g:0,b:0,a:255}},{name:"Village - 07 dwelling",color:{r:0,g:0,b:0,a:255}},{name:"Village - 08 dwelling",color:{r:0,g:0,b:0,a:255}},{name:"Village - 09 dwelling",color:{r:0,g:0,b:0,a:255}},{name:"Village - gardens",color:{r:0,g:0,b:0,a:255}},{name:"Village - surrounding trees",color:{r:0,g:0,b:0,a:255}},{name:"Street life - villagers",color:{r:0,g:0,b:0,a:255}},{name:"Street life - bicycle",color:{r:0,g:0,b:0,a:255}},{name:"Street life - cats",color:{r:0,g:0,b:0,a:255}},{name:"Street life - lantern posts",color:{r:0,g:0,b:0,a:255}},{name:"Street life - paving",color:{r:0,g:0,b:0,a:255}},{name:"Street life - verge planting",color:{r:0,g:0,b:0,a:255}},{name:"Street life - Japanese dogs",color:{r:0,g:0,b:0,a:255}},{name:"Village - stone sculpture",color:{r:0,g:0,b:0,a:255}},{name:"House - Clear glass",color:{r:224,g:255,b:255,a:255}},{name:"Village - illuminated surfaces",color:{r:0,g:0,b:0,a:255}},{name:"Village gates",color:{r:0,g:0,b:0,a:255}},{name:"House interior - tatami and furniture",color:{r:0,g:0,b:0,a:255}},{name:"House interior - family",color:{r:0,g:0,b:0,a:255}},{name:"Landscape - landforms",color:{r:0,g:0,b:0,a:255}},{name:"Landscape - watercourse",color:{r:0,g:0,b:0,a:255}},{name:"Landscape - woodland",color:{r:0,g:0,b:0,a:255}}],objects:[[6,"Raised foundation","Extrusion"],[2,"Engawa fascia","Extrusion"],[1,"Engawa floorboard","Extrusion"],[1,"Engawa floorboard","Extrusion"],[1,"Engawa floorboard","Extrusion"],[1,"Engawa floorboard","Extrusion"],[6,"Entrance tread","Extrusion"],[6,"Entrance tread","Extrusion"],[2,"Corner post","Extrusion"],[2,"Corner post","Extrusion"],[2,"Facade beam","Extrusion"],[2,"Facade beam","Extrusion"],[2,"Facade beam","Extrusion"],[2,"Corner post","Extrusion"],[2,"Corner post","Extrusion"],[2,"Facade beam","Extrusion"],[2,"Facade beam","Extrusion"],[2,"Facade beam","Extrusion"],[2,"Corner post","Extrusion"],[2,"Corner post","Extrusion"],[2,"Facade beam","Extrusion"],[2,"Facade beam","Extrusion"],[2,"Facade beam","Extrusion"],[2,"Corner post","Extrusion"],[2,"Corner post","Extrusion"],[2,"Facade beam","Extrusion"],[2,"Facade beam","Extrusion"],[2,"Facade beam","Extrusion"],[27,"Ground floor | clear glass","Extrusion"],[2,"Sliding frame","Extrusion"],[2,"Sliding frame","Extrusion"],[1,"Shoji kumiko","Extrusion"],[1,"Shoji kumiko","Extrusion"],[2,"Sliding frame","Extrusion"],[2,"Sliding frame","Extrusion"],[1,"Shoji kumiko","Extrusion"],[1,"Shoji kumiko","Extrusion"],[1,"Shoji rail","Extrusion"],[1,"Shoji rail","Extrusion"],[1,"Shoji rail","Extrusion"],[1,"Shoji rail","Extrusion"],[1,"Shoji rail","Extrusion"],[1,"Shoji rail","Extrusion"],[1,"Shoji rail","Extrusion"],[2,"Entry jamb","Extrusion"],[2,"Entry jamb","Extrusion"],[2,"Entrance lintel","Extrusion"],[2,"Lattice backing","Extrusion"],[1,"Vertical cedar lattice","Extrusion"],[1,"Vertical cedar lattice","Extrusion"],[1,"Vertical cedar lattice","Extrusion"],[1,"Vertical cedar lattice","Extrusion"],[1,"Vertical cedar lattice","Extrusion"],[1,"Vertical cedar lattice","Extrusion"],[1,"Vertical cedar lattice","Extrusion"],[1,"Vertical cedar lattice","Extrusion"],[1,"Vertical cedar lattice","Extrusion"],[1,"Vertical cedar lattice","Extrusion"],[1,"Vertical cedar lattice","Extrusion"],[1,"Vertical cedar lattice","Extrusion"],[1,"Vertical cedar lattice","Extrusion"],[1,"Vertical cedar lattice","Extrusion"],[1,"Vertical cedar lattice","Extrusion"],[1,"Vertical cedar lattice","Extrusion"],[1,"Vertical cedar lattice","Extrusion"],[1,"Vertical cedar lattice","Extrusion"],[1,"Vertical cedar lattice","Extrusion"],[27,"Ground floor | clear glass","Extrusion"],[2,"Sliding frame","Extrusion"],[2,"Sliding frame","Extrusion"],[1,"Shoji kumiko","Extrusion"],[1,"Shoji kumiko","Extrusion"],[2,"Sliding frame","Extrusion"],[2,"Sliding frame","Extrusion"],[1,"Shoji kumiko","Extrusion"],[1,"Shoji kumiko","Extrusion"],[2,"Sliding frame","Extrusion"],[2,"Sliding frame","Extrusion"],[1,"Shoji kumiko","Extrusion"],[1,"Shoji kumiko","Extrusion"],[2,"Sliding frame","Extrusion"],[2,"Sliding frame","Extrusion"],[1,"Shoji kumiko","Extrusion"],[1,"Shoji kumiko","Extrusion"],[2,"Sliding frame","Extrusion"],[2,"Sliding frame","Extrusion"],[1,"Shoji kumiko","Extrusion"],[1,"Shoji kumiko","Extrusion"],[1,"Shoji rail","Extrusion"],[1,"Shoji rail","Extrusion"],[1,"Shoji rail","Extrusion"],[1,"Shoji rail","Extrusion"],[1,"Shoji rail","Extrusion"],[1,"Shoji rail","Extrusion"],[1,"Shoji rail","Extrusion"],[27,"Ground floor | clear glass","Extrusion"],[2,"Sliding frame","Extrusion"],[2,"Sliding frame","Extrusion"],[1,"Shoji kumiko","Extrusion"],[1,"Shoji kumiko","Extrusion"],[2,"Sliding frame","Extrusion"],[2,"Sliding frame","Extrusion"],[1,"Shoji kumiko","Extrusion"],[1,"Shoji kumiko","Extrusion"],[2,"Sliding frame","Extrusion"],[2,"Sliding frame","Extrusion"],[1,"Shoji kumiko","Extrusion"],[1,"Shoji kumiko","Extrusion"],[2,"Sliding frame","Extrusion"],[2,"Sliding frame","Extrusion"],[1,"Shoji kumiko","Extrusion"],[1,"Shoji kumiko","Extrusion"],[2,"Sliding frame","Extrusion"],[2,"Sliding frame","Extrusion"],[1,"Shoji kumiko","Extrusion"],[1,"Shoji kumiko","Extrusion"],[1,"Shoji rail","Extrusion"],[1,"Shoji rail","Extrusion"],[1,"Shoji rail","Extrusion"],[1,"Shoji rail","Extrusion"],[1,"Shoji rail","Extrusion"],[1,"Shoji rail","Extrusion"],[1,"Shoji rail","Extrusion"],[27,"Ground floor | clear glass","Extrusion"],[2,"Sliding frame","Extrusion"],[2,"Sliding frame","Extrusion"],[1,"Shoji kumiko","Extrusion"],[1,"Shoji kumiko","Extrusion"],[2,"Sliding frame","Extrusion"],[2,"Sliding frame","Extrusion"],[1,"Shoji kumiko","Extrusion"],[1,"Shoji kumiko","Extrusion"],[2,"Sliding frame","Extrusion"],[2,"Sliding frame","Extrusion"],[1,"Shoji kumiko","Extrusion"],[1,"Shoji kumiko","Extrusion"],[2,"Sliding frame","Extrusion"],[2,"Sliding frame","Extrusion"],[1,"Shoji kumiko","Extrusion"],[1,"Shoji kumiko","Extrusion"],[1,"Shoji rail","Extrusion"],[1,"Shoji rail","Extrusion"],[1,"Shoji rail","Extrusion"],[1,"Shoji rail","Extrusion"],[1,"Shoji rail","Extrusion"],[1,"Shoji rail","Extrusion"],[1,"Shoji rail","Extrusion"],[27,"Ground floor | clear glass","Extrusion"],[2,"Sliding frame","Extrusion"],[2,"Sliding frame","Extrusion"],[1,"Shoji kumiko","Extrusion"],[1,"Shoji kumiko","Extrusion"],[2,"Sliding frame","Extrusion"],[2,"Sliding frame","Extrusion"],[1,"Shoji kumiko","Extrusion"],[1,"Shoji kumiko","Extrusion"],[2,"Sliding frame","Extrusion"],[2,"Sliding frame","Extrusion"],[1,"Shoji kumiko","Extrusion"],[1,"Shoji kumiko","Extrusion"],[2,"Sliding frame","Extrusion"],[2,"Sliding frame","Extrusion"],[1,"Shoji kumiko","Extrusion"],[1,"Shoji kumiko","Extrusion"],[1,"Shoji rail","Extrusion"],[1,"Shoji rail","Extrusion"],[1,"Shoji rail","Extrusion"],[1,"Shoji rail","Extrusion"],[1,"Shoji rail","Extrusion"],[1,"Shoji rail","Extrusion"],[1,"Shoji rail","Extrusion"],[27,"Ground floor | clear glass","Brep"],[2,"Marumado circular frame","Brep"],[1,"Marumado crossbar","Extrusion"],[1,"Marumado crossbar","Extrusion"],[1,"Marumado crossbar","Extrusion"],[1,"Side privacy screen","Extrusion"],[1,"Side privacy screen","Extrusion"],[1,"Side privacy screen","Extrusion"],[1,"Side privacy screen","Extrusion"],[1,"Side privacy screen","Extrusion"],[1,"Side privacy screen","Extrusion"],[1,"Side privacy screen","Extrusion"],[1,"Side privacy screen","Extrusion"],[1,"Side privacy screen","Extrusion"],[1,"Side privacy screen","Extrusion"],[1,"Side privacy screen","Extrusion"],[1,"Side privacy screen","Extrusion"],[1,"Side privacy screen","Extrusion"],[2,"Entry canopy","Extrusion"],[1,"Canopy bracket","Extrusion"],[1,"Canopy bracket","Extrusion"],[7,"Main village street","Brep"],[7,"East lane","Brep"],[7,"Rear lane","Brep"],[7,"Roadside stone gutter","Brep"],[7,"Roadside stone gutter","Brep"],[7,"South gutter","Brep"],[7,"Entry paving","Brep"],[7,"Entry paving","Brep"],[7,"Entry paving","Brep"],[7,"Entry paving","Brep"],[8,"Stone footing","Brep"],[8,"Plastered gable house","Brep"],[8,"Overhanging roof","Brep"],[8,"Eaves fascia","Brep"],[8,"Overhanging roof","Brep"],[8,"Eaves fascia","Brep"],[8,"Capped ridge","Brep"],[8,"Facade post","Brep"],[8,"Facade post","Brep"],[8,"Facade post","Brep"],[8,"Facade post","Brep"],[8,"Timber rail","Brep"],[8,"Timber rail","Brep"],[8,"Sliding entrance","Brep"],[8,"Door lattice","Brep"],[8,"Door lattice","Brep"],[8,"Door lattice","Brep"],[8,"Door lattice","Brep"],[8,"Door lattice","Brep"],[8,"Door lattice","Brep"],[8,"Shoji window","Brep"],[8,"Window muntin","Brep"],[8,"Window muntin","Brep"],[8,"Window muntin","Brep"],[8,"Window muntin","Brep"],[8,"Window muntin","Brep"],[8,"Window muntin","Brep"],[8,"Window muntin","Brep"],[8,"Window rail","Brep"],[8,"Window rail","Brep"],[8,"Window rail","Brep"],[8,"Side timber frame","Brep"],[8,"Side timber frame","Brep"],[8,"Side timber frame","Brep"],[8,"Side timber frame","Brep"],[8,"Side timber frame","Brep"],[8,"Side timber frame","Brep"],[8,"Entrance stone","Brep"],[9,"Stone footing","Brep"],[9,"Plastered gable house","Brep"],[9,"Overhanging roof","Brep"],[9,"Eaves fascia","Brep"],[9,"Overhanging roof","Brep"],[9,"Eaves fascia","Brep"],[9,"Capped ridge","Brep"],[9,"Facade post","Brep"],[9,"Facade post","Brep"],[9,"Facade post","Brep"],[9,"Facade post","Brep"],[9,"Timber rail","Brep"],[9,"Timber rail","Brep"],[9,"Sliding entrance","Brep"],[9,"Door lattice","Brep"],[9,"Door lattice","Brep"],[9,"Door lattice","Brep"],[9,"Door lattice","Brep"],[9,"Door lattice","Brep"],[9,"Door lattice","Brep"],[9,"Shoji window","Brep"],[9,"Window muntin","Brep"],[9,"Window muntin","Brep"],[9,"Window muntin","Brep"],[9,"Window muntin","Brep"],[9,"Window muntin","Brep"],[9,"Window muntin","Brep"],[9,"Window muntin","Brep"],[9,"Window rail","Brep"],[9,"Window rail","Brep"],[9,"Window rail","Brep"],[9,"Side timber frame","Brep"],[9,"Side timber frame","Brep"],[9,"Side timber frame","Brep"],[9,"Side timber frame","Brep"],[9,"Side timber frame","Brep"],[9,"Side timber frame","Brep"],[9,"Entrance stone","Brep"],[10,"Stone footing","Brep"],[10,"Plastered gable house","Brep"],[10,"Overhanging roof","Brep"],[10,"Eaves fascia","Brep"],[10,"Overhanging roof","Brep"],[10,"Eaves fascia","Brep"],[10,"Capped ridge","Brep"],[10,"Facade post","Brep"],[10,"Facade post","Brep"],[10,"Facade post","Brep"],[10,"Facade post","Brep"],[10,"Timber rail","Brep"],[10,"Timber rail","Brep"],[10,"Sliding entrance","Brep"],[10,"Door lattice","Brep"],[10,"Door lattice","Brep"],[10,"Door lattice","Brep"],[10,"Door lattice","Brep"],[10,"Door lattice","Brep"],[10,"Door lattice","Brep"],[10,"Shoji window","Brep"],[10,"Window muntin","Brep"],[10,"Window muntin","Brep"],[10,"Window muntin","Brep"],[10,"Window muntin","Brep"],[10,"Window muntin","Brep"],[10,"Window muntin","Brep"],[10,"Window muntin","Brep"],[10,"Window rail","Brep"],[10,"Window rail","Brep"],[10,"Window rail","Brep"],[10,"Side timber frame","Brep"],[10,"Side timber frame","Brep"],[10,"Side timber frame","Brep"],[10,"Side timber frame","Brep"],[10,"Side timber frame","Brep"],[10,"Side timber frame","Brep"],[10,"Entrance stone","Brep"],[11,"Stone footing","Brep"],[11,"Plastered gable house","Brep"],[11,"Overhanging roof","Brep"],[11,"Eaves fascia","Brep"],[11,"Overhanging roof","Brep"],[11,"Eaves fascia","Brep"],[11,"Capped ridge","Brep"],[11,"Facade post","Brep"],[11,"Facade post","Brep"],[11,"Facade post","Brep"],[11,"Facade post","Brep"],[11,"Timber rail","Brep"],[11,"Timber rail","Brep"],[11,"Sliding entrance","Brep"],[11,"Door lattice","Brep"],[11,"Door lattice","Brep"],[11,"Door lattice","Brep"],[11,"Door lattice","Brep"],[11,"Door lattice","Brep"],[11,"Door lattice","Brep"],[11,"Shoji window","Brep"],[11,"Window muntin","Brep"],[11,"Window muntin","Brep"],[11,"Window muntin","Brep"],[11,"Window muntin","Brep"],[11,"Window muntin","Brep"],[11,"Window muntin","Brep"],[11,"Window muntin","Brep"],[11,"Window rail","Brep"],[11,"Window rail","Brep"],[11,"Window rail","Brep"],[11,"Side timber frame","Brep"],[11,"Side timber frame","Brep"],[11,"Side timber frame","Brep"],[11,"Side timber frame","Brep"],[11,"Side timber frame","Brep"],[11,"Side timber frame","Brep"],[11,"Entrance stone","Brep"],[12,"Stone footing","Brep"],[12,"Plastered gable house","Brep"],[12,"Overhanging roof","Brep"],[12,"Eaves fascia","Brep"],[12,"Overhanging roof","Brep"],[12,"Eaves fascia","Brep"],[12,"Capped ridge","Brep"],[12,"Facade post","Brep"],[12,"Facade post","Brep"],[12,"Facade post","Brep"],[12,"Facade post","Brep"],[12,"Timber rail","Brep"],[12,"Timber rail","Brep"],[12,"Sliding entrance","Brep"],[12,"Door lattice","Brep"],[12,"Door lattice","Brep"],[12,"Door lattice","Brep"],[12,"Door lattice","Brep"],[12,"Door lattice","Brep"],[12,"Door lattice","Brep"],[12,"Shoji window","Brep"],[12,"Window muntin","Brep"],[12,"Window muntin","Brep"],[12,"Window muntin","Brep"],[12,"Window muntin","Brep"],[12,"Window muntin","Brep"],[12,"Window muntin","Brep"],[12,"Window muntin","Brep"],[12,"Window rail","Brep"],[12,"Window rail","Brep"],[12,"Window rail","Brep"],[12,"Side timber frame","Brep"],[12,"Side timber frame","Brep"],[12,"Side timber frame","Brep"],[12,"Side timber frame","Brep"],[12,"Side timber frame","Brep"],[12,"Side timber frame","Brep"],[12,"Entrance stone","Brep"],[13,"Stone footing","Brep"],[13,"Plastered gable house","Brep"],[13,"Overhanging roof","Brep"],[13,"Eaves fascia","Brep"],[13,"Overhanging roof","Brep"],[13,"Eaves fascia","Brep"],[13,"Capped ridge","Brep"],[13,"Facade post","Brep"],[13,"Facade post","Brep"],[13,"Facade post","Brep"],[13,"Facade post","Brep"],[13,"Timber rail","Brep"],[13,"Timber rail","Brep"],[13,"Sliding entrance","Brep"],[13,"Door lattice","Brep"],[13,"Door lattice","Brep"],[13,"Door lattice","Brep"],[13,"Door lattice","Brep"],[13,"Door lattice","Brep"],[13,"Door lattice","Brep"],[13,"Shoji window","Brep"],[13,"Window muntin","Brep"],[13,"Window muntin","Brep"],[13,"Window muntin","Brep"],[13,"Window muntin","Brep"],[13,"Window muntin","Brep"],[13,"Window muntin","Brep"],[13,"Window muntin","Brep"],[13,"Window rail","Brep"],[13,"Window rail","Brep"],[13,"Window rail","Brep"],[13,"Side timber frame","Brep"],[13,"Side timber frame","Brep"],[13,"Side timber frame","Brep"],[13,"Side timber frame","Brep"],[13,"Side timber frame","Brep"],[13,"Side timber frame","Brep"],[13,"Entrance stone","Brep"],[14,"Stone footing","Brep"],[14,"Plastered gable house","Brep"],[14,"Overhanging roof","Brep"],[14,"Eaves fascia","Brep"],[14,"Overhanging roof","Brep"],[14,"Eaves fascia","Brep"],[14,"Capped ridge","Brep"],[14,"Facade post","Brep"],[14,"Facade post","Brep"],[14,"Facade post","Brep"],[14,"Facade post","Brep"],[14,"Timber rail","Brep"],[14,"Timber rail","Brep"],[14,"Sliding entrance","Brep"],[14,"Door lattice","Brep"],[14,"Door lattice","Brep"],[14,"Door lattice","Brep"],[14,"Door lattice","Brep"],[14,"Door lattice","Brep"],[14,"Door lattice","Brep"],[14,"Shoji window","Brep"],[14,"Window muntin","Brep"],[14,"Window muntin","Brep"],[14,"Window muntin","Brep"],[14,"Window muntin","Brep"],[14,"Window muntin","Brep"],[14,"Window muntin","Brep"],[14,"Window muntin","Brep"],[14,"Window rail","Brep"],[14,"Window rail","Brep"],[14,"Window rail","Brep"],[14,"Side timber frame","Brep"],[14,"Side timber frame","Brep"],[14,"Side timber frame","Brep"],[14,"Side timber frame","Brep"],[14,"Side timber frame","Brep"],[14,"Side timber frame","Brep"],[14,"Entrance stone","Brep"],[15,"Stone footing","Brep"],[15,"Plastered gable house","Brep"],[15,"Overhanging roof","Brep"],[15,"Eaves fascia","Brep"],[15,"Overhanging roof","Brep"],[15,"Eaves fascia","Brep"],[15,"Capped ridge","Brep"],[15,"Facade post","Brep"],[15,"Facade post","Brep"],[15,"Facade post","Brep"],[15,"Facade post","Brep"],[15,"Timber rail","Brep"],[15,"Timber rail","Brep"],[15,"Sliding entrance","Brep"],[15,"Door lattice","Brep"],[15,"Door lattice","Brep"],[15,"Door lattice","Brep"],[15,"Door lattice","Brep"],[15,"Door lattice","Brep"],[15,"Door lattice","Brep"],[15,"Shoji window","Brep"],[15,"Window muntin","Brep"],[15,"Window muntin","Brep"],[15,"Window muntin","Brep"],[15,"Window muntin","Brep"],[15,"Window muntin","Brep"],[15,"Window muntin","Brep"],[15,"Window muntin","Brep"],[15,"Window rail","Brep"],[15,"Window rail","Brep"],[15,"Window rail","Brep"],[15,"Side timber frame","Brep"],[15,"Side timber frame","Brep"],[15,"Side timber frame","Brep"],[15,"Side timber frame","Brep"],[15,"Side timber frame","Brep"],[15,"Side timber frame","Brep"],[15,"Entrance stone","Brep"],[16,"Stone footing","Brep"],[16,"Plastered gable house","Brep"],[16,"Overhanging roof","Brep"],[16,"Eaves fascia","Brep"],[16,"Overhanging roof","Brep"],[16,"Eaves fascia","Brep"],[16,"Capped ridge","Brep"],[16,"Facade post","Brep"],[16,"Facade post","Brep"],[16,"Facade post","Brep"],[16,"Facade post","Brep"],[16,"Timber rail","Brep"],[16,"Timber rail","Brep"],[16,"Sliding entrance","Brep"],[16,"Door lattice","Brep"],[16,"Door lattice","Brep"],[16,"Door lattice","Brep"],[16,"Door lattice","Brep"],[16,"Door lattice","Brep"],[16,"Door lattice","Brep"],[16,"Shoji window","Brep"],[16,"Window muntin","Brep"],[16,"Window muntin","Brep"],[16,"Window muntin","Brep"],[16,"Window muntin","Brep"],[16,"Window muntin","Brep"],[16,"Window muntin","Brep"],[16,"Window muntin","Brep"],[16,"Window rail","Brep"],[16,"Window rail","Brep"],[16,"Window rail","Brep"],[16,"Side timber frame","Brep"],[16,"Side timber frame","Brep"],[16,"Side timber frame","Brep"],[16,"Side timber frame","Brep"],[16,"Side timber frame","Brep"],[16,"Side timber frame","Brep"],[16,"Entrance stone","Brep"],[17,"Garden pine trunk","Brep"],[17,"Clipped pine crown","Brep"],[17,"Clipped pine crown","Brep"],[17,"Clipped pine crown","Brep"],[17,"Garden pine trunk","Brep"],[17,"Clipped pine crown","Brep"],[17,"Clipped pine crown","Brep"],[17,"Clipped pine crown","Brep"],[17,"Garden pine trunk","Brep"],[17,"Clipped pine crown","Brep"],[17,"Clipped pine crown","Brep"],[17,"Clipped pine crown","Brep"],[17,"Garden pine trunk","Brep"],[17,"Clipped pine crown","Brep"],[17,"Clipped pine crown","Brep"],[17,"Clipped pine crown","Brep"],[17,"Garden pine trunk","Brep"],[17,"Clipped pine crown","Brep"],[17,"Clipped pine crown","Brep"],[17,"Clipped pine crown","Brep"],[17,"Garden pine trunk","Brep"],[17,"Clipped pine crown","Brep"],[17,"Clipped pine crown","Brep"],[17,"Clipped pine crown","Brep"],[17,"Garden pine trunk","Brep"],[17,"Clipped pine crown","Brep"],[17,"Clipped pine crown","Brep"],[17,"Clipped pine crown","Brep"],[18,"Japanese black pine 01 | trunk and branches","Mesh"],[18,"Japanese black pine 01 | foliage","Mesh"],[18,"Japanese black pine 01 | new growth","Mesh"],[18,"Japanese maple 02 | trunk and branches","Mesh"],[18,"Japanese maple 02 | foliage","Mesh"],[18,"Japanese maple 02 | new growth","Mesh"],[18,"Japanese maple 03 | trunk and branches","Mesh"],[18,"Japanese maple 03 | foliage","Mesh"],[18,"Japanese maple 03 | new growth","Mesh"],[18,"Japanese black pine 04 | trunk and branches","Mesh"],[18,"Japanese black pine 04 | foliage","Mesh"],[18,"Japanese black pine 04 | new growth","Mesh"],[18,"Japanese maple 05 | trunk and branches","Mesh"],[18,"Japanese maple 05 | foliage","Mesh"],[18,"Japanese maple 05 | new growth","Mesh"],[18,"Japanese maple 06 | trunk and branches","Mesh"],[18,"Japanese maple 06 | foliage","Mesh"],[18,"Japanese maple 06 | new growth","Mesh"],[18,"Japanese black pine 07 | trunk and branches","Mesh"],[18,"Japanese black pine 07 | foliage","Mesh"],[18,"Japanese black pine 07 | new growth","Mesh"],[18,"Japanese maple 08 | trunk and branches","Mesh"],[18,"Japanese maple 08 | foliage","Mesh"],[18,"Japanese maple 08 | new growth","Mesh"],[18,"Japanese black pine 09 | trunk and branches","Mesh"],[18,"Japanese black pine 09 | foliage","Mesh"],[18,"Japanese black pine 09 | new growth","Mesh"],[18,"Japanese black pine 10 | trunk and branches","Mesh"],[18,"Japanese black pine 10 | foliage","Mesh"],[18,"Japanese black pine 10 | new growth","Mesh"],[18,"Japanese maple 11 | trunk and branches","Mesh"],[18,"Japanese maple 11 | foliage","Mesh"],[18,"Japanese maple 11 | new growth","Mesh"],[18,"Japanese maple 12 | trunk and branches","Mesh"],[18,"Japanese maple 12 | foliage","Mesh"],[18,"Japanese maple 12 | new growth","Mesh"],[18,"Japanese black pine 13 | trunk and branches","Mesh"],[18,"Japanese black pine 13 | foliage","Mesh"],[18,"Japanese black pine 13 | new growth","Mesh"],[19,"Villager 1 | pants","Mesh"],[19,"Villager 1 | sole","Mesh"],[19,"Villager 1 | indigo","Mesh"],[19,"Villager 1 | skin","Mesh"],[19,"Villager 1 | hair","Mesh"],[19,"Villager 2 | pants","Mesh"],[19,"Villager 2 | sole","Mesh"],[19,"Villager 2 | cream","Mesh"],[19,"Villager 2 | skin","Mesh"],[19,"Villager 2 | hair","Mesh"],[19,"Villager 3 | pants","Mesh"],[19,"Villager 3 | sole","Mesh"],[19,"Villager 3 | sage","Mesh"],[19,"Villager 3 | skin","Mesh"],[19,"Villager 3 | hair","Mesh"],[19,"Villager 3 | straw","Mesh"],[19,"Villager 4 | pants","Mesh"],[19,"Villager 4 | sole","Mesh"],[19,"Villager 4 | clay","Mesh"],[19,"Villager 4 | skin","Mesh"],[19,"Villager 4 | hair","Mesh"],[20,"Step-through town bicycle | iron","Mesh"],[20,"Step-through town bicycle | steel","Mesh"],[20,"Step-through town bicycle | blue","Mesh"],[20,"Step-through town bicycle | sole","Mesh"],[21,"Village cat 1 | tortie","Mesh"],[21,"Village cat 1 | hair","Mesh"],[21,"Village cat 1 | sole","Mesh"],[21,"Village cat 2 | white","Mesh"],[21,"Village cat 2 | hair","Mesh"],[21,"Village cat 2 | sole","Mesh"],[22,"Street lantern 1 | stone1","Mesh"],[22,"Street lantern 1 | iron","Mesh"],[22,"Street lantern 1 | glass","Mesh"],[22,"Street lantern 2 | stone1","Mesh"],[22,"Street lantern 2 | iron","Mesh"],[22,"Street lantern 2 | glass","Mesh"],[22,"Street lantern 3 | stone1","Mesh"],[22,"Street lantern 3 | iron","Mesh"],[22,"Street lantern 3 | glass","Mesh"],[22,"Street lantern 4 | stone1","Mesh"],[22,"Street lantern 4 | iron","Mesh"],[22,"Street lantern 4 | glass","Mesh"],[22,"Street lantern 5 | stone1","Mesh"],[22,"Street lantern 5 | iron","Mesh"],[22,"Street lantern 5 | glass","Mesh"],[22,"Street lantern 6 | stone1","Mesh"],[22,"Street lantern 6 | iron","Mesh"],[22,"Street lantern 6 | glass","Mesh"],[23,"Staggered stone carriageway | stone3","Mesh"],[23,"Staggered stone carriageway | stone0","Mesh"],[23,"Staggered stone carriageway | stone2","Mesh"],[23,"Staggered stone carriageway | stone1","Mesh"],[24,"Planted verge 1 | leaf","Mesh"],[24,"Planted verge 1 | fern","Mesh"],[24,"Planted verge 1 | flower","Mesh"],[24,"Planted verge 2 | leaf","Mesh"],[24,"Planted verge 2 | fern","Mesh"],[24,"Planted verge 2 | flower","Mesh"],[24,"Planted verge 3 | fern","Mesh"],[24,"Planted verge 3 | leaf","Mesh"],[24,"Planted verge 3 | flower","Mesh"],[24,"Planted verge 4 | fern","Mesh"],[24,"Planted verge 4 | leaf","Mesh"],[24,"Planted verge 4 | flower","Mesh"],[24,"Planted verge 5 | fern","Mesh"],[24,"Planted verge 5 | leaf","Mesh"],[24,"Planted verge 5 | flower","Mesh"],[24,"Planted verge 6 | fern","Mesh"],[24,"Planted verge 6 | leaf","Mesh"],[24,"Planted verge 6 | flower","Mesh"],[24,"Planted verge 7 | leaf","Mesh"],[24,"Planted verge 7 | flower","Mesh"],[24,"Planted verge 7 | fern","Mesh"],[25,"Red Shiba Inu | red sesame","Mesh"],[25,"Red Shiba Inu | ivory","Mesh"],[25,"Red Shiba Inu | black","Mesh"],[25,"Black sesame Shiba Inu | black sesame","Mesh"],[25,"Black sesame Shiba Inu | ivory","Mesh"],[25,"Black sesame Shiba Inu | black","Mesh"],[25,"Black sesame Shiba Inu | red sesame","Mesh"],[25,"Cream Akita Inu | ivory","Mesh"],[25,"Cream Akita Inu | black","Mesh"],[26,"Komainu open mouth | granite","Mesh"],[26,"Komainu open mouth | basalt","Mesh"],[26,"Komainu closed mouth | granite","Mesh"],[26,"Komainu closed mouth | basalt","Mesh"],[26,"Roadside Jizo with votive bib | basalt","Mesh"],[26,"Roadside Jizo with votive bib | granite","Mesh"],[26,"Roadside Jizo with votive bib | vermilion","Mesh"],[4,"Original cube | plaster house body","Brep"],[4,"Second floor | plaster shell","Brep"],[1,"Ground floor finish","Brep"],[1,"Second floor deck","Brep"],[1,"Second floor ceiling","Brep"],[27,"Second floor | clear glass","Brep"],[2,"Upper window mullion","Brep"],[2,"Upper window mullion","Brep"],[2,"Upper window mullion","Brep"],[2,"Upper window mullion","Brep"],[2,"Upper window mullion","Brep"],[1,"Upper window rail","Brep"],[1,"Upper window rail","Brep"],[1,"Upper window rail","Brep"],[2,"Upper corner post","Brep"],[2,"Upper corner post","Brep"],[2,"Storey beam","Brep"],[27,"Second floor | clear glass","Brep"],[2,"Upper window mullion","Brep"],[2,"Upper window mullion","Brep"],[2,"Upper window mullion","Brep"],[2,"Upper window mullion","Brep"],[2,"Upper window mullion","Brep"],[1,"Upper window rail","Brep"],[1,"Upper window rail","Brep"],[1,"Upper window rail","Brep"],[2,"Upper corner post","Brep"],[2,"Upper corner post","Brep"],[2,"Storey beam","Brep"],[27,"Second floor | clear glass","Brep"],[2,"Upper window mullion","Brep"],[2,"Upper window mullion","Brep"],[2,"Upper window mullion","Brep"],[2,"Upper window mullion","Brep"],[2,"Upper window mullion","Brep"],[1,"Upper window rail","Brep"],[1,"Upper window rail","Brep"],[1,"Upper window rail","Brep"],[2,"Upper corner post","Brep"],[2,"Upper corner post","Brep"],[2,"Storey beam","Brep"],[27,"Second floor | clear glass","Brep"],[2,"Upper window mullion","Brep"],[2,"Upper window mullion","Brep"],[2,"Upper window mullion","Brep"],[2,"Upper window mullion","Brep"],[2,"Upper window mullion","Brep"],[1,"Upper window rail","Brep"],[1,"Upper window rail","Brep"],[1,"Upper window rail","Brep"],[2,"Upper corner post","Brep"],[2,"Upper corner post","Brep"],[2,"Storey beam","Brep"],[1,"Eaves soffit","Extrusion"],[2,"Roof fascia","Extrusion"],[5,"Shallow hipped roof","Brep"],[29,"West gate | Stone","Mesh"],[29,"West gate | Lacquer","Mesh"],[29,"West gate | Vermilion","Mesh"],[29,"West gate | Lantern paper","Mesh"],[29,"West gate | Kawara tile","Mesh"],[29,"West gate | Gilt","Mesh"],[29,"East gate | Stone","Mesh"],[29,"East gate | Lacquer","Mesh"],[29,"East gate | Vermilion","Mesh"],[29,"East gate | Lantern paper","Mesh"],[29,"East gate | Kawara tile","Mesh"],[29,"East gate | Gilt","Mesh"],[30,"Ground tatami room | edge","Mesh"],[30,"Ground tatami room | rush pale","Mesh"],[30,"Ground tatami room | rush","Mesh"],[30,"Upper tatami room | edge","Mesh"],[30,"Upper tatami room | rush pale","Mesh"],[30,"Upper tatami room | rush","Mesh"],[30,"Chabudai tea table, tea service and zabuton | cedar","Mesh"],[30,"Chabudai tea table, tea service and zabuton | indigo","Mesh"],[30,"Chabudai tea table, tea service and zabuton | teal","Mesh"],[30,"Chabudai tea table, tea service and zabuton | ochre","Mesh"],[30,"Chabudai tea table, tea service and zabuton | stoneware","Mesh"],[30,"Chabudai tea table, tea service and zabuton | linen","Mesh"],[30,"Tansu chest with ikebana | cedar","Mesh"],[30,"Tansu chest with ikebana | rush pale","Mesh"],[30,"Tansu chest with ikebana | ink","Mesh"],[30,"Tansu chest with ikebana | stoneware","Mesh"],[30,"Tansu chest with ikebana | leaf","Mesh"],[30,"Tansu chest with ikebana | red","Mesh"],[30,"Low writing desk with origami | cedar","Mesh"],[30,"Low writing desk with origami | paper","Mesh"],[30,"Low writing desk with origami | red","Mesh"],[30,"Low writing desk with origami | teal","Mesh"],[30,"Low writing desk with origami | indigo","Mesh"],[30,"Futon and folded quilt | linen","Mesh"],[30,"Futon and folded quilt | indigo","Mesh"],[30,"Bookshelf | cedar","Mesh"],[30,"Bookshelf | teal","Mesh"],[30,"Bookshelf | linen","Mesh"],[30,"Bookshelf | red","Mesh"],[30,"Bookshelf | indigo","Mesh"],[31,"Adult pouring tea | indigo","Mesh"],[31,"Adult pouring tea | linen","Mesh"],[31,"Adult pouring tea | teal","Mesh"],[31,"Adult pouring tea | skin","Mesh"],[31,"Adult pouring tea | hair","Mesh"],[31,"Adult pouring tea | ink","Mesh"],[31,"Child joining tea | indigo","Mesh"],[31,"Child joining tea | linen","Mesh"],[31,"Child joining tea | ochre","Mesh"],[31,"Child joining tea | skin","Mesh"],[31,"Child joining tea | hair","Mesh"],[31,"Child joining tea | ink","Mesh"],[31,"Adult beside tansu | indigo","Mesh"],[31,"Adult beside tansu | linen","Mesh"],[31,"Adult beside tansu | red","Mesh"],[31,"Adult beside tansu | skin","Mesh"],[31,"Adult beside tansu | hair","Mesh"],[31,"Adult beside tansu | ink","Mesh"],[31,"Child folding origami | indigo","Mesh"],[31,"Child folding origami | linen","Mesh"],[31,"Child folding origami | red","Mesh"],[31,"Child folding origami | skin","Mesh"],[31,"Child folding origami | hair","Mesh"],[31,"Child folding origami | ink","Mesh"],[31,"Adult helping with origami | indigo","Mesh"],[31,"Adult helping with origami | linen","Mesh"],[31,"Adult helping with origami | skin","Mesh"],[31,"Adult helping with origami | hair","Mesh"],[31,"Adult helping with origami | ink","Mesh"],[31,"Child watching the street | indigo","Mesh"],[31,"Child watching the street | linen","Mesh"],[31,"Child watching the street | teal","Mesh"],[31,"Child watching the street | skin","Mesh"],[31,"Child watching the street | hair","Mesh"],[31,"Child watching the street | ink","Mesh"],[32,"Upland terrain","Mesh"],[32,"Gravel terrain","Mesh"],[32,"High ridge terrain","Mesh"],[32,"Foothill terrain","Mesh"],[32,"Rock terrain","Mesh"],[33,"Mountain stream and east village river","Mesh"],[33,"Current highlights","Mesh"],[34,"Bark groves","Mesh"],[34,"Evergreen groves","Mesh"],[34,"Cedar tips groves","Mesh"],[34,"Broadleaf groves","Mesh"]],views:[{name:"Aerial - Village and mountain river",parallel:!0,location:[91.61395295184145,-812.8582307075369,529.6562739201494],direction:[-25,231,-140],up:[0,0,1],target:[.22718153266593788,31.555537205644782,17.890353972766547],frustum:{left:-116.20940079254919,right:116.20940079254919,bottom:-58.28684679250116,top:58.28684679250116,near:44.385958723465166,far:5364.248323791975}},{name:"Top",parallel:!0,location:[6661338147750939e-31,6938893903907228e-33,80.2123006609122],direction:[0,0,-100],up:[0,1,0],target:[6661338147750939e-31,6938893903907228e-33,0],frustum:{left:-30.7745812487736,right:30.7745812487736,bottom:-15.425952158618928,top:15.425952158618928,near:68.75920017369974,far:81.80530199208555}},{name:"Front",parallel:!0,location:[-5.9655123477652925,-80.2123006609122,1.4647385279359861],direction:[0,100,0],up:[0,0,1],target:[-5.9655123477652925,0,1.4647385279359861],frustum:{left:-25.052989707282478,right:25.052989707282478,bottom:-12.495021248481336,top:12.495021248481336,near:51.14122451247438,far:118.6941177203149}},{name:"Right",parallel:!0,location:[80.2123006609122,0,0],direction:[-100,0,0],up:[0,0,1],target:[0,0,0],frustum:{left:-30.890760619904402,right:30.890760619904402,bottom:-15.425952158618928,top:15.425952158618928,near:37.617465830266184,far:116.69121121361765}}],namedViews:[{name:"Village - Day",parallel:!0,location:[97.8977091680598,-201.7201319821271,113.34124440256542],direction:[-32,68,-35],up:[0,0,1],target:[2.5000000000000018,.9999999999999982,9],frustum:{left:-33.8109459160695,right:33.8109459160695,bottom:-30.918448808798793,top:30.918448808798793,near:101.42867902972856,far:648.5972146170853}},{name:"Village - Night",parallel:!0,location:[97.8977091680598,-201.7201319821271,113.34124440256542],direction:[-32,68,-35],up:[0,0,1],target:[2.5000000000000018,.9999999999999982,9],frustum:{left:-33.8109459160695,right:33.8109459160695,bottom:-30.918448808798793,top:30.918448808798793,near:8.551746330202075,far:1719.3657628011301}},{name:"Aerial - Village and mountain river",parallel:!0,location:[11.12761399608112,-61.699153323789545,85.51463837805423],direction:[-25,231,-140],up:[0,0,1],target:[.5,36.5,26],frustum:{left:-143.4683960401841,right:143.4683960401841,bottom:-71.95907011419897,top:71.95907011419897,near:23.063401374497552,far:207.57061237047796}}]};var oh=new URLSearchParams(location.search).get("model")==="victoria";async function jy(i){let{scene:e}=await new sh().setMeshoptDecoder(Am).parseAsync(i,""),{layers:t,objects:n,views:s,namedViews:r,offset:a,scale:o}=Rm;e.userData={layers:t,settings:{modelUnitSystem:2},views:s,namedViews:r},e.scale.setScalar(1/o),e.position.fromArray(a).multiplyScalar(-1/o);let l=0;if(e.traverse(c=>{if(!c.isMesh)return;let[h,u,d]=n[l++],[f,g,M]=c.userData.display||[160,160,160];c.name=u,c.userData.objectType=d,c.userData.attributes={layerIndex:h,drawColor:{r:f,g,b:M}}}),l!==n.length)throw new Error("Village display data is incomplete.");return e}async function qy(i,e,t){let n=await new Promise(r=>i.toBlob(r,e==="jpg"?"image/jpeg":"image/png",t/100));if(!n)throw new Error("Image encoding failed.");let s=document.createElement("a");s.href=URL.createObjectURL(n),s.download=(oh?"codex_victoria":"Japanese_Village")+"_Snippet_"+new Date().toISOString().replace(/[-:.]/g,"").replace("T","_").slice(0,15)+"."+e,s.click(),setTimeout(()=>URL.revokeObjectURL(s.href),3e4)}async function Xy(i){if(!i.body)return i.arrayBuffer();let e=[],t=i.body.getReader(),n=document.getElementById("loadingLabel"),s=n.textContent,r=0;try{for(;;){let{value:a,done:o}=await t.read();if(o)break;e.push(a),r+=a.length,n.textContent=s+" \xB7 "+(r/1e6).toFixed(1)+" MB"}return new Blob(e).arrayBuffer()}finally{n.textContent=s,t.releaseLock()}}var Yt={readModel:Xy,decode:jy,download:qy,nativeModel:oh,startView:oh?"Victoria Memorial estate":null,destination:yi==="zh-CN"?"\u4E0B\u8F7D\u5F53\u524D\u4E3B\u89C6\u53E3\u56FE\u50CF":"Download the main viewport to your device.",message:oh?{url:"../media/codex_victoria.3dm",filename:"codex_victoria.3dm"}:{url:"../media/village.glb",filename:"Japanese Village.glb"},prepareColors(i){for(let e of i)e.autoColor=new Ie(e.object.userData.auto)}};var _n=i=>document.getElementById(i),Ky=16*1024*1024,Yy=256*1024;function Jy(i){return new Promise((e,t)=>{i.toBlob(n=>{if(!n){t(new Error("PNG encoding failed"));return}let s=new FileReader;s.onerror=()=>t(s.error),s.onload=()=>e(s.result.slice(s.result.indexOf(",")+1)),s.readAsDataURL(n)},"image/png")})}function Cm(i,e,t,n){let s=window.chrome?.webview;if(!s&&!Yt)return;let r=_n("snippetDialog"),a=_n("snippetFormat"),o=_n("snippetScale"),l=_n("saveSnippet"),c=_n("snippetStatus");Yt&&a.querySelector("[value=tiff]").remove();let h=i.getContext(),u=Math.min(8192,h.getParameter(h.MAX_RENDERBUFFER_SIZE),i.capabilities.maxTextureSize),d=null;function f(y){let v=i.getPixelRatio()*y;return[Math.floor(e.clientWidth*v),Math.floor(e.clientHeight*v)]}function g(){for(let y of o.options){let[v,S]=f(Number(y.value));y.textContent=y.value+"\xD7  \xB7  "+v+" \xD7 "+S+" px",y.disabled=v<1||S<1||v>u||S>u||v*S>Ky}if(o.selectedOptions[0]?.disabled){let y=Array.from(o.options).filter(v=>!v.disabled);o.value=y.at(-1)?.value||""}_n("jpegSettings").hidden=a.value!=="jpg",_n("jpegValue").value=_n("jpegQuality").value+"%",l.disabled=!!d||!o.value||!t.loaded,o.value||(c.textContent=Me("snippetTooLarge"))}function M(y){let[v,S]=f(y),T=i.getPixelRatio(),A=document.createElement("canvas");A.width=v,A.height=S;let P=A.getContext("2d",{alpha:!1}),E=getComputedStyle(e),I=P.createLinearGradient(0,0,0,S);I.addColorStop(0,E.getPropertyValue("--viewport-top").trim()),I.addColorStop(1,E.getPropertyValue("--viewport-base").trim()),P.fillStyle=E.backgroundImage==="none"?E.backgroundColor:I,P.fillRect(0,0,v,S);try{if(y!==1&&i.setPixelRatio(T*y),h.drawingBufferWidth!==v||h.drawingBufferHeight!==S||h.isContextLost())throw new Error(Me("snippetTooLarge"));n(),P.drawImage(i.domElement,0,0)}finally{y!==1&&i.setPixelRatio(T),n()}return A}window.__readSnippetChunk=(y,v)=>d?.id===y?d.data.slice(v,v+Yy):null;function b(y){d=null,c.textContent=y,a.disabled=o.disabled=_n("jpegQuality").disabled=!1,g()}s?.addEventListener("message",y=>{y.data?.type==="snippetResult"&&d&&y.data.id===d.id&&b(y.data.error?Me("snippetFailed",y.data.error):Me("snippetSuccess",y.data.filename))}),_n("openSnippet").onclick=()=>{!t.loaded||r.open||(_n("snippetDestination").textContent=Yt?Yt.destination:Me("snippetDestination",t.filename),d||(c.textContent=""),g(),r.showModal())},_n("closeSnippet").onclick=()=>r.close(),a.onchange=o.onchange=g,_n("jpegQuality").oninput=g;let m=new ResizeObserver(()=>{r.open&&!d&&g()});m.observe(e),window.addEventListener("beforeunload",()=>m.disconnect(),{once:!0}),_n("snippetForm").onsubmit=async y=>{if(y.preventDefault(),g(),l.disabled)return;let v=crypto.randomUUID();d={id:v,data:""},l.disabled=a.disabled=o.disabled=_n("jpegQuality").disabled=!0,c.textContent=Me("snippetBusy");try{let S=M(Number(o.value));try{if(Yt){await Yt.download(S,a.value,_n("jpegQuality").valueAsNumber),b(""),r.close();return}d.data=await Jy(S)}finally{S.width=S.height=1}s.postMessage({type:"saveSnippet",id:v,format:a.value,quality:_n("jpegQuality").valueAsNumber,chars:d.data.length})}catch(S){b(Me("snippetFailed",S.message))}}}function Im(i){let e=new Set,t=new Set,n=new Ie;for(let s of i){let r=s.originalMaterial;for(let o of Array.isArray(r)?r:[r])if(!e.has(o)){e.add(o),o.color?.convertSRGBToLinear(),o.emissive?.convertSRGBToLinear(),o.specularColor?.convertSRGBToLinear();for(let l of[o.map,o.emissiveMap,o.sheenColorMap,o.specularColorMap])l&&(l.colorSpace=Nt);s.object.isMesh||(o.toneMapped=!1)}let a=s.object.geometry.getAttribute("color");if(!(!a||t.has(a))){t.add(a);for(let o=0;o<a.count;o++)n.fromBufferAttribute(a,o).convertSRGBToLinear(),a.setXYZ(o,n.r,n.g,n.b);a.needsUpdate=!0}}}function Pm(i){let e=i.color;return e?new Ie().setRGB(e.r/255,e.g/255,e.b/255,Nt):new Ie(12106426)}function Lm(i,e,t){if(!i.object.isMesh){if(!["color","arctic","pen"].includes(t))return e;let a=e.clone();return a.color.copy(t==="color"?i.autoColor:new Ie(5464426)),t==="pen"&&a.color.set(0),a.vertexColors=!1,a}let n=e.name===mn.DEFAULT_MATERIAL_NAME&&!e.userData.id,s=n&&!e.vertexColors?Pm(i):e.color;if(t==="original"){if(!n)return e;let a=e.clone();return a.color.copy(s),a.metalness=.04,a.roughness=.65,a}if(t==="flat")return new On({color:s,map:e.map,vertexColors:e.vertexColors,toneMapped:!1,side:e.side,opacity:e.opacity,transparent:e.transparent,alphaMap:e.alphaMap,alphaTest:e.alphaTest,depthWrite:e.depthWrite});let r=bn;switch(t){case"shaded":return new js({color:Pm(i),side:r});case"pen":return new Ja({side:r});case"ghosted":return new Ya({color:12965083,opacity:.32,transparent:!0,depthWrite:!1,shininess:24,side:r});case"arctic":return new En({color:15921903,roughness:1,side:r});case"wire":return new On({color:3557716,wireframe:!0,side:r});case"color":return new En({color:i.autoColor,roughness:.48,side:r});default:return new En({color:13161179,metalness:.08,roughness:.42,side:r})}}var Zy=512*1024*1024,Dm=384*1024,nr=null;function da(i,e){nr===i&&(nr=null,clearTimeout(i.timer),i.signal?.removeEventListener("abort",i.abort),e?i.reject(e):i.resolve(i.buffer.buffer))}function Fm(i){clearTimeout(i.timer),i.timer=setTimeout(()=>{i.send({type:"cancelModelTransfer",transferId:i.id}),da(i,new Error(Me("timeout")))},2e4),i.send({type:"modelChunkRequest",modelToken:i.token,transferId:i.id,offset:i.received})}function Nm(i,{signal:e,progress:t=()=>{},send:n=s=>window.chrome.webview.postMessage(s)}={}){return nr&&nr.abort(),new Promise((s,r)=>{let a=Number(i.bytes);if(!Number.isSafeInteger(a)||a<=0||a>Zy||!i.modelToken){r(new Error(Me("badTransfer")));return}if(e?.aborted){r(new DOMException("Transfer cancelled","AbortError"));return}let o={id:i.modelToken+":"+crypto.randomUUID(),token:i.modelToken,received:0,total:a,buffer:new Uint8Array(a),resolve:s,reject:r,send:n,signal:e,progress:t,timer:null,abort:null};o.abort=()=>{nr===o&&(o.send({type:"cancelModelTransfer",transferId:o.id}),da(o,new DOMException("Transfer cancelled","AbortError")))},nr=o,e?.addEventListener("abort",o.abort,{once:!0});try{Fm(o)}catch(l){da(o,l)}})}function Um(i){let e=nr;if(!(!e||i?.transferId!==e.id)){if(i.type==="modelTransferError"){da(e,new Error(i.message||Me("hostFailed")));return}if(i.type==="modelChunk")try{if(i.offset!==e.received||i.total!==e.total)throw new Error(Me("transferOrder"));if(typeof i.base64!="string"||i.base64.length>Dm*4/3+4)throw new Error(Me("badChunk"));let t=atob(i.base64);if(!t.length||t.length>Dm||e.received+t.length>e.total)throw new Error(Me("badLength"));let n=e.received;for(let s=0;s<t.length;s++)e.buffer[n+s]=t.charCodeAt(s);if(e.received+=t.length,!!i.done!=(e.received===e.total))throw new Error(Me("incomplete"));e.progress(e.received,e.total),i.done?da(e):Fm(e)}catch(t){e.send({type:"cancelModelTransfer",transferId:e.id}),da(e,t)}}}var He=(i,e="none",t="currentColor")=>'<path d="'+i+'" fill="'+e+'" stroke="'+t+'"/>',rn=(i,e,t,n)=>'<circle cx="'+i+'" cy="'+e+'" r="'+t+'" fill="'+n+'"/>',wt="url(#steel)",Cs="url(#yellow)",Jt="url(#blue)",Ud="url(#orange)",us=(i=wt,e=wt,t=wt)=>He("M2 6.8 12 2l10 4.8-10 5z",i)+He("M2 6.8v10.4l10 5V11.8z",e)+He("M22 6.8v10.4l-10 5V11.8z",t),Bd=(i,e="#ffffff75")=>He("M9 15 2 22l-1-1 7-7z",wt)+rn(14.5,9.5,7.3,e)+i,Bm=i=>He("M9 16C9 13 5 12 5 8a7 7 0 0 1 14 0c0 4-4 5-4 8Z",i)+He("M9 17h6v3l-2 2h-2l-2-2zm0 2h6",wt),$y=He("M5 2h10l4 4v16H5z",wt)+He("M15 2v5h4M8 11h8m-8 4h8m-8 4h5"),Qy=He("M1 15 10 4l13 5-9 11Z",wt)+He("m4 11 13 5M7 8l13 5M5 17 14 6M10 18l9-11"),eS=He("M4 2v18l5-5 4 7 3-2-4-7h7Z",wt),Eo=i=>rn(12,12,10,i)+He("M5 10Q6 5 11 5","none","#ffffffbb"),tS={pointer:eS,properties:$y,pan:He("M8 20C6 16 1 12 2 10Q3 8 7 12L5 5Q5 2 8 4l2 6-1-7Q10 0 12 2l1 8V3q2-3 3 0v8l2-6q2-2 3 0l-1 9-3 6v2H9Z",wt),orbit:He("M2 12a10 4 0 1 0 20 0 10 4 0 1 0-20 0M12 2a4 10 0 1 0 0 20 4 10 0 1 0 0-20")+He("M5 12 1 9v6Z",Jt)+rn(12,12,1.7,Ud),zoomIn:Bd(He("M10 9.5h9M14.5 5v9")),zoomOut:Bd(He("M10 9.5h9")),zoomSelected:Bd(rn(14.5,9.5,4,Cs)),fit:rn(12,12,6,wt)+He("M2 8V2h6L2 8m14-6h6v6Zm6 14v6h-6Zm-14 6H2v-6z","currentColor"),four:He("M2 3h20v18H2z",wt)+He("M12 3h10v9H12Z",Jt)+He("M12 3v18M2 12h20"),single:He("M2 3h20v18H2z",wt)+He("M2 3h20v4H2z",Jt),iso:us(Jt,"#74c0fc","#339af0"),top:us(Jt),front:us(wt,Jt),right:us(wt,wt,Jt),left:us(wt,wt,"#ced4da")+He("M1 6 6 2v3h6v2H6v3Z",Jt),back:us()+He("M22 5 17 1v3h-6v2h6v3Z",Jt),bottom:us()+He("M2 17l10-5 10 5-10 5Z",Jt),projection:He("M2 7 22 2v20L2 17Z",wt)+He("M2 7h10v10H2Z",Jt)+He("M12 7 22 2M12 17l10 5"),layers:He("m2 11 12 4 8-4v6l-8 5-11-5z",Jt)+He("m2 7 12 4 8-4v6l-8 5-11-5z",wt)+He("M2 2 22 7l-8 6L3 9z","#ff6b6b"),objects:rn(8,14,7,Jt)+He("M12 4h10v10H12Z",Cs)+He("M17 10l6 12H11z","#b197fc"),views:He("M2 5h20v15H2z",wt)+He("M5 8h14v9H5z",Jt)+He("M5 17l6-6 4 4 2-2 2 4Z","#94d82d")+rn(16,10,1.5,Cs),sun:rn(12,12,6,Ud)+He("M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2","none","#f59f00"),snippet:He("M1 7h5l2-4h8l2 4h5v13H1Z",wt)+rn(12,13,5,"#495057")+rn(12,13,3,Jt)+He("M3 5h3v2H3z",Cs),immersive:He("M9 3H2v7M2 3l8 8M15 3h7v7m0-7-8 8M2 14v7h7m-7 0 8-8m12 1v7h-7m7 0-8-8"),panels:He("M1 3h22v18H1z",wt)+He("M15 3h8v18h-8Z",Jt)+He("M17 7h4m-4 4h4m-4 4h4"),theme:rn(12,12,10,wt)+He("M12 2a10 10 0 0 1 0 20Z","#495057"),grid:Qy,section:us()+He("M1 13 11 7l12 5-10 6Z","#8ce99acc")+He("M2 8v9l10 5 10-5v-6"),showAll:Bm(Cs),hide:Bm("#91a7bc")+He("M2 22 22 2","none","#fa5252"),isolate:rn(12,12,9,"none")+rn(12,12,5,Cs)+He("M12 1v4m0 14v4M1 12h4m14 0h4"),restore:He("M5 9a8 8 0 1 1 0 7l-2 1a10 10 0 1 0 0-9L1 6v7l7-2z",Jt),locked:He("M6 10V7a6 6 0 1 1 12 0v3h-3V7a3 3 0 1 0-6 0v3Z",wt)+He("M4 10h16v12H4Z",Cs)+He("M12 15v3"),unlocked:He("M9 11V7a6 6 0 0 1 12 0v1h-3V7a3 3 0 0 0-6 0v4Z",wt)+He("M2 11h14v11H2Z",Cs),onlyOn:He("M2 3h20l-8 10v7l-4 2v-9z",Jt),expand:He("M3 3h18v18H3z",wt)+He("M6 12h12M12 6v12"),collapse:He("M3 3h18v18H3z",wt)+He("M6 12h12"),clear:He("M5 3 12 10 19 3 21 5 14 12 21 19 19 21 12 14 5 21 3 19 10 12 3 5Z",wt),wire:us("none","none","none")+He("M2 17l10-5V2m0 10 10 5"),shaded:Eo(wt),original:Eo(Ud),flat:Eo("#ffd8a8"),ghosted:rn(9,14,8,"#74c0fc70")+rn(15,10,8,"#d0ebff88"),pen:He("m3 21 1-9 7-5 6 6-5 7Z",wt)+He("m11 7 6-6 6 6-6 6z","#495057")+He("m3 21 6-6")+rn(10,14,1.5,"#343a40"),concept:He("m2 10 10-6 10 6v10H2Z","#ffe8cc")+He("M2 10h20L12 4Z",Jt)+He("M6 20v-7h5v7M15 14h4v3h-4Z",wt),arctic:Eo("#f1f3f5")+He("M12 5v14M6 9l12 6M6 15l12-6","none","#74c0fc"),clay:Eo("#e3bfa6"),color:rn(12,8,6,"#ff6b6b")+rn(7,15,6,"#a9e34b")+rn(17,15,6,Jt)};function Om(){let e=Object.entries({steel:["#ffffff","#9ba6b1"],blue:["#d0ebff","#4dabf7"],yellow:["#fff9db","#ffcb19"],orange:["#fff4e6","#ff811c"]}).map(([n,[s,r]])=>'<radialGradient id="'+n+'" cx="28%" cy="22%" r="76%"><stop stop-color="'+s+'"/><stop offset="1" stop-color="'+r+'"/></radialGradient>').join(""),t=Object.entries(tS).map(([n,s])=>'<symbol id="icon-'+n+'" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round">'+s+"</symbol>").join("");document.body.insertAdjacentHTML("beforeend",'<svg width="0" height="0" aria-hidden="true" style="position:absolute"><defs>'+e+t+"</defs></svg>")}function ir(i){let e="http://www.w3.org/2000/svg",t=document.createElementNS(e,"svg");t.setAttribute("aria-hidden","true"),t.setAttribute("class","icon");let n=document.createElementNS(e,"use");return n.setAttribute("href","#icon-"+i),t.append(n),t}var km=i=>i.trim().replace(/^_/,"").replace(/\s+/g,"").toLowerCase();function zm({commands:i,input:e,list:t,history:n}){let s=yi==="zh-CN",r=i.map(g=>({command:g,keys:[g.name,...g.aliases||[],g.label].filter(Boolean).map(km)})),a=[],o=-1,l,c=g=>{n.textContent=g};e.setAttribute("role","combobox"),e.setAttribute("aria-autocomplete","list"),e.setAttribute("aria-controls",t.id),e.autocomplete="off",e.spellcheck=!1,t.setAttribute("role","listbox"),t.setAttribute("aria-label",s?"\u53EF\u7528\u547D\u4EE4":"Available commands"),n.setAttribute("aria-live","polite");function h(){o=-1,a=[],t.hidden=!0,t.replaceChildren(),e.setAttribute("aria-expanded","false"),e.removeAttribute("aria-activedescendant")}function u(g){o=(g+a.length)%a.length;for(let b of t.children){let m=b===t.children[o];b.classList.toggle("active",m),b.setAttribute("aria-selected",m)}let M=t.children[o];e.setAttribute("aria-activedescendant",M.id),M.scrollIntoView({block:"nearest"})}function d(g){h(),e.value="",l=g,c(g.label&&g.name.toLowerCase()!==g.label.toLowerCase()?g.name+" \xB7 "+g.label:g.name),g.run()}function f(g=!1){h();let M=km(e.value);if(!M&&!g)return;let b=[],m=[];for(let{command:y,keys:v}of r)v.includes(M)?b.push(y):v.some(S=>S.startsWith(M))&&m.push(y);a=b.concat(m),a.length&&(a.forEach((y,v)=>{let S=document.createElement("button");S.type="button",S.tabIndex=-1,S.id=t.id+"-"+v,S.dataset.command=y.name,S.setAttribute("role","option");let T=document.createElement("span"),A=document.createElement("small");T.textContent=y.name,A.textContent=y.label||"",S.append(T,A),S.addEventListener("click",()=>d(y)),t.append(S)}),t.hidden=!1,e.setAttribute("aria-expanded","true"),u(0))}return h(),t.addEventListener("mousedown",g=>g.preventDefault()),document.addEventListener("pointerdown",g=>{document.activeElement===e&&g.target!==e&&!t.contains(g.target)&&e.blur()}),e.addEventListener("blur",h),e.addEventListener("focus",()=>f()),e.addEventListener("input",()=>f()),e.addEventListener("keydown",g=>{if(g.isComposing||g.keyCode===229||g.altKey||g.ctrlKey||g.metaKey)return;let M=g.key;M==="Tab"&&(g.shiftKey||o<0||e.value===a[o].name)||["ArrowDown","ArrowUp","Enter","Escape","Tab"].includes(M)&&(g.preventDefault(),g.stopPropagation(),M==="Escape"?(e.value="",e.blur()):M==="Enter"?o>=0?d(a[o]):e.value.trim()&&(c((s?"\u672A\u77E5\u547D\u4EE4\uFF1A":"Unknown command: ")+e.value.trim()),e.select()):M==="Tab"?(e.value=a[o].name,f()):M==="ArrowUp"&&!e.value&&l&&t.hidden?(e.value=l.name,f()):t.hidden?f(!0):u(o+(M==="ArrowDown"?1:-1)))}),c}var St=i=>document.getElementById(i),To={wire:"wire",shaded:"shaded",original:"rendered",ghosted:"ghosted",pen:"pen",concept:"concept",arctic:"arctic",flat:"materialColors",clay:"clay",color:"objectColors"},lh=["iso","top","front","right","left","back","bottom"],Hm={standard:"pan orbit zoomIn zoomOut fit zoomSelected | four views | hide showAll isolate section | layers properties sun",setView:"iso top front right left back bottom | projection views | fit zoomSelected",display:Object.keys(To).join(" ")+" | grid section",select:"pointer clear objects properties | zoomSelected isolate hide showAll",layout:"four single | top iso front right | fit projection views",visibility:"hide showAll isolate restore | section grid layers objects",render:"original concept arctic pen | sun views | snippet immersive"},nS={layers:"layers",objects:"objects",properties:"properties",views:"namedViews",sun:"sun"},ch=i=>i[0].toUpperCase()+i.slice(1);function Vm({state:i,chooseView:e,applyMode:t,panel:n,setTool:s,zoom:r,fit:a,zoomSelected:o,hide:l,clear:c,projection:h,layout:u}){Om();for(let k of document.querySelectorAll("[data-icon]"))k.prepend(ir(k.dataset.icon)),k.title&&k.matches("button")&&k.setAttribute("aria-label",k.title);let d={pointer:()=>s("pointer"),pan:()=>s("pan"),orbit:()=>s("orbit"),zoomIn:()=>r(1.35),zoomOut:()=>r(1/1.35),fit:a,zoomSelected:o,hide:l,clear:c,projection:h,four:()=>u(!0),single:()=>u(!1)},f={showAll:"showAll",isolate:"isolate",section:"sectionToggle",restore:"resetVisibility",grid:"grid",snippet:"openSnippet",immersive:"enterImmersive"},g=[],M=new Map;function b(k,O,Z,ee,Ve=[]){let Re={name:O,label:Me(Z),run:ee,aliases:Ve};g.push(Re),M.set(k,Re)}let m={four:"fourView",single:"singleView",projection:"projectionTip",restore:"restoreTip",snippet:"saveImage",showAll:"showAllTip",section:"sectionTip",grid:"gridTip",isolate:"isolateTip",fit:"fitTip"},y={four:"4View",single:"MaxViewport",orbit:"RotateView",fit:"ZoomExtents",showAll:"Show",restore:"RestoreVisibility",clear:"SelNone",snippet:"ViewCaptureToFile",section:"ClippingPlane",immersive:"FullScreen",pointer:"Select"},v={fit:["ZE"],zoomSelected:["ZS"],four:["4Viewports"],clear:["SelNone"],snippet:["SaveImage"],showAll:["ShowAll"]};for(let[k,O]of Object.entries(f))d[k]=()=>St(O).click();for(let[k,O]of Object.entries(d))b(k,y[k]||ch(k),m[k]||k,()=>{if(["hide","zoomSelected","isolate"].includes(k)&&!i.selected)return T(Me("selectFirst"));O()},v[k]);for(let[k,O]of Object.entries(nS))b(k,k==="views"?"NamedView":ch(k),O,()=>n(k),k==="views"?["NamedViews"]:[]);for(let k of lh)b(k,k==="iso"?"Perspective":ch(k),k==="iso"?"perspective":k,()=>e(k),k==="iso"?["Iso"]:[]);for(let[k,O]of Object.entries(To))b(k,k==="wire"?"Wireframe":ch(O),O,()=>t(k));let S=St("commandInput"),T=zm({commands:g,input:S,list:St("commandList"),history:St("commandHistory")});St("commandDrop").onclick=()=>{S.focus(),S.dispatchEvent(new KeyboardEvent("keydown",{key:"ArrowDown"}))};function A(k,O=!1){let Z=document.createElement("button"),ee=M.get(k);return Z.dataset.tool=k,Z.title=ee.label,Z.setAttribute("aria-label",ee.label),Z.append(ir(k)),O&&Z.append(ee.label),lh.includes(k)&&(Z.dataset.view=k),k in To&&(Z.dataset.mode=k),Z.onclick=()=>{T(ee.name.toLowerCase()===ee.label.toLowerCase()?ee.name:ee.name+" \xB7 "+ee.label),ee.run(),$()},Z}function P(k,O){k.replaceChildren();for(let Z of O.split(" "))if(Z==="|")k.append(document.createElement("hr"));else{let ee=A(Z);Z==="fit"&&k===St("tools")&&(ee.id="fit"),k.append(ee)}}function E(k){for(let O of St("toolPages").children)O.setAttribute("aria-pressed",O.dataset.page===k);St("toolSelector").value=k,N.replaceChildren(),P(St("tools"),Hm[k]),St("tools").scrollLeft=0,J(),$()}for(let k of Object.keys(Hm)){let O=document.createElement("button");O.dataset.page=k,O.textContent=Me(k),O.onclick=()=>E(k),St("toolPages").append(O),St("toolSelector").add(new Option(Me(k),k))}St("toolSelector").onchange=k=>E(k.target.value);let I=St("moreTools"),N=St("extraTools");function B(){N.hidden=!0,I.setAttribute("aria-expanded","false")}function J(){B();let k=St("tools");if(k.append(...N.children),I.hidden=!0,!(k.scrollWidth<=k.clientWidth))for(I.hidden=!1;k.lastElementChild&&k.scrollWidth>k.clientWidth;)N.prepend(k.lastElementChild)}new ResizeObserver(J).observe(St("tools")),I.onclick=()=>{N.hidden=!N.hidden,I.setAttribute("aria-expanded",String(!N.hidden))},N.onclick=B,document.addEventListener("pointerdown",k=>{!N.contains(k.target)&&!I.contains(k.target)&&B()}),document.addEventListener("keydown",k=>{k.key==="Escape"&&!N.hidden&&(B(),I.focus(),k.preventDefault(),k.stopImmediatePropagation())}),P(St("palette"),"pointer pan orbit fit | top iso front right left back bottom projection | wire shaded original ghosted concept pen arctic clay flat color | grid section");let Y=document.createElement("details"),V=document.createElement("summary");V.textContent=Me("setView"),Y.append(V,...lh.map(k=>A(k,!0))),St("menuViews").append(Y);for(let k of Object.keys(To))St("menuModes").append(A(k,!0));function $(){let k={four:i.four,single:!i.four,section:i.section,grid:i.grid,isolate:i.isolated,projection:i.ortho,pan:i.tool==="pan",orbit:i.tool==="orbit",pointer:i.tool==="pointer"};for(let O of document.querySelectorAll("[data-tool]")){let Z=O.dataset.tool,ee=Z in To?Z===i.mode:lh.includes(Z)?Z===i.view:k[Z];ee!==void 0&&O.setAttribute("aria-pressed",!!ee),["isolate","zoomSelected","hide","clear"].includes(Z)&&(O.disabled=!i.selected),Z==="snippet"&&(O.disabled=St("openSnippet").disabled)}St("fourView").setAttribute("aria-pressed",!!i.four),St("singleView").setAttribute("aria-pressed",!i.four),St("modeIcon").querySelector("use").setAttribute("href","#icon-"+i.mode);for(let O of["sectionToggle","grid","isolate"])St(O).setAttribute("aria-pressed",St(O).classList.contains("active"))}E("standard");let re=St("splitter"),ae=k=>{let O=Math.min(Math.max(210,k),Math.floor(innerWidth*.5));St("sidebar").style.setProperty("--dock-width",O+"px"),re.setAttribute("aria-valuenow",O)};return re.onpointerdown=k=>re.setPointerCapture(k.pointerId),re.onpointermove=k=>{re.hasPointerCapture(k.pointerId)&&ae(innerWidth-k.clientX)},re.onkeydown=k=>{["ArrowLeft","ArrowRight"].includes(k.key)&&(ae(St("sidebar").offsetWidth+(k.key==="ArrowLeft"?10:-10)),k.preventDefault())},re.ondblclick=()=>St("sidebar").style.removeProperty("--dock-width"),{sync:$,log:T}}function hh(){let i=St("sunDial"),e=i.getContext("2d"),t=getComputedStyle(i).color,n=St("azimuth").valueAsNumber*Math.PI/180;e.setTransform(2,0,0,2,188,188),e.clearRect(-94,-94,188,188),e.strokeStyle=t,e.fillStyle=t,e.font="12px Segoe UI",e.textAlign="center",e.textBaseline="middle";for(let[s,r,a]of[["N",0,-84],["S",0,84],["E",84,0],["W",-84,0]])e.fillText(s,r,a);e.save();for(let s=0;s<72;s++)e.globalAlpha=s%9===0?.9:.42,e.beginPath(),e.moveTo(0,-72),e.lineTo(0,s%9===0?-61:-68),e.stroke(),e.rotate(Math.PI/36);e.restore(),e.beginPath(),e.arc(0,0,58,0,Math.PI*2),e.strokeStyle="#8995a5",e.stroke(),e.save(),e.rotate(n),e.strokeStyle="#e78a15",e.lineWidth=2,e.beginPath(),e.moveTo(0,0),e.lineTo(0,-58),e.stroke(),e.fillStyle="#ffcf37",e.beginPath(),e.arc(0,-58,8,0,2*Math.PI),e.fill(),e.stroke(),e.restore(),e.beginPath(),e.arc(0,0,3,0,Math.PI*2),e.fill()}var iS=[["top",[0,0,1],"X","Y"],["front",[0,-1,0],"X","Z"],["right",[1,0,0],"Y","Z"]],Gm={X:"#a53129",Y:"#216d41",Z:"#205f9a"};function sS(i,e,t,n){let s=Object.keys(Gm).find(r=>r!==e&&r!==t);i.save(),i.scale(n,n),i.translate(20,i.canvas.height/n-19),i.font='bold 11px "Segoe UI", sans-serif',i.textAlign="center",i.textBaseline="middle";for(let[r,a,o]of[[e,1,0],[t,0,-1],[s,0,0]]){i.strokeStyle=i.fillStyle=Gm[r],i.lineWidth=2,i.beginPath(),i.moveTo(0,0),i.lineTo(a*19,o*19),i.stroke();let l=a*26-(r===s?6:0),c=o*26+(r===s?6:0);i.lineWidth=2.5,i.strokeStyle="#e9edeb",i.strokeText(r,l,c),i.fillText(r,l,c)}i.restore()}function Wm({container:i,renderer:e,drawCamera:t,invalidate:n,bounds:s,maximize:r}){let a=[],o=!1;function l([f,g,M,b]){let m=document.createElement("section");m.className="aux-view "+f;let y=document.createElement("canvas");y.setAttribute("aria-label",Me(f));let v=document.createElement("button");v.type="button",v.className="aux-title",v.textContent=Me(f),v.title=yi==="zh-CN"?"\u53CC\u51FB\u6700\u5927\u5316\u89C6\u56FE":"Double-click to maximize viewport",v.ondblclick=()=>r(f,T,A.target),v.onclick=E=>{E.detail||r(f,T,A.target)},m.append(y,v),i.append(m);let S=new U(...g),T=new Qn(-1,1,1,-1,.001,200);T.up.set(0,b==="Y"?1:0,b==="Z"?1:0),T.position.copy(S).multiplyScalar(20);let A=new oa(T,y);A.enableRotate=!1,A.mouseButtons.LEFT=A.mouseButtons.RIGHT=An.PAN,A.touches.ONE=zn.PAN,A.zoomToCursor=!0,A.minZoom=.02,A.maxZoom=2e3;let P={section:m,canvas:y,ctx:y.getContext("2d"),camera:T,controls:A,direction:S,horizontal:M,vertical:b,dirty:!0,fit:!0,width:10,height:10};return A.addEventListener("change",()=>{P.dirty||(P.dirty=!0,n())}),P}function c(f){if(!(o||!!a.length===f)){if(f)for(let g of iS)a.push(l(g));else{for(let g of a)g.controls.dispose(),g.canvas.width=g.canvas.height=0,g.section.remove();a.length=0}n()}}function h(){if(a.length){for(let f of a)f.dirty=!0;n()}}function u(){for(let f of a)f.fit=!0;h()}function d(){let f=e.domElement;if(!a.length||!f.width||!f.height)return;let g=f.width/f.height,M;for(let b of a){let{section:m,canvas:y,camera:v,controls:S,horizontal:T,vertical:A,ctx:P}=b;if(!(!b.dirty&&y.width===f.width&&y.height===f.height)&&!(!m.clientWidth||!m.clientHeight)){if(b.fit&&(M??(M=s()),!M.isEmpty())){let E=M.getSize(new U);b.width=E[T.toLowerCase()],b.height=E[A.toLowerCase()],M.getCenter(S.target),v.position.copy(S.target).addScaledVector(b.direction,10+E.length()),v.far=Math.max(200,20+3*E.length()),v.zoom=1,S.update(),b.fit=!1}v.top=Math.max(.01,b.height/2,b.width/(2*g))*1.09,v.bottom=-v.top,v.right=v.top*g,v.left=-v.right,v.updateProjectionMatrix(),t(v),y.width!==f.width&&(y.width=f.width),y.height!==f.height&&(y.height=f.height),P.globalCompositeOperation="copy",P.drawImage(f,0,0),P.globalCompositeOperation="source-over",sS(P,T,A,e.getPixelRatio()),b.dirty=!1}}}return{setEnabled:c,dirty:h,fit:u,render:d,dispose(){c(!1),o=!0}}}var uh=class{constructor(){this.size=new ke,this.target=new hn(1,1,{colorSpace:Nt,depthTexture:new Zn(1,1,Dn)}),this.material=new pn({depthTest:!1,depthWrite:!1,uniforms:{colors:{value:this.target.texture},depths:{value:this.target.depthTexture},texel:{value:new ke},radius:{value:1},projection:{value:new ke},supersample:{value:!1}},vertexShader:`varying vec2 vUv;
        void main() { vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`,fragmentShader:`varying vec2 vUv;
        uniform sampler2D colors, depths;
        uniform vec2 texel, projection;
        uniform float radius;
        uniform bool supersample;
        float depthAt(vec2 p) { return texture2D(depths, p).r; }
        float outline(vec2 p) {
          float z = depthAt(p);
          if (z >= 1.) return 0.;
          vec2 d = texel * radius;
          vec2 bend = vec2(
            (depthAt(p + vec2(d.x,0.)) - z) + (depthAt(p - vec2(d.x,0.)) - z),
            (depthAt(p + vec2(0.,d.y)) - z) + (depthAt(p - vec2(0.,d.y)) - z));
          // Normalize the change to the width of a pixel at this depth.
          // A small floor suppresses noise from the 24-bit depth buffer.
          bend /= max(3.e-7, radius * (projection.x - projection.y * z));
          float fold = smoothstep(.42, 1.95, max(abs(bend.x),abs(bend.y)));
          float profile = smoothstep(2., 6., max(bend.x,bend.y));
          return .37 * fold + .52 * profile;
        }
        void main() {
          vec4 base = texture2D(colors, vUv);
          if (base.a == 0.) { gl_FragColor = vec4(0.); return; }
          float edge;
          if (supersample) {
            vec2 d = .5 * texel;
            edge = .25 * (outline(vUv-d) + outline(vUv+d)
              + outline(vUv+vec2(d.x,-d.y)) + outline(vUv+vec2(-d.x,d.y)));
          } else edge = outline(vUv);
          // Offscreen colors are linear and premultiplied. Apply the same
          // output transform as Rendered, then soften color and add graphite.
          gl_FragColor = vec4(base.rgb / base.a, base.a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
          vec3 c = gl_FragColor.rgb;
          float gray = dot(c, vec3(.2126,.7152,.0722));
          c = mix(mix(c, vec3(gray), .29), vec3(.98,.97,.94), .11);
          // Retain partial-pixel outlines at the sky boundary. Shadow-only
          // pixels have a small alpha and should not acquire a dark fringe.
          float ink = min(.9, edge / base.a) * smoothstep(.16,.42,base.a);
          c = mix(c, vec3(.08,.09,.10), ink);
          gl_FragColor = vec4(c * base.a, base.a);
        }`}),this.quad=new vt(new mi(2,2),this.material),this.quad.frustumCulled=!1,this.camera=new rs}render(e,t,n,s=1){let{x:r,y:a}=e.getDrawingBufferSize(this.size),o=e.getPixelRatio(),l=o<1.5&&r*a<=2097152&&2*Math.max(r,a)<=e.capabilities.maxTextureSize?2:1;this.target.setSize(r*l,a*l);let c=this.material.uniforms;c.texel.value.set(1/(l*r),1/(l*a)),c.radius.value=Math.max(1,Math.round(.68*s*o*l)),c.supersample.value=l===2;let h=2/(l*a*Math.abs(n.projectionMatrix.elements[5])),u=n.far-n.near;n.isOrthographicCamera?c.projection.value.set(h/u,0):c.projection.value.set(h*n.far/u,h);let d=e.getRenderTarget();e.setRenderTarget(this.target);try{e.render(t,n)}finally{e.setRenderTarget(d)}e.render(this.quad,this.camera)}dispose(){this.target.dispose(),this.quad.geometry.dispose(),this.material.dispose()}};function jm(i){let e=[],t={x:[],y:[],z:[]},n=["x","y","z"];for(let c of i){let h=c.object,u=h.geometry;u.boundingBox||u.computeBoundingBox();let d=u.boundingBox.clone().applyMatrix4(h.matrixWorld);if(d.isEmpty()||!Number.isFinite(d.min.lengthSq()+d.max.lengthSq()))continue;let f=d.getCenter(new U),g=d.getSize(new U).multiplyScalar(.5);if(e.push({object:h,center:f,half:g}),!!h.isMesh){for(let M of n)if(g[M]<1e-10){let b=g.x*g.y+g.x*g.z+g.y*g.z;b>0&&t[M].push({record:c,area:b,box:d,center:f,z:f[M]});break}}}for(let c of n){let h=t[c].sort((u,d)=>u.z-d.z);for(let u=0;u<h.length;){let d=u+1,f=h[u];for(;d<h.length&&h[d].z-h[u].z<=8e-6;)h[d].area>f.area&&(f=h[d]),d++;for(;u<d;u++){let g=h[u];if(g===f||!n.every(b=>b===c||f.box.min[b]<=g.box.min[b]&&f.box.max[b]>=g.box.max[b]))continue;let M=Math.sign(g.z-f.z);g.record.sheet={axis:c,side:M,level:f.z,id:[c,M,f.z].join("/")}}}}let s=new U,r=new U,a=new U,o=new U,l=new U;return c=>{if(!e.length)return;c.getWorldDirection(s);let h=c.isPerspectiveCamera,u=c.matrixWorld.elements,d=c.projectionMatrix.elements;for(let y=0;y<3;y++){let v=n[y];l[v]=Math.abs(s[v]),o[v]=s[v]+u[y]*d[8]/d[0]+u[y+4]*d[9]/d[5],a[v]=Math.abs(u[y]/d[0])+Math.abs(u[y+4]/d[5])}let f=1/0,g=0;for(let{object:y,center:v,half:S}of e){if(!y.visible)continue;r.subVectors(v,c.position);let T=s.dot(r),A=l.dot(S);if(T+A<=0)continue;let P=T-A;if(h){for(let E=0;E<3;E++){let I=n[E],N=Math.abs(r[I])-S[I];if(N<=0)continue;let B=a[I]+Math.sign(r[I])*o[I];if(B>0)P=Math.max(P,N/B);else{P=1/0;break}}if(P>T+A+1e-6)continue}f=Math.min(f,P),g=Math.max(g,T+A)}if(!Number.isFinite(f)||!g)return;let M=Math.max(.01,g-f),b=h?Math.max(1e-6,Math.min(1e-4,g*1e-5),f*.9):Math.max(0,f-.03*M),m=g+Math.max(.04,M*(h?.2:.03));!(m>b)||c.near===b&&c.far===m||(c.near=b,c.far=m,c.updateProjectionMatrix())}}var Zd,oe=i=>document.getElementById(i),ga=i=>window.chrome?.webview?.postMessage(i),G={four:!1,tool:"pointer",classic:!1,records:[],layers:[],selected:null,mode:"original",tab:"layers",isolated:!1,section:!1,sectionAxis:"X",scale:1,unit:"",loading:!1,loaded:!1,warnings:[],filename:"",bytes:0,disposed:!1,grid:!0,penWeight:1,savedViewIndex:-1,ortho:!1,view:"iso"},No=[],Uo,Bo,ki,Nn,Vd=new U(0,0,1);function ar(){ki?.dirty(),ps()}function fa(i){i&&!G.loaded||(G.four=i,oe("panes").classList.toggle("four",i),ki.setEnabled(i),i&&!["iso","saved"].includes(G.view)&&pa("iso"),Nn?.sync(),ma())}var Ui,sr=new U(-8,-10,16),gt,yn,ve,lt,un,ri,rr,Ps,si,ii,Gd,Wd,Od=!1,ds=0,jd=null,Ao=null,fh,Un=oe("viewport"),ba=new so;ba.params.Line.threshold=.035;ba.params.Points.threshold=.05;var gh=new ke,Io=new wn(new U(1,0,0),0),qd=new Set;function Ro(i,e,t){let n=oe("loading");n.title=i,oe("loadingDetail").textContent=i+" \xB7 "+e,n.classList.toggle("transferring",t!==void 0),t!==void 0&&n.style.setProperty("--received",100*t+"%")}function Xd(i){return typeof i=="string"?i:i?.error?.message||i?.message||Me("parseError")}function Zm(i){document.body.classList.toggle("immersive",i),ki?.dirty(),lt&&Do(),si&&(si.visible=!i&&G.grid),ii&&(ii.visible=!i&&Is(G.selected.object)),oe(i?"exitImmersive":"enterImmersive").focus(),ma()}function Lo(i){i&&!G.loaded||(window.chrome?.webview?ga({type:i?"enterImmersive":"exitImmersive"}):i?document.documentElement.requestFullscreen().catch(console.warn):document.fullscreenElement&&document.exitFullscreen().catch(console.warn))}function bh(i){document.body.classList.contains("immersive")&&Lo(!1),oe("enterImmersive").disabled=!0,oe("openSnippet").disabled=!0,oe("loading").hidden=!0,oe("error").hidden=!1,oe("errorDetail").textContent=Xd(i),G.loading=!1,G.loaded=!1,oe("status").textContent=Me("previewFailed"),ga({type:"error",message:Xd(i)})}function Kd(i,e=[]){let t=new Map;for(let s of e){let r=typeof s=="string"?s:[s?.type,s?.message].filter(Boolean).join(" \u2014 ");r&&t.set(r,(t.get(r)||0)+1)}let n=oe("decoderMessages");n.replaceChildren();for(let[s,r]of t){let a=document.createElement("li");a.textContent=r===1?s:s+" (\xD7"+Pn(r)+")",n.append(a)}oe("decoderDetails").open=!1,oe("decoderDetails").hidden=t.size===0,G.warnings=[...new Set(i.filter(Boolean))],oe("warnings").hidden=G.warnings.length===0&&t.size===0,oe("warningText").textContent=G.warnings.join("  \xB7  ")}function $d(i=ve){Zd?.(i),G.mode==="pen"?(Uo??(Uo=new ih),Uo.render(gt,yn,i,G.penWeight)):G.mode==="concept"?(Bo??(Bo=new uh),Bo.render(gt,yn,i)):gt.render(yn,i)}function ps(){Od||G.disposed||!gt||(Od=!0,requestAnimationFrame(()=>{Od=!1,!G.disposed&&(lt.update(),G.four&&G.loaded&&!document.body.classList.contains("immersive")&&ki.render(),$d(),dS())}))}function $m(){let i=Math.max(1,Un.clientWidth)/Math.max(1,Un.clientHeight),e=G.ortho?new Qn(-6*i,6*i,6,-6,.01,2e4):new Kt(38,i,.01,2e4);return e.up.set(0,0,1),e}function rS(){yt.DEFAULT_UP.set(0,0,1),gt=new Jc({antialias:!0,alpha:!0,powerPreference:"high-performance"}),gt.setPixelRatio(Math.min(window.devicePixelRatio,2)),Yt&&(gt.domElement.addEventListener("wheel",s=>{!document.hasFocus()&&!document.fullscreenElement&&s.stopImmediatePropagation()},{capture:!0,passive:!0}),gt.domElement.addEventListener("pointerdown",()=>gt.domElement.focus({preventScroll:!0}))),gt.outputColorSpace=Nt,gt.toneMapping=Yr,gt.toneMappingExposure=1,gt.shadowMap.enabled=!0,gt.shadowMap.type=Ks,gt.localClippingEnabled=!0,Un.insertBefore(gt.domElement,Un.firstChild),gt.domElement.tabIndex=-1,yn=new $i,ve=$m(),ve.position.set(13,-17,12),cS(gt.domElement),ng();let i=new sa(gt),e=new eh;yn.environment=i.fromScene(e,.04).texture,e.dispose(),i.dispose(),yn.environmentIntensity=.28,yn.add(new eo(16777215,11515066,.66)),Ui=new Pi(16777215,1.6),Ui.position.copy(sr),Ui.castShadow=!0,Ui.shadow.mapSize.set(2048,2048),Object.assign(Ui.shadow.camera,{left:-10,right:10,top:10,bottom:-10,near:.1,far:80}),Ui.shadow.normalBias=.025,Ui.shadow.bias=-2e-4,yn.add(Ui);let t=new Pi(16777215,.33);t.position.set(10,6,8),yn.add(t),ri=new Xn,yn.add(ri),Ps=new vt(new mi(2e3,2e3),new Ka({opacity:.16})),Ps.receiveShadow=!0,yn.add(Ps),si=new ro(20,20,7899287,6452357),si.rotation.x=Math.PI/2,si.material.transparent=!0,si.material.opacity=.19,si.material.depthWrite=!1,yn.add(si),ki=Wm({container:oe("panes"),renderer:gt,drawCamera:$d,invalidate:ps,bounds:fs,maximize(s,r,a){fa(!1),yh(!0,r.up),ve.copy(r),lt.target.copy(a),G.view=s,lt.update(),Vo(),ma()}}),Wd=new ResizeObserver(ma),Wd.observe(Un),gt.domElement.addEventListener("webglcontextlost",s=>{s.preventDefault(),bh(Me("contextLost"))});let n=null;gt.domElement.addEventListener("pointerdown",s=>{n={x:s.clientX,y:s.clientY,button:s.button}}),gt.domElement.addEventListener("pointerup",s=>{if(document.body.classList.contains("immersive")||!n||n.button!==0||Math.hypot(s.clientX-n.x,s.clientY-n.y)>5||G.tool!=="pointer")return;let r=Yd(s);xa(r?G.records.find(a=>a.object===r.object):null)}),gt.domElement.addEventListener("pointermove",aS),gt.domElement.addEventListener("pointerleave",()=>oe("coords").textContent=""),gt.domElement.addEventListener("dblclick",s=>{let r=Yd(s);r&&zo(new Gt().setFromObject(r.object))}),ma()}var kd=new wn,dh=new U;function aS(i){if(!G.loaded||document.body.classList.contains("immersive"))return;let e=gt.domElement.getBoundingClientRect();gh.set(2*(i.clientX-e.left)/e.width-1,1-2*(i.clientY-e.top)/e.height),ba.setFromCamera(gh,ve);let t=["front","back"].includes(G.view)?"y":["right","left"].includes(G.view)?"x":"z";kd.normal.set(0,0,0)[t]=1,kd.constant=-ri.position[t];let n=ba.ray.intersectPlane(kd,dh);n&&dh.sub(ri.position).divideScalar(G.scale),oe("coords").textContent=n?["x","y","z"].map(s=>s+" "+Pn(Math.abs(dh[s])<1e-7?0:dh[s])).join("    "):""}function ma(){if(!gt)return;let i=Math.max(1,Un.clientWidth),e=Math.max(1,Un.clientHeight);if(gt.setSize(i,e),ve.view?.enabled&&(ve.view.fullWidth=ve.view.width=i/e),ve.isPerspectiveCamera)ve.aspect=i/e;else{let t=ve.top-ve.bottom;ve.left=-t*i/e/2,ve.right=-ve.left}ve.updateProjectionMatrix(),ps()}function Is(i){for(let e=i;e;e=e.parent)if(!e.visible)return!1;return!0}function fs(i=!0){let e=new Gt,t=new Gt;for(let n of G.records)i&&!Is(n.object)||(n.object.geometry.boundingBox||n.object.geometry.computeBoundingBox(),n.object.geometry.boundingBox&&e.union(t.copy(n.object.geometry.boundingBox).applyMatrix4(n.object.matrixWorld)));return e}function zo(i,e){if(!i||i.isEmpty())return;ve.clearViewOffset();let t=i.getCenter(new U),n=i.getSize(new U),s=Math.max(n.length()/2,.01),r={iso:[1,-1.3,.9],front:[0,-1,1e-4],right:[1,0,1e-4],top:[0,-1e-4,1],left:[-1,0,0],back:[0,1,0],bottom:[0,1e-4,-1]},a=e?new U(...r[e]).normalize():ve.position.clone().sub(lt.target).normalize(),o=Math.max(1,Un.clientWidth)/Math.max(1,Un.clientHeight),l=new U().crossVectors(ve.up,a).normalize(),c=new U().crossVectors(a,l),h=new U,u=Math.tan(Rn.degToRad((ve.fov||38)/2)),d=.01,f=.01;for(let g of[i.min.x,i.max.x])for(let M of[i.min.y,i.max.y])for(let b of[i.min.z,i.max.z]){h.set(g,M,b).sub(t);let m=Math.max(Math.abs(h.dot(c)),Math.abs(h.dot(l))/o);f=Math.max(f,m),d=Math.max(d,h.dot(a)+m/u)}ve.isPerspectiveCamera?(d*=1.09,ve.position.copy(t).addScaledVector(a,d),ve.near=Math.max(1e-5,d/2e3),ve.far=Math.max(200,d*100)):(ve.zoom=1,ve.top=f*1.09,ve.bottom=-ve.top,ve.right=ve.top*o,ve.left=-ve.right,ve.position.copy(t).addScaledVector(a,s*4+10),ve.near=1e-5,ve.far=Math.max(200,s*100)),lt.target.copy(t),ve.lookAt(t),ve.updateProjectionMatrix(),lt.update(),ps()}function Ho(i){un&&(un.updateWorldMatrix(!0,!0),zo(fs(),i))}function Yd(i){if(!G.loaded||!gt)return null;let e=gt.domElement.getBoundingClientRect();return gh.set((i.clientX-e.left)/e.width*2-1,-(i.clientY-e.top)/e.height*2+1),ba.setFromCamera(gh,ve),ba.intersectObjects(G.records.filter(t=>!ph(t)&&Is(t.object)).map(t=>t.object),!1).find(t=>!G.section||Io.distanceToPoint(t.point)>=0)||null}function ph(i){if(i.locked)return!0;for(let e=G.layers[i.layerIndex],t=0;e&&t++<=G.layers.length;e=lr.get(e.parentLayerId))if(e.locked)return!0;return!1}function Qd(i){let e=G.layers[i],t=new Set;for(;e&&!t.has(e.id);){if(!e.on)return!1;t.add(e.id),e=lr.get(e.parentLayerId)}return!0}function Qm(){let i=oe("liveBounds");if(!i)return;let e=fs();i.textContent=Me("bounds",e.isEmpty()?Me("noVisible"):ef(e.getSize(new U).divideScalar(G.scale)))}function or(){let i=new Map;for(let e of G.records)i.has(e.layerIndex)||i.set(e.layerIndex,Qd(e.layerIndex)),e.object.visible=e.on&&i.get(e.layerIndex)&&(!G.isolated||e===G.selected);Qm(),Nn?.sync(),ii&&G.selected&&(ii.visible=!document.body.classList.contains("immersive")&&Is(G.selected.object)),Fn(),ar()}function oS(){G.layers.forEach(i=>i.on=i.initial),G.records.forEach(i=>i.on=i.initial),G.isolated=!1,oe("isolate").classList.remove("active"),or()}function qm(){G.layers.forEach(i=>i.on=!0),G.records.forEach(i=>i.on=!0),G.isolated=!1,oe("isolate").classList.remove("active"),or(),Ho(),ki.fit()}function xa(i){if(G.selected=i,ii&&(yn.remove(ii),ii.geometry.dispose(),ii.material.dispose(),ii=null),oe("selection").hidden=!i,oe("isolate").disabled=!i,i){let e=new Gt().setFromObject(i.object);ii=new ao(e,16776960),yn.add(ii),ii.visible=Is(i.object);let t=e.getSize(new U).divideScalar(G.scale);oe("selection").textContent=Me("selection",i.name,i.type,ef(t))}if(Nn?.sync(),cr(),ki?.dirty(),G.isolated){i||(G.isolated=!1,oe("isolate").classList.remove("active")),or();return}Fn(),ps()}function Oo(i){return Array.isArray(i)?i:[i]}function lS(i){let e=new Map;i.map((n,s)=>{let r=n.object.userData.attributes?.id||`${n.type}:${n.name}:${s}`,a=e.get(r)||0;return e.set(r,a+1),{record:n,key:`${r}:${a}`}}).sort((n,s)=>n.key<s.key?-1:n.key>s.key?1:0).forEach(({record:n},s)=>{let r=(.57+s*.618033988749895)%1,a=[.53,.61,.47][Math.floor(s/12)%3];n.autoColor=new Ie().setHSL(r,.62,a,Nt)})}function Co(i){i!=="concept"&&(Bo?.dispose(),Bo=null),i!=="pen"&&(Uo?.dispose(),Uo=null),G.mode=i,oe("panes").dataset.mode=i,oe("displayMode").value=i,Un.dataset.mode=i,oe("penOptions").hidden=i!=="pen",oe("unlitSun").hidden=!["pen","flat","wire"].includes(i);let e=i==="original"||i==="concept",t=e?"original":i;gt.toneMapping=e?co:Yr,gt.toneMappingExposure=e?1.45:1,yn.environmentIntensity=e?.48:.28,Ps.visible=!["flat","ghosted","pen"].includes(i);for(let n of G.records){if(!n.modes[t]){let s=Oo(n.originalMaterial).map(r=>{let a=Lm(n,r,t);if(n.sheet&&!a.transparent&&!a.wireframe){a===r&&(a=r.clone());let{axis:o,side:l,level:c}=n.sheet;a.polygonOffset=!0,a.onBeforeRender=(h,u,d)=>{let f=l&&l*(d.position[o]-c)<0?1:-1;a.polygonOffsetFactor=f*.025,a.polygonOffsetUnits=f*32}}return a!==r&&qd.add(a),a});n.modes[t]=Array.isArray(n.originalMaterial)?s:s[0]}n.object.material=n.modes[t],n.object.receiveShadow=n.object.isMesh&&(i==="arctic"||e&&n.object.userData.attributes?.receivesShadows!==!1),Oo(n.object.material).forEach(s=>{s.clippingPlanes=G.section?[Io]:[]})}Nn?.sync(),cr(),Fn(),ar()}function xh(){let i=oe("sectionAxis").value;Io.normal.set(i==="X"?1:0,i==="Y"?1:0,i==="Z"?1:0);let e=fs(!1);if(!e.isEmpty()){let t=e.min[i.toLowerCase()],n=e.max[i.toLowerCase()],s=(Number(oe("sectionSlider").value)+100)/200;Io.constant=-(t+(n-t)*s)}for(let t of G.records)Oo(t.object.material).forEach(n=>{n&&(n.clippingPlanes=G.section?[Io]:[],n.needsUpdate=!0)});oe("sectionPanel").hidden=!G.section,oe("sectionToggle").classList.toggle("active",G.section),Nn?.sync(),ar()}function Xm(){G.section=!G.section,xh()}function eg(i){if(G.ortho===i)return;let e=lt.target.clone(),t=ve.position.clone().sub(e),n=Rn.degToRad(ve.fov||38)/2,s=G.ortho?(ve.top-ve.bottom)/(2*ve.zoom):t.length()*Math.tan(n),{near:r,far:a}=ve;yh(i,ve.up),ve.near=r,ve.far=a,i?(ve.top=s,ve.bottom=-s,ve.right=s*Un.clientWidth/Math.max(1,Un.clientHeight),ve.left=-ve.right):t.setLength(s/Math.tan(Rn.degToRad(ve.fov)/2)),ve.position.copy(e).add(t),ve.updateProjectionMatrix(),lt.target.copy(e),lt.update()}function cS(i){let e=null;i.addEventListener("pointerdown",t=>{if(!lt.enableRotate||!t.isPrimary||t.pointerType==="touch")return;let n=t.button===2&&t.ctrlKey&&t.shiftKey,s=t.button===2?lt.mouseButtons.RIGHT:t.button===0?lt.mouseButtons.LEFT:null;if(!n&&(s!==An.ROTATE||t.shiftKey||t.ctrlKey||t.metaKey))return;t.stopImmediatePropagation(),i.focus({preventScroll:!0}),i.setPointerCapture(t.pointerId);let r=ve.position.clone().sub(lt.target),a=n&&Yd(t)?.point||lt.target.clone(),o=r.length();if(!o)return;let l=new U(1,0,0).applyQuaternion(ve.quaternion),c=Math.hypot(r.x,r.y)<o*1e-5?Math.atan2(l.y,l.x):Math.atan2(r.x,-r.y);e={id:t.pointerId,camera:ve,x:t.clientX,y:t.clientY,pivot:a,azimuth:c,elevation:Math.atan2(r.z,Math.hypot(r.x,r.y)),distance:o,start:ve.position.clone().sub(a),inverse:ve.quaternion.clone().invert(),speed:Math.PI/Math.max(1,i.clientHeight)},tg()},!0),i.addEventListener("pointermove",t=>{t.pointerType==="touch"&&t.isPrimary&&lt.touches.ONE===zn.ROTATE&&ve.up.copy(Vd);let n=e;if(!n||n.id!==t.pointerId||ve!==n.camera||!lt.enableRotate)return;let s=n.azimuth-(t.clientX-n.x)*n.speed,r=Math.PI/2-1e-4,a=Rn.clamp(n.elevation+(t.clientY-n.y)*n.speed,-r,r),o=new $t().setFromEuler(new Kn(Math.PI/2-a,0,s,"ZXY"));ve.up.copy(Vd),ve.position.copy(n.start).applyQuaternion(n.inverse).applyQuaternion(o).add(n.pivot),lt.target.set(0,0,-n.distance).applyQuaternion(o).add(ve.position),lt.update(),ps()},!0),i.addEventListener("wheel",t=>{e&&e.camera===ve&&(t.preventDefault(),t.stopImmediatePropagation())},{capture:!0,passive:!1});for(let t of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(t,n=>{e?.id===n.pointerId&&(e=null)},!0)}function tg(){G.view==="saved"&&(ve.near=Math.min(ve.near,Math.max(1e-5,lt.target.distanceTo(ve.position)/5e3)),ve.updateProjectionMatrix())}function ng(){lt=new oa(ve,gt.domElement),lt.zoomToCursor=!0,lt.minDistance=.02,lt.maxDistance=1e4,lt.addEventListener("change",ps),lt.addEventListener("start",tg)}function yh(i,e){lt.dispose(),G.ortho=i,ve=$m(),ng(),ve.up.copy(e).normalize()}function vh(i){let e=No[i],t=e.frustum,n=G.scale,s=new U(...e.direction).normalize();yh(e.parallel,new U(...e.up)),ve.position.fromArray(e.location).multiplyScalar(n).add(ri.position);let r=new U;e.target?.every(c=>Number.isFinite(c)&&Math.abs(c)<1e30)&&r.fromArray(e.target).multiplyScalar(n).add(ri.position);let a=r.sub(ve.position).dot(s);lt.target.copy(ve.position).addScaledVector(s,a>0?a:n*(t.near+t.far)/2);let o=Un.clientWidth/Math.max(1,Un.clientHeight),l=Math.max(t.top-t.bottom,(t.right-t.left)/o);ve.near=n*t.near,ve.far=n*t.far,e.parallel?(ve.top=l*n/2,ve.bottom=-ve.top,ve.right=ve.top*o,ve.left=-ve.right):ve.fov=Rn.radToDeg(2*Math.atan(l/(2*t.near))),ve.setViewOffset(o,1,(t.right+t.left)/(2*l),-(t.top+t.bottom)/(2*l),o,1),lt.maxDistance=Math.max(lt.maxDistance,lt.target.distanceTo(ve.position)*2),lt.update(),G.savedViewIndex=i,G.view="saved",Vo()}function hS(i){let e=(un.userData.views||[]).filter(ad),t=(un.userData.namedViews||[]).filter(ad);No=e.concat(t);let n=oe("savedViews");n.replaceChildren(),G.savedViewIndex=-1;for(let[r,a,o]of[[t,e.length,"namedViews"],[e,0,"viewports"]]){if(!r.length)continue;let l=document.createElement("h3");l.textContent=Me(o),n.append(l),r.forEach((c,h)=>{let u=document.createElement("button");u.dataset.savedView=a+h,u.title=u.textContent=c.name||Me("savedViews"),u.prepend(ir("views")),u.onclick=()=>{vh(a+h),Nn.log(u.title)},n.append(u)})}if(!No.length)return n.textContent=Me("noViews"),!1;let s=e.findIndex(r=>r.id===i);return vh(s<0?0:s),!0}function Vo(){let i=G.view==="saved",e=i?No[G.savedViewIndex].name||Me("savedViews"):Me(G.view==="iso"?G.ortho?"parallel":"perspective":G.view);oe("viewTitle").textContent=e,Nn&&cr();for(let t of oe("savedViews").querySelectorAll("button"))t.setAttribute("aria-pressed",i&&Number(t.dataset.savedView)===G.savedViewIndex);for(let t of document.querySelectorAll("[data-view]"))t.classList.toggle("active",t.dataset.view===G.view),t.setAttribute("aria-pressed",t.dataset.view===G.view);for(let t of document.querySelectorAll("[data-projection]"))t.setAttribute("aria-pressed",t.dataset.projection==="parallel"===G.ortho);document.querySelector('.view-tabs [data-view="iso"]').textContent=G.view==="iso"?e:Me("perspective"),Do(),Nn?.sync(),ps()}function Do(){let i=G.view==="saved"||G.view==="iso";lt.enableRotate=i;let t=document.body.classList.contains("immersive")?"orbit":G.tool;lt.mouseButtons.LEFT=t==="pan"||!i?An.PAN:t==="orbit"||G.classic?An.ROTATE:null,lt.mouseButtons.RIGHT=i&&!G.classic?An.ROTATE:An.PAN,lt.touches.ONE=i&&t!=="pan"?zn.ROTATE:zn.PAN,gt.domElement.style.cursor=t==="pan"?"grab":t==="orbit"?"move":"default",oe("mouseStyle").textContent=G.classic?Me("classic"):"Rhino"}function pa(i){G.four&&i!=="iso"&&fa(!1),!["iso"].includes(i)&&G.tool==="orbit"&&(G.tool="pointer"),(G.view==="saved"||!ve.up.equals(Vd))&&yh(i!=="iso",new U(0,0,1)),G.view=i,eg(i!=="iso"),Ho(i),Vo()}function zd(){eg(!G.ortho),(!G.ortho||G.view==="saved")&&(G.view="iso"),Vo()}var uS=[["X",new U(1,0,0),"#a53129"],["Y",new U(0,1,0),"#216d41"],["Z",new U(0,0,1),"#205f9a"]],Km=new $t,Hd=new U;function dS(){let i=oe("axes").getContext("2d");i.setTransform(2,0,0,2,0,0),i.clearRect(0,0,72,72),Km.copy(ve.quaternion).invert(),i.font="bold 11px Segoe UI",i.textAlign="center",i.textBaseline="middle";for(let[e,t,n]of uS){Hd.copy(t).applyQuaternion(Km);let s=Hd.x,r=-Hd.y;i.beginPath(),i.moveTo(34,36),i.lineTo(34+22*s,36+22*r),i.lineWidth=2,i.strokeStyle=n,i.stroke(),i.lineWidth=2.5,i.strokeStyle="#e9edeb",i.strokeText(e,34+29*s,36+29*r),i.fillStyle=n,i.fillText(e,34+29*s,36+29*r)}}function ef(i){return`${Pn(i.x)} \xD7 ${Pn(i.y)} \xD7 ${Pn(i.z)}${G.unit?" "+G.unit:Me("modelUnits")}`}function Pn(i){return i.toLocaleString(yi,{maximumFractionDigits:Math.abs(i)<1?3:2})}function fS(i){let e=i?.modelUnitSystem,t={1:"\u03BCm",2:"mm",3:"cm",4:"m",5:"km",8:"in",9:"ft",10:"mi"};if(typeof e=="number")return t[e]||"";if(e&&typeof e.value=="number")return t[e.value]||"";let n=String(e?.name||e||"");return Object.entries({Millimeters:"mm",Centimeters:"cm",Kilometers:"km",Meters:"m",Inches:"in",Feet:"ft",Microns:"\u03BCm"}).find(([s])=>n.includes(s))?.[1]||""}var lr=new Map,Go=new Set,Oi=new Set,ko=null;function cr(){let i=oe("propertiesPanel"),e=G.selected;i.replaceChildren();let t=(r,a)=>{let o=document.createElement("div"),l=document.createElement("span"),c=document.createElement("span");l.textContent=Me(r),c.textContent=a,o.append(l,c),i.append(o)},n=e?G.layers[e.layerIndex]:ko,s=oe("currentLayer");if(s.textContent=n?.name||"",s.title=s.textContent,n?.color&&s.style.setProperty("--swatch","rgb("+[n.color.r,n.color.g,n.color.b].join(",")+")"),e){t("nameHeading",e.name),t("typeHeading",e.type),t("layer",n?.name||"\u2014"),e.color&&t("colorHeading",[e.color.r,e.color.g,e.color.b].join(", "));let r=new Gt().setFromObject(e.object);t("objectBounds",ef(r.getSize(new U).divideScalar(G.scale)))}else{let r=document.createElement("p");r.textContent=Me("noSelection"),i.append(r)}t("views",oe("viewTitle").textContent),t("projectionLabel",Me(G.ortho?"parallel":"perspective")),t("displayMode",oe("displayMode").selectedOptions[0].textContent)}function Jd(i,e){let t=lr.get(i.parentLayerId);for(let n=0;t&&n<G.layers.length;n++,t=lr.get(t.parentLayerId))if(e(t))return!0;return!1}var Fo=21,Bi=oe("tree").parentElement,vi=[],Ym=-1,Jm=-1,_h=new Map;function Fn(){oe("countHeading").textContent=Me(G.tab==="layers"?"countHeading":"typeHeading");let i=oe("search").value.trim().toLocaleLowerCase(),e=G.tab==="layers"?G.layers:G.records,t=G.tab==="layers",n=oe("onlyOn").getAttribute("aria-pressed")==="true";oe("nameHeading").textContent=Me(t?"layer":"object");for(let s of["expandTree","collapseTree"])oe(s).hidden=!t,oe(s).disabled=!G.layers.some(r=>Go.has(r.id))||!!i;oe("treeSelected").textContent=Me("layerSelected",+!!(t?ko:G.selected)),vi=e.filter(s=>i&&!s.name.toLocaleLowerCase().includes(i)||n&&!(t?Qd(s.index):Is(s.object))?!1:!t||!!i||!Oi.size||!Jd(s,r=>Oi.has(r.id))),oe("tree").style.height=vi.length?vi.length*Fo+"px":"",oe("treeNote").textContent=Me(G.tab==="layers"?"layerCount":"objectCount",Pn(vi.length)),mh(!0)}function mh(i=!1){let e=oe("tree"),t=Math.min(vi.length,Math.floor(Bi.scrollTop/Fo)),n=Math.max(0,t-6),s=Math.min(vi.length,t+Math.ceil(Bi.clientHeight/Fo)+6);if(!i&&n===Ym&&s===Jm)return;Ym=n,Jm=s;let r=e.contains(document.activeElement)?document.activeElement:null,a=r?.closest("[data-index]")?.dataset.index,o=document.createElement("div");o.className="tree-window",o.style.top=n*Fo+"px",e.replaceChildren(o);for(let l=n;l<s;l++){let c=vi[l],h=document.createElement("div");h.className="tree-row",h.setAttribute("role","treeitem"),h.dataset.index=l,h.setAttribute("aria-setsize",vi.length),h.setAttribute("aria-posinset",l+1);let u=G.tab==="layers",d=u?Qd(c.index):Is(c.object);h.classList.toggle("off",!d),h.classList.toggle("selected",u?c===ko:c===G.selected);let f=document.createElement("input");f.type="checkbox",f.checked=c.on,f.setAttribute("aria-label",Me(u?"showLayer":"showObject")+c.name);let g=document.createElement("label");g.className="lamp",g.append(f,ir("showAll")),g.title=c.on&&!d&&!G.isolated?Me("disabledLayer"):Me("onHeading");let M=document.createElement("button");M.className="lock",M.title=Me("lock"),M.setAttribute("aria-label",M.title+" "+c.name);let b=u?Jd(c,A=>A.locked):ph({layerIndex:c.layerIndex});M.disabled=b,M.append(ir(b||c.locked?"locked":"unlocked")),M.setAttribute("aria-pressed",!!c.locked||b),M.onclick=()=>{c.locked=!c.locked,G.selected&&ph(G.selected)?xa(null):Fn()},f.addEventListener("change",()=>{c.on=f.checked,or()});let m=document.createElement("span");m.className="swatch";let y=c.color;m.style.background=G.mode==="color"&&G.tab==="objects"&&c.autoColor?"#"+c.autoColor.getHexString():y?`rgb(${y.r},${y.g},${y.b})`:"#8e9bad";let v=document.createElement("button");v.className="tree-name",v.textContent=c.name,v.title=c.name,v.addEventListener("click",()=>{if(G.tab==="objects")ph(c)?Nn.log(Me("lock")):xa(c);else{ko=c;let A=new Gt;for(let P of G.records){let E=G.layers[P.layerIndex];E&&(E===c||Jd(E,I=>I===c))&&Is(P.object)&&A.union(new Gt().setFromObject(P.object))}cr(),Fn(),zo(A)}});let S=document.createElement("div");if(S.className="name-cell",G.tab==="layers"){let A=0,P=c.parentLayerId,E=new Set;for(;P&&A<8&&!E.has(P);){E.add(P);let I=lr.get(P);if(!I)break;A++,P=I.parentLayerId}if(S.style.paddingLeft=A*10+"px",Go.has(c.id)&&!oe("search").value.trim()){let I=document.createElement("button");I.textContent=Oi.has(c.id)?"\u25B8":"\u25BE",I.className="twist",I.setAttribute("aria-expanded",!Oi.has(c.id)),I.setAttribute("aria-label",c.name),I.onclick=()=>{Oi.has(c.id)?Oi.delete(c.id):Oi.add(c.id),Fn()},S.append(I)}}let T=document.createElement("span");T.className="tree-count",T.textContent=G.tab==="layers"?String(_h.get(c.index)||0):c.type,S.append(v),h.append(S,g,M,m,T),o.append(h),String(l)===a&&(r.tagName==="INPUT"?f:v).focus({preventScroll:!0})}if(!vi.length){let l=document.createElement("p");l.className="tree-empty",l.textContent=G.loaded?Me("noMatches"):Me("treeWaiting"),e.append(l)}}function ig(){Zd=null,oe("metadata").textContent=Me("waiting"),oe("enterImmersive").disabled=!0,oe("openSnippet").disabled=!0,document.body.classList.contains("immersive")&&Lo(!1),xa(null),G.isolated=!1;let i=new Set,e=new Set(qd),t=new Set;un&&un.traverse(n=>{n.geometry&&i.add(n.geometry),n.material&&Oo(n.material).forEach(s=>e.add(s))}),G.records.forEach(n=>Oo(n.originalMaterial).forEach(s=>e.add(s)));for(let n of e){for(let s of Object.values(n||{}))s?.isTexture&&t.add(s);n?.dispose()}t.forEach(n=>n.dispose()),i.forEach(n=>n.dispose()),qd.clear(),un&&ri.remove(un),un=null,G.records=[],G.layers=[],G.selected=null,G.loaded=!1,lr.clear(),Oi.clear(),Go.clear(),ko=null,oe("savedViews").replaceChildren(),oe("coords").textContent="",oe("units").textContent="",oe("search").value="",oe("onlyOn").setAttribute("aria-pressed","false"),cr(),_h.clear(),Bi.scrollTop=0,Fn(),Kd([]),ri.position.set(0,0,0),ri.scale.setScalar(1),rr?.dispose(),rr?.workerSourceURL&&URL.revokeObjectURL(rr.workerSourceURL),rr=null}async function pS(i,e){rr=new nh(new Wr).setLibraryPath("./rhino/").setWorkerLimit(1).setSubdivisionLevel(2),rr.manager.setURLModifier(s=>{let r=new URL(s,location.href);return["data:","blob:"].includes(r.protocol)||r.origin===location.origin?s:"data:,"});let t=rr;t.manager.onLoad=()=>{e===ds&&!G.disposed&&ar()};let n=await new Promise((s,r)=>t.parse(i,s,r));if(e!==ds||G.disposed){t.dispose();return}return n}async function Po(i){let e=++ds;Ao?.abort(),Ao=new AbortController,clearTimeout(fh),ig(),jd=i,G.filename=i.filename||Me("fallbackName"),G.bytes=i.bytes||0,G.loading=!0,oe("loading").hidden=!1,oe("error").hidden=!0,oe("warnings").hidden=!0,document.title=G.filename,oe("status").textContent=Me("reading"),Ro(Me("readFile"),Me("localOnly")),fh=setTimeout(()=>{e===ds&&G.loading&&Ro(Me("stillLoading"),Me("largeModels"))},25e3);let t="model";try{let n;if(i.transport==="host-chunks")n=await Nm(i,{signal:Ao.signal,progress:(y,v)=>Ro(Me("readHost"),Me("transferProgress",Pn(y/1048576),Pn(v/1048576)),y/v)});else{let y=await fetch(i.url,{signal:Ao.signal,cache:"no-store"});if(!y.ok)throw new Error(Me("readFailed",y.status));n=Yt?.nativeModel?await Yt.readModel(y):await y.arrayBuffer()}if(e!==ds)return;let s=new TextDecoder().decode(new Uint8Array(n,0,Math.min(32,n.byteLength))),r=Yt&&!Yt.nativeModel;if(!r&&!s.startsWith("3D Geometry File Format"))throw new Error(Me("badHeader"));let a=Number(s.slice(24).trim()),o=r?null:vm(n,a),l=a>=50?String(a/10):String(a||"");G.bytes=n.byteLength,Ro(Me("parseMeshes"),Me("parseProgress",Pn(n.byteLength/1048576))),t="decoder";let c=r?await Yt.decode(n):await pS(n,e);if(e!==ds||G.disposed)return;un=c,ri.add(un),G.unit=fS(un.userData.settings),G.layers=(un.userData.layers||[]).map((y,v)=>({...y,index:v,name:y.name||Me("layerName",v+1),on:y.visible!==!1,initial:y.visible!==!1}));for(let y of G.layers)y.id&&lr.set(y.id,y),y.parentLayerId&&Go.add(y.parentLayerId);oe("units").textContent=G.unit||Me("modelUnits"),un.traverse(y=>{if(y.isLight){y.visible=!1;return}if(!y.geometry||!(y.isMesh||y.isLine||y.isPoints||y.isSprite))return;let v=y.userData.attributes||{},S=v.mode?.value??v.mode,T=v.visible!==!1&&S!==1&&S!=="ObjectMode_Hidden",A=y.userData.objectType||(y.isMesh?"Mesh":y.isLine?"Curve":"Point"),P={object:y,name:y.name||`${A} ${G.records.length+1}`,type:A,layerIndex:v.layerIndex??0,initial:T,on:T,color:v.drawColor,originalMaterial:y.material,modes:{}};y.castShadow=y.isMesh&&v.castsShadows!==!1,y.receiveShadow=!1,G.records.push(P),_h.set(P.layerIndex,(_h.get(P.layerIndex)||0)+1)}),r?Yt.prepareColors(G.records):(Im(G.records),lS(G.records));let h=un.userData.warnings||[],u=h.some(y=>y?.type==="missing mesh")?[Me("meshWarning")]:[];if(!G.records.length)throw Kd(u,h),new Error(Me("noGeometry"));un.updateWorldMatrix(!0,!0),or();let d=fs();d.isEmpty()&&(d=fs(!1),u.push(Me("allHidden")));let f=d.getSize(new U),g=d.getCenter(new U);G.scale=8/Math.max(f.x,f.y,f.z,1e-6),ri.scale.setScalar(G.scale),ri.position.copy(g).multiplyScalar(-G.scale),un.updateWorldMatrix(!0,!0);let M=fs(!1);Ps.position.z=M.min.z-.015,si.position.z=Ps.position.z+.005;let b=0;G.records.forEach(y=>{y.object.isMesh&&(b+=(y.object.geometry.index?.count||y.object.geometry.attributes.position?.count||0)/3)}),b>15e5&&u.push(Me("denseMesh"));let m=r?"GLB":"3DM "+l;oe("metadata").replaceChildren();for(let y of[Me("summary",Pn(G.records.length),Pn(G.layers.length)),Me("triangles",Pn(Math.round(b))),null,`${Pn(G.bytes/1048576)} MiB \xB7 ${m}`]){let v=document.createElement("div");y===null?v.id="liveBounds":v.textContent=y,oe("metadata").append(v)}if(Qm(),oe("enterImmersive").disabled=!1,oe("openSnippet").disabled=!Yt&&!window.chrome?.webview,G.loaded=!0,G.loading=!1,Zd=jm(G.records),Co(G.mode),xh(),hS(o)){if(r)vh(un.userData.views.length);else if(Yt?.startView){let y=No.findIndex(v=>v.name===Yt.startView);y>=0&&(vh(y),Ho())}}else pa("iso"),fs().isEmpty()&&zo(fs(!1),"iso");oe("loading").hidden=!0,oe("status").textContent=Me("status",Pn(G.records.length),Pn(Math.round(b))),Nn.log(G.filename+"  \xB7  "+m+"  \xB7  "+Pn(G.bytes/1048576)+" MiB"),cr(),ki.fit(),Kd(u,h),Fn(),ga({type:"modelLoaded",count:G.records.length})}catch(n){e===ds&&n.name!=="AbortError"&&(/failed to fetch/i.test(Xd(n))?bh(t==="decoder"?Me("decoderFailed"):Me("transferFailed")):bh(n))}finally{e===ds&&clearTimeout(fh)}}function mS(){Cm(gt,Un,G,$d);let i=oe("penWeight");try{let v=Number(localStorage.getItem("Rhino3DQL.penWeight"));v>=Number(i.min)&&v<=Number(i.max)&&(i.value=v)}catch{}function e(){G.penWeight=i.valueAsNumber,oe("penValue").value=G.penWeight.toFixed(2)+" px",ar()}e(),i.oninput=e,i.onchange=()=>{try{localStorage.setItem("Rhino3DQL.penWeight",i.value)}catch{}};function t(v=!1){let S=oe("azimuth"),T=oe("altitude");if(v)Ui.position.copy(sr),S.value=Math.round((Rn.radToDeg(Math.atan2(sr.x,sr.y))+360)%360),T.value=Math.round(Rn.radToDeg(Math.asin(sr.z/sr.length())));else{let A=Rn.degToRad(S.valueAsNumber),P=Rn.degToRad(T.valueAsNumber);Ui.position.set(Math.sin(A)*Math.cos(P),Math.cos(A)*Math.cos(P),Math.sin(P)).multiplyScalar(sr.length())}oe("azimuthValue").value=S.value+"\xB0",oe("altitudeValue").value=T.value+"\xB0",hh(),ar()}oe("azimuth").oninput=oe("altitude").oninput=()=>t();let n=oe("sunDial");function s(v){let S=n.getBoundingClientRect(),T=v.clientX-S.x-S.width/2,A=v.clientY-S.y-S.height/2;Math.hypot(T,A)<3||(oe("azimuth").value=(Math.atan2(T,-A)*180/Math.PI+360)%360,t())}n.onpointerdown=v=>{n.setPointerCapture(v.pointerId),s(v)},n.onpointermove=v=>{n.hasPointerCapture(v.pointerId)&&s(v)},oe("resetSun").onclick=()=>t(!0),t(!0),oe("displayMode").onchange=v=>Co(v.target.value);for(let v of document.querySelectorAll("[data-view]"))v.onclick=()=>pa(v.dataset.view);let r=oe("viewMenu"),a=r.querySelector("summary");a.title=Me("viewTitleTip"),a.oncontextmenu=v=>{v.preventDefault(),r.open=!0},a.ondblclick=v=>{v.preventDefault(),r.open=!1,fa(!G.four)},oe("fourView").onclick=()=>fa(!0),oe("singleView").onclick=()=>fa(!1);for(let v of r.querySelectorAll("[data-projection]"))v.onclick=()=>{v.dataset.projection==="parallel"!==G.ortho&&zd()};let o="layers";function l(v){o=v,oe("dockTitle").textContent=oe(v+"Tab").title,oe("propertiesPanel").hidden=v!=="properties",v==="properties"&&cr(),v==="sun"&&hh();let S=v==="layers"||v==="objects";oe("treePanel").hidden=!S,oe("viewsPanel").hidden=v!=="views",oe("sunPanel").hidden=v!=="sun";for(let T of document.querySelectorAll("[data-panel]")){let A=T.dataset.panel===v;T.classList.toggle("active",A),T.setAttribute("aria-pressed",A)}S&&v!==G.tab&&(G.tab=v,Bi.scrollTop=0,Fn())}document.querySelectorAll("[data-panel]").forEach(v=>v.onclick=()=>l(v.dataset.panel));function c(){l(G.tab),u.matches&&h(!1)}document.addEventListener("pointerdown",v=>{r.contains(v.target)||(r.open=!1),o==="views"&&!oe("sidebar").contains(v.target)&&!oe("toggleSidebar").contains(v.target)&&c()}),Vo(),oe("resetVisibility").onclick=oS,oe("showAll").onclick=qm,oe("allOn").onclick=qm,oe("onlyOn").onclick=()=>{let v=oe("onlyOn");v.setAttribute("aria-pressed",v.getAttribute("aria-pressed")!=="true"),Bi.scrollTop=0,Fn()},oe("collapseTree").onclick=()=>{for(let v of Go)Oi.add(v);Fn()},oe("expandTree").onclick=()=>{Oi.clear(),Fn()},oe("unlockAll").onclick=()=>{for(let v of G.layers)v.locked=!1;for(let v of G.records)v.locked=!1;Fn()},oe("sectionToggle").onclick=Xm,oe("sectionAxis").onchange=xh,oe("sectionSlider").oninput=xh,oe("search").oninput=()=>{Bi.scrollTop=0,Fn()},Bi.addEventListener("scroll",()=>mh(),{passive:!0}),Gd=new ResizeObserver(()=>mh()),Gd.observe(Bi),oe("tree").addEventListener("keydown",v=>{let S=v.target.closest("[data-index]");if(!S)return;let T=Number(S.dataset.index),A={ArrowUp:T-1,ArrowDown:T+1,Home:0,End:vi.length-1}[v.key];A===void 0||A<0||A>=vi.length||(v.preventDefault(),Bi.scrollTop=Math.max(0,A*Fo-Bi.clientHeight/2),mh(),oe("tree").querySelector('[data-index="'+A+'"] '+(v.target.tagName==="INPUT"?"input":"button"))?.focus({preventScroll:!0}))}),oe("enterImmersive").onclick=()=>Lo(!0),oe("exitImmersive").onclick=()=>Lo(!1),document.addEventListener("fullscreenchange",()=>Zm(!!document.fullscreenElement));function h(v){document.body.classList.toggle("sidebar-hidden",!v),oe("toggleSidebar").setAttribute("aria-expanded",v),ma()}let u=matchMedia("(max-width:620px)");h(!u.matches),u.addEventListener("change",()=>h(!u.matches)),oe("toggleSidebar").onclick=()=>h(document.body.classList.contains("sidebar-hidden"));function d(v){document.body.classList.toggle("light",v),hh(),oe("theme").lastElementChild.textContent=v?Me("dark"):Me("light")}let f;try{f=localStorage.getItem("Rhino3DQL.theme")}catch{}let g=matchMedia("(prefers-color-scheme: light)");d(f?f==="light":g.matches),g.addEventListener("change",()=>{f||d(g.matches)}),oe("theme").onclick=()=>{let v=!document.body.classList.contains("light");f=v?"light":"dark",d(v);try{localStorage.setItem("Rhino3DQL.theme",f)}catch{}},oe("grid").onclick=()=>{G.grid=!G.grid,si.visible=G.grid,oe("grid").classList.toggle("active",G.grid),Nn.sync(),ar()},oe("isolate").onclick=()=>{G.selected&&(G.isolated=!G.isolated,oe("isolate").classList.toggle("active",G.isolated),or(),Nn.sync())};function M(v){h(!0),l(v)}function b(v){v==="orbit"&&!["iso","saved"].includes(G.view)&&pa("iso"),G.tool=v,Do(),Nn.sync()}function m(v){if(ve.isOrthographicCamera)ve.zoom=Rn.clamp(ve.zoom*v,.01,2e3);else{let S=ve.position.clone().sub(lt.target);ve.position.copy(lt.target).add(S.divideScalar(v))}ve.updateProjectionMatrix(),lt.update(),ps()}function y(){Ho(),ki.fit()}Nn=Vm({state:G,chooseView:pa,applyMode:Co,panel:M,setTool:b,zoom:m,fit:y,layout:fa,zoomSelected:()=>zo(new Gt().setFromObject(G.selected.object)),clear:()=>xa(null),projection:zd,hide:()=>{G.selected.on=!1,xa(null),or()}}),oe("closeDock").onclick=()=>h(!1);try{G.classic=localStorage.getItem("Rhino3DQL.mouse")==="classic"}catch{}oe("mouseStyle").onclick=()=>{G.classic=!G.classic,Do();try{localStorage.setItem("Rhino3DQL.mouse",G.classic?"classic":"rhino")}catch{}Nn.log(G.classic?Me("navigation"):Me("mouseTip"))},l("layers"),Do(),oe("closeWarnings").onclick=()=>oe("warnings").hidden=!0,oe("retry").onclick=()=>{jd&&Po(jd)},document.addEventListener("keydown",v=>{if(oe("snippetDialog").open)return;if(v.ctrlKey&&v.shiftKey&&v.key.toLowerCase()==="s"){v.preventDefault(),oe("openSnippet").click();return}if(document.body.classList.contains("immersive")){v.key==="Escape"&&(v.preventDefault(),Lo(!1));return}if(v.key==="Escape"&&G.tool!=="pointer"&&!v.target.closest?.("input,select")){b("pointer"),v.preventDefault();return}if(r.open&&v.key==="Escape"){r.open=!1,r.querySelector("summary").focus(),v.preventDefault();return}if(o==="views"&&v.key==="Escape"){c(),oe(u.matches?"toggleSidebar":G.tab+"Tab").focus(),v.preventDefault();return}if(v.key===" "&&v.target.closest?.("button,summary"))return;if(v.target.closest?.("input,textarea,select,[contenteditable=true]")){v.key==="Escape"&&(v.target.blur(),v.preventDefault());return}if(!(v.ctrlKey||v.altKey||v.metaKey||v.repeat))switch(v.key.toLowerCase()){case" ":case"escape":v.preventDefault(),ga({type:"close"});break;case"f11":v.preventDefault(),ga({type:"fullscreen"});break;case"f":y();break;case"f3":v.preventDefault(),M("properties");break;case"f7":v.preventDefault(),oe("grid").click();break;case"/":v.preventDefault(),oe("commandInput").focus();break;case"s":Xm();break;case"o":zd();break;case"t":oe("toggleSidebar").click();break;case"w":Co(G.mode==="wire"?"original":"wire");break;case"c":Co(G.mode==="color"?"original":"color");break;case"i":oe("isolate").click();break;case"1":case"2":case"3":case"4":pa(["iso","front","right","top"][Number(v.key)-1]);break}}),window.addEventListener("beforeunload",sg)}function sg(){G.disposed||(G.disposed=!0,ds++,Ao?.abort(),clearTimeout(fh),ig(),ki?.dispose(),Bo?.dispose(),Uo?.dispose(),Gd?.disconnect(),lt?.dispose(),Wd?.disconnect(),yn?.environment?.dispose(),Ps?.geometry.dispose(),Ps?.material.dispose(),si?.geometry.dispose(),si?.material.dispose(),gt?.dispose())}try{if(sf(),rS(),mS(),Fn(),Yt)oe("enterImmersive").hidden=!document.fullscreenEnabled,Po(Yt.message);else if(window.chrome?.webview)window.chrome.webview.addEventListener("message",i=>{i.data?.type==="load"?Po(i.data):i.data?.type==="immersiveChanged"?Zm(i.data.active):Um(i.data)}),ga({type:"ready"});else{let i=new URLSearchParams(location.search).get("model");i?Po({url:i,filename:decodeURIComponent(i.split("/").pop()),bytes:0}):Ro(Me("waitForHost"),Me("openInExplorer"))}window.__rhinoViewer={state:G,loadModel:Po,dispose:sg,fitAll:Ho,get scene(){return yn},get camera(){return ve}}}catch(i){bh(Me("graphicsError",i.message))}
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

three/examples/jsm/libs/fflate.module.js:
  (*!
  fflate - fast JavaScript compression/decompression
  <https://101arrowz.github.io/fflate>
  Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
  version 0.8.2
  *)
*/
