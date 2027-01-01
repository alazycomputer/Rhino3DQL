/*! Rhino3DQL | GPL-3.0-or-later | Notices: ../media/Threejs-MIT.txt and ../media/meshoptimizer-LICENSE.txt */
var ng={command:["Command:","\u547D\u4EE4:"],commands:["List preview commands","\u5217\u51FA\u9884\u89C8\u547D\u4EE4"],commandHelp:["Type a command","\u8F93\u5165\u547D\u4EE4"],tools:["Toolbars","\u5DE5\u5177\u680F"],standard:["Standard","\u6807\u51C6"],display:["Display","\u663E\u793A"],layout:["Viewport Layout","\u89C6\u53E3\u5E03\u5C40"],visibility:["Visibility","\u53EF\u89C1\u6027"],render:["Render Tools","\u6E32\u67D3\u5DE5\u5177"],select:["Select","\u9009\u62E9"],left:["Left","\u5DE6"],back:["Back","\u540E"],bottom:["Bottom","\u5E95"],properties:["Properties","\u5C5E\u6027"],concept:["Concept","\u6982\u5FF5"],layer:["Layer","\u56FE\u5C42"],object:["Object","\u5BF9\u8C61"],fourView:["4 Viewports","\u56DB\u89C6\u56FE"],singleView:["Maximize viewport","\u6700\u5927\u5316\u89C6\u53E3"],onlyOn:["Filter visible items","\u4EC5\u663E\u793A\u53EF\u89C1\u9879"],expand:["Expand all layers","\u5C55\u5F00\u6240\u6709\u56FE\u5C42"],collapse:["Collapse all layers","\u6298\u53E0\u6240\u6709\u56FE\u5C42"],lock:["Lock selection in preview","\u9501\u5B9A\u9884\u89C8\u9009\u62E9"],unlockAll:["Unlock all in preview","\u5728\u9884\u89C8\u4E2D\u5168\u90E8\u89E3\u9501"],closePanel:["Close panel","\u5173\u95ED\u9762\u677F"],resizePanel:["Resize panel","\u8C03\u6574\u9762\u677F\u5927\u5C0F"],pan:["Pan","\u5E73\u79FB"],orbit:["Rotate view","\u65CB\u8F6C\u89C6\u56FE"],pointer:["Select objects","\u9009\u62E9\u5BF9\u8C61"],zoomIn:["Zoom in","\u653E\u5927"],zoomOut:["Zoom out","\u7F29\u5C0F"],zoomSelected:["Zoom selected","\u7F29\u653E\u81F3\u9009\u53D6\u5BF9\u8C61"],hide:["Hide selected object","\u9690\u85CF\u9009\u53D6\u5BF9\u8C61"],clear:["Deselect all","\u53D6\u6D88\u9009\u62E9"],world:["World","\u4E16\u754C"],layerSelected:["{0} selected","\u5DF2\u9009 {0} \u9879"],mouseTip:["Switch mouse controls \xB7 Rhino: right-drag to orbit around world Z, Ctrl+Shift+right-drag to orbit at cursor, Shift + right-drag to pan \xB7 Classic: left-drag to rotate, right-drag to pan","\u5207\u6362\u9F20\u6807\u64CD\u4F5C \xB7 Rhino \u53F3\u952E\u7ED5\u4E16\u754C Z \u8F74\u65CB\u8F6C\uFF0CCtrl+Shift+\u53F3\u952E\u7ED5\u5149\u6807\u5904\u65CB\u8F6C\uFF0CShift+\u53F3\u952E\u5E73\u79FB \xB7 \u7ECF\u5178 \u5DE6\u952E\u65CB\u8F6C\uFF0C\u53F3\u952E\u5E73\u79FB"],classic:["Classic","\u7ECF\u5178"],readOnly:["Read-only","\u53EA\u8BFB"],noSelection:["Select an object to see its properties.","\u8BF7\u9009\u62E9\u5BF9\u8C61\u4EE5\u67E5\u770B\u5176\u5C5E\u6027\u3002"],selectFirst:["Select a visible, unlocked object first.","\u8BF7\u5148\u9009\u62E9\u672A\u9501\u5B9A\u4E14\u53EF\u89C1\u7684\u5BF9\u8C61\u3002"],objectBounds:["Bounding box","\u5305\u56F4\u76D2"],projection:["Projection","\u6295\u5F71"],showLayer:["Show layer ","\u663E\u793A\u56FE\u5C42 "],disabledLayer:["Hidden by parent layer","\u7236\u56FE\u5C42\u5DF2\u9690\u85CF"],viewTitleTip:["Click for viewport settings \xB7 Double-click to toggle 4 Viewports","\u5355\u51FB\u8BBE\u7F6E\u89C6\u53E3 \xB7 \u53CC\u51FB\u5207\u6362\u56DB\u89C6\u56FE"],immersive:["Immersive view","\u6C89\u6D78\u89C6\u56FE"],exitImmersive:["Exit immersive view","\u9000\u51FA\u6C89\u6D78\u89C6\u56FE"],decoderDetails:["Decoder details","\u89E3\u7801\u8BE6\u60C5"],noVisible:["No visible geometry","\u6CA1\u6709\u53EF\u89C1\u51E0\u4F55\u4F53"],nameHeading:["Name","\u540D\u79F0"],onHeading:["On","\u5F00"],colorHeading:["Color","\u989C\u8272"],countHeading:["Count","\u6570\u91CF"],typeHeading:["Type","\u7C7B\u578B"],views:["Viewport views","\u89C6\u56FE"],projectionLabel:["Projection","\u6295\u5F71\u65B9\u5F0F"],subtitle:["Local model preview","\u672C\u5730\u6A21\u578B\u9884\u89C8"],displayModes:["Display modes","\u663E\u793A\u6A21\u5F0F"],displayMode:["Display mode","\u663E\u793A\u6A21\u5F0F"],rendered:["Rendered","\u6E32\u67D3"],materialColors:["Material colors","\u6750\u8D28\u989C\u8272"],shaded:["Shaded","\u7740\u8272"],ghosted:["Ghosted","\u534A\u900F\u660E"],saveImage:["Save image","\u4FDD\u5B58\u56FE\u50CF"],snippetTip:["Save current view as an image \xB7 Ctrl+Shift+S","\u4FDD\u5B58\u5F53\u524D\u89C6\u56FE\u4E3A\u56FE\u50CF \xB7 Ctrl+Shift+S"],snippetDestination:["Saves beside {0}","\u4FDD\u5B58\u81F3 {0} \u6240\u5728\u6587\u4EF6\u5939"],snippetFormat:["Format","\u683C\u5F0F"],snippetResolution:["Resolution","\u5206\u8FA8\u7387"],jpegQuality:["JPEG quality","JPEG \u8D28\u91CF"],snippetSave:["Save","\u4FDD\u5B58"],snippetClose:["Close","\u5173\u95ED"],snippetBusy:["Saving image\u2026","\u6B63\u5728\u4FDD\u5B58\u56FE\u50CF\u2026"],snippetSuccess:["Saved {0}","\u5DF2\u4FDD\u5B58 {0}"],snippetFailed:["Couldn\u2019t save the image. {0}","\u65E0\u6CD5\u4FDD\u5B58\u56FE\u50CF\u3002{0}"],snippetTooLarge:["Choose a smaller resolution or reduce the preview window size.","\u8BF7\u9009\u62E9\u8F83\u4F4E\u5206\u8FA8\u7387\u6216\u7F29\u5C0F\u9884\u89C8\u7A97\u53E3\u3002"],lineWeight:["Line weight","\u7EBF\u5BBD"],sun:["Sun","\u592A\u9633"],azimuthTip:["Clockwise from +Y toward +X","\u4ECE +Y \u8F74\u671D +X \u8F74\u987A\u65F6\u9488\u65CB\u8F6C"],azimuth:["Azimuth","\u65B9\u4F4D\u89D2"],altitude:["Altitude","\u9AD8\u5EA6\u89D2"],resetSun:["Reset direction","\u91CD\u7F6E\u65B9\u5411"],unlitSun:["Choose a shaded display mode to see the sun.","\u5207\u6362\u5230\u7740\u8272\u663E\u793A\u6A21\u5F0F\u4EE5\u67E5\u770B\u5149\u7167\u3002"],noViews:["No saved views in this model","\u6A21\u578B\u4E2D\u6CA1\u6709\u5DF2\u4FDD\u5B58\u7684\u89C6\u56FE"],setView:["Set view","\u8BBE\u7F6E\u89C6\u56FE"],pen:["Pen","\u94A2\u7B14"],viewports:["Viewports","\u89C6\u53E3"],namedViews:["Named views","\u547D\u540D\u89C6\u56FE"],savedViews:["Saved views","\u5DF2\u4FDD\u5B58\u89C6\u56FE"],arctic:["Arctic","\u5317\u6781"],original:["Original","\u539F\u59CB"],originalTip:["File materials and object colors","\u6587\u4EF6\u6750\u8D28 / \u7269\u4F53\u8272"],clay:["Clay","\u7070\u6A21"],clayTip:["Uniform clay shading","\u7EDF\u4E00\u7070\u6A21"],wire:["Wireframe","\u7EBF\u6846"],wireTip:["Wireframe \xB7 W","\u7EBF\u6846 \xB7 W"],objectColors:["Object colors","\u5F69\u8272"],objectColorsTip:["Color by object \xB7 C","\u81EA\u52A8\u4E3A\u4E0D\u540C\u5BF9\u8C61\u5206\u914D\u989C\u8272 \xB7 C"],projectionTip:["Switch between Parallel and Perspective \xB7 O","\u5207\u6362\u6B63\u4EA4 / \u900F\u89C6 \xB7 O"],perspective:["Perspective","\u900F\u89C6"],parallel:["Parallel","\u6B63\u4EA4"],themeTip:["Switch background","\u5207\u6362\u80CC\u666F"],light:["Light","\u6D45\u8272"],dark:["Dark","\u6DF1\u8272"],structure:["Model structure","\u6A21\u578B\u7ED3\u6784"],restore:["Restore","\u6062\u590D"],restoreTip:["Restore visibility saved in the file","\u6062\u590D\u6587\u4EF6\u539F\u59CB\u663E\u9690"],layers:["Layers","\u56FE\u5C42"],objects:["Objects","\u5BF9\u8C61"],search:["Search","\u641C\u7D22"],searchLabel:["Find layers or objects","\u67E5\u627E\u56FE\u5C42\u6216\u5BF9\u8C61"],modelInfo:["Model info","\u6A21\u578B\u4FE1\u606F"],waiting:["Waiting for model","\u7B49\u5F85\u8F7D\u5165"],viewport:["3D model preview","\u4E09\u7EF4\u6A21\u578B\u9884\u89C8"],panel:["Panels","\u9762\u677F"],panelTip:["Model structure \xB7 T","\u6A21\u578B\u7ED3\u6784 \xB7 T"],iso:["Iso","\u7B49\u8F74"],isoTip:["Perspective view \xB7 1","\u900F\u89C6\u89C6\u56FE \xB7 1"],front:["Front","\u524D"],frontTip:["Front view \xB7 2","\u524D\u89C6 \xB7 2"],right:["Right","\u53F3"],rightTip:["Right view \xB7 3","\u53F3\u89C6 \xB7 3"],top:["Top","\u9876"],topTip:["Top view \xB7 4","\u9876\u89C6 \xB7 4"],fit:["Zoom extents","\u9002\u5E94"],fitTip:["Fit visible geometry \xB7 F","\u9002\u5E94\u53EF\u89C1\u6A21\u578B \xB7 F"],grid:["Grid","\u7F51\u683C"],gridTip:["Ground grid","\u5730\u9762\u7F51\u683C"],section:["Clip","\u5256\u5207"],sectionTip:["Clipping plane \xB7 S","\u5256\u5207 \xB7 S"],isolate:["Isolate","\u72EC\u663E"],isolateTip:["Show selected object only \xB7 I","\u4EC5\u663E\u793A\u9009\u4E2D\u5BF9\u8C61 \xB7 I"],showAll:["Show all","\u5168\u663E"],showAllTip:["Show all objects, including those hidden in the file","\u663E\u793A\u6240\u6709\u5BF9\u8C61\uFF0C\u5305\u62EC\u539F\u59CB\u9690\u85CF\u5BF9\u8C61"],axis:["Clipping axis","\u5256\u5207\u8F74"],position:["Clipping position","\u5256\u5207\u4F4D\u7F6E"],uncapped:["Uncapped","\u65E0\u5C01\u53E3"],loading:["Loading","\u52A0\u8F7D\u4E2D"],init:["Starting the local renderer\u2026","\u6B63\u5728\u521D\u59CB\u5316\u672C\u5730\u6E32\u67D3\u7EC4\u4EF6\u2026"],unavailable:["Unable to preview this model","\u65E0\u6CD5\u9884\u89C8\u6B64\u6A21\u578B"],retry:["Reload","\u91CD\u65B0\u8F7D\u5165"],dismiss:["Dismiss warning","\u6536\u8D77\u63D0\u793A"],initialStatus:["Rhino3DQL v0.3.1 \xB7 Preview","Rhino3DQL v0.3.1 \xB7 \u6D4B\u8BD5\u7248"],navigation:["Left drag to orbit \xB7 Right drag to pan \xB7 Scroll to zoom \xB7 Double-click to focus \xB7 Space to close","\u5DE6\u952E\u65CB\u8F6C \xB7 \u53F3\u952E\u5E73\u79FB \xB7 \u6EDA\u8F6E\u7F29\u653E \xB7 \u53CC\u51FB\u805A\u7126 \xB7 \u7A7A\u683C\u5173\u95ED"],language:["Language (changing reloads the preview)","\u8BED\u8A00\uFF08\u5207\u6362\u540E\u91CD\u65B0\u8F7D\u5165\u9884\u89C8\uFF09"],system:["System default","\u8DDF\u968F\u7CFB\u7EDF"],parseError:["The file could not be read or contains unsupported geometry.","\u6587\u4EF6\u89E3\u6790\u5931\u8D25\u6216\u6B64\u6587\u4EF6\u5305\u542B\u5C1A\u4E0D\u652F\u6301\u7684\u51E0\u4F55\u7C7B\u578B\u3002"],previewFailed:["Preview failed \xB7 Close and reopen to try again","3DM v0.3.1 \xB7 \u9884\u89C8\u5931\u8D25 \xB7 \u53EF\u5173\u95ED\u540E\u91CD\u8BD5"],contextLost:["The graphics device lost its rendering context. Close and reopen the preview.","\u663E\u5361\u6E32\u67D3\u4E0A\u4E0B\u6587\u5DF2\u4E22\u5931\u3002\u8BF7\u5173\u95ED\u9884\u89C8\u540E\u91CD\u8BD5\u3002"],modelUnits:[" model units"," \u6A21\u578B\u5355\u4F4D"],showObject:["Show ","\u663E\u793A "],noMatches:["No matches","\u6CA1\u6709\u5339\u914D\u7684\u6761\u76EE"],treeWaiting:["Layers and objects appear when the model loads","\u8F7D\u5165\u6A21\u578B\u540E\u663E\u793A\u56FE\u5C42\u548C\u5BF9\u8C61"],fallbackName:["Rhino model.3dm","Rhino \u6A21\u578B.3dm"],reading:["Reading model\u2026","\u8BFB\u53D6\u6A21\u578B\u2026"],readFile:["Reading 3DM file","\u8BFB\u53D6 3DM \u6587\u4EF6"],localOnly:["The file is processed on this device.","\u6587\u4EF6\u4EC5\u5728\u672C\u673A\u89E3\u6790\uFF0C\u4E0D\u4E0A\u4F20\u5230\u7F51\u7EDC\u3002"],stillLoading:["Still reading the model","\u6A21\u578B\u4ECD\u5728\u89E3\u6790"],largeModels:["Large files, complex blocks, and dense SubD objects can take longer. Close the preview to cancel.","\u5927\u6587\u4EF6\u3001\u590D\u6742\u5757\u6216\u9AD8\u5BC6\u5EA6 SubD \u9700\u8981\u66F4\u591A\u65F6\u95F4\u3002\u53EF\u5173\u95ED\u9884\u89C8\u53D6\u6D88\u3002"],readHost:["Reading model from QuickLook","\u4ECE QuickLook \u8BFB\u53D6\u6A21\u578B"],badHeader:["This file has an invalid Rhino 3DM header.","\u6B64\u6587\u4EF6\u6CA1\u6709\u6709\u6548\u7684 Rhino 3DM \u6587\u4EF6\u5934\u3002"],parseMeshes:["Reading geometry and display meshes","\u89E3\u6790\u6A21\u578B\u4E0E\u663E\u793A\u7F51\u683C"],meshWarning:["Some surfaces or solids may lack saved display meshes. In Rhino, open a Shaded viewport and save with Save small turned off.","\u90E8\u5206\u66F2\u9762\u6216\u5B9E\u4F53\u6CA1\u6709\u4FDD\u5B58\u663E\u793A\u7F51\u683C\u3002\u8BF7\u5728 Rhino \u4E2D\u5207\u5230\u7740\u8272\u89C6\u56FE\uFF0C\u6267\u884C Save\uFF0C\u518D\u53D6\u6D88\u201C\u4EC5\u4FDD\u5B58\u51E0\u4F55\u4F53 / Save small\u201D\u3002"],noGeometry:["No displayable geometry was found. If the model contains surfaces or solids, open a Shaded viewport in Rhino and save with Save small turned off. Empty documents and unsupported objects can also produce this result.",`\u6CA1\u6709\u8BFB\u53D6\u5230\u53EF\u663E\u793A\u7684\u51E0\u4F55\u4F53\u3002
\u82E5\u6A21\u578B\u5305\u542B\u66F2\u9762\u6216\u5B9E\u4F53\uFF0C\u8BF7\u5728 Rhino \u4E2D\u5207\u6362\u5230\u7740\u8272\u89C6\u56FE\uFF0C\u4FDD\u5B58\u6587\u4EF6\u65F6\u53D6\u6D88\u201C\u4EC5\u4FDD\u5B58\u51E0\u4F55\u4F53 / Save small\u201D\uFF0C\u518D\u8BD5\u4E00\u6B21\u3002
\u7A7A\u6587\u6863\u3001\u65E0\u663E\u793A\u7F51\u683C\u6216\u4E0D\u652F\u6301\u7684\u5BF9\u8C61\u4E5F\u4F1A\u51FA\u73B0\u6B64\u63D0\u793A\u3002`],allHidden:["All objects are hidden in the file. Choose Show all to see them.","\u6A21\u578B\u4E2D\u7684\u5BF9\u8C61\u521D\u59CB\u5747\u4E0D\u53EF\u89C1\u3002\u53EF\u70B9\u51FB\u201C\u5168\u663E\u201D\u67E5\u770B\u3002"],denseMesh:["This model has a dense mesh. Navigation speed depends on your graphics hardware.","\u6A21\u578B\u7F51\u683C\u8F83\u5BC6\uFF0C\u4EA4\u4E92\u901F\u5EA6\u53D6\u51B3\u4E8E\u663E\u5361\u6027\u80FD\u3002"],decoderFailed:["Unable to load the local 3DM decoder. Reinstall the full plugin and check that rhino3dm.js and rhino3dm.wasm are available in Assets/rhino.","\u672C\u5730 3DM \u89E3\u7801\u7EC4\u4EF6\u8BFB\u53D6\u5931\u8D25\u3002\u8BF7\u786E\u8BA4\u5DF2\u5B8C\u6574\u5B89\u88C5 v0.3.1\uFF0CAssets/rhino \u4E2D\u7684 rhino3dm.js \u548C rhino3dm.wasm \u672A\u88AB\u62E6\u622A\u6216\u5220\u9664\u3002"],transferFailed:["Model transfer failed. Reinstall the full plugin and restart QuickLook.","\u6A21\u578B\u6587\u4EF6\u4F20\u8F93\u5931\u8D25\u3002\u8BF7\u5B89\u88C5\u5B8C\u6574\u7684 v0.3.1 \u63D2\u4EF6\u5E76\u91CD\u542F QuickLook\u3002"],waitForHost:["Waiting for QuickLook","\u7B49\u5F85 QuickLook \u8F7D\u5165\u6A21\u578B"],openInExplorer:["Select a .3dm file in File Explorer and press Space.","\u8BF7\u5B89\u88C5\u63D2\u4EF6\u540E\uFF0C\u5728\u8D44\u6E90\u7BA1\u7406\u5668\u4E2D\u9009\u4E2D .3dm \u6587\u4EF6\u5E76\u6309\u7A7A\u683C\u3002"],timeout:["QuickLook timed out while reading the file. Reload and check that the file is available locally.","\u5BBF\u4E3B\u4F20\u8F93\u6A21\u578B\u8D85\u65F6\u3002\u8BF7\u91CD\u65B0\u8F7D\u5165\uFF1B\u82E5\u4ECD\u5931\u8D25\uFF0C\u8BF7\u786E\u8BA4\u6587\u4EF6\u5DF2\u4E0B\u8F7D\u5230\u672C\u673A\u3002"],badTransfer:["Invalid transfer parameters or file larger than 512 MiB. Check the file and plugin installation.","\u6A21\u578B\u4F20\u8F93\u53C2\u6570\u65E0\u6548\uFF0C\u6216\u6587\u4EF6\u8D85\u8FC7 512 MB\u3002\u8BF7\u5B89\u88C5\u5B8C\u6574\u7684 v0.3.1 \u63D2\u4EF6\u540E\u518D\u8BD5\u3002"],hostFailed:["QuickLook could not read the selected file.","\u5BBF\u4E3B\u65E0\u6CD5\u8BFB\u53D6\u6240\u9009\u6A21\u578B\u6587\u4EF6\u3002"],transferOrder:["The file size or chunk order changed. Reload the preview.","\u6A21\u578B\u6587\u4EF6\u5927\u5C0F\u6216\u4F20\u8F93\u987A\u5E8F\u53D1\u751F\u53D8\u5316\uFF0C\u8BF7\u91CD\u65B0\u8F7D\u5165\u3002"],badChunk:["Invalid model chunk. Reload the preview.","\u6A21\u578B\u5206\u5757\u5185\u5BB9\u65E0\u6548\uFF0C\u8BF7\u91CD\u65B0\u8F7D\u5165\u3002"],badLength:["The model data length is inconsistent. Reload the preview.","\u6A21\u578B\u6570\u636E\u957F\u5EA6\u4E0D\u4E00\u81F4\uFF0C\u8BF7\u91CD\u65B0\u8F7D\u5165\u3002"],incomplete:["Model transfer was incomplete. Reload the preview.","\u6A21\u578B\u4F20\u8F93\u5C1A\u672A\u5B8C\u6574\u7ED3\u675F\uFF0C\u8BF7\u91CD\u65B0\u8F7D\u5165\u3002"],selection:["{0} \xB7 {1} \xB7 Bounds {2}","{0} \xB7 {1} \xB7 \u5305\u56F4\u76D2 {2}"],layerCount:["Layers: {0}","{0} \u4E2A\u56FE\u5C42"],objectCount:["Previewable objects: {0}","{0} \u4E2A\u53EF\u9884\u89C8\u5BF9\u8C61"],transferProgress:["{0} / {1} MiB \xB7 Local transfer","{0} / {1} MiB \xB7 \u672C\u673A\u5206\u5757\u4F20\u8F93"],readFailed:["Unable to read the file (HTTP {0}). Check that it is still available locally.","\u65E0\u6CD5\u8BFB\u53D6\u6A21\u578B\u6587\u4EF6\uFF08{0}\uFF09\u3002\u8BF7\u786E\u8BA4\u6587\u4EF6\u4ECD\u5728\u539F\u4F4D\u7F6E\u4E14\u5DF2\u4E0B\u8F7D\u5230\u672C\u673A\u3002"],parseProgress:["{0} MiB \xB7 Reading layers, objects, and materials\u2026","{0} MiB \xB7 \u6B63\u5728\u8BFB\u53D6\u56FE\u5C42\u3001\u5BF9\u8C61\u548C\u6750\u8D28\u2026"],layerName:["Layer {0}","\u56FE\u5C42 {0}"],summary:["Objects: {0} \xB7 Layers: {1}","{0} \u4E2A\u53EF\u9884\u89C8\u5BF9\u8C61 \xB7 {1} \u4E2A\u56FE\u5C42"],triangles:["Mesh triangles: {0}","\u7F51\u683C\u4E09\u89D2\u9762 {0}"],bounds:["Visible bounds: {0}","\u53EF\u89C1\u5305\u56F4\u76D2 {0}"],status:["Objects: {0} \xB7 Triangles: {1} \xB7 Read-only preview","{0} \u5BF9\u8C61 \xB7 {1} \u4E09\u89D2\u9762 \xB7 \u53EA\u8BFB\u9884\u89C8"],graphicsError:[`Unable to start 3D rendering. {0}
Check your WebView2 runtime and graphics driver.`,`\u4E09\u7EF4\u6E32\u67D3\u521D\u59CB\u5316\u5931\u8D25\uFF1A{0}
\u8BF7\u66F4\u65B0 WebView2 Runtime \u548C\u663E\u5361\u9A71\u52A8\u3002`],brand:["Rhino3DQL v0.3.1 \xB7 Offline preview","Rhino3DQL v0.3.1 \xB7 \u79BB\u7EBF\u9884\u89C8"]},Qd=new URLSearchParams(location.search),$o=window.chrome?.webview,ef="Rhino3DQL.language";function ig(){if($o)return Qd.get("language")||"auto";try{return localStorage.getItem(ef)||"auto"}catch{return"auto"}}var Qo=ig(),sg=$o&&Qd.get("system")||navigator.language,yi=Qo==="auto"?/^zh(?:-|$)/i.test(sg)?"zh-CN":"en":Qo==="zh-CN"?"zh-CN":"en";function Me(i,...e){return ng[i][yi==="zh-CN"?1:0].replace(/\{(\d+)\}/g,(t,n)=>e[n])}function tf(){document.documentElement.lang=yi;for(let e of["textContent","title","aria-label","placeholder"]){let t=e==="textContent"?"data-i18n":"data-i18n-"+e;for(let n of document.querySelectorAll("["+t+"]")){let s=Me(n.getAttribute(t));e==="textContent"?n.textContent=s:n.setAttribute(e,s)}}let i=document.getElementById("language");i.value=Qo,i.onchange=()=>{if($o)$o.postMessage({type:"setLanguage",language:i.value});else{try{localStorage.setItem(ef,i.value)}catch{i.value=Qo;return}location.reload()}}}var An={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},zn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Wf=0,au=1,jf=2;var Ks=1,qf=2,jr=3,Ii=0,gn=1,bn=2,Li=0,qr=1,ou=2,lu=3,cu=4,Xf=5;var Ys=100,Kf=101,Yf=102,Jf=103,Zf=104,$f=200,Qf=201,ep=202,tp=203,hu=204,uu=205,np=206,ip=207,sp=208,rp=209,ap=210,op=211,lp=212,cp=213,hp=214,Ll=0,Dl=1,Fl=2,Lr=3,Nl=4,Ul=5,Bl=6,Ol=7,ao=0,up=1,dp=2,gi=0,oo=1,du=2,fu=3,pu=4,mu=5,gu=6,Xr=7,Xh="attached",fp="detached",bu=300,Es=301,Js=302,Kr=303,rc=304,lo=306,di=1e3,Zt=1001,Dr=1002,kt=1003,ac=1004;var Zs=1005;var Ct=1006,Yr=1007;var ei=1008;var Hn=1009,xu=1010,vu=1011,Jr=1012,oc=1013,Dn=1014,xn=1015,vn=1016,lc=1017,cc=1018,Zr=1020,_u=35902,yu=35899,Su=1021,Mu=1022,jt=1023,wi=1026,Ts=1027,ls=1028,hc=1029,Vn=1030,uc=1031;var dc=1033,co=33776,ho=33777,uo=33778,fo=33779,fc=35840,pc=35841,mc=35842,gc=35843,bc=36196,xc=37492,vc=37496,_c=37488,yc=37489,po=37490,Sc=37491,Mc=37808,wc=37809,Ec=37810,Tc=37811,Ac=37812,Rc=37813,Cc=37814,Pc=37815,Ic=37816,Lc=37817,Dc=37818,Fc=37819,Nc=37820,Uc=37821,Bc=36492,Oc=36494,kc=36495,zc=36283,Hc=36284,mo=36285,Vc=36286;var ks=2300,zs=2301,Cl=2302,Kh=2303,Yh=2400,Jh=2401,Zh=2402,pp=2500;var wu=0,go=1,$r=2,mp=3200;var $s=0,gp=1,cs="",Nt="srgb",zt="srgb-linear",Fa="linear",Tt="srgb";var Pl=7680;var bp=519,xp=512,vp=513,_p=514,Gc=515,yp=516,Sp=517,Wc=518,Mp=519,Eu=35044;var Tu="300 es",hi=2e3,Fr=2001;function rg(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var ag={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function el(i,e){return new ag[i](e)}function og(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Nr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function wp(){let i=Nr("canvas");return i.style.display="block",i}var nf={},Ur=null;function Na(...i){let e="THREE."+i.shift();Ur?Ur("log",e,...i):console.log(e,...i)}function Ep(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Xe(...i){i=Ep(i);let e="THREE."+i.shift();if(Ur)Ur("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Je(...i){i=Ep(i);let e="THREE."+i.shift();if(Ur)Ur("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Os(...i){let e=i.join(" ");e in nf||(nf[e]=!0,Xe(...i))}function Tp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Ap={[Ll]:Dl,[Fl]:Bl,[Nl]:Ol,[Lr]:Ul,[Dl]:Ll,[Bl]:Fl,[Ol]:Nl,[Ul]:Lr},fi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],sf=1234567,La=Math.PI/180,Hs=180/Math.PI;function ui(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]+"-"+Sn[e&255]+Sn[e>>8&255]+"-"+Sn[e>>16&15|64]+Sn[e>>24&255]+"-"+Sn[t&63|128]+Sn[t>>8&255]+"-"+Sn[t>>16&255]+Sn[t>>24&255]+Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]).toLowerCase()}function at(i,e,t){return Math.max(e,Math.min(t,i))}function Au(i,e){return(i%e+e)%e}function lg(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function cg(i,e,t){return i!==e?(t-i)/(e-i):0}function Da(i,e,t){return(1-t)*i+t*e}function hg(i,e,t,n){return Da(i,e,1-Math.exp(-t*n))}function ug(i,e=1){return e-Math.abs(Au(i,e*2)-e)}function dg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function fg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function pg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function mg(i,e){return i+Math.random()*(e-i)}function gg(i){return i*(.5-Math.random())}function bg(i){i!==void 0&&(sf=i);let e=sf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function xg(i){return i*La}function vg(i){return i*Hs}function _g(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function yg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Sg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Mg(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),f=r((e-n)/2),h=a((e-n)/2),p=r((n-e)/2),x=a((n-e)/2);switch(s){case"XYX":i.set(o*u,l*f,l*h,o*c);break;case"YZY":i.set(l*h,o*u,l*f,o*c);break;case"ZXZ":i.set(l*f,l*h,o*u,o*c);break;case"XZX":i.set(o*u,l*x,l*p,o*c);break;case"YXY":i.set(l*p,o*u,l*x,o*c);break;case"ZYZ":i.set(l*x,l*p,o*u,o*c);break;default:Xe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ci(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Rt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Rn={DEG2RAD:La,RAD2DEG:Hs,generateUUID:ui,clamp:at,euclideanModulo:Au,mapLinear:lg,inverseLerp:cg,lerp:Da,damp:hg,pingpong:ug,smoothstep:dg,smootherstep:fg,randInt:pg,randFloat:mg,randFloatSpread:gg,seededRandom:bg,degToRad:xg,radToDeg:vg,isPowerOfTwo:_g,ceilPowerOfTwo:yg,floorPowerOfTwo:Sg,setQuaternionFromProperEuler:Mg,normalize:Rt,denormalize:ci},Lu=class Lu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Lu.prototype.isVector2=!0;var ke=Lu,$t=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],h=r[a+0],p=r[a+1],x=r[a+2],y=r[a+3];if(f!==y||l!==h||c!==p||u!==x){let g=l*h+c*p+u*x+f*y;g<0&&(h=-h,p=-p,x=-x,y=-y,g=-g);let m=1-o;if(g<.9995){let M=Math.acos(g),_=Math.sin(M);m=Math.sin(m*M)/_,o=Math.sin(o*M)/_,l=l*m+h*o,c=c*m+p*o,u=u*m+x*o,f=f*m+y*o}else{l=l*m+h*o,c=c*m+p*o,u=u*m+x*o,f=f*m+y*o;let M=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=M,c*=M,u*=M,f*=M}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[a],h=r[a+1],p=r[a+2],x=r[a+3];return e[t]=o*x+u*f+l*p-c*h,e[t+1]=l*x+u*h+c*f-o*p,e[t+2]=c*x+u*p+o*h-l*f,e[t+3]=u*x-o*f-l*h-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),f=o(r/2),h=l(n/2),p=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=h*u*f+c*p*x,this._y=c*p*f-h*u*x,this._z=c*u*x+h*p*f,this._w=c*u*f-h*p*x;break;case"YXZ":this._x=h*u*f+c*p*x,this._y=c*p*f-h*u*x,this._z=c*u*x-h*p*f,this._w=c*u*f+h*p*x;break;case"ZXY":this._x=h*u*f-c*p*x,this._y=c*p*f+h*u*x,this._z=c*u*x+h*p*f,this._w=c*u*f-h*p*x;break;case"ZYX":this._x=h*u*f-c*p*x,this._y=c*p*f+h*u*x,this._z=c*u*x-h*p*f,this._w=c*u*f+h*p*x;break;case"YZX":this._x=h*u*f+c*p*x,this._y=c*p*f+h*u*x,this._z=c*u*x-h*p*f,this._w=c*u*f-h*p*x;break;case"XZY":this._x=h*u*f-c*p*x,this._y=c*p*f-h*u*x,this._z=c*u*x+h*p*f,this._w=c*u*f+h*p*x;break;default:Xe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=n+o+f;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>f){let p=2*Math.sqrt(1+n-o-f);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>f){let p=2*Math.sqrt(1+o-n-f);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+f-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Du=class Du{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(rf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(rf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*u,this.y=n+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Sh.copy(this).projectOnVector(e),this.sub(Sh)}reflect(e){return this.sub(Sh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Du.prototype.isVector3=!0;var B=Du,Sh=new B,rf=new $t,Fu=class Fu{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],p=n[5],x=n[8],y=s[0],g=s[3],m=s[6],M=s[1],_=s[4],S=s[7],A=s[2],T=s[5],L=s[8];return r[0]=a*y+o*M+l*A,r[3]=a*g+o*_+l*T,r[6]=a*m+o*S+l*L,r[1]=c*y+u*M+f*A,r[4]=c*g+u*_+f*T,r[7]=c*m+u*S+f*L,r[2]=h*y+p*M+x*A,r[5]=h*g+p*_+x*T,r[8]=h*m+p*S+x*L,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=u*a-o*c,h=o*l-u*r,p=c*r-a*l,x=t*f+n*h+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return e[0]=f*y,e[1]=(s*c-u*n)*y,e[2]=(o*n-s*a)*y,e[3]=h*y,e[4]=(u*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=p*y,e[7]=(n*l-c*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Os("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Mh.makeScale(e,t)),this}rotate(e){return Os("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Mh.makeRotation(-e)),this}translate(e,t){return Os("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Mh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Fu.prototype.isMatrix3=!0;var tt=Fu,Mh=new tt,af=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),of=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wg(){let i={enabled:!0,workingColorSpace:zt,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Tt&&(s.r=Zi(s.r),s.g=Zi(s.g),s.b=Zi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Tt&&(s.r=Ir(s.r),s.g=Ir(s.g),s.b=Ir(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===cs?Fa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Os("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Os("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[zt]:{primaries:e,whitePoint:n,transfer:Fa,toXYZ:af,fromXYZ:of,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Nt},outputColorSpaceConfig:{drawingBufferColorSpace:Nt}},[Nt]:{primaries:e,whitePoint:n,transfer:Tt,toXYZ:af,fromXYZ:of,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Nt}}}),i}var ht=wg();function Zi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ir(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var fr,kl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{fr===void 0&&(fr=Nr("canvas")),fr.width=e.width,fr.height=e.height;let s=fr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=fr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Nr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Zi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Zi(t[n]/255)*255):t[n]=Zi(t[n]);return{data:t,width:e.width,height:e.height}}else return Xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Eg=0,Br=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Eg++}),this.uuid=ui(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(wh(s[a].image)):r.push(wh(s[a]))}else r=wh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function wh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?kl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Xe("Texture: Unable to serialize Texture."),{})}var Tg=0,Eh=new B,Qt=class i extends fi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Zt,s=Zt,r=Ct,a=ei,o=jt,l=Hn,c=i.DEFAULT_ANISOTROPY,u=cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=ui(),this.name="",this.source=new Br(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ke(0,0),this.repeat=new ke(1,1),this.center=new ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Eh).x}get height(){return this.source.getSize(Eh).y}get depth(){return this.source.getSize(Eh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Xe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Xe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==bu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case di:e.x=e.x-Math.floor(e.x);break;case Zt:e.x=e.x<0?0:1;break;case Dr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case di:e.y=e.y-Math.floor(e.y);break;case Zt:e.y=e.y<0?0:1;break;case Dr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=bu;Qt.DEFAULT_ANISOTROPY=1;var Nu=class Nu{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],p=l[5],x=l[9],y=l[2],g=l[6],m=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-y)<.01&&Math.abs(x-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+y)<.1&&Math.abs(x+g)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,S=(p+1)/2,A=(m+1)/2,T=(u+h)/4,L=(f+y)/4,E=(x+g)/4;return _>S&&_>A?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=T/n,r=L/n):S>A?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=T/s,r=E/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=L/r,s=E/r),this.set(n,s,r,t),this}let M=Math.sqrt((g-x)*(g-x)+(f-y)*(f-y)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(g-x)/M,this.y=(f-y)/M,this.z=(h-u)/M,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Nu.prototype.isVector4=!0;var It=Nu,zl=class extends fi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ct,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new It(0,0,e,t),this.scissorTest=!1,this.viewport=new It(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:n.depth},r=new Qt(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ct,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Br(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},hn=class extends zl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ua=class extends Qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=kt,this.minFilter=kt,this.wrapR=Zt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Hl=class extends Qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=kt,this.minFilter=kt,this.wrapR=Zt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var sc=class sc{constructor(e,t,n,s,r,a,o,l,c,u,f,h,p,x,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,f,h,p,x,y,g)}set(e,t,n,s,r,a,o,l,c,u,f,h,p,x,y,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=f,m[14]=h,m[3]=p,m[7]=x,m[11]=y,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new sc().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/pr.setFromMatrixColumn(e,0).length(),r=1/pr.setFromMatrixColumn(e,1).length(),a=1/pr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let h=a*u,p=a*f,x=o*u,y=o*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=p+x*c,t[5]=h-y*c,t[9]=-o*l,t[2]=y-h*c,t[6]=x+p*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,p=l*f,x=c*u,y=c*f;t[0]=h+y*o,t[4]=x*o-p,t[8]=a*c,t[1]=a*f,t[5]=a*u,t[9]=-o,t[2]=p*o-x,t[6]=y+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,p=l*f,x=c*u,y=c*f;t[0]=h-y*o,t[4]=-a*f,t[8]=x+p*o,t[1]=p+x*o,t[5]=a*u,t[9]=y-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,p=a*f,x=o*u,y=o*f;t[0]=l*u,t[4]=x*c-p,t[8]=h*c+y,t[1]=l*f,t[5]=y*c+h,t[9]=p*c-x,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,p=a*c,x=o*l,y=o*c;t[0]=l*u,t[4]=y-h*f,t[8]=x*f+p,t[1]=f,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*f+x,t[10]=h-y*f}else if(e.order==="XZY"){let h=a*l,p=a*c,x=o*l,y=o*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+y,t[5]=a*u,t[9]=p*f-x,t[2]=x*f-p,t[6]=o*u,t[10]=y*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ag,e,Rg)}lookAt(e,t,n){let s=this.elements;return jn.subVectors(e,t),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),ps.crossVectors(n,jn),ps.lengthSq()===0&&(Math.abs(n.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),ps.crossVectors(n,jn)),ps.normalize(),tl.crossVectors(jn,ps),s[0]=ps.x,s[4]=tl.x,s[8]=jn.x,s[1]=ps.y,s[5]=tl.y,s[9]=jn.y,s[2]=ps.z,s[6]=tl.z,s[10]=jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],p=n[13],x=n[2],y=n[6],g=n[10],m=n[14],M=n[3],_=n[7],S=n[11],A=n[15],T=s[0],L=s[4],E=s[8],I=s[12],U=s[1],O=s[5],X=s[9],J=s[13],H=s[2],Z=s[6],se=s[10],re=s[14],N=s[3],k=s[7],$=s[11],ae=s[15];return r[0]=a*T+o*U+l*H+c*N,r[4]=a*L+o*O+l*Z+c*k,r[8]=a*E+o*X+l*se+c*$,r[12]=a*I+o*J+l*re+c*ae,r[1]=u*T+f*U+h*H+p*N,r[5]=u*L+f*O+h*Z+p*k,r[9]=u*E+f*X+h*se+p*$,r[13]=u*I+f*J+h*re+p*ae,r[2]=x*T+y*U+g*H+m*N,r[6]=x*L+y*O+g*Z+m*k,r[10]=x*E+y*X+g*se+m*$,r[14]=x*I+y*J+g*re+m*ae,r[3]=M*T+_*U+S*H+A*N,r[7]=M*L+_*O+S*Z+A*k,r[11]=M*E+_*X+S*se+A*$,r[15]=M*I+_*J+S*re+A*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],p=e[14],x=e[3],y=e[7],g=e[11],m=e[15],M=l*p-c*h,_=o*p-c*f,S=o*h-l*f,A=a*p-c*u,T=a*h-l*u,L=a*f-o*u;return t*(y*M-g*_+m*S)-n*(x*M-g*A+m*T)+s*(x*_-y*A+m*L)-r*(x*S-y*T+g*L)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],p=e[11],x=e[12],y=e[13],g=e[14],m=e[15],M=t*o-n*a,_=t*l-s*a,S=t*c-r*a,A=n*l-s*o,T=n*c-r*o,L=s*c-r*l,E=u*y-f*x,I=u*g-h*x,U=u*m-p*x,O=f*g-h*y,X=f*m-p*y,J=h*m-p*g,H=M*J-_*X+S*O+A*U-T*I+L*E;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Z=1/H;return e[0]=(o*J-l*X+c*O)*Z,e[1]=(s*X-n*J-r*O)*Z,e[2]=(y*L-g*T+m*A)*Z,e[3]=(h*T-f*L-p*A)*Z,e[4]=(l*U-a*J-c*I)*Z,e[5]=(t*J-s*U+r*I)*Z,e[6]=(g*S-x*L-m*_)*Z,e[7]=(u*L-h*S+p*_)*Z,e[8]=(a*X-o*U+c*E)*Z,e[9]=(n*U-t*X-r*E)*Z,e[10]=(x*T-y*S+m*M)*Z,e[11]=(f*S-u*T-p*M)*Z,e[12]=(o*I-a*O-l*E)*Z,e[13]=(t*O-n*I+s*E)*Z,e[14]=(y*_-x*A-g*M)*Z,e[15]=(u*A-f*_+h*M)*Z,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,f=o+o,h=r*c,p=r*u,x=r*f,y=a*u,g=a*f,m=o*f,M=l*c,_=l*u,S=l*f,A=n.x,T=n.y,L=n.z;return s[0]=(1-(y+m))*A,s[1]=(p+S)*A,s[2]=(x-_)*A,s[3]=0,s[4]=(p-S)*T,s[5]=(1-(h+m))*T,s[6]=(g+M)*T,s[7]=0,s[8]=(x+_)*L,s[9]=(g-M)*L,s[10]=(1-(h+y))*L,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=pr.set(s[0],s[1],s[2]).length(),o=pr.set(s[4],s[5],s[6]).length(),l=pr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ai.copy(this);let c=1/a,u=1/o,f=1/l;return ai.elements[0]*=c,ai.elements[1]*=c,ai.elements[2]*=c,ai.elements[4]*=u,ai.elements[5]*=u,ai.elements[6]*=u,ai.elements[8]*=f,ai.elements[9]*=f,ai.elements[10]*=f,t.setFromRotationMatrix(ai),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=hi,l=!1){let c=this.elements,u=2*r/(t-e),f=2*r/(n-s),h=(t+e)/(t-e),p=(n+s)/(n-s),x,y;if(l)x=r/(a-r),y=a*r/(a-r);else if(o===hi)x=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Fr)x=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=hi,l=!1){let c=this.elements,u=2/(t-e),f=2/(n-s),h=-(t+e)/(t-e),p=-(n+s)/(n-s),x,y;if(l)x=1/(a-r),y=a/(a-r);else if(o===hi)x=-2/(a-r),y=-(a+r)/(a-r);else if(o===Fr)x=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=x,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};sc.prototype.isMatrix4=!0;var Qe=sc,pr=new B,ai=new Qe,Ag=new B(0,0,0),Rg=new B(1,1,1),ps=new B,tl=new B,jn=new B,lf=new Qe,cf=new $t,Kn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-at(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(at(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-at(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return lf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(lf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return cf.setFromEuler(this),this.setFromQuaternion(cf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Kn.DEFAULT_ORDER="XYZ";var Or=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Cg=0,hf=new B,mr=new $t,Gi=new Qe,nl=new B,ya=new B,Pg=new B,Ig=new $t,uf=new B(1,0,0),df=new B(0,1,0),ff=new B(0,0,1),pf={type:"added"},Lg={type:"removed"},gr={type:"childadded",child:null},Th={type:"childremoved",child:null},yt=class i extends fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cg++}),this.uuid=ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new B,t=new Kn,n=new $t,s=new B(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qe},normalMatrix:{value:new tt}}),this.matrix=new Qe,this.matrixWorld=new Qe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return mr.setFromAxisAngle(e,t),this.quaternion.multiply(mr),this}rotateOnWorldAxis(e,t){return mr.setFromAxisAngle(e,t),this.quaternion.premultiply(mr),this}rotateX(e){return this.rotateOnAxis(uf,e)}rotateY(e){return this.rotateOnAxis(df,e)}rotateZ(e){return this.rotateOnAxis(ff,e)}translateOnAxis(e,t){return hf.copy(e).applyQuaternion(this.quaternion),this.position.add(hf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(uf,e)}translateY(e){return this.translateOnAxis(df,e)}translateZ(e){return this.translateOnAxis(ff,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?nl.copy(e):nl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ya.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gi.lookAt(ya,nl,this.up):Gi.lookAt(nl,ya,this.up),this.quaternion.setFromRotationMatrix(Gi),s&&(Gi.extractRotation(s.matrixWorld),mr.setFromRotationMatrix(Gi),this.quaternion.premultiply(mr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pf),gr.child=e,this.dispatchEvent(gr),gr.child=null):Je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Lg),Th.child=e,this.dispatchEvent(Th),Th.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pf),gr.child=e,this.dispatchEvent(gr),gr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ya,e,Pg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ya,Ig,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),f=a(e.shapes),h=a(e.skeletons),p=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};yt.DEFAULT_UP=new B(0,1,0);yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xn=class extends yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Dg={type:"move"},kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,n),m=this._getHandJoint(c,y);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),p=.02,x=.005;c.inputState.pinching&&h>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Dg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Xn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Rp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ms={h:0,s:0,l:0},il={h:0,s:0,l:0};function Ah(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ie=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Nt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,ht.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ht.workingColorSpace){if(e=Au(e,1),t=at(t,0,1),n=at(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ah(a,r,e+1/3),this.g=Ah(a,r,e),this.b=Ah(a,r,e-1/3)}return ht.colorSpaceToWorking(this,s),this}setStyle(e,t=Nt){function n(r){r!==void 0&&parseFloat(r)<1&&Xe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Xe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Xe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Nt){let n=Rp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Xe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zi(e.r),this.g=Zi(e.g),this.b=Zi(e.b),this}copyLinearToSRGB(e){return this.r=Ir(e.r),this.g=Ir(e.g),this.b=Ir(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nt){return ht.workingToColorSpace(Mn.copy(this),e),Math.round(at(Mn.r*255,0,255))*65536+Math.round(at(Mn.g*255,0,255))*256+Math.round(at(Mn.b*255,0,255))}getHexString(e=Nt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(Mn.copy(this),t);let n=Mn.r,s=Mn.g,r=Mn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(Mn.copy(this),t),e.r=Mn.r,e.g=Mn.g,e.b=Mn.b,e}getStyle(e=Nt){ht.workingToColorSpace(Mn.copy(this),e);let t=Mn.r,n=Mn.g,s=Mn.b;return e!==Nt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ms),this.setHSL(ms.h+e,ms.s+t,ms.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ms),e.getHSL(il);let n=Da(ms.h,il.h,t),s=Da(ms.s,il.s,t),r=Da(ms.l,il.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new Ie;Ie.NAMES=Rp;var $i=class extends yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kn,this.environmentIntensity=1,this.environmentRotation=new Kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},oi=new B,Wi=new B,Rh=new B,ji=new B,br=new B,xr=new B,mf=new B,Ch=new B,Ph=new B,Ih=new B,Lh=new It,Dh=new It,Fh=new It,Yi=class i{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),oi.subVectors(e,t),s.cross(oi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){oi.subVectors(s,t),Wi.subVectors(n,t),Rh.subVectors(e,t);let a=oi.dot(oi),o=oi.dot(Wi),l=oi.dot(Rh),c=Wi.dot(Wi),u=Wi.dot(Rh),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let h=1/f,p=(c*l-o*u)*h,x=(a*u-o*l)*h;return r.set(1-p-x,x,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ji)===null?!1:ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ji.x),l.addScaledVector(a,ji.y),l.addScaledVector(o,ji.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Lh.setScalar(0),Dh.setScalar(0),Fh.setScalar(0),Lh.fromBufferAttribute(e,t),Dh.fromBufferAttribute(e,n),Fh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Lh,r.x),a.addScaledVector(Dh,r.y),a.addScaledVector(Fh,r.z),a}static isFrontFacing(e,t,n,s){return oi.subVectors(n,t),Wi.subVectors(e,t),oi.cross(Wi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return oi.subVectors(this.c,this.b),Wi.subVectors(this.a,this.b),oi.cross(Wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;br.subVectors(s,n),xr.subVectors(r,n),Ch.subVectors(e,n);let l=br.dot(Ch),c=xr.dot(Ch);if(l<=0&&c<=0)return t.copy(n);Ph.subVectors(e,s);let u=br.dot(Ph),f=xr.dot(Ph);if(u>=0&&f<=u)return t.copy(s);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(br,a);Ih.subVectors(e,r);let p=br.dot(Ih),x=xr.dot(Ih);if(x>=0&&p<=x)return t.copy(r);let y=p*c-l*x;if(y<=0&&c>=0&&x<=0)return o=c/(c-x),t.copy(n).addScaledVector(xr,o);let g=u*x-p*f;if(g<=0&&f-u>=0&&p-x>=0)return mf.subVectors(r,s),o=(f-u)/(f-u+(p-x)),t.copy(s).addScaledVector(mf,o);let m=1/(g+y+h);return a=y*m,o=h*m,t.copy(n).addScaledVector(br,a).addScaledVector(xr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Gt=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(li.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(li.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=li.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,li):li.fromBufferAttribute(r,a),li.applyMatrix4(e.matrixWorld),this.expandByPoint(li);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),sl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),sl.copy(n.boundingBox)),sl.applyMatrix4(e.matrixWorld),this.union(sl)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,li),li.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Sa),rl.subVectors(this.max,Sa),vr.subVectors(e.a,Sa),_r.subVectors(e.b,Sa),yr.subVectors(e.c,Sa),gs.subVectors(_r,vr),bs.subVectors(yr,_r),Fs.subVectors(vr,yr);let t=[0,-gs.z,gs.y,0,-bs.z,bs.y,0,-Fs.z,Fs.y,gs.z,0,-gs.x,bs.z,0,-bs.x,Fs.z,0,-Fs.x,-gs.y,gs.x,0,-bs.y,bs.x,0,-Fs.y,Fs.x,0];return!Nh(t,vr,_r,yr,rl)||(t=[1,0,0,0,1,0,0,0,1],!Nh(t,vr,_r,yr,rl))?!1:(al.crossVectors(gs,bs),t=[al.x,al.y,al.z],Nh(t,vr,_r,yr,rl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(li).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},qi=[new B,new B,new B,new B,new B,new B,new B,new B],li=new B,sl=new Gt,vr=new B,_r=new B,yr=new B,gs=new B,bs=new B,Fs=new B,Sa=new B,rl=new B,al=new B,Ns=new B;function Nh(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ns.fromArray(i,r);let o=s.x*Math.abs(Ns.x)+s.y*Math.abs(Ns.y)+s.z*Math.abs(Ns.z),l=e.dot(Ns),c=t.dot(Ns),u=n.dot(Ns);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Ji=Fg();function Fg(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[l]=c|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function Ng(i){Math.abs(i)>65504&&Xe("DataUtils.toHalfFloat(): Value out of range."),i=at(i,-65504,65504),Ji.floatView[0]=i;let e=Ji.uint32View[0],t=e>>23&511;return Ji.baseTable[t]+((e&8388607)>>Ji.shiftTable[t])}function Ug(i){let e=i>>10;return Ji.uint32View[0]=Ji.mantissaTable[Ji.offsetTable[e]+(i&1023)]+Ji.exponentTable[e],Ji.floatView[0]}var pi=class{static toHalfFloat(e){return Ng(e)}static fromHalfFloat(e){return Ug(e)}},Xt=new B,ol=new ke,Bg=0,Pt=class extends fi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Eu,this.updateRanges=[],this.gpuType=xn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ol.fromBufferAttribute(this,t),ol.applyMatrix3(e),this.setXY(t,ol.x,ol.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ci(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Rt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ci(t,this.array)),t}setX(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ci(t,this.array)),t}setY(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ci(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ci(t,this.array)),t}setW(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),s=Rt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),s=Rt(s,this.array),r=Rt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var Ba=class extends Pt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Oa=class extends Pt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var cn=class extends Pt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Og=new Gt,Ma=new B,Uh=new B,Ln=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Og.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ma.subVectors(e,this.center);let t=Ma.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ma,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Uh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ma.copy(e.center).add(Uh)),this.expandByPoint(Ma.copy(e.center).sub(Uh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},kg=0,Jn=new Qe,Bh=new yt,Sr=new B,qn=new Gt,wa=new Gt,ln=new B,Ht=class i extends fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kg++}),this.uuid=ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(rg(e)?Oa:Ba)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Jn.makeRotationFromQuaternion(e),this.applyMatrix4(Jn),this}rotateX(e){return Jn.makeRotationX(e),this.applyMatrix4(Jn),this}rotateY(e){return Jn.makeRotationY(e),this.applyMatrix4(Jn),this}rotateZ(e){return Jn.makeRotationZ(e),this.applyMatrix4(Jn),this}translate(e,t,n){return Jn.makeTranslation(e,t,n),this.applyMatrix4(Jn),this}scale(e,t,n){return Jn.makeScale(e,t,n),this.applyMatrix4(Jn),this}lookAt(e){return Bh.lookAt(e),Bh.updateMatrix(),this.applyMatrix4(Bh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Sr).negate(),this.translate(Sr.x,Sr.y,Sr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new cn(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];qn.setFromBufferAttribute(r),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,qn.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let n=this.boundingSphere.center;if(qn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];wa.setFromBufferAttribute(o),this.morphTargetsRelative?(ln.addVectors(qn.min,wa.min),qn.expandByPoint(ln),ln.addVectors(qn.max,wa.max),qn.expandByPoint(ln)):(qn.expandByPoint(wa.min),qn.expandByPoint(wa.max))}qn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)ln.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ln));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)ln.fromBufferAttribute(o,c),l&&(Sr.fromBufferAttribute(e,c),ln.add(Sr)),s=Math.max(s,n.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Pt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[];for(let E=0;E<n.count;E++)o[E]=new B,l[E]=new B;let c=new B,u=new B,f=new B,h=new ke,p=new ke,x=new ke,y=new B,g=new B;function m(E,I,U){c.fromBufferAttribute(n,E),u.fromBufferAttribute(n,I),f.fromBufferAttribute(n,U),h.fromBufferAttribute(r,E),p.fromBufferAttribute(r,I),x.fromBufferAttribute(r,U),u.sub(c),f.sub(c),p.sub(h),x.sub(h);let O=1/(p.x*x.y-x.x*p.y);isFinite(O)&&(y.copy(u).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(O),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(O),o[E].add(y),o[I].add(y),o[U].add(y),l[E].add(g),l[I].add(g),l[U].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let E=0,I=M.length;E<I;++E){let U=M[E],O=U.start,X=U.count;for(let J=O,H=O+X;J<H;J+=3)m(e.getX(J+0),e.getX(J+1),e.getX(J+2))}let _=new B,S=new B,A=new B,T=new B;function L(E){A.fromBufferAttribute(s,E),T.copy(A);let I=o[E];_.copy(I),_.sub(A.multiplyScalar(A.dot(I))).normalize(),S.crossVectors(T,I);let O=S.dot(l[E])<0?-1:1;a.setXYZW(E,_.x,_.y,_.z,O)}for(let E=0,I=M.length;E<I;++E){let U=M[E],O=U.start,X=U.count;for(let J=O,H=O+X;J<H;J+=3)L(e.getX(J+0)),L(e.getX(J+1)),L(e.getX(J+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Pt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);let s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,u=new B,f=new B;if(e)for(let h=0,p=e.count;h<p;h+=3){let x=e.getX(h+0),y=e.getX(h+1),g=e.getX(h+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,g),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),o.add(u),l.add(u),c.add(u),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,p=t.count;h<p;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ln.fromBufferAttribute(e,t),ln.normalize(),e.setXYZ(t,ln.x,ln.y,ln.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,f=o.normalized,h=new c.constructor(l.length*u),p=0,x=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?p=l[y]*o.data.stride+o.offset:p=l[y]*u;for(let m=0;m<u;m++)h[x++]=c[p++]}return new Pt(h,u,f)}if(this.index===null)return Xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){let h=c[u],p=e(h,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let p=c[f];u.push(p.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,p=f.length;h<p;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},_s=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Eu,this.updateRanges=[],this.version=0,this.uuid=ui()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ui()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ui()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}},In=new B,Ei=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)In.fromBufferAttribute(this,t),In.applyMatrix4(e),this.setXYZ(t,In.x,In.y,In.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)In.fromBufferAttribute(this,t),In.applyNormalMatrix(e),this.setXYZ(t,In.x,In.y,In.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)In.fromBufferAttribute(this,t),In.transformDirection(e),this.setXYZ(t,In.x,In.y,In.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ci(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Rt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ci(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ci(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ci(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ci(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),s=Rt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),s=Rt(s,this.array),r=Rt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Na("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Pt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Na("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Oh=new B,zg=new B,Hg=new tt,wn=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Oh.subVectors(n,t).cross(zg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Oh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Hg.getNormalMatrix(e),s=this.coplanarPoint(Oh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Vg=0,en=class extends fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vg++}),this.uuid=ui(),this.name="",this.type="Material",this.blending=qr,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hu,this.blendDst=uu,this.blendEquation=Ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=Lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pl,this.stencilZFail=Pl,this.stencilZPass=Pl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Xe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Xe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ie().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new wn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ke().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ke().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},zr=class extends en{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Mr,Ea=new B,wr=new B,Er=new B,Tr=new ke,Ta=new ke,Cp=new Qe,ll=new B,Aa=new B,cl=new B,gf=new ke,kh=new ke,bf=new ke,ka=class extends yt{constructor(e=new zr){if(super(),this.isSprite=!0,this.type="Sprite",Mr===void 0){Mr=new Ht;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new _s(t,5);Mr.setIndex([0,1,2,0,2,3]),Mr.setAttribute("position",new Ei(n,3,0,!1)),Mr.setAttribute("uv",new Ei(n,2,3,!1))}this.geometry=Mr,this.material=e,this.center=new ke(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Je('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),wr.setFromMatrixScale(this.matrixWorld),Cp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Er.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&wr.multiplyScalar(-Er.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;hl(ll.set(-.5,-.5,0),Er,a,wr,s,r),hl(Aa.set(.5,-.5,0),Er,a,wr,s,r),hl(cl.set(.5,.5,0),Er,a,wr,s,r),gf.set(0,0),kh.set(1,0),bf.set(1,1);let o=e.ray.intersectTriangle(ll,Aa,cl,!1,Ea);if(o===null&&(hl(Aa.set(-.5,.5,0),Er,a,wr,s,r),kh.set(0,1),o=e.ray.intersectTriangle(ll,cl,Aa,!1,Ea),o===null))return;let l=e.ray.origin.distanceTo(Ea);l<e.near||l>e.far||t.push({distance:l,point:Ea.clone(),uv:Yi.getInterpolation(Ea,ll,Aa,cl,gf,kh,bf,new ke),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function hl(i,e,t,n,s,r){Tr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Ta.x=r*Tr.x-s*Tr.y,Ta.y=s*Tr.x+r*Tr.y):Ta.copy(Tr),i.copy(e),i.x+=Ta.x,i.y+=Ta.y,i.applyMatrix4(Cp)}var Xi=new B,zh=new B,ul=new B,dl=new B,Ti=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xi.copy(this.origin).addScaledVector(this.direction,t),Xi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){zh.copy(e).add(t).multiplyScalar(.5),ul.copy(t).sub(e).normalize(),dl.copy(this.origin).sub(zh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ul),o=dl.dot(this.direction),l=-dl.dot(ul),c=dl.lengthSq(),u=Math.abs(1-a*a),f,h,p,x;if(u>0)if(f=a*l-o,h=a*o-l,x=r*u,f>=0)if(h>=-x)if(h<=x){let y=1/u;f*=y,h*=y,p=f*(f+a*h+2*o)+h*(a*f+h+2*l)+c}else h=r,f=Math.max(0,-(a*h+o)),p=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(a*h+o)),p=-f*f+h*(h+2*l)+c;else h<=-x?(f=Math.max(0,-(-a*r+o)),h=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+h*(h+2*l)+c):h<=x?(f=0,h=Math.min(Math.max(-r,-l),r),p=h*(h+2*l)+c):(f=Math.max(0,-(a*r+o)),h=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+h*(h+2*l)+c);else h=a>0?-r:r,f=Math.max(0,-(a*h+o)),p=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(zh).addScaledVector(ul,h),p}intersectSphere(e,t){if(e.radius<0)return null;Xi.subVectors(e.center,this.origin);let n=Xi.dot(this.direction),s=Xi.dot(Xi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(o=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Xi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=e.x-a.x,h=e.y-a.y,p=e.z-a.z,x=t.x-a.x,y=t.y-a.y,g=t.z-a.z,m=n.x-a.x,M=n.y-a.y,_=n.z-a.z,S=Math.abs(l),A=Math.abs(c),T=Math.abs(u),L,E,I,U,O,X,J,H,Z,se,re,N;if(S>=A&&S>=T?(I=l,X=f,Z=x,N=m,l>=0?(L=c,E=u,U=h,O=p,J=y,H=g,se=M,re=_):(L=u,E=c,U=p,O=h,J=g,H=y,se=_,re=M)):A>=T?(I=c,X=h,Z=y,N=M,c>=0?(L=u,E=l,U=p,O=f,J=g,H=x,se=_,re=m):(L=l,E=u,U=f,O=p,J=x,H=g,se=m,re=_)):(I=u,X=p,Z=g,N=_,u>=0?(L=l,E=c,U=f,O=h,J=x,H=y,se=m,re=M):(L=c,E=l,U=h,O=f,J=y,H=x,se=M,re=m)),I===0)return null;let k=L/I,$=E/I,ae=1/I,Ve=U-k*X,Re=O-$*X,gt=J-k*Z,et=H-$*Z,ct=se-k*N,Q=re-$*N,de=ct*et-Q*gt,De=Ve*Q-Re*ct,$e=gt*Re-et*Ve;if(s){if(de<0||De<0||$e<0)return null}else if((de<0||De<0||$e<0)&&(de>0||De>0||$e>0))return null;let Be=de+De+$e;if(Be===0)return null;let nt=ae*(de*X+De*Z+$e*N);return(Be>0?nt<0:nt>0)?null:this.at(nt/Be,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},On=class extends en{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=ao,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},xf=new Qe,Us=new Ti,fl=new Ln,vf=new B,pl=new B,ml=new B,gl=new B,Hh=new B,bl=new B,_f=new B,xl=new B,vt=class extends yt{constructor(e=new Ht,t=new On){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){bl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],f=r[l];u!==0&&(Hh.fromBufferAttribute(f,e),a?bl.addScaledVector(Hh,u):bl.addScaledVector(Hh.sub(t),u))}t.add(bl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fl.copy(n.boundingSphere),fl.applyMatrix4(r),Us.copy(e.ray).recast(e.near),!(fl.containsPoint(Us.origin)===!1&&(Us.intersectSphere(fl,vf)===null||Us.origin.distanceToSquared(vf)>(e.far-e.near)**2))&&(xf.copy(r).invert(),Us.copy(e.ray).applyMatrix4(xf),!(n.boundingBox!==null&&Us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Us)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,y=h.length;x<y;x++){let g=h[x],m=a[g.materialIndex],M=Math.max(g.start,p.start),_=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let S=M,A=_;S<A;S+=3){let T=o.getX(S),L=o.getX(S+1),E=o.getX(S+2);s=vl(this,m,e,n,c,u,f,T,L,E),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let g=x,m=y;g<m;g+=3){let M=o.getX(g),_=o.getX(g+1),S=o.getX(g+2);s=vl(this,a,e,n,c,u,f,M,_,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,y=h.length;x<y;x++){let g=h[x],m=a[g.materialIndex],M=Math.max(g.start,p.start),_=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let S=M,A=_;S<A;S+=3){let T=S,L=S+1,E=S+2;s=vl(this,m,e,n,c,u,f,T,L,E),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let g=x,m=y;g<m;g+=3){let M=g,_=g+1,S=g+2;s=vl(this,a,e,n,c,u,f,M,_,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Gg(i,e,t,n,s,r,a,o){let l;if(e.side===gn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Ii,o),l===null)return null;xl.copy(o),xl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(xl);return c<t.near||c>t.far?null:{distance:c,point:xl.clone(),object:i}}function vl(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,pl),i.getVertexPosition(l,ml),i.getVertexPosition(c,gl);let u=Gg(i,e,t,n,pl,ml,gl,_f);if(u){let f=new B;Yi.getBarycoord(_f,pl,ml,gl,f),s&&(u.uv=Yi.getInterpolatedAttribute(s,o,l,c,f,new ke)),r&&(u.uv1=Yi.getInterpolatedAttribute(r,o,l,c,f,new ke)),a&&(u.normal=Yi.getInterpolatedAttribute(a,o,l,c,f,new B),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new B,materialIndex:0};Yi.getNormal(pl,ml,gl,h.normal),u.face=h,u.barycoord=f}return u}var Ra=new It,yf=new It,Sf=new It,Wg=new It,Mf=new Qe,_l=new B,Vh=new Ln,wf=new Qe,Gh=new Ti,za=class extends vt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Xh,this.bindMatrix=new Qe,this.bindMatrixInverse=new Qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Gt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,_l),this.boundingBox.expandByPoint(_l)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ln),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,_l),this.boundingSphere.expandByPoint(_l)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vh.copy(this.boundingSphere),Vh.applyMatrix4(s),e.ray.intersectsSphere(Vh)!==!1&&(wf.copy(s).invert(),Gh.copy(e.ray).applyMatrix4(wf),!(this.boundingBox!==null&&Gh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Gh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new It,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Xh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===fp?this.bindMatrixInverse.copy(this.bindMatrix).invert():Xe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;yf.fromBufferAttribute(s.attributes.skinIndex,e),Sf.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Ra.copy(t),t.set(0,0,0,0)):(Ra.set(...t,1),t.set(0,0,0)),Ra.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Sf.getComponent(r);if(a!==0){let o=yf.getComponent(r);Mf.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Wg.copy(Ra).applyMatrix4(Mf),a)}}return t.isVector4&&(t.w=Ra.w),t.applyMatrix4(this.bindMatrixInverse)}},Hr=class extends yt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ys=class extends Qt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=kt,u=kt,f,h){super(null,a,o,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ef=new Qe,jg=new Qe,Ha=class i{constructor(e=[],t=[]){this.uuid=ui(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Xe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Qe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:jg;Ef.multiplyMatrices(o,t[r]),Ef.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ys(t,e,e,jt,xn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Xe("Skeleton: No bone found with UUID:",r),a=new Hr),this.bones.push(a),this.boneInverses.push(new Qe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},Ai=class extends Pt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ar=new Qe,Tf=new Qe,yl=[],Af=new Gt,qg=new Qe,Ca=new vt,Pa=new Ln,Vs=class extends vt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ai(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,qg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Gt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ar),Af.copy(e.boundingBox).applyMatrix4(Ar),this.boundingBox.union(Af)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ln),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ar),Pa.copy(e.boundingSphere).applyMatrix4(Ar),this.boundingSphere.union(Pa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ca.geometry=this.geometry,Ca.material=this.material,Ca.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pa.copy(this.boundingSphere),Pa.applyMatrix4(n),e.ray.intersectsSphere(Pa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ar),Tf.multiplyMatrices(n,Ar),Ca.matrixWorld=Tf,Ca.raycast(e,yl);for(let a=0,o=yl.length;a<o;a++){let l=yl[a];l.instanceId=r,l.object=this,t.push(l)}yl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ai(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ys(new Float32Array(s*this.count),s,this.count,ls,xn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Bs=new Ln,Xg=new ke(.5,.5),Sl=new B,Vr=class{constructor(e=new wn,t=new wn,n=new wn,s=new wn,r=new wn,a=new wn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=hi,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],p=r[7],x=r[8],y=r[9],g=r[10],m=r[11],M=r[12],_=r[13],S=r[14],A=r[15];if(s[0].setComponents(c-a,p-u,m-x,A-M).normalize(),s[1].setComponents(c+a,p+u,m+x,A+M).normalize(),s[2].setComponents(c+o,p+f,m+y,A+_).normalize(),s[3].setComponents(c-o,p-f,m-y,A-_).normalize(),n)s[4].setComponents(l,h,g,S).normalize(),s[5].setComponents(c-l,p-h,m-g,A-S).normalize();else if(s[4].setComponents(c-l,p-h,m-g,A-S).normalize(),t===hi)s[5].setComponents(c+l,p+h,m+g,A+S).normalize();else if(t===Fr)s[5].setComponents(l,h,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Bs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Bs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Bs)}intersectsSprite(e){Bs.center.set(0,0,0);let t=Xg.distanceTo(e.center);return Bs.radius=.7071067811865476+t,Bs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Bs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Sl.x=s.normal.x>0?e.max.x:e.min.x,Sl.y=s.normal.y>0?e.max.y:e.min.y,Sl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Sl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ri=class extends en{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ie(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Vl=new B,Gl=new B,Rf=new Qe,Ia=new Ti,Ml=new Ln,Wh=new B,Cf=new B,Qi=class extends yt{constructor(e=new Ht,t=new Ri){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Vl.fromBufferAttribute(t,s-1),Gl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Vl.distanceTo(Gl);e.setAttribute("lineDistance",new cn(n,1))}else Xe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ml.copy(n.boundingSphere),Ml.applyMatrix4(s),Ml.radius+=r,e.ray.intersectsSphere(Ml)===!1)return;Rf.copy(s).invert(),Ia.copy(e.ray).applyMatrix4(Rf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let p=Math.max(0,a.start),x=Math.min(u.count,a.start+a.count);for(let y=p,g=x-1;y<g;y+=c){let m=u.getX(y),M=u.getX(y+1),_=wl(this,e,Ia,l,m,M,y);_&&t.push(_)}if(this.isLineLoop){let y=u.getX(x-1),g=u.getX(p),m=wl(this,e,Ia,l,y,g,x-1);m&&t.push(m)}}else{let p=Math.max(0,a.start),x=Math.min(h.count,a.start+a.count);for(let y=p,g=x-1;y<g;y+=c){let m=wl(this,e,Ia,l,y,y+1,y);m&&t.push(m)}if(this.isLineLoop){let y=wl(this,e,Ia,l,x-1,p,x-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function wl(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Vl.fromBufferAttribute(o,s),Gl.fromBufferAttribute(o,r),t.distanceSqToSegment(Vl,Gl,Wh,Cf)>n)return;Wh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Wh);if(!(c<e.near||c>e.far))return{distance:c,point:Cf.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Pf=new B,If=new B,Gs=class extends Qi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Pf.fromBufferAttribute(t,s),If.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Pf.distanceTo(If);e.setAttribute("lineDistance",new cn(n,1))}else Xe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Va=class extends Qi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},es=class extends en{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Lf=new Qe,$h=new Ti,El=new Ln,Tl=new B,Ws=class extends yt{constructor(e=new Ht,t=new es){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),El.copy(n.boundingSphere),El.applyMatrix4(s),El.radius+=r,e.ray.intersectsSphere(El)===!1)return;Lf.copy(s).invert(),$h.copy(e.ray).applyMatrix4(Lf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let x=h,y=p;x<y;x++){let g=c.getX(x);Tl.fromBufferAttribute(f,g),Df(Tl,g,l,s,e,t,this)}}else{let h=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let x=h,y=p;x<y;x++)Tl.fromBufferAttribute(f,x),Df(Tl,x,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Df(i,e,t,n,s,r,a){let o=$h.distanceSqToPoint(i);if(o<t){let l=new B;$h.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ga=class extends Qt{constructor(e=[],t=Es,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Wa=class extends Qt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Zn=class extends Qt{constructor(e,t,n=Dn,s,r,a,o=kt,l=kt,c,u=wi,f=1){if(u!==wi&&u!==Ts)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Br(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Wl=class extends Zn{constructor(e,t=Dn,n=Es,s,r,a=kt,o=kt,l,c=wi){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ja=class extends Qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ss=class i extends Ht{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],f=[],h=0,p=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new cn(c,3)),this.setAttribute("normal",new cn(u,3)),this.setAttribute("uv",new cn(f,2));function x(y,g,m,M,_,S,A,T,L,E,I){let U=S/L,O=A/E,X=S/2,J=A/2,H=T/2,Z=L+1,se=E+1,re=0,N=0,k=new B;for(let $=0;$<se;$++){let ae=$*O-J;for(let Ve=0;Ve<Z;Ve++){let Re=Ve*U-X;k[y]=Re*M,k[g]=ae*_,k[m]=H,c.push(k.x,k.y,k.z),k[y]=0,k[g]=0,k[m]=T>0?1:-1,u.push(k.x,k.y,k.z),f.push(Ve/L),f.push(1-$/E),re+=1}}for(let $=0;$<E;$++)for(let ae=0;ae<L;ae++){let Ve=h+ae+Z*$,Re=h+ae+Z*($+1),gt=h+(ae+1)+Z*($+1),et=h+(ae+1)+Z*$;l.push(Ve,Re,et),l.push(Re,gt,et),N+=6}o.addGroup(p,N,I),p+=N,h+=re}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var mi=class i extends Ht{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,f=e/o,h=t/l,p=[],x=[],y=[],g=[];for(let m=0;m<u;m++){let M=m*h-a;for(let _=0;_<c;_++){let S=_*f-r;x.push(S,-M,0),y.push(0,0,1),g.push(_/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<o;M++){let _=M+c*m,S=M+c*(m+1),A=M+1+c*(m+1),T=M+1+c*m;p.push(_,S,T),p.push(S,A,T)}this.setIndex(p),this.setAttribute("position",new cn(x,3)),this.setAttribute("normal",new cn(y,3)),this.setAttribute("uv",new cn(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var qa=class extends en{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ie(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function Qs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Ff(s))s.isRenderTargetTexture?(Xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Ff(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Cn(i){let e={};for(let t=0;t<i.length;t++){let n=Qs(i[t]);for(let s in n)e[s]=n[s]}return e}function Ff(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Kg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ru(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}var Pp={clone:Qs,merge:Cn},Yg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pn=class extends en{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yg,this.fragmentShader=Jg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qs(e.uniforms),this.uniformsGroups=Kg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ie().setHex(s.value);break;case"v2":this.uniforms[n].value=new ke().fromArray(s.value);break;case"v3":this.uniforms[n].value=new B().fromArray(s.value);break;case"v4":this.uniforms[n].value=new It().fromArray(s.value);break;case"m3":this.uniforms[n].value=new tt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Qe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},jl=class extends pn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},En=class extends en{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$s,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Tn=class extends En{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ke(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return at(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Xa=class extends en{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ie(16777215),this.specular=new Ie(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$s,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=ao,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ka=class extends en{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$s,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},js=class extends en{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$s,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=ao,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ql=class extends en{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Xl=class extends en{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function vs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Il(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Zg(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Nf(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function $g(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var Ci=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Kl=class extends Ci{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yh,endingEnd:Yh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Jh:r=e,o=2*t-n;break;case Zh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Jh:a=e,l=2*n-t;break;case Zh:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,p=this._weightNext,x=(n-t)/(s-t),y=x*x,g=y*x,m=-h*g+2*h*y-h*x,M=(1+h)*g+(-1.5-2*h)*y+(-.5+h)*x+1,_=(-1-p)*g+(1.5+p)*y+.5*x,S=p*g-p*y;for(let A=0;A!==o;++A)r[A]=m*a[u+A]+M*a[c+A]+_*a[l+A]+S*a[f+A];return r}},Yl=class extends Ci{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),f=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*f+a[l+h]*u;return r}},Jl=class extends Ci{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Zl=class extends Ci{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let x=(n-t)/(s-t),y=1-x;for(let g=0;g!==o;++g)r[g]=a[c+g]*y+a[l+g]*x;return r}let h=o*2,p=e-1;for(let x=0;x!==o;++x){let y=a[c+x],g=a[l+x],m=p*h+x*2,M=f[m],_=f[m+1],S=e*h+x*2,A=u[S],T=u[S+1],L=e0(n,t,M,A,s);r[x]=Ip(L,y,_,T,g)}return r}};function Ip(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Qg(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function e0(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Ip(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Qg(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var kn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=vs(t,this.TimeBufferType),this.values=vs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:vs(e.times,Array),values:vs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Il(e.settings)&&(n.settings={inTangents:vs(e.settings.inTangents,Array),outTangents:vs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Jl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Yl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Kl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Zl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ks:t=this.InterpolantFactoryMethodDiscrete;break;case zs:t=this.InterpolantFactoryMethodLinear;break;case Cl:t=this.InterpolantFactoryMethodSmooth;break;case Kh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Xe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ks;case this.InterpolantFactoryMethodLinear:return zs;case this.InterpolantFactoryMethodSmooth:return Cl;case this.InterpolantFactoryMethodBezier:return Kh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Il(this.settings)&&(Uf(this.settings.inTangents,e),Uf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Je("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Je("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Je("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Je("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&og(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Je("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Cl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*n,h=f-n,p=f+n;for(let x=0;x!==n;++x){let y=t[f+x];if(y!==t[h+x]||y!==t[p+x]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,h=a*n;for(let p=0;p!==n;++p)t[h+p]=t[f+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Il(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Uf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}kn.prototype.ValueTypeName="";kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=zs;var ts=class extends kn{constructor(e,t,n){super(e,t,n)}};ts.prototype.ValueTypeName="bool";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=ks;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Ya=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}};Ya.prototype.ValueTypeName="color";var ns=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}};ns.prototype.ValueTypeName="number";var $l=class extends Ci{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)$t.slerpFlat(r,0,a,c-o,a,c,l);return r}},is=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new $l(this.times,this.values,this.getValueSize(),e)}};is.prototype.ValueTypeName="quaternion";is.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends kn{constructor(e,t,n){super(e,t,n)}};ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=ks;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Ms=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}};Ms.prototype.ValueTypeName="vector";var Ja=class{constructor(e="",t=-1,n=[],s=pp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ui(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(n0(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(kn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let u=Zg(l);l=Nf(l,1,u),c=Nf(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new ns(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],u=c.name.match(r);if(u&&u.length>1){let f=u[1],h=s[f];h||(s[f]=h=[]),h.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function t0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ns;case"vector":case"vector2":case"vector3":case"vector4":return Ms;case"color":return Ya;case"quaternion":return is;case"bool":case"boolean":return ts;case"string":return ss}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function n0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=t0(i.type);if(i.times===void 0){let n=[],s=[];$g(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Il(i.settings)&&(t.settings={inTangents:vs(i.settings.inTangents,Float32Array),outTangents:vs(i.settings.outTangents,Float32Array)}),t}var Mi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Bf(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Bf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Bf(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Ql=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let p=c[f],x=c[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Lp=new Ql,mn=class{constructor(e){this.manager=e!==void 0?e:Lp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};mn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ki={},Qh=class extends Error{constructor(e,t){super(e),this.response=t}},$n=class extends mn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Mi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Ki[e]!==void 0){Ki[e].push({onLoad:t,onProgress:n,onError:s});return}Ki[e]=[],Ki[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Xe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Ki[e],f=c.body.getReader(),h=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=h?parseInt(h):0,x=p!==0,y=0,g=new ReadableStream({start(m){M();function M(){f.read().then(({done:_,value:S})=>{if(_)m.close();else{y+=S.byteLength;let A=new ProgressEvent("progress",{lengthComputable:x,loaded:y,total:p});for(let T=0,L=u.length;T<L;T++){let E=u[T];E.onProgress&&E.onProgress(A)}m.enqueue(S),M()}},_=>{m.error(_)})}}});return new Response(g)}else throw new Qh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(o),h=f&&f[1]?f[1].toLowerCase():void 0,p=new TextDecoder(h);return c.arrayBuffer().then(x=>p.decode(x))}}}).then(c=>{Mi.add(`file:${e}`,c);let u=Ki[e];delete Ki[e];for(let f=0,h=u.length;f<h;f++){let p=u[f];p.onLoad&&p.onLoad(c)}}).catch(c=>{let u=Ki[e];if(u===void 0)throw this.manager.itemError(e),c;delete Ki[e];for(let f=0,h=u.length;f<h;f++){let p=u[f];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Rr=new WeakMap,ec=class extends mn{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Mi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=Rr.get(a);f===void 0&&(f=[],Rr.set(a,f)),f.push({onLoad:t,onError:s})}return a}let o=Nr("img");function l(){u(),t&&t(this);let f=Rr.get(this)||[];for(let h=0;h<f.length;h++){let p=f[h];p.onLoad&&p.onLoad(this)}Rr.delete(this),r.manager.itemEnd(e)}function c(f){u(),s&&s(f),Mi.remove(`image:${e}`);let h=Rr.get(this)||[];for(let p=0;p<h.length;p++){let x=h[p];x.onError&&x.onError(f)}Rr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Mi.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var Za=class extends mn{constructor(e){super(e)}load(e,t,n,s){let r=this,a=new ys,o=new $n(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(e,function(l){let c;try{c=r.parse(l)}catch(u){s!==void 0?s(u):Je(u);return}r._applyTexData(a,c),t&&t(a,c)},n,s),a}createDataTexture(e){let t=new ys;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image!==void 0?e.image=t.image:t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data),e.wrapS=t.wrapS!==void 0?t.wrapS:Zt,e.wrapT=t.wrapT!==void 0?t.wrapT:Zt,e.magFilter=t.magFilter!==void 0?t.magFilter:Ct,e.minFilter=t.minFilter!==void 0?t.minFilter:Ct,e.anisotropy=t.anisotropy!==void 0?t.anisotropy:1,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=ei),t.mipmapCount===1&&(e.minFilter=Ct),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},qs=class extends mn{constructor(e){super(e)}load(e,t,n,s){let r=new Qt,a=new ec(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},ws=class extends yt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},$a=class extends ws{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ie(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},jh=new Qe,Of=new B,kf=new B,Gr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ke(512,512),this.mapType=Hn,this.map=null,this.mapPass=null,this.matrix=new Qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vr,this._frameExtents=new ke(1,1),this._viewportCount=1,this._viewports=[new It(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Of.setFromMatrixPosition(e.matrixWorld),t.position.copy(Of),kf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(kf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){jh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(jh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Fr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(jh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Al=new B,Rl=new $t,Si=new B,rs=class extends yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qe,this.projectionMatrix=new Qe,this.projectionMatrixInverse=new Qe,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Al,Rl,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Al,Rl,Si.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Al,Rl,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Al,Rl,Si.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},xs=new B,zf=new ke,Hf=new ke,Kt=class extends rs{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Hs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(La*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Hs*2*Math.atan(Math.tan(La*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){xs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xs.x,xs.y).multiplyScalar(-e/xs.z),xs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xs.x,xs.y).multiplyScalar(-e/xs.z)}getViewSize(e,t){return this.getViewBounds(e,zf,Hf),t.subVectors(Hf,zf)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(La*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},eu=class extends Gr{constructor(){super(new Kt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Hs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Xs=class extends ws{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new eu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},tu=class extends Gr{constructor(){super(new Kt(90,1,.5,500)),this.isPointLightShadow=!0}},as=class extends ws{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new tu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Qn=class extends rs{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},nu=class extends Gr{constructor(){super(new Qn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Pi=class extends ws{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.shadow=new nu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Qa=class extends ws{constructor(e,t,n=10,s=10){super(e,t),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=s}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e){return super.copy(e),this.width=e.width,this.height=e.height,this}toJSON(e){let t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}};var os=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},tc=class extends Ht{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},eo=class extends mn{constructor(e){super(e)}load(e,t,n,s){let r=this,a=new $n(r.manager);a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(e,function(o){try{t(r.parse(JSON.parse(o)))}catch(l){s?s(l):Je(l),r.manager.itemError(e)}},n,s)}parse(e){let t={},n={};function s(p,x){if(t[x]!==void 0)return t[x];let g=p.interleavedBuffers[x],m=r(p,g.buffer),M=el(g.type,m),_=new _s(M,g.stride);return _.uuid=g.uuid,g.usage!==void 0&&_.setUsage(g.usage),t[x]=_,_}function r(p,x){if(n[x]!==void 0)return n[x];let g=p.arrayBuffers[x],m=new Uint32Array(g).buffer;return n[x]=m,m}let a=e.isInstancedBufferGeometry?new tc:new Ht,o=e.data.index;if(o!==void 0){let p=el(o.type,o.array);a.setIndex(new Pt(p,1))}let l=e.data.attributes;for(let p in l){let x=l[p],y;if(x.isInterleavedBufferAttribute){let g=s(e.data,x.data);y=new Ei(g,x.itemSize,x.offset,x.normalized)}else{let g=el(x.type,x.array),m=x.isInstancedBufferAttribute?Ai:Pt;y=new m(g,x.itemSize,x.normalized)}x.name!==void 0&&(y.name=x.name),x.usage!==void 0&&y.setUsage(x.usage),x.gpuType!==void 0&&(y.gpuType=x.gpuType),a.setAttribute(p,y)}let c=e.data.morphAttributes;if(c)for(let p in c){let x=c[p],y=[];for(let g=0,m=x.length;g<m;g++){let M=x[g],_;if(M.isInterleavedBufferAttribute){let S=s(e.data,M.data);_=new Ei(S,M.itemSize,M.offset,M.normalized)}else{let S=el(M.type,M.array);_=new Pt(S,M.itemSize,M.normalized)}M.name!==void 0&&(_.name=M.name),M.usage!==void 0&&_.setUsage(M.usage),M.gpuType!==void 0&&(_.gpuType=M.gpuType),y.push(_)}a.morphAttributes[p]=y}e.data.morphTargetsRelative&&(a.morphTargetsRelative=!0);let f=e.data.groups||e.data.drawcalls||e.data.offsets;if(f!==void 0)for(let p=0,x=f.length;p!==x;++p){let y=f[p];a.addGroup(y.start,y.count,y.materialIndex)}let h=e.data.boundingSphere;return h!==void 0&&(a.boundingSphere=new Ln().fromJSON(h)),e.name&&(a.name=e.name),e.userData&&(a.userData=e.userData),a}};var qh=new WeakMap,to=class extends mn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Xe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Xe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Mi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{qh.has(a)===!0?(s&&s(qh.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Mi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),qh.set(l,c),Mi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Mi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Cr=-90,Pr=1,nc=class extends yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Kt(Cr,Pr,e,t);s.layers=this.layers,this.add(s);let r=new Kt(Cr,Pr,e,t);r.layers=this.layers,this.add(r);let a=new Kt(Cr,Pr,e,t);a.layers=this.layers,this.add(a);let o=new Kt(Cr,Pr,e,t);o.layers=this.layers,this.add(o);let l=new Kt(Cr,Pr,e,t);l.layers=this.layers,this.add(l);let c=new Kt(Cr,Pr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===hi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Fr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,p),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},ic=class extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Cu="\\[\\]\\.:\\/",i0=new RegExp("["+Cu+"]","g"),Pu="[^"+Cu+"]",s0="[^"+Cu.replace("\\.","")+"]",r0=/((?:WC+[\/:])*)/.source.replace("WC",Pu),a0=/(WCOD+)?/.source.replace("WCOD",s0),o0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pu),l0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pu),c0=new RegExp("^"+r0+a0+o0+l0+"$"),h0=["material","materials","bones","map"],iu=class{constructor(e,t,n){let s=n||Ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ft=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(i0,"")}static parseTrackName(e){let t=c0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);h0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Xe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Je("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ft.Composite=iu;Ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ft.prototype.GetterByBindingType=[Ft.prototype._getValue_direct,Ft.prototype._getValue_array,Ft.prototype._getValue_arrayElement,Ft.prototype._getValue_toArray];Ft.prototype.SetterByBindingTypeAndVersioning=[[Ft.prototype._setValue_direct,Ft.prototype._setValue_direct_setNeedsUpdate,Ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_array,Ft.prototype._setValue_array_setNeedsUpdate,Ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_arrayElement,Ft.prototype._setValue_arrayElement_setNeedsUpdate,Ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_fromArray,Ft.prototype._setValue_fromArray_setNeedsUpdate,Ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fS=new Float32Array(1);var Vf=new Qe,no=class{constructor(e,t,n=0,s=1/0){this.ray=new Ti(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Or,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Je("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Vf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Vf),this}intersectObject(e,t=!0,n=[]){return su(e,this,n,t),n.sort(Gf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)su(e[s],this,n,t);return n.sort(Gf),n}};function Gf(i,e){return i.distance-e.distance}function su(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)su(r[a],e,t,!0)}}var Wr=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=at(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(at(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Uu=class Uu{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Uu.prototype.isMatrix2=!0;var ru=Uu;var io=class extends Gs{constructor(e=10,t=10,n=4473924,s=8947848){n=new Ie(n),s=new Ie(s);let r=t/2,a=e/t,o=e/2,l=[],c=[];for(let h=0,p=0,x=-o;h<=t;h++,x+=a){l.push(-o,0,x,o,0,x),l.push(x,0,-o,x,0,o);let y=h===r?n:s;y.toArray(c,p),p+=3,y.toArray(c,p),p+=3,y.toArray(c,p),p+=3,y.toArray(c,p),p+=3}let u=new Ht;u.setAttribute("position",new cn(l,3)),u.setAttribute("color",new cn(c,3));let f=new Ri({vertexColors:!0,toneMapped:!1});super(u,f),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};var so=class extends Gs{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new Ht;r.setIndex(new Pt(n,1)),r.setAttribute("position",new cn(s,3)),super(r,new Ri({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};var ro=class extends fi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Iu(i,e,t,n){let s=u0(n);switch(t){case Su:return i*e;case ls:return i*e/s.components*s.byteLength;case hc:return i*e/s.components*s.byteLength;case Vn:return i*e*2/s.components*s.byteLength;case uc:return i*e*2/s.components*s.byteLength;case Mu:return i*e*3/s.components*s.byteLength;case jt:return i*e*4/s.components*s.byteLength;case dc:return i*e*4/s.components*s.byteLength;case co:case ho:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case uo:case fo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case pc:case gc:return Math.max(i,16)*Math.max(e,8)/4;case fc:case mc:return Math.max(i,8)*Math.max(e,8)/2;case bc:case xc:case _c:case yc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case vc:case po:case Sc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Mc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ec:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Tc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ac:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Rc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Cc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Pc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ic:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Lc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Dc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Fc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Nc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Uc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Bc:case Oc:case kc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case zc:case Hc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case mo:case Vc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function u0(i){switch(i){case Hn:case xu:return{byteLength:1,components:1};case Jr:case vu:case vn:return{byteLength:2,components:1};case lc:case cc:return{byteLength:2,components:4};case Dn:case oc:case xn:return{byteLength:4,components:1};case _u:case yu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function em(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function f0(i){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,f=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let u=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,u);else{f.sort((p,x)=>p.start-x.start);let h=0;for(let p=1;p<f.length;p++){let x=f[h],y=f[p];y.start<=x.start+x.count+1?x.count=Math.max(x.count,y.start+y.count-x.start):(++h,f[h]=y)}f.length=h+1;for(let p=0,x=f.length;p<x;p++){let y=f[p];i.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var p0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,m0=`#ifdef USE_ALPHAHASH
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
#endif`,g0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,b0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,x0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,v0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_0=`#ifdef USE_AOMAP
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
#endif`,y0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,S0=`#ifdef USE_BATCHING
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
#endif`,M0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,w0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,E0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,T0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,A0=`#ifdef USE_IRIDESCENCE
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
#endif`,R0=`#ifdef USE_BUMPMAP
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
#endif`,C0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,I0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,D0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,F0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,N0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,U0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,B0=`#define PI 3.141592653589793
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
} // validated`,O0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,k0=`vec3 transformedNormal = objectNormal;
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
#endif`,z0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,H0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,V0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,G0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,W0="gl_FragColor = linearToOutputTexel( gl_FragColor );",j0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,q0=`#ifdef USE_ENVMAP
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
#endif`,X0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,K0=`#ifdef USE_ENVMAP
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
#endif`,Y0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,J0=`#ifdef USE_ENVMAP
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
#endif`,Z0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Q0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,eb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tb=`#ifdef USE_GRADIENTMAP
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
}`,nb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ib=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rb=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ab=`#ifdef USE_ENVMAP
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
#endif`,ob=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ub=`PhysicalMaterial material;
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
#endif`,db=`uniform sampler2D dfgLUT;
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
}`,fb=`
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
#endif`,pb=`#if defined( RE_IndirectDiffuse )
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
#endif`,mb=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gb=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,bb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_b=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wb=`#if defined( USE_POINTS_UV )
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
#endif`,Eb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ab=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Cb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pb=`#ifdef USE_MORPHTARGETS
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
#endif`,Ib=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Db=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ub=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Bb=`#ifdef USE_NORMALMAP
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
#endif`,Ob=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Wb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Kb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$b=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Qb=`float getShadowMask() {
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
}`,ex=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tx=`#ifdef USE_SKINNING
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
#endif`,nx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ix=`#ifdef USE_SKINNING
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
#endif`,sx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ax=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ox=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lx=`#ifdef USE_TRANSMISSION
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
#endif`,cx=`#ifdef USE_TRANSMISSION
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
#endif`,hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,px=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mx=`uniform sampler2D t2D;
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
}`,gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_x=`#include <common>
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
}`,yx=`#if DEPTH_PACKING == 3200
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
}`,Sx=`#define DISTANCE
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
}`,Mx=`#define DISTANCE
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
}`,wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ex=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tx=`uniform float scale;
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
}`,Ax=`uniform vec3 diffuse;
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
}`,Rx=`#include <common>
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
}`,Cx=`uniform vec3 diffuse;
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
}`,Px=`#define LAMBERT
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
}`,Ix=`#define LAMBERT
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
}`,Lx=`#define MATCAP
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
}`,Dx=`#define MATCAP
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
}`,Fx=`#define NORMAL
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
}`,Nx=`#define NORMAL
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
}`,Ux=`#define PHONG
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
}`,Bx=`#define PHONG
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
}`,Ox=`#define STANDARD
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
}`,kx=`#define STANDARD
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
}`,zx=`#define TOON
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
}`,Hx=`#define TOON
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
}`,Vx=`uniform float size;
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
}`,Gx=`uniform vec3 diffuse;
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
}`,Wx=`#include <common>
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
}`,jx=`uniform vec3 color;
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
}`,qx=`uniform float rotation;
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
}`,Xx=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:p0,alphahash_pars_fragment:m0,alphamap_fragment:g0,alphamap_pars_fragment:b0,alphatest_fragment:x0,alphatest_pars_fragment:v0,aomap_fragment:_0,aomap_pars_fragment:y0,batching_pars_vertex:S0,batching_vertex:M0,begin_vertex:w0,beginnormal_vertex:E0,bsdfs:T0,iridescence_fragment:A0,bumpmap_pars_fragment:R0,clipping_planes_fragment:C0,clipping_planes_pars_fragment:P0,clipping_planes_pars_vertex:I0,clipping_planes_vertex:L0,color_fragment:D0,color_pars_fragment:F0,color_pars_vertex:N0,color_vertex:U0,common:B0,cube_uv_reflection_fragment:O0,defaultnormal_vertex:k0,displacementmap_pars_vertex:z0,displacementmap_vertex:H0,emissivemap_fragment:V0,emissivemap_pars_fragment:G0,colorspace_fragment:W0,colorspace_pars_fragment:j0,envmap_fragment:q0,envmap_common_pars_fragment:X0,envmap_pars_fragment:K0,envmap_pars_vertex:Y0,envmap_physical_pars_fragment:ab,envmap_vertex:J0,fog_vertex:Z0,fog_pars_vertex:$0,fog_fragment:Q0,fog_pars_fragment:eb,gradientmap_pars_fragment:tb,lightmap_pars_fragment:nb,lights_lambert_fragment:ib,lights_lambert_pars_fragment:sb,lights_pars_begin:rb,lights_toon_fragment:ob,lights_toon_pars_fragment:lb,lights_phong_fragment:cb,lights_phong_pars_fragment:hb,lights_physical_fragment:ub,lights_physical_pars_fragment:db,lights_fragment_begin:fb,lights_fragment_maps:pb,lights_fragment_end:mb,lightprobes_pars_fragment:gb,logdepthbuf_fragment:bb,logdepthbuf_pars_fragment:xb,logdepthbuf_pars_vertex:vb,logdepthbuf_vertex:_b,map_fragment:yb,map_pars_fragment:Sb,map_particle_fragment:Mb,map_particle_pars_fragment:wb,metalnessmap_fragment:Eb,metalnessmap_pars_fragment:Tb,morphinstance_vertex:Ab,morphcolor_vertex:Rb,morphnormal_vertex:Cb,morphtarget_pars_vertex:Pb,morphtarget_vertex:Ib,normal_fragment_begin:Lb,normal_fragment_maps:Db,normal_pars_fragment:Fb,normal_pars_vertex:Nb,normal_vertex:Ub,normalmap_pars_fragment:Bb,clearcoat_normal_fragment_begin:Ob,clearcoat_normal_fragment_maps:kb,clearcoat_pars_fragment:zb,iridescence_pars_fragment:Hb,opaque_fragment:Vb,packing:Gb,premultiplied_alpha_fragment:Wb,project_vertex:jb,dithering_fragment:qb,dithering_pars_fragment:Xb,roughnessmap_fragment:Kb,roughnessmap_pars_fragment:Yb,shadowmap_pars_fragment:Jb,shadowmap_pars_vertex:Zb,shadowmap_vertex:$b,shadowmask_pars_fragment:Qb,skinbase_vertex:ex,skinning_pars_vertex:tx,skinning_vertex:nx,skinnormal_vertex:ix,specularmap_fragment:sx,specularmap_pars_fragment:rx,tonemapping_fragment:ax,tonemapping_pars_fragment:ox,transmission_fragment:lx,transmission_pars_fragment:cx,uv_pars_fragment:hx,uv_pars_vertex:ux,uv_vertex:dx,worldpos_vertex:fx,background_vert:px,background_frag:mx,backgroundCube_vert:gx,backgroundCube_frag:bx,cube_vert:xx,cube_frag:vx,depth_vert:_x,depth_frag:yx,distance_vert:Sx,distance_frag:Mx,equirect_vert:wx,equirect_frag:Ex,linedashed_vert:Tx,linedashed_frag:Ax,meshbasic_vert:Rx,meshbasic_frag:Cx,meshlambert_vert:Px,meshlambert_frag:Ix,meshmatcap_vert:Lx,meshmatcap_frag:Dx,meshnormal_vert:Fx,meshnormal_frag:Nx,meshphong_vert:Ux,meshphong_frag:Bx,meshphysical_vert:Ox,meshphysical_frag:kx,meshtoon_vert:zx,meshtoon_frag:Hx,points_vert:Vx,points_frag:Gx,shadow_vert:Wx,shadow_frag:jx,sprite_vert:qx,sprite_frag:Xx},Le={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new B},probesMax:{value:new B},probesResolution:{value:new B}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Fi={basic:{uniforms:Cn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:Cn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ie(0)},envMapIntensity:{value:1}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:Cn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:Cn([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:Cn([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new Ie(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:Cn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:Cn([Le.points,Le.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:Cn([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:Cn([Le.common,Le.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:Cn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:Cn([Le.sprite,Le.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:Cn([Le.common,Le.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:Cn([Le.lights,Le.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};Fi.physical={uniforms:Cn([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var jc={r:0,b:0,g:0},Kx=new Qe,tm=new tt;tm.set(-1,0,0,0,1,0,0,0,1);function Yx(i,e,t,n,s,r){let a=new Ie(0),o=s===!0?0:1,l,c,u=null,f=0,h=null;function p(M){let _=M.isScene===!0?M.background:null;if(_&&_.isTexture){let S=M.backgroundBlurriness>0;_=e.get(_,S)}return _}function x(M){let _=!1,S=p(M);S===null?g(a,o):S&&S.isColor&&(g(S,1),_=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(M,_){let S=p(_);S&&(S.isCubeTexture||S.mapping===lo)?(c===void 0&&(c=new vt(new Ss(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:Qs(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,T,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Kx.makeRotationFromEuler(_.backgroundRotation)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(tm),c.material.toneMapped=ht.getTransfer(S.colorSpace)!==Tt,(u!==S||f!==S.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=S,f=S.version,h=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new vt(new mi(2,2),new pn({name:"BackgroundMaterial",uniforms:Qs(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ht.getTransfer(S.colorSpace)!==Tt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||f!==S.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=S,f=S.version,h=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function g(M,_){M.getRGB(jc,Ru(i)),t.buffers.color.setClear(jc.r,jc.g,jc.b,_,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,_=1){a.set(M),o=_,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,g(a,o)},render:x,addToRenderList:y,dispose:m}}function Jx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(O,X,J,H,Z){let se=!1,re=f(O,H,J,X);r!==re&&(r=re,c(r.object)),se=p(O,H,J,Z),se&&x(O,H,J,Z),Z!==null&&e.update(Z,i.ELEMENT_ARRAY_BUFFER),(se||a)&&(a=!1,S(O,X,J,H),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function l(){return i.createVertexArray()}function c(O){return i.bindVertexArray(O)}function u(O){return i.deleteVertexArray(O)}function f(O,X,J,H){let Z=H.wireframe===!0,se=n[X.id];se===void 0&&(se={},n[X.id]=se);let re=O.isInstancedMesh===!0?O.id:0,N=se[re];N===void 0&&(N={},se[re]=N);let k=N[J.id];k===void 0&&(k={},N[J.id]=k);let $=k[Z];return $===void 0&&($=h(l()),k[Z]=$),$}function h(O){let X=[],J=[],H=[];for(let Z=0;Z<t;Z++)X[Z]=0,J[Z]=0,H[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:J,attributeDivisors:H,object:O,attributes:{},index:null}}function p(O,X,J,H){let Z=r.attributes,se=X.attributes,re=0,N=J.getAttributes();for(let k in N)if(N[k].location>=0){let ae=Z[k],Ve=se[k];if(Ve===void 0&&(k==="instanceMatrix"&&O.instanceMatrix&&(Ve=O.instanceMatrix),k==="instanceColor"&&O.instanceColor&&(Ve=O.instanceColor)),ae===void 0||ae.attribute!==Ve||Ve&&ae.data!==Ve.data)return!0;re++}return r.attributesNum!==re||r.index!==H}function x(O,X,J,H){let Z={},se=X.attributes,re=0,N=J.getAttributes();for(let k in N)if(N[k].location>=0){let ae=se[k];ae===void 0&&(k==="instanceMatrix"&&O.instanceMatrix&&(ae=O.instanceMatrix),k==="instanceColor"&&O.instanceColor&&(ae=O.instanceColor));let Ve={};Ve.attribute=ae,ae&&ae.data&&(Ve.data=ae.data),Z[k]=Ve,re++}r.attributes=Z,r.attributesNum=re,r.index=H}function y(){let O=r.newAttributes;for(let X=0,J=O.length;X<J;X++)O[X]=0}function g(O){m(O,0)}function m(O,X){let J=r.newAttributes,H=r.enabledAttributes,Z=r.attributeDivisors;J[O]=1,H[O]===0&&(i.enableVertexAttribArray(O),H[O]=1),Z[O]!==X&&(i.vertexAttribDivisor(O,X),Z[O]=X)}function M(){let O=r.newAttributes,X=r.enabledAttributes;for(let J=0,H=X.length;J<H;J++)X[J]!==O[J]&&(i.disableVertexAttribArray(J),X[J]=0)}function _(O,X,J,H,Z,se,re){re===!0?i.vertexAttribIPointer(O,X,J,Z,se):i.vertexAttribPointer(O,X,J,H,Z,se)}function S(O,X,J,H){y();let Z=H.attributes,se=J.getAttributes(),re=X.defaultAttributeValues;for(let N in se){let k=se[N];if(k.location>=0){let $=Z[N];if($===void 0&&(N==="instanceMatrix"&&O.instanceMatrix&&($=O.instanceMatrix),N==="instanceColor"&&O.instanceColor&&($=O.instanceColor)),$!==void 0){let ae=$.normalized,Ve=$.itemSize,Re=e.get($);if(Re===void 0)continue;let gt=Re.buffer,et=Re.type,ct=Re.bytesPerElement,Q=et===i.INT||et===i.UNSIGNED_INT||$.gpuType===oc;if($.isInterleavedBufferAttribute){let de=$.data,De=de.stride,$e=$.offset;if(de.isInstancedInterleavedBuffer){for(let Be=0;Be<k.locationSize;Be++)m(k.location+Be,de.meshPerAttribute);O.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Be=0;Be<k.locationSize;Be++)g(k.location+Be);i.bindBuffer(i.ARRAY_BUFFER,gt);for(let Be=0;Be<k.locationSize;Be++)_(k.location+Be,Ve/k.locationSize,et,ae,De*ct,($e+Ve/k.locationSize*Be)*ct,Q)}else{if($.isInstancedBufferAttribute){for(let de=0;de<k.locationSize;de++)m(k.location+de,$.meshPerAttribute);O.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let de=0;de<k.locationSize;de++)g(k.location+de);i.bindBuffer(i.ARRAY_BUFFER,gt);for(let de=0;de<k.locationSize;de++)_(k.location+de,Ve/k.locationSize,et,ae,Ve*ct,Ve/k.locationSize*de*ct,Q)}}else if(re!==void 0){let ae=re[N];if(ae!==void 0)switch(ae.length){case 2:i.vertexAttrib2fv(k.location,ae);break;case 3:i.vertexAttrib3fv(k.location,ae);break;case 4:i.vertexAttrib4fv(k.location,ae);break;default:i.vertexAttrib1fv(k.location,ae)}}}}M()}function A(){I();for(let O in n){let X=n[O];for(let J in X){let H=X[J];for(let Z in H){let se=H[Z];for(let re in se)u(se[re].object),delete se[re];delete H[Z]}}delete n[O]}}function T(O){if(n[O.id]===void 0)return;let X=n[O.id];for(let J in X){let H=X[J];for(let Z in H){let se=H[Z];for(let re in se)u(se[re].object),delete se[re];delete H[Z]}}delete n[O.id]}function L(O){for(let X in n){let J=n[X];for(let H in J){let Z=J[H];if(Z[O.id]===void 0)continue;let se=Z[O.id];for(let re in se)u(se[re].object),delete se[re];delete Z[O.id]}}}function E(O){for(let X in n){let J=n[X],H=O.isInstancedMesh===!0?O.id:0,Z=J[H];if(Z!==void 0){for(let se in Z){let re=Z[se];for(let N in re)u(re[N].object),delete re[N];delete Z[se]}delete J[H],Object.keys(J).length===0&&delete n[X]}}}function I(){U(),a=!0,r!==s&&(r=s,c(r.object))}function U(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:U,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfObject:E,releaseStatesOfProgram:L,initAttributes:y,enableAttribute:g,disableUnusedAttributes:M}}function Zx(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let p=0;p<u;p++)h+=c[p];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function $x(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let L=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(L){return!(L!==jt&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(L){let E=L===vn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==Hn&&L!==xn&&!E&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(L){if(L==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Xe("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&h===!1&&Xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:M,maxVaryings:_,maxFragmentUniforms:S,maxSamples:A,samples:T}}function Qx(i){let e=this,t=null,n=0,s=!1,r=!1,a=new wn,o=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let p=f.length!==0||h||n!==0||s;return s=h,n=f.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,p){let x=f.clippingPlanes,y=f.clipIntersection,g=f.clipShadows,m=i.get(f);if(!s||x===null||x.length===0||r&&!g)r?u(null):c();else{let M=r?0:n,_=M*4,S=m.clippingState||null;l.value=S,S=u(x,h,_,p);for(let A=0;A!==_;++A)S[A]=t[A];m.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,p,x){let y=f!==null?f.length:0,g=null;if(y!==0){if(g=l.value,x!==!0||g===null){let m=p+y*4,M=h.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,S=p;_!==y;++_,S+=4)a.copy(f[_]).applyMatrix4(M,o),a.normal.toArray(g,S),g[S+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}var ea=4,ev=6,tv=20,nv=256,bo=new Qn,Dp=new Ie,Bu=null,Ou=0,ku=0,zu=!1,iv=new B,er=new B,na=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=iv}=r;Bu=this._renderer.getRenderTarget(),Ou=this._renderer.getActiveCubeFace(),ku=this._renderer.getActiveMipmapLevel(),zu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Up(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Np(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Bu,Ou,ku),this._renderer.xr.enabled=zu,e.scissorTest=!1,Qr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Es||e.mapping===Js?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Bu=this._renderer.getRenderTarget(),Ou=this._renderer.getActiveCubeFace(),ku=this._renderer.getActiveMipmapLevel(),zu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ct,minFilter:Ct,generateMipmaps:!1,type:vn,format:jt,colorSpace:zt,depthBuffer:!1},s=Fp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Fp(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=sv(r)),this._blurMaterial=av(r,e,t),this._ggxMaterial=rv(r,e,t)}return s}_compileMaterial(e){let t=new vt(new Ht,e);this._renderer.compile(t,bo)}_sceneToCubeUV(e,t,n,s,r){let l=new Kt(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,p=f.toneMapping;f.getClearColor(Dp),f.toneMapping=gi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new vt(new Ss,new On({name:"PMREM.Background",side:gn,depthWrite:!1,depthTest:!1})));let y=this._backgroundBox,g=y.material,m=!1,M=e.background;M?M.isColor&&(g.color.copy(M),e.background=null,m=!0):(g.color.copy(Dp),m=!0);for(let _=0;_<6;_++){let S=_%3;S===0?(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[_],r.y,r.z)):S===1?(l.up.set(0,0,c[_]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[_],r.z)):(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[_]));let A=this._cubeSize;Qr(s,S*A,_>2?A:0,A,A),f.setRenderTarget(s),m&&f.render(y,l),f.render(e,l)}f.toneMapping=p,f.autoClear=h,e.background=M}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Es||e.mapping===Js;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Up()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Np());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Qr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,bo)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),f=Math.sqrt(c*c-u*u),h=c*1.25,p=f*h,{_lodMax:x}=this,y=this._sizeLods[n],g=3*y*(n>x-ea?n-x+ea:0),m=4*(this._cubeSize-y);l.envMap.value=e.texture,l.roughness.value=p,l.mipInt.value=x-t,Qr(r,g,m,3*y,2*y),s.setRenderTarget(r),s.render(o,bo),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=x-n,Qr(e,g,m,3*y,2*y),s.setRenderTarget(e),s.render(o,bo)}_blur(e,t,n,s){let r=this._pingPongRenderTarget,a=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,n,a),this._blurPass(r,e,n,n,a)}_blurPass(e,t,n,s,r){let a=this._renderer,o=this._blurMaterial,l=this._lodMeshes[s];l.material=o;let c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-n;let u=this._sizeLods[s],f=3*u*(s>this._lodMax-ea?s-this._lodMax+ea:0),h=4*(this._cubeSize-u);Qr(t,f,h,3*u,2*u),a.setRenderTarget(t),a.render(l,bo)}};function sv(i){let e=[],t=[],n=i,s=i-ea+1+ev;for(let r=0;r<s;r++){let a=Math.pow(2,n);e.push(a);let o=1/(a-2),l=-o,c=1+o,u=[l,l,c,l,c,c,l,l,c,c,l,c],f=6,h=6,p=3,x=new Float32Array(p*h*f),y=new Float32Array(p*h*f);for(let m=0;m<f;m++){let M=m%3*2/3-1,_=m>2?0:-1,S=[M,_,0,M+2/3,_,0,M+2/3,_+1,0,M,_,0,M+2/3,_+1,0,M,_+1,0];x.set(S,p*h*m);for(let A=0;A<h;A++){let T=u[A*2]*2-1,L=u[A*2+1]*2-1;m===0?er.set(1,L,T):m===1?er.set(-T,1,-L):m===2?er.set(-T,L,1):m===3?er.set(-1,L,-T):m===4?er.set(-T,-1,L):er.set(T,L,-1),er.toArray(y,(m*h+A)*p)}}let g=new Ht;g.setAttribute("position",new Pt(x,p)),g.setAttribute("outputDirection",new Pt(y,p)),t.push(new vt(g,null)),n>ea&&n--}return{lodMeshes:t,sizeLods:e}}function Fp(i,e,t){let n=new hn(i,e,t);return n.texture.mapping=lo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Qr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function rv(i,e,t){return new pn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:nv,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Yc(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function av(i,e,t){return new pn({name:"SphericalGaussianBlur",defines:{SAMPLES:tv,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Yc(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Np(){return new pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yc(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Up(){return new pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Yc(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Xc=class extends hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ga(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ss(5,5,5),r=new pn({name:"CubemapFromEquirect",uniforms:Qs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:Li});r.uniforms.tEquirect.value=t;let a=new vt(s,r),o=t.minFilter;return t.minFilter===ei&&(t.minFilter=Ct),new nc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}};function ov(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,p=!1){return h==null?null:p?a(h):r(h)}function r(h){if(h&&h.isTexture){let p=h.mapping;if(p===Kr||p===rc)if(e.has(h)){let x=e.get(h).texture;return o(x,h.mapping)}else{let x=h.image;if(x&&x.height>0){let y=new Xc(x.height);return y.fromEquirectangularTexture(i,h),e.set(h,y),h.addEventListener("dispose",c),o(y.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture){let p=h.mapping,x=p===Kr||p===rc,y=p===Es||p===Js;if(x||y){let g=t.get(h),m=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new na(i)),g=x?n.fromEquirectangular(h,g):n.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),g.texture;if(g!==void 0)return g.texture;{let M=h.image;return x&&M&&M.height>0||y&&M&&l(M)?(n===null&&(n=new na(i)),g=x?n.fromEquirectangular(h):n.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),h.addEventListener("dispose",u),g.texture):null}}}return h}function o(h,p){return p===Kr?h.mapping=Es:p===rc&&(h.mapping=Js),h}function l(h){let p=0,x=6;for(let y=0;y<x;y++)h[y]!==void 0&&p++;return p===x}function c(h){let p=h.target;p.removeEventListener("dispose",c);let x=e.get(p);x!==void 0&&(e.delete(p),x.dispose())}function u(h){let p=h.target;p.removeEventListener("dispose",u);let x=t.get(p);x!==void 0&&(t.delete(p),x.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function lv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Os("WebGLRenderer: "+n+" extension not supported."),s}}}function cv(i,e,t,n){let s={},r=new WeakMap;function a(f){let h=f.target;h.index!==null&&e.remove(h.index);for(let x in h.attributes)e.remove(h.attributes[x]);h.removeEventListener("dispose",a),delete s[h.id];let p=r.get(h);p&&(e.remove(p),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(f,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,t.memory.geometries++),h}function l(f){let h=f.attributes;for(let p in h)e.update(h[p],i.ARRAY_BUFFER)}function c(f){let h=[],p=f.index,x=f.attributes.position,y=0;if(x===void 0)return;if(p!==null){let M=p.array;y=p.version;for(let _=0,S=M.length;_<S;_+=3){let A=M[_+0],T=M[_+1],L=M[_+2];h.push(A,T,T,L,L,A)}}else{let M=x.array;y=x.version;for(let _=0,S=M.length/3-1;_<S;_+=3){let A=_+0,T=_+1,L=_+2;h.push(A,T,T,L,L,A)}}let g=new(x.count>=65535?Oa:Ba)(h,1);g.version=y;let m=r.get(f);m&&e.remove(m),r.set(f,g)}function u(f){let h=r.get(f);if(h){let p=f.index;p!==null&&h.version<p.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:u}}function hv(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,h){i.drawElements(n,h,r,f*a),t.update(h,n,1)}function c(f,h,p){p!==0&&(i.drawElementsInstanced(n,h,r,f*a,p),t.update(h,n,p))}function u(f,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,p);let y=0;for(let g=0;g<p;g++)y+=h[g];t.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function uv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Je("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function dv(i,e,t){let n=new WeakMap,s=new It;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==f){let I=function(){L.dispose(),n.delete(o),o.removeEventListener("dispose",I)};h!==void 0&&h.texture.dispose();let p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],_=0;p===!0&&(_=1),x===!0&&(_=2),y===!0&&(_=3);let S=o.attributes.position.count*_,A=1;S>e.maxTextureSize&&(A=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let T=new Float32Array(S*A*4*f),L=new Ua(T,S,A,f);L.type=xn,L.needsUpdate=!0;let E=_*4;for(let U=0;U<f;U++){let O=g[U],X=m[U],J=M[U],H=S*A*4*U;for(let Z=0;Z<O.count;Z++){let se=Z*E;p===!0&&(s.fromBufferAttribute(O,Z),T[H+se+0]=s.x,T[H+se+1]=s.y,T[H+se+2]=s.z,T[H+se+3]=0),x===!0&&(s.fromBufferAttribute(X,Z),T[H+se+4]=s.x,T[H+se+5]=s.y,T[H+se+6]=s.z,T[H+se+7]=0),y===!0&&(s.fromBufferAttribute(J,Z),T[H+se+8]=s.x,T[H+se+9]=s.y,T[H+se+10]=s.z,T[H+se+11]=J.itemSize===4?s.w:1)}}h={count:f,texture:L,size:new ke(S,A)},n.set(o,h),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let x=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function fv(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,f=c.geometry,h=e.get(c,f);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var pv={[oo]:"LINEAR_TONE_MAPPING",[du]:"REINHARD_TONE_MAPPING",[fu]:"CINEON_TONE_MAPPING",[pu]:"ACES_FILMIC_TONE_MAPPING",[gu]:"AGX_TONE_MAPPING",[Xr]:"NEUTRAL_TONE_MAPPING",[mu]:"CUSTOM_TONE_MAPPING"};function mv(i,e,t,n,s,r){let a=new hn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=new Ht;c.setAttribute("position",new cn([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new cn([0,2,0,0,2,0],2));let u=new jl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new vt(c,u),h=new Qn(-1,1,1,-1,0,1),p=null,x=null,y=!1,g,m=null,M=[],_=!1;this.setSize=function(S,A){a.setSize(S,A),o!==null&&o.setSize(S,A),l!==null&&l.setSize(S,A);for(let T=0;T<M.length;T++){let L=M[T];L.setSize&&L.setSize(S,A)}},this.setEffects=function(S){M=S,_=M.length>0&&M[0].isRenderPass===!0;let A=a.width,T=a.height;M.length>0&&o===null&&(o=new hn(A,T,{type:vn,depthBuffer:!1,stencilBuffer:!1}),l=new hn(A,T,{type:vn,depthBuffer:!1,stencilBuffer:!1}));for(let L=0;L<M.length;L++){let E=M[L];E.setSize&&E.setSize(A,T)}},this.begin=function(S,A){if(y||S.toneMapping===gi&&M.length===0)return!1;if(m=A,A!==null){let T=A.width,L=A.height;(a.width!==T||a.height!==L)&&this.setSize(T,L)}return _===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=gi,!0},this.hasRenderPass=function(){return _},this.end=function(S,A){S.toneMapping=g,y=!0;let T=a,L=o;for(let E=0;E<M.length;E++){let I=M[E];I.enabled!==!1&&(I.render(S,L,T,A),I.needsSwap!==!1&&(T=L,L=L===o?l:o))}if(p!==S.outputColorSpace||x!==S.toneMapping){p=S.outputColorSpace,x=S.toneMapping,u.defines={},ht.getTransfer(p)===Tt&&(u.defines.SRGB_TRANSFER="");let E=pv[x];E&&(u.defines[E]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=T.texture,S.setRenderTarget(m),S.render(f,h),m=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),u.dispose()}}var nm=new Qt,Gu=new Zn(1,1),im=new Ua,sm=new Hl,rm=new Ga,Bp=[],Op=[],kp=new Float32Array(16),zp=new Float32Array(9),Hp=new Float32Array(4);function ia(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Bp[s];if(r===void 0&&(r=new Float32Array(s),Bp[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function tn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function nn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Jc(i,e){let t=Op[e];t===void 0&&(t=new Int32Array(e),Op[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function gv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function bv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2fv(this.addr,e),nn(t,e)}}function xv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(tn(t,e))return;i.uniform3fv(this.addr,e),nn(t,e)}}function vv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4fv(this.addr,e),nn(t,e)}}function _v(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;Hp.set(n),i.uniformMatrix2fv(this.addr,!1,Hp),nn(t,n)}}function yv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;zp.set(n),i.uniformMatrix3fv(this.addr,!1,zp),nn(t,n)}}function Sv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;kp.set(n),i.uniformMatrix4fv(this.addr,!1,kp),nn(t,n)}}function Mv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function wv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2iv(this.addr,e),nn(t,e)}}function Ev(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;i.uniform3iv(this.addr,e),nn(t,e)}}function Tv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4iv(this.addr,e),nn(t,e)}}function Av(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Rv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2uiv(this.addr,e),nn(t,e)}}function Cv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;i.uniform3uiv(this.addr,e),nn(t,e)}}function Pv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4uiv(this.addr,e),nn(t,e)}}function Iv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Gu.compareFunction=t.isReversedDepthBuffer()?Wc:Gc,r=Gu):r=nm,t.setTexture2D(e||r,s)}function Lv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||sm,s)}function Dv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||rm,s)}function Fv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||im,s)}function Nv(i){switch(i){case 5126:return gv;case 35664:return bv;case 35665:return xv;case 35666:return vv;case 35674:return _v;case 35675:return yv;case 35676:return Sv;case 5124:case 35670:return Mv;case 35667:case 35671:return wv;case 35668:case 35672:return Ev;case 35669:case 35673:return Tv;case 5125:return Av;case 36294:return Rv;case 36295:return Cv;case 36296:return Pv;case 35678:case 36198:case 36298:case 36306:case 35682:return Iv;case 35679:case 36299:case 36307:return Lv;case 35680:case 36300:case 36308:case 36293:return Dv;case 36289:case 36303:case 36311:case 36292:return Fv}}function Uv(i,e){i.uniform1fv(this.addr,e)}function Bv(i,e){let t=ia(e,this.size,2);i.uniform2fv(this.addr,t)}function Ov(i,e){let t=ia(e,this.size,3);i.uniform3fv(this.addr,t)}function kv(i,e){let t=ia(e,this.size,4);i.uniform4fv(this.addr,t)}function zv(i,e){let t=ia(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Hv(i,e){let t=ia(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Vv(i,e){let t=ia(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Gv(i,e){i.uniform1iv(this.addr,e)}function Wv(i,e){i.uniform2iv(this.addr,e)}function jv(i,e){i.uniform3iv(this.addr,e)}function qv(i,e){i.uniform4iv(this.addr,e)}function Xv(i,e){i.uniform1uiv(this.addr,e)}function Kv(i,e){i.uniform2uiv(this.addr,e)}function Yv(i,e){i.uniform3uiv(this.addr,e)}function Jv(i,e){i.uniform4uiv(this.addr,e)}function Zv(i,e,t){let n=this.cache,s=e.length,r=Jc(t,s);tn(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Gu:a=nm;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function $v(i,e,t){let n=this.cache,s=e.length,r=Jc(t,s);tn(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||sm,r[a])}function Qv(i,e,t){let n=this.cache,s=e.length,r=Jc(t,s);tn(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||rm,r[a])}function e_(i,e,t){let n=this.cache,s=e.length,r=Jc(t,s);tn(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||im,r[a])}function t_(i){switch(i){case 5126:return Uv;case 35664:return Bv;case 35665:return Ov;case 35666:return kv;case 35674:return zv;case 35675:return Hv;case 35676:return Vv;case 5124:case 35670:return Gv;case 35667:case 35671:return Wv;case 35668:case 35672:return jv;case 35669:case 35673:return qv;case 5125:return Xv;case 36294:return Kv;case 36295:return Yv;case 36296:return Jv;case 35678:case 36198:case 36298:case 36306:case 35682:return Zv;case 35679:case 36299:case 36307:return $v;case 35680:case 36300:case 36308:case 36293:return Qv;case 36289:case 36303:case 36311:case 36292:return e_}}var Wu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Nv(t.type)}},ju=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=t_(t.type)}},qu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Hu=/(\w+)(\])?(\[|\.)?/g;function Vp(i,e){i.seq.push(e),i.map[e.id]=e}function n_(i,e,t){let n=i.name,s=n.length;for(Hu.lastIndex=0;;){let r=Hu.exec(n),a=Hu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Vp(t,c===void 0?new Wu(o,i,e):new ju(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new qu(o),Vp(t,f)),t=f}}}var ta=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);n_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Gp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var i_=37297,s_=0;function r_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Wp=new tt;function a_(i){ht._getMatrix(Wp,ht.workingColorSpace,i);let e=`mat3( ${Wp.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(i)){case Fa:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return Xe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function jp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+r_(i.getShaderSource(e),o)}else return r}function o_(i,e){let t=a_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var l_={[oo]:"Linear",[du]:"Reinhard",[fu]:"Cineon",[pu]:"ACESFilmic",[gu]:"AgX",[Xr]:"Neutral",[mu]:"Custom"};function c_(i,e){let t=l_[e];return t===void 0?(Xe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var qc=new B;function h_(){ht.getLuminanceCoefficients(qc);let i=qc.x.toFixed(4),e=qc.y.toFixed(4),t=qc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function u_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vo).join(`
`)}function d_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function f_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function vo(i){return i!==""}function qp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Xp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var p_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xu(i){return i.replace(p_,g_)}var m_=new Map;function g_(i,e){let t=ot[e];if(t===void 0){let n=m_.get(e);if(n!==void 0)t=ot[n],Xe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Xu(t)}var b_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kp(i){return i.replace(b_,x_)}function x_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Yp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var v_={[Ks]:"SHADOWMAP_TYPE_PCF",[jr]:"SHADOWMAP_TYPE_VSM"};function __(i){return v_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var y_={[Es]:"ENVMAP_TYPE_CUBE",[Js]:"ENVMAP_TYPE_CUBE",[lo]:"ENVMAP_TYPE_CUBE_UV"};function S_(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":y_[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var M_={[Js]:"ENVMAP_MODE_REFRACTION"};function w_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":M_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var E_={[ao]:"ENVMAP_BLENDING_MULTIPLY",[up]:"ENVMAP_BLENDING_MIX",[dp]:"ENVMAP_BLENDING_ADD"};function T_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":E_[i.combine]||"ENVMAP_BLENDING_NONE"}function A_(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function R_(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=__(t),c=S_(t),u=w_(t),f=T_(t),h=A_(t),p=u_(t),x=d_(r),y=s.createProgram(),g,m,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(vo).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(vo).join(`
`),m.length>0&&(m+=`
`)):(g=[Yp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vo).join(`
`),m=[Yp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==gi?"#define TONE_MAPPING":"",t.toneMapping!==gi?ot.tonemapping_pars_fragment:"",t.toneMapping!==gi?c_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,o_("linearToOutputTexel",t.outputColorSpace),h_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(vo).join(`
`)),a=Xu(a),a=qp(a,t),a=Xp(a,t),o=Xu(o),o=qp(o,t),o=Xp(o,t),a=Kp(a),o=Kp(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===Tu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Tu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=M+g+a,S=M+m+o,A=Gp(s,s.VERTEX_SHADER,_),T=Gp(s,s.FRAGMENT_SHADER,S);s.attachShader(y,A),s.attachShader(y,T),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function L(O){if(i.debug.checkShaderErrors){let X=s.getProgramInfoLog(y)||"",J=s.getShaderInfoLog(A)||"",H=s.getShaderInfoLog(T)||"",Z=X.trim(),se=J.trim(),re=H.trim(),N=!0,k=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,A,T);else{let $=jp(s,A,"vertex"),ae=jp(s,T,"fragment");Je("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+Z+`
`+$+`
`+ae)}else Z!==""?Xe("WebGLProgram: Program Info Log:",Z):(se===""||re==="")&&(k=!1);k&&(O.diagnostics={runnable:N,programLog:Z,vertexShader:{log:se,prefix:g},fragmentShader:{log:re,prefix:m}})}s.deleteShader(A),s.deleteShader(T),E=new ta(s,y),I=f_(s,y)}let E;this.getUniforms=function(){return E===void 0&&L(this),E};let I;this.getAttributes=function(){return I===void 0&&L(this),I};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(y,i_)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=s_++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=A,this.fragmentShader=T,this}var C_=0,Ku=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Yu(e),t.set(e,n)),n}},Yu=class{constructor(e){this.id=C_++,this.code=e,this.usedTimes=0}};function P_(i){return i===Vn||i===po||i===mo}function I_(i,e,t,n,s,r){let a=new Or,o=new Ku,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,h=n.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(E){return l.add(E),E===0?"uv":`uv${E}`}function y(E,I,U,O,X,J){let H=O.fog,Z=X.geometry,se=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?O.environment:null,re=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap,N=e.get(E.envMap||se,re),k=N&&N.mapping===lo?N.image.height:null,$=p[E.type];E.precision!==null&&(h=n.getMaxPrecision(E.precision),h!==E.precision&&Xe("WebGLProgram.getParameters:",E.precision,"not supported, using",h,"instead."));let ae=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Ve=ae!==void 0?ae.length:0,Re=0;Z.morphAttributes.position!==void 0&&(Re=1),Z.morphAttributes.normal!==void 0&&(Re=2),Z.morphAttributes.color!==void 0&&(Re=3);let gt,et,ct,Q;if($){let Dt=Fi[$];gt=Dt.vertexShader,et=Dt.fragmentShader}else{gt=E.vertexShader,et=E.fragmentShader;let Dt=o.getVertexShaderStage(E),_t=o.getFragmentShaderStage(E);o.update(E,Dt,_t),ct=Dt.id,Q=_t.id}let de=i.getRenderTarget(),De=i.state.buffers.depth.getReversed(),$e=X.isInstancedMesh===!0,Be=X.isBatchedMesh===!0,nt=!!E.map,Ot=!!E.matcap,it=!!N,ft=!!E.aoMap,Et=!!E.lightMap,ut=!!E.bumpMap&&E.wireframe===!1,Ut=!!E.normalMap,Wt=!!E.displacementMap,dn=!!E.emissiveMap,Bt=!!E.metalnessMap,Vt=!!E.roughnessMap,G=E.anisotropy>0,an=E.clearcoat>0,xt=E.dispersion>0,F=E.retroreflectivity>0,w=E.iridescence>0,K=E.sheen>0,ee=E.transmission>0,le=G&&!!E.anisotropyMap,Se=an&&!!E.clearcoatMap,Ee=an&&!!E.clearcoatNormalMap,he=an&&!!E.clearcoatRoughnessMap,fe=w&&!!E.iridescenceMap,Ce=w&&!!E.iridescenceThicknessMap,Ue=K&&!!E.sheenColorMap,ye=K&&!!E.sheenRoughnessMap,Ae=!!E.specularMap,Ge=!!E.specularColorMap,ze=!!E.specularIntensityMap,je=ee&&!!E.transmissionMap,V=ee&&!!E.thicknessMap,te=!!E.gradientMap,ue=!!E.alphaMap,Pe=E.alphaTest>0,Fe=!!E.alphaHash,me=!!E.extensions,Ke=gi;E.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(Ke=i.toneMapping);let We={shaderID:$,shaderType:E.type,shaderName:E.name,vertexShader:gt,fragmentShader:et,defines:E.defines,customVertexShaderID:ct,customFragmentShaderID:Q,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:h,batching:Be,batchingColor:Be&&X._colorsTexture!==null,instancing:$e,instancingColor:$e&&X.instanceColor!==null,instancingMorph:$e&&X.morphTexture!==null,outputColorSpace:de===null?i.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:ht.workingColorSpace,alphaToCoverage:!!E.alphaToCoverage,map:nt,matcap:Ot,envMap:it,envMapMode:it&&N.mapping,envMapCubeUVHeight:k,aoMap:ft,lightMap:Et,bumpMap:ut,normalMap:Ut,displacementMap:Wt,emissiveMap:dn,normalMapObjectSpace:Ut&&E.normalMapType===gp,normalMapTangentSpace:Ut&&E.normalMapType===$s,packedNormalMap:Ut&&E.normalMapType===$s&&P_(E.normalMap.format),metalnessMap:Bt,roughnessMap:Vt,anisotropy:G,anisotropyMap:le,clearcoat:an,clearcoatMap:Se,clearcoatNormalMap:Ee,clearcoatRoughnessMap:he,dispersion:xt,retroreflection:F,iridescence:w,iridescenceMap:fe,iridescenceThicknessMap:Ce,sheen:K,sheenColorMap:Ue,sheenRoughnessMap:ye,specularMap:Ae,specularColorMap:Ge,specularIntensityMap:ze,transmission:ee,transmissionMap:je,thicknessMap:V,gradientMap:te,opaque:E.transparent===!1&&E.blending===qr&&E.alphaToCoverage===!1,alphaMap:ue,alphaTest:Pe,alphaHash:Fe,combine:E.combine,mapUv:nt&&x(E.map.channel),aoMapUv:ft&&x(E.aoMap.channel),lightMapUv:Et&&x(E.lightMap.channel),bumpMapUv:ut&&x(E.bumpMap.channel),normalMapUv:Ut&&x(E.normalMap.channel),displacementMapUv:Wt&&x(E.displacementMap.channel),emissiveMapUv:dn&&x(E.emissiveMap.channel),metalnessMapUv:Bt&&x(E.metalnessMap.channel),roughnessMapUv:Vt&&x(E.roughnessMap.channel),anisotropyMapUv:le&&x(E.anisotropyMap.channel),clearcoatMapUv:Se&&x(E.clearcoatMap.channel),clearcoatNormalMapUv:Ee&&x(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&x(E.clearcoatRoughnessMap.channel),iridescenceMapUv:fe&&x(E.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&x(E.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&x(E.sheenColorMap.channel),sheenRoughnessMapUv:ye&&x(E.sheenRoughnessMap.channel),specularMapUv:Ae&&x(E.specularMap.channel),specularColorMapUv:Ge&&x(E.specularColorMap.channel),specularIntensityMapUv:ze&&x(E.specularIntensityMap.channel),transmissionMapUv:je&&x(E.transmissionMap.channel),thicknessMapUv:V&&x(E.thicknessMap.channel),alphaMapUv:ue&&x(E.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Ut||G),vertexNormals:!!Z.attributes.normal,vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!Z.attributes.uv&&(nt||ue),fog:!!H,useFog:E.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:E.wireframe===!1&&(E.flatShading===!0||Z.attributes.normal===void 0&&Ut===!1&&(E.isMeshLambertMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isMeshPhysicalMaterial)),sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:De,skinning:X.isSkinnedMesh===!0,hasPositionAttribute:Z.attributes.position!==void 0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:Ve,morphTextureStride:Re,numSunLights:I.sun.length,numDirLights:I.directional.length,numPointLights:I.point.length,numSpotLights:I.spot.length,numSpotLightMaps:I.spotLightMap.length,numRectAreaLights:I.rectArea.length,numHemiLights:I.hemi.length,numSunLightShadows:I.sunShadowMap.length,numDirLightShadows:I.directionalShadowMap.length,numPointLightShadows:I.pointShadowMap.length,numSpotLightShadows:I.spotShadowMap.length,numSpotLightShadowsWithMaps:I.numSpotLightShadowsWithMaps,numLightProbes:I.numLightProbes,numLightProbeGrids:J.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ke,decodeVideoTexture:nt&&E.map.isVideoTexture===!0&&ht.getTransfer(E.map.colorSpace)===Tt,decodeVideoTextureEmissive:dn&&E.emissiveMap.isVideoTexture===!0&&ht.getTransfer(E.emissiveMap.colorSpace)===Tt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===bn,flipSided:E.side===gn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:me&&E.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(me&&E.extensions.multiDraw===!0||Be)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return We.vertexUv1s=l.has(1),We.vertexUv2s=l.has(2),We.vertexUv3s=l.has(3),l.clear(),We}function g(E){let I=[];if(E.shaderID?I.push(E.shaderID):(I.push(E.customVertexShaderID),I.push(E.customFragmentShaderID)),E.defines!==void 0)for(let U in E.defines)I.push(U),I.push(E.defines[U]);return E.isRawShaderMaterial===!1&&(m(I,E),M(I,E),I.push(i.outputColorSpace)),I.push(E.customProgramCacheKey),I.join()}function m(E,I){E.push(I.precision),E.push(I.outputColorSpace),E.push(I.envMapMode),E.push(I.envMapCubeUVHeight),E.push(I.mapUv),E.push(I.alphaMapUv),E.push(I.lightMapUv),E.push(I.aoMapUv),E.push(I.bumpMapUv),E.push(I.normalMapUv),E.push(I.displacementMapUv),E.push(I.emissiveMapUv),E.push(I.metalnessMapUv),E.push(I.roughnessMapUv),E.push(I.anisotropyMapUv),E.push(I.clearcoatMapUv),E.push(I.clearcoatNormalMapUv),E.push(I.clearcoatRoughnessMapUv),E.push(I.iridescenceMapUv),E.push(I.iridescenceThicknessMapUv),E.push(I.sheenColorMapUv),E.push(I.sheenRoughnessMapUv),E.push(I.specularMapUv),E.push(I.specularColorMapUv),E.push(I.specularIntensityMapUv),E.push(I.transmissionMapUv),E.push(I.thicknessMapUv),E.push(I.combine),E.push(I.fogExp2),E.push(I.sizeAttenuation),E.push(I.morphTargetsCount),E.push(I.morphAttributeCount),E.push(I.numSunLights),E.push(I.numDirLights),E.push(I.numPointLights),E.push(I.numSpotLights),E.push(I.numSpotLightMaps),E.push(I.numHemiLights),E.push(I.numRectAreaLights),E.push(I.numSunLightShadows),E.push(I.numDirLightShadows),E.push(I.numPointLightShadows),E.push(I.numSpotLightShadows),E.push(I.numSpotLightShadowsWithMaps),E.push(I.numLightProbes),E.push(I.shadowMapType),E.push(I.toneMapping),E.push(I.numClippingPlanes),E.push(I.numClipIntersection),E.push(I.depthPacking)}function M(E,I){a.disableAll(),I.instancing&&a.enable(0),I.instancingColor&&a.enable(1),I.instancingMorph&&a.enable(2),I.matcap&&a.enable(3),I.envMap&&a.enable(4),I.normalMapObjectSpace&&a.enable(5),I.normalMapTangentSpace&&a.enable(6),I.clearcoat&&a.enable(7),I.iridescence&&a.enable(8),I.alphaTest&&a.enable(9),I.vertexColors&&a.enable(10),I.vertexAlphas&&a.enable(11),I.vertexUv1s&&a.enable(12),I.vertexUv2s&&a.enable(13),I.vertexUv3s&&a.enable(14),I.vertexTangents&&a.enable(15),I.anisotropy&&a.enable(16),I.alphaHash&&a.enable(17),I.batching&&a.enable(18),I.dispersion&&a.enable(19),I.retroreflection&&a.enable(24),I.batchingColor&&a.enable(20),I.gradientMap&&a.enable(21),I.packedNormalMap&&a.enable(22),I.vertexNormals&&a.enable(23),E.push(a.mask),a.disableAll(),I.fog&&a.enable(0),I.useFog&&a.enable(1),I.flatShading&&a.enable(2),I.logarithmicDepthBuffer&&a.enable(3),I.reversedDepthBuffer&&a.enable(4),I.skinning&&a.enable(5),I.morphTargets&&a.enable(6),I.morphNormals&&a.enable(7),I.morphColors&&a.enable(8),I.premultipliedAlpha&&a.enable(9),I.shadowMapEnabled&&a.enable(10),I.doubleSided&&a.enable(11),I.flipSided&&a.enable(12),I.useDepthPacking&&a.enable(13),I.dithering&&a.enable(14),I.transmission&&a.enable(15),I.sheen&&a.enable(16),I.opaque&&a.enable(17),I.pointsUvs&&a.enable(18),I.decodeVideoTexture&&a.enable(19),I.decodeVideoTextureEmissive&&a.enable(20),I.alphaToCoverage&&a.enable(21),I.numLightProbeGrids>0&&a.enable(22),I.hasPositionAttribute&&a.enable(23),E.push(a.mask)}function _(E){let I=p[E.type],U;if(I){let O=Fi[I];U=Pp.clone(O.uniforms)}else U=E.uniforms;return U}function S(E,I){let U=u.get(I);return U!==void 0?++U.usedTimes:(U=new R_(i,I,E,s),c.push(U),u.set(I,U)),U}function A(E){if(--E.usedTimes===0){let I=c.indexOf(E);c[I]=c[c.length-1],c.pop(),u.delete(E.cacheKey),E.destroy()}}function T(E){o.remove(E)}function L(){o.dispose()}return{getParameters:y,getProgramCacheKey:g,getUniforms:_,acquireProgram:S,releaseProgram:A,releaseShaderCache:T,programs:c,dispose:L}}function L_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function D_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Jp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Zp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function o(h,p,x,y,g,m){let M=i[e];return M===void 0?(M={id:h.id,object:h,geometry:p,material:x,materialVariant:a(h),groupOrder:y,renderOrder:h.renderOrder,z:g,group:m},i[e]=M):(M.id=h.id,M.object=h,M.geometry=p,M.material=x,M.materialVariant=a(h),M.groupOrder=y,M.renderOrder=h.renderOrder,M.z=g,M.group=m),e++,M}function l(h,p,x,y,g,m,M){M.reversedDepth===!0&&(g=-g);let _=o(h,p,x,y,g,m);x.transmission>0?n.push(_):x.transparent===!0?s.push(_):t.push(_)}function c(h,p,x,y,g,m){let M=o(h,p,x,y,g,m);x.transmission>0?n.unshift(M):x.transparent===!0?s.unshift(M):t.unshift(M)}function u(h,p){t.length>1&&t.sort(h||D_),n.length>1&&n.sort(p||Jp),s.length>1&&s.sort(p||Jp)}function f(){for(let h=e,p=i.length;h<p;h++){let x=i[h];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function F_(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Zp,i.set(n,[a])):s>=r.length?(a=new Zp,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function N_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new B,color:new Ie};break;case"SpotLight":t={position:new B,direction:new B,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":t={color:new Ie,position:new B,halfWidth:new B,halfHeight:new B};break}return i[e.id]=t,t}}}function U_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var B_=0;function O_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function k_(i){let e=new N_,t=U_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new B);let s=new B,r=new Qe,a=new Qe;function o(c){let u=0,f=0,h=0;for(let X=0;X<9;X++)n.probe[X].set(0,0,0);let p=0,x=0,y=0,g=0,m=0,M=0,_=0,S=0,A=0,T=0,L=0,E=0,I=0,U=0;c.sort(O_);for(let X=0,J=c.length;X<J;X++){let H=c[X],Z=H.color,se=H.intensity,re=H.distance,N=null;if(H.shadow&&H.shadow.map&&(H.shadow.map.texture.format===Vn?N=H.shadow.map.texture:N=H.shadow.map.depthTexture||H.shadow.map.texture),H.isAmbientLight)u+=Z.r*se,f+=Z.g*se,h+=Z.b*se;else if(H.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(H.sh.coefficients[k],se);U++}else if(H.isSunLight){let k=e.get(H);if(k.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){let $=H.shadow,ae=t.get(H);ae.shadowIntensity=$.intensity,ae.shadowBias=$.bias,ae.shadowNormalBias=$.normalBias,ae.shadowRadius=$.radius,ae.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[x]=ae,n.sunShadowMap[x]=N;let Ve=$.getViewportCount();for(let Re=0;Re<Ve;Re++)n.sunShadowMatrix[y+Re]=$.getMatrix(Re),n.sunShadowCascade[y+Re]=$._cascadeData[Re];y+=Ve,x++}n.sun[p]=k,p++}else if(H.isDirectionalLight){let k=e.get(H);if(k.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){let $=H.shadow,ae=t.get(H);ae.shadowIntensity=$.intensity,ae.shadowBias=$.bias,ae.shadowNormalBias=$.normalBias,ae.shadowRadius=$.radius,ae.shadowMapSize=$.mapSize,n.directionalShadow[g]=ae,n.directionalShadowMap[g]=N,n.directionalShadowMatrix[g]=H.shadow.matrix,A++}n.directional[g]=k,g++}else if(H.isSpotLight){let k=e.get(H);k.position.setFromMatrixPosition(H.matrixWorld),k.color.copy(Z).multiplyScalar(se),k.distance=re,k.coneCos=Math.cos(H.angle),k.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),k.decay=H.decay,n.spot[M]=k;let $=H.shadow;if(H.map&&(n.spotLightMap[E]=H.map,E++,$.updateMatrices(H),H.castShadow&&I++),n.spotLightMatrix[M]=$.matrix,H.castShadow){let ae=t.get(H);ae.shadowIntensity=$.intensity,ae.shadowBias=$.bias,ae.shadowNormalBias=$.normalBias,ae.shadowRadius=$.radius,ae.shadowMapSize=$.mapSize,n.spotShadow[M]=ae,n.spotShadowMap[M]=N,L++}M++}else if(H.isRectAreaLight){let k=e.get(H);k.color.copy(Z).multiplyScalar(se),k.halfWidth.set(H.width*.5,0,0),k.halfHeight.set(0,H.height*.5,0),n.rectArea[_]=k,_++}else if(H.isPointLight){let k=e.get(H);if(k.color.copy(H.color).multiplyScalar(H.intensity),k.distance=H.distance,k.decay=H.decay,H.castShadow){let $=H.shadow,ae=t.get(H);ae.shadowIntensity=$.intensity,ae.shadowBias=$.bias,ae.shadowNormalBias=$.normalBias,ae.shadowRadius=$.radius,ae.shadowMapSize=$.mapSize,ae.shadowCameraNear=$.camera.near,ae.shadowCameraFar=$.camera.far,n.pointShadow[m]=ae,n.pointShadowMap[m]=N,n.pointShadowMatrix[m]=H.shadow.matrix,T++}n.point[m]=k,m++}else if(H.isHemisphereLight){let k=e.get(H);k.skyColor.copy(H.color).multiplyScalar(se),k.groundColor.copy(H.groundColor).multiplyScalar(se),n.hemi[S]=k,S++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Le.LTC_FLOAT_1,n.rectAreaLTC2=Le.LTC_FLOAT_2):(n.rectAreaLTC1=Le.LTC_HALF_1,n.rectAreaLTC2=Le.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let O=n.hash;(O.sunLength!==p||O.directionalLength!==g||O.pointLength!==m||O.spotLength!==M||O.rectAreaLength!==_||O.hemiLength!==S||O.numSunShadows!==x||O.numDirectionalShadows!==A||O.numPointShadows!==T||O.numSpotShadows!==L||O.numSpotMaps!==E||O.numLightProbes!==U)&&(n.sun.length=p,n.directional.length=g,n.spot.length=M,n.rectArea.length=_,n.point.length=m,n.hemi.length=S,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=L,n.spotShadowMap.length=L,n.spotLightMatrix.length=L+E-I,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=U,O.sunLength=p,O.directionalLength=g,O.pointLength=m,O.spotLength=M,O.rectAreaLength=_,O.hemiLength=S,O.numSunShadows=x,O.numDirectionalShadows=A,O.numPointShadows=T,O.numSpotShadows=L,O.numSpotMaps=E,O.numLightProbes=U,n.version=B_++)}function l(c,u){let f=0,h=0,p=0,x=0,y=0,g=0,m=u.matrixWorldInverse;for(let M=0,_=c.length;M<_;M++){let S=c[M];if(S.isSunLight){let A=n.sun[f];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(m),f++}else if(S.isDirectionalLight){let A=n.directional[h];A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),h++}else if(S.isSpotLight){let A=n.spot[x];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),x++}else if(S.isRectAreaLight){let A=n.rectArea[y];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),A.halfWidth.set(S.width*.5,0,0),A.halfHeight.set(0,S.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),y++}else if(S.isPointLight){let A=n.point[p];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(m),p++}else if(S.isHemisphereLight){let A=n.hemi[g];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function $p(i){let e=new k_(i),t=[],n=[],s=[];function r(h){f.camera=h,t.length=0,n.length=0,s.length=0}function a(h){t.push(h)}function o(h){n.push(h)}function l(h){s.push(h)}function c(){e.setup(t)}function u(h){e.setupView(t,h)}let f={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:c,setupLightsView:u,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function z_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new $p(i),e.set(s,[o])):r>=a.length?(o=new $p(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var H_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,V_=`uniform sampler2D shadow_pass;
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
}`,G_=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],W_=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Qp=new Qe,xo=new B,Vu=new B;function j_(i,e,t){let n=new Vr,s=new ke,r=new ke,a=new It,o=new ql,l=new Xl,c={},u=t.maxTextureSize,f={[Ii]:gn,[gn]:Ii,[bn]:bn},h=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ke},radius:{value:4}},vertexShader:H_,fragmentShader:V_}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let x=new Ht;x.setAttribute("position",new Pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new vt(x,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ks;let m=this.type;this.render=function(T,L,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===qf&&(Xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ks);let I=i.getRenderTarget(),U=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),X=i.state;X.setBlending(Li),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let J=m!==this.type;J&&L.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(Z=>Z.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,Z=T.length;H<Z;H++){let se=T[H],re=se.shadow;if(re===void 0){Xe("WebGLShadowMap:",se,"has no shadow.");continue}if(re.autoUpdate===!1&&re.needsUpdate===!1)continue;s.copy(re.mapSize);let N=re.getFrameExtents();s.multiply(N),r.copy(re.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/N.x),s.x=r.x*N.x,re.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/N.y),s.y=r.y*N.y,re.mapSize.y=r.y));let k=i.state.buffers.depth.getReversed();if(re.camera._reversedDepth=k,re.map===null||J===!0){if(re.map!==null&&(re.map.depthTexture!==null&&(re.map.depthTexture.dispose(),re.map.depthTexture=null),re.map.dispose()),this.type===jr){if(se.isPointLight){Xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}re.map=new hn(s.x,s.y,{format:Vn,type:vn,minFilter:Ct,magFilter:Ct,generateMipmaps:!1}),re.map.texture.name=se.name+".shadowMap",re.map.depthTexture=new Zn(s.x,s.y,xn),re.map.depthTexture.name=se.name+".shadowMapDepth",re.map.depthTexture.format=wi,re.map.depthTexture.compareFunction=null,re.map.depthTexture.minFilter=kt,re.map.depthTexture.magFilter=kt}else se.isPointLight?(re.map=new Xc(s.x),re.map.depthTexture=new Wl(s.x,Dn)):(re.map=new hn(s.x,s.y),re.map.depthTexture=new Zn(s.x,s.y,Dn)),re.map.depthTexture.name=se.name+".shadowMap",re.map.depthTexture.format=wi,this.type===Ks?(re.map.depthTexture.compareFunction=k?Wc:Gc,re.map.depthTexture.minFilter=Ct,re.map.depthTexture.magFilter=Ct):(re.map.depthTexture.compareFunction=null,re.map.depthTexture.minFilter=kt,re.map.depthTexture.magFilter=kt);re.camera.updateProjectionMatrix()}re.map.isWebGLCubeRenderTarget!==!0&&(re.map.width!==s.x||re.map.height!==s.y)&&re.map.setSize(s.x,s.y);let $=re.map.isWebGLCubeRenderTarget?6:re.getViewportCount();se.isPointLight!==!0&&re.updateMatrices(se,E);for(let ae=0;ae<$;ae++){let Ve=re.getCamera(ae);if(se.isPointLight){let Re=re.camera,gt=re.matrix,et=se.distance||Re.far;et!==Re.far&&(Re.far=et,Re.updateProjectionMatrix()),xo.setFromMatrixPosition(se.matrixWorld),Re.position.copy(xo),Vu.copy(Re.position),Vu.add(G_[ae]),Re.up.copy(W_[ae]),Re.lookAt(Vu),Re.updateMatrixWorld(),gt.makeTranslation(-xo.x,-xo.y,-xo.z),Qp.multiplyMatrices(Re.projectionMatrix,Re.matrixWorldInverse),re._frustum.setFromProjectionMatrix(Qp,Re.coordinateSystem,Re.reversedDepth)}if(re.map.isWebGLCubeRenderTarget)i.setRenderTarget(re.map,ae),i.clear();else{ae===0&&(i.setRenderTarget(re.map),i.clear());let Re=re.getViewport(ae);a.set(r.x*Re.x,r.y*Re.y,r.x*Re.z,r.y*Re.w),X.viewport(a)}n=re.getFrustum(ae),S(L,E,Ve,se,this.type)}re.isPointLightShadow!==!0&&this.type===jr&&M(re,E),re.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(I,U,O)};function M(T,L){let E=e.update(y);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new hn(s.x,s.y,{format:Vn,type:vn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),h.uniforms.shadow_pass.value=T.map.depthTexture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(L,null,E,h,y,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(L,null,E,p,y,null)}function _(T,L,E,I){let U=null,O=E.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(O!==void 0)U=O;else if(U=E.isPointLight===!0?l:o,i.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){let X=U.uuid,J=L.uuid,H=c[X];H===void 0&&(H={},c[X]=H);let Z=H[J];Z===void 0&&(Z=U.clone(),H[J]=Z,L.addEventListener("dispose",A)),U=Z}if(U.visible=L.visible,U.wireframe=L.wireframe,I===jr?U.side=L.shadowSide!==null?L.shadowSide:L.side:U.side=L.shadowSide!==null?L.shadowSide:f[L.side],U.alphaMap=L.alphaMap,U.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,U.map=L.map,U.clipShadows=L.clipShadows,U.clippingPlanes=L.clippingPlanes,U.clipIntersection=L.clipIntersection,U.displacementMap=L.displacementMap,U.displacementScale=L.displacementScale,U.displacementBias=L.displacementBias,U.wireframeLinewidth=L.wireframeLinewidth,U.linewidth=L.linewidth,E.isPointLight===!0&&U.isMeshDistanceMaterial===!0){let X=i.properties.get(U);X.light=E}return U}function S(T,L,E,I,U){if(T.visible===!1)return;if(T.layers.test(L.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&U===jr)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,T.matrixWorld);let J=e.update(T),H=T.material;if(Array.isArray(H)){let Z=J.groups;for(let se=0,re=Z.length;se<re;se++){let N=Z[se],k=H[N.materialIndex];if(k&&k.visible){let $=_(T,k,I,U);T.onBeforeShadow(i,T,L,E,J,$,N),i.renderBufferDirect(E,null,J,$,T,N),T.onAfterShadow(i,T,L,E,J,$,N)}}}else if(H.visible){let Z=_(T,H,I,U);T.onBeforeShadow(i,T,L,E,J,Z,null),i.renderBufferDirect(E,null,J,Z,T,null),T.onAfterShadow(i,T,L,E,J,Z,null)}}let X=T.children;for(let J=0,H=X.length;J<H;J++)S(X[J],L,E,I,U)}function A(T){T.target.removeEventListener("dispose",A);for(let E in c){let I=c[E],U=T.target.uuid;U in I&&(I[U].dispose(),delete I[U])}}}function q_(i,e){function t(){let V=!1,te=new It,ue=null,Pe=new It(0,0,0,0);return{setMask:function(Fe){ue!==Fe&&!V&&(i.colorMask(Fe,Fe,Fe,Fe),ue=Fe)},setLocked:function(Fe){V=Fe},setClear:function(Fe,me,Ke,We,Dt){Dt===!0&&(Fe*=We,me*=We,Ke*=We),te.set(Fe,me,Ke,We),Pe.equals(te)===!1&&(i.clearColor(Fe,me,Ke,We),Pe.copy(te))},reset:function(){V=!1,ue=null,Pe.set(-1,0,0,0)}}}function n(){let V=!1,te=!1,ue=null,Pe=null,Fe=null;return{setReversed:function(me){if(te!==me){let Ke=e.get("EXT_clip_control");me?Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT):Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT),te=me;let We=Fe;Fe=null,this.setClear(We)}},getReversed:function(){return te},setTest:function(me){me?de(i.DEPTH_TEST):De(i.DEPTH_TEST)},setMask:function(me){ue!==me&&!V&&(i.depthMask(me),ue=me)},setFunc:function(me){if(te&&(me=Ap[me]),Pe!==me){switch(me){case Ll:i.depthFunc(i.NEVER);break;case Dl:i.depthFunc(i.ALWAYS);break;case Fl:i.depthFunc(i.LESS);break;case Lr:i.depthFunc(i.LEQUAL);break;case Nl:i.depthFunc(i.EQUAL);break;case Ul:i.depthFunc(i.GEQUAL);break;case Bl:i.depthFunc(i.GREATER);break;case Ol:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Pe=me}},setLocked:function(me){V=me},setClear:function(me){Fe!==me&&(Fe=me,te&&(me=1-me),i.clearDepth(me))},reset:function(){V=!1,ue=null,Pe=null,Fe=null,te=!1}}}function s(){let V=!1,te=null,ue=null,Pe=null,Fe=null,me=null,Ke=null,We=null,Dt=null;return{setTest:function(_t){V||(_t?de(i.STENCIL_TEST):De(i.STENCIL_TEST))},setMask:function(_t){te!==_t&&!V&&(i.stencilMask(_t),te=_t)},setFunc:function(_t,Wn,Yn){(ue!==_t||Pe!==Wn||Fe!==Yn)&&(i.stencilFunc(_t,Wn,Yn),ue=_t,Pe=Wn,Fe=Yn)},setOp:function(_t,Wn,Yn){(me!==_t||Ke!==Wn||We!==Yn)&&(i.stencilOp(_t,Wn,Yn),me=_t,Ke=Wn,We=Yn)},setLocked:function(_t){V=_t},setClear:function(_t){Dt!==_t&&(i.clearStencil(_t),Dt=_t)},reset:function(){V=!1,te=null,ue=null,Pe=null,Fe=null,me=null,Ke=null,We=null,Dt=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,u={},f={},h={},p=new WeakMap,x=[],y=null,g=!1,m=null,M=null,_=null,S=null,A=null,T=null,L=null,E=new Ie(0,0,0),I=0,U=!1,O=null,X=null,J=null,H=null,Z=null,se=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),re=!1,N=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(k)[1]),re=N>=1):k.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),re=N>=2);let $=null,ae={},Ve=i.getParameter(i.SCISSOR_BOX),Re=i.getParameter(i.VIEWPORT),gt=new It().fromArray(Ve),et=new It().fromArray(Re);function ct(V,te,ue,Pe){let Fe=new Uint8Array(4),me=i.createTexture();i.bindTexture(V,me),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ke=0;Ke<ue;Ke++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(te,0,i.RGBA,1,1,Pe,0,i.RGBA,i.UNSIGNED_BYTE,Fe):i.texImage2D(te+Ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Fe);return me}let Q={};Q[i.TEXTURE_2D]=ct(i.TEXTURE_2D,i.TEXTURE_2D,1),Q[i.TEXTURE_CUBE_MAP]=ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[i.TEXTURE_2D_ARRAY]=ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Q[i.TEXTURE_3D]=ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),de(i.DEPTH_TEST),a.setFunc(Lr),ut(!1),Ut(au),de(i.CULL_FACE),ft(Li);function de(V){u[V]!==!0&&(i.enable(V),u[V]=!0)}function De(V){u[V]!==!1&&(i.disable(V),u[V]=!1)}function $e(V,te){return h[V]!==te?(i.bindFramebuffer(V,te),h[V]=te,V===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=te),V===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=te),!0):!1}function Be(V,te){let ue=x,Pe=!1;if(V){ue=p.get(te),ue===void 0&&(ue=[],p.set(te,ue));let Fe=V.textures;if(ue.length!==Fe.length||ue[0]!==i.COLOR_ATTACHMENT0){for(let me=0,Ke=Fe.length;me<Ke;me++)ue[me]=i.COLOR_ATTACHMENT0+me;ue.length=Fe.length,Pe=!0}}else ue[0]!==i.BACK&&(ue[0]=i.BACK,Pe=!0);Pe&&i.drawBuffers(ue)}function nt(V){return y!==V?(i.useProgram(V),y=V,!0):!1}let Ot={[Ys]:i.FUNC_ADD,[Kf]:i.FUNC_SUBTRACT,[Yf]:i.FUNC_REVERSE_SUBTRACT};Ot[Jf]=i.MIN,Ot[Zf]=i.MAX;let it={[$f]:i.ZERO,[Qf]:i.ONE,[ep]:i.SRC_COLOR,[hu]:i.SRC_ALPHA,[ap]:i.SRC_ALPHA_SATURATE,[sp]:i.DST_COLOR,[np]:i.DST_ALPHA,[tp]:i.ONE_MINUS_SRC_COLOR,[uu]:i.ONE_MINUS_SRC_ALPHA,[rp]:i.ONE_MINUS_DST_COLOR,[ip]:i.ONE_MINUS_DST_ALPHA,[op]:i.CONSTANT_COLOR,[lp]:i.ONE_MINUS_CONSTANT_COLOR,[cp]:i.CONSTANT_ALPHA,[hp]:i.ONE_MINUS_CONSTANT_ALPHA};function ft(V,te,ue,Pe,Fe,me,Ke,We,Dt,_t){if(V===Li){g===!0&&(De(i.BLEND),g=!1);return}if(g===!1&&(de(i.BLEND),g=!0),V!==Xf){if(V!==m||_t!==U){if((M!==Ys||A!==Ys)&&(i.blendEquation(i.FUNC_ADD),M=Ys,A=Ys),_t)switch(V){case qr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ou:i.blendFunc(i.ONE,i.ONE);break;case lu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case cu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Je("WebGLState: Invalid blending: ",V);break}else switch(V){case qr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ou:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case lu:Je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case cu:Je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Je("WebGLState: Invalid blending: ",V);break}_=null,S=null,T=null,L=null,E.set(0,0,0),I=0,m=V,U=_t}return}Fe=Fe||te,me=me||ue,Ke=Ke||Pe,(te!==M||Fe!==A)&&(i.blendEquationSeparate(Ot[te],Ot[Fe]),M=te,A=Fe),(ue!==_||Pe!==S||me!==T||Ke!==L)&&(i.blendFuncSeparate(it[ue],it[Pe],it[me],it[Ke]),_=ue,S=Pe,T=me,L=Ke),(We.equals(E)===!1||Dt!==I)&&(i.blendColor(We.r,We.g,We.b,Dt),E.copy(We),I=Dt),m=V,U=!1}function Et(V,te){V.side===bn?De(i.CULL_FACE):de(i.CULL_FACE);let ue=V.side===gn;te&&(ue=!ue),ut(ue),V.blending===qr&&V.transparent===!1?ft(Li):ft(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),r.setMask(V.colorWrite);let Pe=V.stencilWrite;o.setTest(Pe),Pe&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),dn(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?de(i.SAMPLE_ALPHA_TO_COVERAGE):De(i.SAMPLE_ALPHA_TO_COVERAGE)}function ut(V){O!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),O=V)}function Ut(V){V!==Wf?(de(i.CULL_FACE),V!==X&&(V===au?i.cullFace(i.BACK):V===jf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):De(i.CULL_FACE),X=V}function Wt(V){V!==J&&(re&&i.lineWidth(V),J=V)}function dn(V,te,ue){V?(de(i.POLYGON_OFFSET_FILL),(H!==te||Z!==ue)&&(H=te,Z=ue,a.getReversed()&&(te=-te),i.polygonOffset(te,ue))):De(i.POLYGON_OFFSET_FILL)}function Bt(V){V?de(i.SCISSOR_TEST):De(i.SCISSOR_TEST)}function Vt(V){V===void 0&&(V=i.TEXTURE0+se-1),$!==V&&(i.activeTexture(V),$=V)}function G(V,te,ue){ue===void 0&&($===null?ue=i.TEXTURE0+se-1:ue=$);let Pe=ae[ue];Pe===void 0&&(Pe={type:void 0,texture:void 0},ae[ue]=Pe),(Pe.type!==V||Pe.texture!==te)&&($!==ue&&(i.activeTexture(ue),$=ue),i.bindTexture(V,te||Q[V]),Pe.type=V,Pe.texture=te)}function an(){let V=ae[$];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function xt(){try{i.compressedTexImage2D(...arguments)}catch(V){Je("WebGLState:",V)}}function F(){try{i.compressedTexImage3D(...arguments)}catch(V){Je("WebGLState:",V)}}function w(){try{i.texSubImage2D(...arguments)}catch(V){Je("WebGLState:",V)}}function K(){try{i.texSubImage3D(...arguments)}catch(V){Je("WebGLState:",V)}}function ee(){try{i.compressedTexSubImage2D(...arguments)}catch(V){Je("WebGLState:",V)}}function le(){try{i.compressedTexSubImage3D(...arguments)}catch(V){Je("WebGLState:",V)}}function Se(){try{i.texStorage2D(...arguments)}catch(V){Je("WebGLState:",V)}}function Ee(){try{i.texStorage3D(...arguments)}catch(V){Je("WebGLState:",V)}}function he(){try{i.texImage2D(...arguments)}catch(V){Je("WebGLState:",V)}}function fe(){try{i.texImage3D(...arguments)}catch(V){Je("WebGLState:",V)}}function Ce(V){return f[V]!==void 0?f[V]:i.getParameter(V)}function Ue(V,te){f[V]!==te&&(i.pixelStorei(V,te),f[V]=te)}function ye(V){gt.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),gt.copy(V))}function Ae(V){et.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),et.copy(V))}function Ge(V,te){let ue=c.get(te);ue===void 0&&(ue=new WeakMap,c.set(te,ue));let Pe=ue.get(V);Pe===void 0&&(Pe=i.getUniformBlockIndex(te,V.name),ue.set(V,Pe))}function ze(V,te){let Pe=c.get(te).get(V);l.get(te)!==Pe&&(i.uniformBlockBinding(te,Pe,V.__bindingPointIndex),l.set(te,Pe))}function je(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},$=null,ae={},h={},p=new WeakMap,x=[],y=null,g=!1,m=null,M=null,_=null,S=null,A=null,T=null,L=null,E=new Ie(0,0,0),I=0,U=!1,O=null,X=null,J=null,H=null,Z=null,gt.set(0,0,i.canvas.width,i.canvas.height),et.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:de,disable:De,bindFramebuffer:$e,drawBuffers:Be,useProgram:nt,setBlending:ft,setMaterial:Et,setFlipSided:ut,setCullFace:Ut,setLineWidth:Wt,setPolygonOffset:dn,setScissorTest:Bt,activeTexture:Vt,bindTexture:G,unbindTexture:an,compressedTexImage2D:xt,compressedTexImage3D:F,texImage2D:he,texImage3D:fe,pixelStorei:Ue,getParameter:Ce,updateUBOMapping:Ge,uniformBlockBinding:ze,texStorage2D:Se,texStorage3D:Ee,texSubImage2D:w,texSubImage3D:K,compressedTexSubImage2D:ee,compressedTexSubImage3D:le,scissor:ye,viewport:Ae,reset:je}}function X_(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ke,u=new WeakMap,f=new Set,h,p=new WeakMap,x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(F,w){return x?new OffscreenCanvas(F,w):Nr("canvas")}function g(F,w,K){let ee=1,le=xt(F);if((le.width>K||le.height>K)&&(ee=K/Math.max(le.width,le.height)),ee<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let Se=Math.floor(ee*le.width),Ee=Math.floor(ee*le.height);h===void 0&&(h=y(Se,Ee));let he=w?y(Se,Ee):h;return he.width=Se,he.height=Ee,he.getContext("2d").drawImage(F,0,0,Se,Ee),Xe("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+Se+"x"+Ee+")."),he}else return"data"in F&&Xe("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),F;return F}function m(F){return F.generateMipmaps}function M(F){i.generateMipmap(F)}function _(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(F,w,K,ee,le,Se=!1){if(F!==null){if(i[F]!==void 0)return i[F];Xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let Ee;ee&&(Ee=e.get("EXT_texture_norm16"),Ee||Xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let he=w;if(w===i.RED&&(K===i.FLOAT&&(he=i.R32F),K===i.HALF_FLOAT&&(he=i.R16F),K===i.UNSIGNED_BYTE&&(he=i.R8),K===i.UNSIGNED_SHORT&&Ee&&(he=Ee.R16_EXT),K===i.SHORT&&Ee&&(he=Ee.R16_SNORM_EXT)),w===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(he=i.R8UI),K===i.UNSIGNED_SHORT&&(he=i.R16UI),K===i.UNSIGNED_INT&&(he=i.R32UI),K===i.BYTE&&(he=i.R8I),K===i.SHORT&&(he=i.R16I),K===i.INT&&(he=i.R32I)),w===i.RG&&(K===i.FLOAT&&(he=i.RG32F),K===i.HALF_FLOAT&&(he=i.RG16F),K===i.UNSIGNED_BYTE&&(he=i.RG8),K===i.UNSIGNED_SHORT&&Ee&&(he=Ee.RG16_EXT),K===i.SHORT&&Ee&&(he=Ee.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(he=i.RG8UI),K===i.UNSIGNED_SHORT&&(he=i.RG16UI),K===i.UNSIGNED_INT&&(he=i.RG32UI),K===i.BYTE&&(he=i.RG8I),K===i.SHORT&&(he=i.RG16I),K===i.INT&&(he=i.RG32I)),w===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(he=i.RGB8UI),K===i.UNSIGNED_SHORT&&(he=i.RGB16UI),K===i.UNSIGNED_INT&&(he=i.RGB32UI),K===i.BYTE&&(he=i.RGB8I),K===i.SHORT&&(he=i.RGB16I),K===i.INT&&(he=i.RGB32I)),w===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(he=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(he=i.RGBA16UI),K===i.UNSIGNED_INT&&(he=i.RGBA32UI),K===i.BYTE&&(he=i.RGBA8I),K===i.SHORT&&(he=i.RGBA16I),K===i.INT&&(he=i.RGBA32I)),w===i.RGB&&(K===i.UNSIGNED_SHORT&&Ee&&(he=Ee.RGB16_EXT),K===i.SHORT&&Ee&&(he=Ee.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(he=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(he=i.R11F_G11F_B10F)),w===i.RGBA){let fe=Se?Fa:ht.getTransfer(le);K===i.FLOAT&&(he=i.RGBA32F),K===i.HALF_FLOAT&&(he=i.RGBA16F),K===i.UNSIGNED_BYTE&&(he=fe===Tt?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&Ee&&(he=Ee.RGBA16_EXT),K===i.SHORT&&Ee&&(he=Ee.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(he=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(he=i.RGB5_A1)}return(he===i.R16F||he===i.R32F||he===i.RG16F||he===i.RG32F||he===i.RGBA16F||he===i.RGBA32F)&&e.get("EXT_color_buffer_float"),he}function A(F,w){let K;return F?w===null||w===Dn||w===Zr?K=i.DEPTH24_STENCIL8:w===xn?K=i.DEPTH32F_STENCIL8:w===Jr&&(K=i.DEPTH24_STENCIL8,Xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Dn||w===Zr?K=i.DEPTH_COMPONENT24:w===xn?K=i.DEPTH_COMPONENT32F:w===Jr&&(K=i.DEPTH_COMPONENT16),K}function T(F,w){return m(F)===!0||F.isFramebufferTexture&&F.minFilter!==kt&&F.minFilter!==Ct?Math.log2(Math.max(w.width,w.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?w.mipmaps.length:1}function L(F){let w=F.target;w.removeEventListener("dispose",L),I(w),w.isVideoTexture&&u.delete(w),w.isHTMLTexture&&f.delete(w)}function E(F){let w=F.target;w.removeEventListener("dispose",E),O(w)}function I(F){let w=n.get(F);if(w.__webglInit===void 0)return;let K=F.source,ee=p.get(K);if(ee){let le=ee[w.__cacheKey];le.usedTimes--,le.usedTimes===0&&U(F),Object.keys(ee).length===0&&p.delete(K)}n.remove(F)}function U(F){let w=n.get(F);i.deleteTexture(w.__webglTexture);let K=F.source,ee=p.get(K);delete ee[w.__cacheKey],a.memory.textures--}function O(F){let w=n.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),n.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(w.__webglFramebuffer[ee]))for(let le=0;le<w.__webglFramebuffer[ee].length;le++)i.deleteFramebuffer(w.__webglFramebuffer[ee][le]);else i.deleteFramebuffer(w.__webglFramebuffer[ee]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ee])}else{if(Array.isArray(w.__webglFramebuffer))for(let ee=0;ee<w.__webglFramebuffer.length;ee++)i.deleteFramebuffer(w.__webglFramebuffer[ee]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ee=0;ee<w.__webglColorRenderbuffer.length;ee++)w.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ee]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let K=F.textures;for(let ee=0,le=K.length;ee<le;ee++){let Se=n.get(K[ee]);Se.__webglTexture&&(i.deleteTexture(Se.__webglTexture),a.memory.textures--),n.remove(K[ee])}n.remove(F)}let X=0;function J(){X=0}function H(){return X}function Z(F){X=F}function se(){let F=X;return F>=s.maxTextures&&Xe("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,F}function re(F){let w=[];return w.push(F.wrapS),w.push(F.wrapT),w.push(F.wrapR||0),w.push(F.magFilter),w.push(F.minFilter),w.push(F.anisotropy),w.push(F.internalFormat),w.push(F.format),w.push(F.type),w.push(F.generateMipmaps),w.push(F.premultiplyAlpha),w.push(F.flipY),w.push(F.unpackAlignment),w.push(F.colorSpace),w.join()}function N(F,w){let K=n.get(F);if(F.isVideoTexture&&G(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&K.__version!==F.version){let ee=F.image;if(ee===null)Xe("WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)Xe("WebGLRenderer: Texture marked for update but image is incomplete");else{De(K,F,w);return}}else F.isExternalTexture&&(K.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+w)}function k(F,w){let K=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&K.__version!==F.version){De(K,F,w);return}else F.isExternalTexture&&(K.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+w)}function $(F,w){let K=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&K.__version!==F.version){De(K,F,w);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+w)}function ae(F,w){let K=n.get(F);if(F.isCubeDepthTexture!==!0&&F.version>0&&K.__version!==F.version){$e(K,F,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+w)}let Ve={[di]:i.REPEAT,[Zt]:i.CLAMP_TO_EDGE,[Dr]:i.MIRRORED_REPEAT},Re={[kt]:i.NEAREST,[ac]:i.NEAREST_MIPMAP_NEAREST,[Zs]:i.NEAREST_MIPMAP_LINEAR,[Ct]:i.LINEAR,[Yr]:i.LINEAR_MIPMAP_NEAREST,[ei]:i.LINEAR_MIPMAP_LINEAR},gt={[xp]:i.NEVER,[Mp]:i.ALWAYS,[vp]:i.LESS,[Gc]:i.LEQUAL,[_p]:i.EQUAL,[Wc]:i.GEQUAL,[yp]:i.GREATER,[Sp]:i.NOTEQUAL};function et(F,w){if(w.type===xn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Ct||w.magFilter===Yr||w.magFilter===Zs||w.magFilter===ei||w.minFilter===Ct||w.minFilter===Yr||w.minFilter===Zs||w.minFilter===ei)&&Xe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(F,i.TEXTURE_WRAP_S,Ve[w.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,Ve[w.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,Ve[w.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,Re[w.magFilter]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,Re[w.minFilter]),w.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,gt[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===kt||w.minFilter!==Zs&&w.minFilter!==ei||w.type===xn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");i.texParameterf(F,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ct(F,w){let K=!1;F.__webglInit===void 0&&(F.__webglInit=!0,w.addEventListener("dispose",L));let ee=w.source,le=p.get(ee);le===void 0&&(le={},p.set(ee,le));let Se=re(w);if(Se!==F.__cacheKey){le[Se]===void 0&&(le[Se]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,K=!0),le[Se].usedTimes++;let Ee=le[F.__cacheKey];Ee!==void 0&&(le[F.__cacheKey].usedTimes--,Ee.usedTimes===0&&U(w)),F.__cacheKey=Se,F.__webglTexture=le[Se].texture}return K}function Q(F,w,K){return Math.floor(Math.floor(F/K)/w)}function de(F,w,K,ee){let Se=F.updateRanges;if(Se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,K,ee,w.data);else{Se.sort((Ue,ye)=>Ue.start-ye.start);let Ee=0;for(let Ue=1;Ue<Se.length;Ue++){let ye=Se[Ee],Ae=Se[Ue],Ge=ye.start+ye.count,ze=Q(Ae.start,w.width,4),je=Q(ye.start,w.width,4);Ae.start<=Ge+1&&ze===je&&Q(Ae.start+Ae.count-1,w.width,4)===ze?ye.count=Math.max(ye.count,Ae.start+Ae.count-ye.start):(++Ee,Se[Ee]=Ae)}Se.length=Ee+1;let he=t.getParameter(i.UNPACK_ROW_LENGTH),fe=t.getParameter(i.UNPACK_SKIP_PIXELS),Ce=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let Ue=0,ye=Se.length;Ue<ye;Ue++){let Ae=Se[Ue],Ge=Math.floor(Ae.start/4),ze=Math.ceil(Ae.count/4),je=Ge%w.width,V=Math.floor(Ge/w.width),te=ze,ue=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,je),t.pixelStorei(i.UNPACK_SKIP_ROWS,V),t.texSubImage2D(i.TEXTURE_2D,0,je,V,te,ue,K,ee,w.data)}F.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,he),t.pixelStorei(i.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ce)}}function De(F,w,K){let ee=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ee=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ee=i.TEXTURE_3D);let le=ct(F,w),Se=w.source;t.bindTexture(ee,F.__webglTexture,i.TEXTURE0+K);let Ee=n.get(Se);if(Se.version!==Ee.__version||le===!0){if(t.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let ue=ht.getPrimaries(ht.workingColorSpace),Pe=w.colorSpace===cs?null:ht.getPrimaries(w.colorSpace),Fe=w.colorSpace===cs||ue===Pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let fe=g(w.image,!1,s.maxTextureSize);fe=an(w,fe);let Ce=r.convert(w.format,w.colorSpace),Ue=r.convert(w.type),ye=S(w.internalFormat,Ce,Ue,w.normalized,w.colorSpace,w.isVideoTexture);et(ee,w);let Ae,Ge=w.mipmaps,ze=w.isVideoTexture!==!0,je=Ee.__version===void 0||le===!0,V=Se.dataReady,te=T(w,fe);if(w.isDepthTexture)ye=A(w.format===Ts,w.type),je&&(ze?t.texStorage2D(i.TEXTURE_2D,1,ye,fe.width,fe.height):t.texImage2D(i.TEXTURE_2D,0,ye,fe.width,fe.height,0,Ce,Ue,null));else if(w.isDataTexture)if(Ge.length>0){ze&&je&&t.texStorage2D(i.TEXTURE_2D,te,ye,Ge[0].width,Ge[0].height);for(let ue=0,Pe=Ge.length;ue<Pe;ue++)Ae=Ge[ue],ze?V&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,Ae.width,Ae.height,Ce,Ue,Ae.data):t.texImage2D(i.TEXTURE_2D,ue,ye,Ae.width,Ae.height,0,Ce,Ue,Ae.data);w.generateMipmaps=!1}else ze?(je&&t.texStorage2D(i.TEXTURE_2D,te,ye,fe.width,fe.height),V&&de(w,fe,Ce,Ue)):t.texImage2D(i.TEXTURE_2D,0,ye,fe.width,fe.height,0,Ce,Ue,fe.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ze&&je&&t.texStorage3D(i.TEXTURE_2D_ARRAY,te,ye,Ge[0].width,Ge[0].height,fe.depth);for(let ue=0,Pe=Ge.length;ue<Pe;ue++)if(Ae=Ge[ue],w.format!==jt)if(Ce!==null)if(ze){if(V)if(w.layerUpdates.size>0){let Fe=Iu(Ae.width,Ae.height,w.format,w.type);for(let me of w.layerUpdates){let Ke=Ae.data.subarray(me*Fe/Ae.data.BYTES_PER_ELEMENT,(me+1)*Fe/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,me,Ae.width,Ae.height,1,Ce,Ke)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,Ae.width,Ae.height,fe.depth,Ce,Ae.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ue,ye,Ae.width,Ae.height,fe.depth,0,Ae.data,0,0);else Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ze?V&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,Ae.width,Ae.height,fe.depth,Ce,Ue,Ae.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ue,ye,Ae.width,Ae.height,fe.depth,0,Ce,Ue,Ae.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ze&&je&&t.texStorage2D(i.TEXTURE_2D,te,ye,Ge[0].width,Ge[0].height);for(let ue=0,Pe=Ge.length;ue<Pe;ue++)Ae=Ge[ue],w.format!==jt?Ce!==null?ze?V&&t.compressedTexSubImage2D(i.TEXTURE_2D,ue,0,0,Ae.width,Ae.height,Ce,Ae.data):t.compressedTexImage2D(i.TEXTURE_2D,ue,ye,Ae.width,Ae.height,0,Ae.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ze?V&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,Ae.width,Ae.height,Ce,Ue,Ae.data):t.texImage2D(i.TEXTURE_2D,ue,ye,Ae.width,Ae.height,0,Ce,Ue,Ae.data)}else if(w.isDataArrayTexture)if(ze){if(je&&t.texStorage3D(i.TEXTURE_2D_ARRAY,te,ye,fe.width,fe.height,fe.depth),V)if(w.layerUpdates.size>0){let ue=Iu(fe.width,fe.height,w.format,w.type);for(let Pe of w.layerUpdates){let Fe=fe.data.subarray(Pe*ue/fe.data.BYTES_PER_ELEMENT,(Pe+1)*ue/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Pe,fe.width,fe.height,1,Ce,Ue,Fe)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,Ce,Ue,fe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ye,fe.width,fe.height,fe.depth,0,Ce,Ue,fe.data);else if(w.isData3DTexture)ze?(je&&t.texStorage3D(i.TEXTURE_3D,te,ye,fe.width,fe.height,fe.depth),V&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,Ce,Ue,fe.data)):t.texImage3D(i.TEXTURE_3D,0,ye,fe.width,fe.height,fe.depth,0,Ce,Ue,fe.data);else if(w.isFramebufferTexture){if(je)if(ze)t.texStorage2D(i.TEXTURE_2D,te,ye,fe.width,fe.height);else{let ue=fe.width,Pe=fe.height;for(let Fe=0;Fe<te;Fe++)t.texImage2D(i.TEXTURE_2D,Fe,ye,ue,Pe,0,Ce,Ue,null),ue>>=1,Pe>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in i){let ue=i.canvas;if(ue.hasAttribute("layoutsubtree")||ue.setAttribute("layoutsubtree","true"),fe.parentNode!==ue){ue.appendChild(fe),f.add(w),ue.onpaint=Pe=>{let Fe=Pe.changedElements;for(let me of f)Fe.includes(me.image)&&(me.needsUpdate=!0)},ue.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,fe);else{let Fe=i.RGBA,me=i.RGBA,Ke=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Fe,me,Ke,fe)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ge.length>0){if(ze&&je){let ue=xt(Ge[0]);t.texStorage2D(i.TEXTURE_2D,te,ye,ue.width,ue.height)}for(let ue=0,Pe=Ge.length;ue<Pe;ue++)Ae=Ge[ue],ze?V&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,Ce,Ue,Ae):t.texImage2D(i.TEXTURE_2D,ue,ye,Ce,Ue,Ae);w.generateMipmaps=!1}else if(ze){if(je){let ue=xt(fe);t.texStorage2D(i.TEXTURE_2D,te,ye,ue.width,ue.height)}V&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ce,Ue,fe)}else t.texImage2D(i.TEXTURE_2D,0,ye,Ce,Ue,fe);m(w)&&M(ee),Ee.__version=Se.version,w.onUpdate&&w.onUpdate(w)}F.__version=w.version}function $e(F,w,K){if(w.image.length!==6)return;let ee=ct(F,w),le=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+K);let Se=n.get(le);if(le.version!==Se.__version||ee===!0){t.activeTexture(i.TEXTURE0+K);let Ee=ht.getPrimaries(ht.workingColorSpace),he=w.colorSpace===cs?null:ht.getPrimaries(w.colorSpace),fe=w.colorSpace===cs||Ee===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let Ce=w.isCompressedTexture||w.image[0].isCompressedTexture,Ue=w.image[0]&&w.image[0].isDataTexture,ye=[];for(let me=0;me<6;me++)!Ce&&!Ue?ye[me]=g(w.image[me],!0,s.maxCubemapSize):ye[me]=Ue?w.image[me].image:w.image[me],ye[me]=an(w,ye[me]);let Ae=ye[0],Ge=r.convert(w.format,w.colorSpace),ze=r.convert(w.type),je=S(w.internalFormat,Ge,ze,w.normalized,w.colorSpace),V=w.isVideoTexture!==!0,te=Se.__version===void 0||ee===!0,ue=le.dataReady,Pe=T(w,Ae);et(i.TEXTURE_CUBE_MAP,w);let Fe;if(Ce){V&&te&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Pe,je,Ae.width,Ae.height);for(let me=0;me<6;me++){Fe=ye[me].mipmaps;for(let Ke=0;Ke<Fe.length;Ke++){let We=Fe[Ke];w.format!==jt?Ge!==null?V?ue&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ke,0,0,We.width,We.height,Ge,We.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ke,je,We.width,We.height,0,We.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ke,0,0,We.width,We.height,Ge,ze,We.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ke,je,We.width,We.height,0,Ge,ze,We.data)}}}else{if(Fe=w.mipmaps,V&&te){Fe.length>0&&Pe++;let me=xt(ye[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Pe,je,me.width,me.height)}for(let me=0;me<6;me++)if(Ue){V?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,ye[me].width,ye[me].height,Ge,ze,ye[me].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,je,ye[me].width,ye[me].height,0,Ge,ze,ye[me].data);for(let Ke=0;Ke<Fe.length;Ke++){let Dt=Fe[Ke].image[me].image;V?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ke+1,0,0,Dt.width,Dt.height,Ge,ze,Dt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ke+1,je,Dt.width,Dt.height,0,Ge,ze,Dt.data)}}else{V?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,Ge,ze,ye[me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,je,Ge,ze,ye[me]);for(let Ke=0;Ke<Fe.length;Ke++){let We=Fe[Ke];V?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ke+1,0,0,Ge,ze,We.image[me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ke+1,je,Ge,ze,We.image[me])}}}m(w)&&M(i.TEXTURE_CUBE_MAP),Se.__version=le.version,w.onUpdate&&w.onUpdate(w)}F.__version=w.version}function Be(F,w,K,ee,le,Se){let Ee=r.convert(K.format,K.colorSpace),he=r.convert(K.type),fe=S(K.internalFormat,Ee,he,K.normalized,K.colorSpace),Ce=n.get(w),Ue=n.get(K);if(Ue.__renderTarget=w,!Ce.__hasExternalTextures){let ye=Math.max(1,w.width>>Se),Ae=Math.max(1,w.height>>Se);le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?t.texImage3D(le,Se,fe,ye,Ae,w.depth,0,Ee,he,null):t.texImage2D(le,Se,fe,ye,Ae,0,Ee,he,null)}t.bindFramebuffer(i.FRAMEBUFFER,F),Vt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,le,Ue.__webglTexture,0,Bt(w)):(le===i.TEXTURE_2D||le>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ee,le,Ue.__webglTexture,Se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function nt(F,w,K){if(i.bindRenderbuffer(i.RENDERBUFFER,F),w.depthBuffer){let ee=w.depthTexture,le=ee&&ee.isDepthTexture?ee.type:null,Se=A(w.stencilBuffer,le),Ee=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Vt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Bt(w),Se,w.width,w.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt(w),Se,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Se,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ee,i.RENDERBUFFER,F)}else{let ee=w.textures;for(let le=0;le<ee.length;le++){let Se=ee[le],Ee=r.convert(Se.format,Se.colorSpace),he=r.convert(Se.type),fe=S(Se.internalFormat,Ee,he,Se.normalized,Se.colorSpace);Vt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Bt(w),fe,w.width,w.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt(w),fe,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,fe,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ot(F,w,K){let ee=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,F),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let le=n.get(w.depthTexture);if(le.__renderTarget=w,(!le.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),ee){if(le.__webglInit===void 0&&(le.__webglInit=!0,w.depthTexture.addEventListener("dispose",L)),le.__webglTexture===void 0){le.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,le.__webglTexture),et(i.TEXTURE_CUBE_MAP,w.depthTexture);let Ce=r.convert(w.depthTexture.format),Ue=r.convert(w.depthTexture.type),ye;w.depthTexture.format===wi?ye=i.DEPTH_COMPONENT24:w.depthTexture.format===Ts&&(ye=i.DEPTH24_STENCIL8);for(let Ae=0;Ae<6;Ae++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,ye,w.width,w.height,0,Ce,Ue,null)}}else N(w.depthTexture,0);let Se=le.__webglTexture,Ee=Bt(w),he=ee?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,fe=w.depthTexture.format===Ts?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===wi)Vt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,he,Se,0,Ee):i.framebufferTexture2D(i.FRAMEBUFFER,fe,he,Se,0);else if(w.depthTexture.format===Ts)Vt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,he,Se,0,Ee):i.framebufferTexture2D(i.FRAMEBUFFER,fe,he,Se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function it(F){let w=n.get(F),K=F.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==F.depthTexture){let ee=F.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ee){let le=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ee.removeEventListener("dispose",le)};ee.addEventListener("dispose",le),w.__depthDisposeCallback=le}w.__boundDepthTexture=ee}if(F.depthTexture&&!w.__autoAllocateDepthBuffer)if(K)for(let ee=0;ee<6;ee++)Ot(w.__webglFramebuffer[ee],F,ee);else{let ee=F.texture.mipmaps;ee&&ee.length>0?Ot(w.__webglFramebuffer[0],F,0):Ot(w.__webglFramebuffer,F,0)}else if(K){w.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ee]),w.__webglDepthbuffer[ee]===void 0)w.__webglDepthbuffer[ee]=i.createRenderbuffer(),nt(w.__webglDepthbuffer[ee],F,!1);else{let le=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=w.__webglDepthbuffer[ee];i.bindRenderbuffer(i.RENDERBUFFER,Se),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,Se)}}else{let ee=F.texture.mipmaps;if(ee&&ee.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),nt(w.__webglDepthbuffer,F,!1);else{let le=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Se),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,Se)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ft(F,w,K){let ee=n.get(F);w!==void 0&&Be(ee.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&it(F)}function Et(F){let w=F.texture,K=n.get(F),ee=n.get(w);F.addEventListener("dispose",E);let le=F.textures,Se=F.isWebGLCubeRenderTarget===!0,Ee=le.length>1;if(Ee||(ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture()),ee.__version=w.version,a.memory.textures++),Se){K.__webglFramebuffer=[];for(let he=0;he<6;he++)if(w.mipmaps&&w.mipmaps.length>0){K.__webglFramebuffer[he]=[];for(let fe=0;fe<w.mipmaps.length;fe++)K.__webglFramebuffer[he][fe]=i.createFramebuffer()}else K.__webglFramebuffer[he]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){K.__webglFramebuffer=[];for(let he=0;he<w.mipmaps.length;he++)K.__webglFramebuffer[he]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(Ee)for(let he=0,fe=le.length;he<fe;he++){let Ce=n.get(le[he]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=i.createTexture(),a.memory.textures++)}if(F.samples>0&&Vt(F)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let he=0;he<le.length;he++){let fe=le[he];K.__webglColorRenderbuffer[he]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[he]);let Ce=r.convert(fe.format,fe.colorSpace),Ue=r.convert(fe.type),ye=S(fe.internalFormat,Ce,Ue,fe.normalized,fe.colorSpace,F.isXRRenderTarget===!0),Ae=Bt(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae,ye,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,K.__webglColorRenderbuffer[he])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),nt(K.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Se){t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),et(i.TEXTURE_CUBE_MAP,w);for(let he=0;he<6;he++)if(w.mipmaps&&w.mipmaps.length>0)for(let fe=0;fe<w.mipmaps.length;fe++)Be(K.__webglFramebuffer[he][fe],F,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,fe);else Be(K.__webglFramebuffer[he],F,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);m(w)&&M(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ee){for(let he=0,fe=le.length;he<fe;he++){let Ce=le[he],Ue=n.get(Ce),ye=i.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(ye=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ye,Ue.__webglTexture),et(ye,Ce),Be(K.__webglFramebuffer,F,Ce,i.COLOR_ATTACHMENT0+he,ye,0),m(Ce)&&M(ye)}t.unbindTexture()}else{let he=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(he=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,ee.__webglTexture),et(he,w),w.mipmaps&&w.mipmaps.length>0)for(let fe=0;fe<w.mipmaps.length;fe++)Be(K.__webglFramebuffer[fe],F,w,i.COLOR_ATTACHMENT0,he,fe);else Be(K.__webglFramebuffer,F,w,i.COLOR_ATTACHMENT0,he,0);m(w)&&M(he),t.unbindTexture()}F.depthBuffer&&it(F)}function ut(F){let w=F.textures;for(let K=0,ee=w.length;K<ee;K++){let le=w[K];if(m(le)){let Se=_(F),Ee=n.get(le).__webglTexture;t.bindTexture(Se,Ee),M(Se),t.unbindTexture()}}}let Ut=[],Wt=[];function dn(F){if(F.samples>0){if(Vt(F)===!1){let w=F.textures,K=F.width,ee=F.height,le=i.COLOR_BUFFER_BIT,Se=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=n.get(F),he=w.length>1;if(he)for(let Ce=0;Ce<w.length;Ce++)t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer);let fe=F.texture.mipmaps;fe&&fe.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Ce=0;Ce<w.length;Ce++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(le|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(le|=i.STENCIL_BUFFER_BIT)),he){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[Ce]);let Ue=n.get(w[Ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ue,0)}i.blitFramebuffer(0,0,K,ee,0,0,K,ee,le,i.NEAREST),l===!0&&(Ut.length=0,Wt.length=0,Ut.push(i.COLOR_ATTACHMENT0+Ce),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&(Ut.push(Se),Wt.push(Se),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Wt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ut))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),he)for(let Ce=0;Ce<w.length;Ce++){t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[Ce]);let Ue=n.get(w[Ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,Ue,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&l){let w=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Bt(F){return Math.min(s.maxSamples,F.samples)}function Vt(F){let w=n.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function G(F){let w=a.render.frame;u.get(F)!==w&&(u.set(F,w),F.update())}function an(F,w){let K=F.colorSpace,ee=F.format,le=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||K!==zt&&K!==cs&&(ht.getTransfer(K)===Tt?(ee!==jt||le!==Hn)&&Xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Je("WebGLTextures: Unsupported texture color space:",K)),w}function xt(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=se,this.resetTextureUnits=J,this.getTextureUnits=H,this.setTextureUnits=Z,this.setTexture2D=N,this.setTexture2DArray=k,this.setTexture3D=$,this.setTextureCube=ae,this.rebindTextures=ft,this.setupRenderTarget=Et,this.updateRenderTargetMipmap=ut,this.updateMultisampleRenderTarget=dn,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=Be,this.useMultisampledRTT=Vt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function K_(i,e){function t(n,s=cs){let r,a=ht.getTransfer(s);if(n===Hn)return i.UNSIGNED_BYTE;if(n===lc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===cc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_u)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===yu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===xu)return i.BYTE;if(n===vu)return i.SHORT;if(n===Jr)return i.UNSIGNED_SHORT;if(n===oc)return i.INT;if(n===Dn)return i.UNSIGNED_INT;if(n===xn)return i.FLOAT;if(n===vn)return i.HALF_FLOAT;if(n===Su)return i.ALPHA;if(n===Mu)return i.RGB;if(n===jt)return i.RGBA;if(n===wi)return i.DEPTH_COMPONENT;if(n===Ts)return i.DEPTH_STENCIL;if(n===ls)return i.RED;if(n===hc)return i.RED_INTEGER;if(n===Vn)return i.RG;if(n===uc)return i.RG_INTEGER;if(n===dc)return i.RGBA_INTEGER;if(n===co||n===ho||n===uo||n===fo)if(a===Tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===co)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===co)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fc||n===pc||n===mc||n===gc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===fc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===pc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===mc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===gc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bc||n===xc||n===vc||n===_c||n===yc||n===po||n===Sc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===bc||n===xc)return a===Tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===vc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===_c)return r.COMPRESSED_R11_EAC;if(n===yc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===po)return r.COMPRESSED_RG11_EAC;if(n===Sc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Mc||n===wc||n===Ec||n===Tc||n===Ac||n===Rc||n===Cc||n===Pc||n===Ic||n===Lc||n===Dc||n===Fc||n===Nc||n===Uc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Mc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===wc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ec)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Tc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ac)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Rc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Cc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Pc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ic)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Lc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Dc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Nc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Uc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Bc||n===Oc||n===kc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Bc)return a===Tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Oc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===kc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zc||n===Hc||n===mo||n===Vc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===zc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Hc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===mo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Vc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Y_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,J_=`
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

}`,Ju=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ja(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new pn({vertexShader:Y_,fragmentShader:J_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new vt(new mi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zu=class extends fi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,h=null,p=null,x=null,y=typeof XRWebGLBinding<"u",g=new Ju,m={},M=t.getContextAttributes(),_=null,S=null,A=[],T=[],L=new ke,E=null,I=null,U=new Kt;U.viewport=new It;let O=new Kt;O.viewport=new It;let X=[U,O],J=new ic,H=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let de=A[Q];return de===void 0&&(de=new kr,A[Q]=de),de.getTargetRaySpace()},this.getControllerGrip=function(Q){let de=A[Q];return de===void 0&&(de=new kr,A[Q]=de),de.getGripSpace()},this.getHand=function(Q){let de=A[Q];return de===void 0&&(de=new kr,A[Q]=de),de.getHandSpace()};function se(Q){let de=T.indexOf(Q.inputSource);if(de===-1)return;let De=A[de];De!==void 0&&(De.update(Q.inputSource,Q.frame,c||a),De.dispatchEvent({type:Q.type,data:Q.inputSource}))}function re(){s.removeEventListener("select",se),s.removeEventListener("selectstart",se),s.removeEventListener("selectend",se),s.removeEventListener("squeeze",se),s.removeEventListener("squeezestart",se),s.removeEventListener("squeezeend",se),s.removeEventListener("end",re),s.removeEventListener("inputsourceschange",N);for(let Q=0;Q<A.length;Q++){let de=T[Q];de!==null&&(T[Q]=null,A[Q].disconnect(de))}H=null,Z=null,g.reset();for(let Q in m)delete m[Q];if(e.setRenderTarget(_),p=null,h=null,f=null,s=null,S=null,ct.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(L.width,L.height,!1),I!==null){let Q=I.camera;Q.fov=I.fov,Q.zoom=I.zoom,Q.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&Xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,n.isPresenting===!0&&Xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",se),s.addEventListener("selectstart",se),s.addEventListener("selectend",se),s.addEventListener("squeeze",se),s.addEventListener("squeezestart",se),s.addEventListener("squeezeend",se),s.addEventListener("end",re),s.addEventListener("inputsourceschange",N),M.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(L),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let De=null,$e=null,Be=null;M.depth&&(Be=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,De=M.stencil?Ts:wi,$e=M.stencil?Zr:Dn);let nt={colorFormat:t.RGBA8,depthFormat:Be,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(nt),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new hn(h.textureWidth,h.textureHeight,{format:jt,type:Hn,depthTexture:new Zn(h.textureWidth,h.textureHeight,$e,void 0,void 0,void 0,void 0,void 0,void 0,De),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let De={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,De),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new hn(p.framebufferWidth,p.framebufferHeight,{format:jt,type:Hn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ct.setContext(s),ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function N(Q){for(let de=0;de<Q.removed.length;de++){let De=Q.removed[de],$e=T.indexOf(De);$e>=0&&(T[$e]=null,A[$e].disconnect(De))}for(let de=0;de<Q.added.length;de++){let De=Q.added[de],$e=T.indexOf(De);if($e===-1){for(let nt=0;nt<A.length;nt++)if(nt>=T.length){T.push(De),$e=nt;break}else if(T[nt]===null){T[nt]=De,$e=nt;break}if($e===-1)break}let Be=A[$e];Be&&Be.connect(De)}}let k=new B,$=new B;function ae(Q,de,De){k.setFromMatrixPosition(de.matrixWorld),$.setFromMatrixPosition(De.matrixWorld);let $e=k.distanceTo($),Be=de.projectionMatrix.elements,nt=De.projectionMatrix.elements,Ot=Be[14]/(Be[10]-1),it=Be[14]/(Be[10]+1),ft=(Be[9]+1)/Be[5],Et=(Be[9]-1)/Be[5],ut=(Be[8]-1)/Be[0],Ut=(nt[8]+1)/nt[0],Wt=Ot*ut,dn=Ot*Ut,Bt=$e/(-ut+Ut),Vt=Bt*-ut;if(de.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(Vt),Q.translateZ(Bt),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Be[10]===-1)Q.projectionMatrix.copy(de.projectionMatrix),Q.projectionMatrixInverse.copy(de.projectionMatrixInverse);else{let G=Ot+Bt,an=it+Bt,xt=Wt-Vt,F=dn+($e-Vt),w=ft*it/an*G,K=Et*it/an*G;Q.projectionMatrix.makePerspective(xt,F,w,K,G,an),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function Ve(Q,de){de===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(de.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let de=Q.near,De=Q.far;g.texture!==null&&(g.depthNear>0&&(de=g.depthNear),g.depthFar>0&&(De=g.depthFar)),J.near=O.near=U.near=de,J.far=O.far=U.far=De,(H!==J.near||Z!==J.far)&&(s.updateRenderState({depthNear:J.near,depthFar:J.far}),H=J.near,Z=J.far),J.layers.mask=Q.layers.mask|6,U.layers.mask=J.layers.mask&-5,O.layers.mask=J.layers.mask&-3;let $e=Q.parent,Be=J.cameras;Ve(J,$e);for(let nt=0;nt<Be.length;nt++)Ve(Be[nt],$e);Be.length===2?ae(J,U,O):J.projectionMatrix.copy(U.projectionMatrix),I===null&&Q.isPerspectiveCamera&&(I={camera:Q,fov:Q.fov,zoom:Q.zoom}),Re(Q,J,$e)};function Re(Q,de,De){De===null?Q.matrix.copy(de.matrixWorld):(Q.matrix.copy(De.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(de.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(de.projectionMatrix),Q.projectionMatrixInverse.copy(de.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Hs*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return J},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(Q){l=Q,h!==null&&(h.fixedFoveation=Q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(J)},this.getCameraTexture=function(Q){return m[Q]};let gt=null;function et(Q,de){if(u=de.getViewerPose(c||a),x=de,u!==null){let De=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let $e=!1;De.length!==J.cameras.length&&(J.cameras.length=0,$e=!0);for(let it=0;it<De.length;it++){let ft=De[it],Et=null;if(p!==null)Et=p.getViewport(ft);else{let Ut=f.getViewSubImage(h,ft);Et=Ut.viewport,it===0&&(e.setRenderTargetTextures(S,Ut.colorTexture,Ut.depthStencilTexture),e.setRenderTarget(S))}let ut=X[it];ut===void 0&&(ut=new Kt,ut.layers.enable(it),ut.viewport=new It,X[it]=ut),ut.matrix.fromArray(ft.transform.matrix),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.projectionMatrix.fromArray(ft.projectionMatrix),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert(),ut.viewport.set(Et.x,Et.y,Et.width,Et.height),it===0&&(J.matrix.copy(ut.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale)),$e===!0&&J.cameras.push(ut)}let Be=s.enabledFeatures;if(Be&&Be.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=n.getBinding();let it=f.getDepthInformation(De[0]);it&&it.isValid&&it.texture&&g.init(it,s.renderState)}if(Be&&Be.includes("camera-access")&&y){e.state.unbindTexture(),f=n.getBinding();for(let it=0;it<De.length;it++){let ft=De[it].camera;if(ft){let Et=m[ft];Et||(Et=new ja,m[ft]=Et);let ut=f.getCameraImage(ft);Et.sourceTexture=ut}}}}for(let De=0;De<A.length;De++){let $e=T[De],Be=A[De];$e!==null&&Be!==void 0&&Be.update($e,de,c||a)}gt&&gt(Q,de),de.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:de}),x=null}let ct=new em;ct.setAnimationLoop(et),this.setAnimationLoop=function(Q){gt=Q},this.dispose=function(){}}},Z_=new Qe,am=new tt;am.set(-1,0,0,0,1,0,0,0,1);function $_(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Ru(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,M,_,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),h(g,m),m.isMeshPhysicalMaterial&&p(g,m,S)):m.isMeshMatcapMaterial?(r(g,m),x(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),y(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,M,_):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===gn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===gn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let M=e.get(m),_=M.envMap,S=M.envMapRotation;_&&(g.envMap.value=_,g.envMapRotation.value.setFromMatrix4(Z_.makeRotationFromEuler(S)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(am),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,M,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*M,g.scale.value=_*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function h(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,M){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===gn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,m){m.matcap&&(g.matcap.value=m.matcap)}function y(g,m){let M=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Q_(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,A){let T=A.program;n.uniformBlockBinding(S,T)}function c(S,A){let T=s[S.id];T===void 0&&(g(S),T=u(S),s[S.id]=T,S.addEventListener("dispose",M));let L=A.program;n.updateUBOMapping(S,L);let E=e.render.frame;r[S.id]!==E&&(h(S),r[S.id]=E)}function u(S){let A=f();S.__bindingPointIndex=A;let T=i.createBuffer(),L=S.__size,E=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,L,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,A,T),T}function f(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return Je("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(S){let A=s[S.id],T=S.uniforms,L=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let E=0,I=T.length;E<I;E++){let U=T[E];if(Array.isArray(U))for(let O=0,X=U.length;O<X;O++)p(U[O],E,O,L);else p(U,E,0,L)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(S,A,T,L){if(y(S,A,T,L)===!0){let E=S.__offset,I=S.value;if(Array.isArray(I)){let U=0;for(let O=0;O<I.length;O++){let X=I[O],J=m(X);x(X,S.__data,U),typeof X!="number"&&typeof X!="boolean"&&!X.isMatrix3&&!ArrayBuffer.isView(X)&&(U+=J.storage/Float32Array.BYTES_PER_ELEMENT)}}else x(I,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,S.__data)}}function x(S,A,T){typeof S=="number"||typeof S=="boolean"?A[0]=S:S.isMatrix3?(A[0]=S.elements[0],A[1]=S.elements[1],A[2]=S.elements[2],A[3]=0,A[4]=S.elements[3],A[5]=S.elements[4],A[6]=S.elements[5],A[7]=0,A[8]=S.elements[6],A[9]=S.elements[7],A[10]=S.elements[8],A[11]=0):ArrayBuffer.isView(S)?A.set(new S.constructor(S.buffer,S.byteOffset,A.length)):S.toArray(A,T)}function y(S,A,T,L){let E=S.value,I=A+"_"+T;if(L[I]===void 0)return typeof E=="number"||typeof E=="boolean"?L[I]=E:ArrayBuffer.isView(E)?L[I]=E.slice():L[I]=E.clone(),!0;{let U=L[I];if(typeof E=="number"||typeof E=="boolean"){if(U!==E)return L[I]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(U.equals(E)===!1)return U.copy(E),!0}}return!1}function g(S){let A=S.uniforms,T=0,L=16;for(let I=0,U=A.length;I<U;I++){let O=Array.isArray(A[I])?A[I]:[A[I]];for(let X=0,J=O.length;X<J;X++){let H=O[X],Z=Array.isArray(H.value)?H.value:[H.value];for(let se=0,re=Z.length;se<re;se++){let N=Z[se],k=m(N),$=T%L,ae=$%k.boundary,Ve=$+ae;T+=ae,Ve!==0&&L-Ve<k.storage&&(T+=L-Ve),H.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=T,T+=k.storage}}}let E=T%L;return E>0&&(T+=L-E),S.__size=T,S.__cache={},this}function m(S){let A={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(A.boundary=4,A.storage=4):S.isVector2?(A.boundary=8,A.storage=8):S.isVector3||S.isColor?(A.boundary=16,A.storage=12):S.isVector4?(A.boundary=16,A.storage=16):S.isMatrix3?(A.boundary=48,A.storage=48):S.isMatrix4?(A.boundary=64,A.storage=64):S.isTexture?Xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(A.boundary=16,A.storage=S.byteLength):Xe("WebGLRenderer: Unsupported uniform value type.",S),A}function M(S){let A=S.target;A.removeEventListener("dispose",M);let T=a.indexOf(A.__bindingPointIndex);a.splice(T,1),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function _(){for(let S in s)i.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:l,update:c,dispose:_}}var ey=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Di=null;function ty(){return Di===null&&(Di=new ys(ey,16,16,Vn,vn),Di.name="DFG_LUT",Di.minFilter=Ct,Di.magFilter=Ct,Di.wrapS=Zt,Di.wrapT=Zt,Di.generateMipmaps=!1,Di.needsUpdate=!0),Di}var Kc=class{constructor(e={}){let{canvas:t=wp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:p=Hn}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let y=p,g=new Set([dc,uc,hc]),m=new Set([Hn,Dn,Jr,Zr,lc,cc]),M=new Uint32Array(4),_=new Int32Array(4),S=new B,A=null,T=null,L=[],E=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let U=this,O=!1,X=null,J=null,H=null,Z=null;this._outputColorSpace=Nt;let se=0,re=0,N=null,k=-1,$=null,ae=new It,Ve=new It,Re=null,gt=new Ie(0),et=0,ct=t.width,Q=t.height,de=1,De=null,$e=null,Be=new It(0,0,ct,Q),nt=new It(0,0,ct,Q),Ot=!1,it=new Vr,ft=!1,Et=!1,ut=new Qe,Ut=new B,Wt=new It,dn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Bt=!1;function Vt(){return N===null?de:1}let G=n;function an(d,v){return t.getContext(d,v)}let xt,F,w,K,ee,le,Se,Ee,he,fe,Ce,Ue,ye,Ae,Ge,ze,je,V,te,ue,Pe,Fe,me;try{let d={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",Dt,!1),t.addEventListener("webglcontextrestored",_t,!1),t.addEventListener("webglcontextcreationerror",Wn,!1),G===null){let v="webgl2";if(G=an(v,d),G===null)throw an(v)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ke()}catch(d){throw t.removeEventListener("webglcontextlost",Dt,!1),t.removeEventListener("webglcontextrestored",_t,!1),t.removeEventListener("webglcontextcreationerror",Wn,!1),Je("WebGLRenderer: "+d.message),d}function Ke(){xt=new lv(G),xt.init(),Pe=new K_(G,xt),F=new $x(G,xt,e,Pe),w=new q_(G,xt),F.reversedDepthBuffer&&h&&w.buffers.depth.setReversed(!0),J=G.createFramebuffer(),H=G.createFramebuffer(),Z=G.createFramebuffer(),K=new uv(G),ee=new L_,le=new X_(G,xt,w,ee,F,Pe,K),Se=new ov(U),Ee=new f0(G),Fe=new Jx(G,Ee),he=new cv(G,Ee,K,Fe),fe=new fv(G,he,Ee,Fe,K),V=new dv(G,F,le),Ge=new Qx(ee),Ce=new I_(U,Se,xt,F,Fe,Ge),Ue=new $_(U,ee),ye=new F_,Ae=new z_(xt),je=new Yx(U,Se,w,fe,x,l),ze=new j_(U,fe,F),me=new Q_(G,K,F,w),te=new Zx(G,xt,K),ue=new hv(G,xt,K),K.programs=Ce.programs,U.capabilities=F,U.extensions=xt,U.properties=ee,U.renderLists=ye,U.shadowMap=ze,U.state=w,U.info=K}y!==Hn&&(I=new mv(y,t.width,t.height,o,s,r));let We=new Zu(U,G);this.xr=We,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let d=xt.get("WEBGL_lose_context");d&&d.loseContext()},this.forceContextRestore=function(){let d=xt.get("WEBGL_lose_context");d&&d.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(d){d!==void 0&&(de=d,this.setSize(ct,Q,!1))},this.getSize=function(d){return d.set(ct,Q)},this.setSize=function(d,v,R=!0){if(We.isPresenting){Xe("WebGLRenderer: Can't change size while VR device is presenting.");return}ct=d,Q=v,t.width=Math.floor(d*de),t.height=Math.floor(v*de),R===!0&&(t.style.width=d+"px",t.style.height=v+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,d,v)},this.getDrawingBufferSize=function(d){return d.set(ct*de,Q*de).floor()},this.setDrawingBufferSize=function(d,v,R){ct=d,Q=v,de=R,t.width=Math.floor(d*R),t.height=Math.floor(v*R),this.setViewport(0,0,d,v)},this.setEffects=function(d){if(y===Hn){Je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(d){for(let v=0;v<d.length;v++)if(d[v].isOutputPass===!0){Xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(d||[])},this.getCurrentViewport=function(d){return d.copy(ae)},this.getViewport=function(d){return d.copy(Be)},this.setViewport=function(d,v,R,C){d.isVector4?Be.set(d.x,d.y,d.z,d.w):Be.set(d,v,R,C),w.viewport(ae.copy(Be).multiplyScalar(de).round())},this.getScissor=function(d){return d.copy(nt)},this.setScissor=function(d,v,R,C){d.isVector4?nt.set(d.x,d.y,d.z,d.w):nt.set(d,v,R,C),w.scissor(Ve.copy(nt).multiplyScalar(de).round())},this.getScissorTest=function(){return Ot},this.setScissorTest=function(d){w.setScissorTest(Ot=d)},this.setOpaqueSort=function(d){De=d},this.setTransparentSort=function(d){$e=d},this.getClearColor=function(d){return d.copy(je.getClearColor())},this.setClearColor=function(){je.setClearColor(...arguments)},this.getClearAlpha=function(){return je.getClearAlpha()},this.setClearAlpha=function(){je.setClearAlpha(...arguments)},this.clear=function(d=!0,v=!0,R=!0){let C=0;if(d){let D=!1;if(N!==null){let P=N.texture.format;D=g.has(P)}if(D){let P=N.texture.type,j=m.has(P),z=je.getClearColor(),q=je.getClearAlpha(),Y=z.r,ce=z.g,ne=z.b;j?(M[0]=Y,M[1]=ce,M[2]=ne,M[3]=q,G.clearBufferuiv(G.COLOR,0,M)):(_[0]=Y,_[1]=ce,_[2]=ne,_[3]=q,G.clearBufferiv(G.COLOR,0,_))}else C|=G.COLOR_BUFFER_BIT}v&&(C|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),R&&(C|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C!==0&&G.clear(C)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(d){d.setRenderer(this),X=d},this.dispose=function(){t.removeEventListener("webglcontextlost",Dt,!1),t.removeEventListener("webglcontextrestored",_t,!1),t.removeEventListener("webglcontextcreationerror",Wn,!1),je.dispose(),ye.dispose(),Ae.dispose(),ee.dispose(),Se.dispose(),fe.dispose(),Fe.dispose(),me.dispose(),Ce.dispose(),We.dispose(),We.removeEventListener("sessionstart",Go),We.removeEventListener("sessionend",Wo),zi.stop()};function Dt(d){d.preventDefault(),Na("WebGLRenderer: Context Lost."),O=!0}function _t(){Na("WebGLRenderer: Context Restored."),O=!1;let d=K.autoReset,v=ze.enabled,R=ze.autoUpdate,C=ze.needsUpdate,D=ze.type;Ke(),K.autoReset=d,ze.enabled=v,ze.autoUpdate=R,ze.needsUpdate=C,ze.type=D}function Wn(d){Je("WebGLRenderer: A WebGL context could not be created. Reason: ",d.statusMessage)}function Yn(d){let v=d.target;v.removeEventListener("dispose",Yn),_h(v)}function _h(d){yh(d),ee.remove(d)}function yh(d){let v=ee.get(d).programs;v!==void 0&&(v.forEach(function(R){Ce.releaseProgram(R)}),d.isShaderMaterial&&Ce.releaseShaderCache(d))}this.renderBufferDirect=function(d,v,R,C,D,P){v===null&&(v=dn);let j=D.isMesh&&D.matrixWorld.determinantAffine()<0,z=Ko(d,v,R,C,D);w.setMaterial(C,j);let q=R.index,Y=1;if(C.wireframe===!0){if(q=he.getWireframeAttribute(R),q===void 0)return;Y=2}let ce=R.drawRange,ne=R.attributes.position,ie=ce.start*Y,xe=(ce.start+ce.count)*Y;P!==null&&(ie=Math.max(ie,P.start*Y),xe=Math.min(xe,(P.start+P.count)*Y)),q!==null?(ie=Math.max(ie,0),xe=Math.min(xe,q.count)):ne!=null&&(ie=Math.max(ie,0),xe=Math.min(xe,ne.count));let ge=xe-ie;if(ge<0||ge===1/0)return;Fe.setup(D,C,z,R,q);let be,we=te;if(q!==null&&(be=Ee.get(q),we=ue,we.setIndex(be)),D.isMesh)C.wireframe===!0?(w.setLineWidth(C.wireframeLinewidth*Vt()),we.setMode(G.LINES)):we.setMode(G.TRIANGLES);else if(D.isLine){let Ye=C.linewidth;Ye===void 0&&(Ye=1),w.setLineWidth(Ye*Vt()),D.isLineSegments?we.setMode(G.LINES):D.isLineLoop?we.setMode(G.LINE_LOOP):we.setMode(G.LINE_STRIP)}else D.isPoints?we.setMode(G.POINTS):D.isSprite&&we.setMode(G.TRIANGLES);if(D.isBatchedMesh)if(xt.get("WEBGL_multi_draw"))we.renderMultiDraw(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount);else{let Ye=D._multiDrawStarts,pe=D._multiDrawCounts,Ze=D._multiDrawCount,_e=q?Ee.get(q).bytesPerElement:1,Te=ee.get(C).currentProgram.getUniforms();for(let Oe=0;Oe<Ze;Oe++)Te.setValue(G,"_gl_DrawID",Oe),we.render(Ye[Oe]/_e,pe[Oe])}else if(D.isInstancedMesh)we.renderInstances(ie,ge,D.count);else if(R.isInstancedBufferGeometry){let Ye=R._maxInstanceCount!==void 0?R._maxInstanceCount:1/0,pe=Math.min(R.instanceCount,Ye);we.renderInstances(ie,ge,pe)}else we.render(ie,ge)};function Ho(d,v,R,C){X!==null&&d.isNodeMaterial&&X.setObject(C,d),ft===!0&&Ge.setState(d,R,!1),d.transparent===!0&&d.side===bn&&d.forceSinglePass===!1?(d.side=gn,d.needsUpdate=!0,Hi(d,v,C),d.side=Ii,d.needsUpdate=!0,Hi(d,v,C),d.side=bn):Hi(d,v,C)}this.compile=function(d,v,R=null){R===null&&(R=d),X!==null&&X.renderStart(d,v,R),T=Ae.get(R),T.init(v),E.push(T),R.traverseVisible(function(D){D.isLight&&D.layers.test(v.layers)&&(T.pushLight(D),D.castShadow&&T.pushShadow(D))}),d!==R&&d.traverseVisible(function(D){D.isLight&&D.layers.test(v.layers)&&(T.pushLight(D),D.castShadow&&T.pushShadow(D))}),T.setupLights(),X!==null&&X.updateLights(T.state.lightsArray),Et=this.localClippingEnabled,ft=Ge.init(this.clippingPlanes,Et),ft===!0&&Ge.setGlobalState(this.clippingPlanes,v),X!==null&&ze.render(T.state.shadowsArray,R,v);let C=new Set;return d.traverse(function(D){if(!(D.isMesh||D.isPoints||D.isLine||D.isSprite))return;let P=D.material;if(P)if(Array.isArray(P))for(let j=0;j<P.length;j++){let z=P[j];Ho(z,R,v,D),C.add(z)}else Ho(P,R,v,D),C.add(P)}),T=E.pop(),X!==null&&X.renderEnd(),C},this.compileAsync=function(d,v,R=null){let C=this.compile(d,v,R);return new Promise(D=>{function P(){if(C.forEach(function(j){let q=ee.get(j).currentProgram;(q===void 0||q.isReady())&&C.delete(j)}),C.size===0){D(d);return}setTimeout(P,10)}xt.get("KHR_parallel_shader_compile")!==null?P():setTimeout(P,10)})};let ba=null;function Vo(d){ba&&ba(d)}function Go(){zi.stop()}function Wo(){zi.start()}let zi=new em;zi.setAnimationLoop(Vo),typeof self<"u"&&zi.setContext(self),this.setAnimationLoop=function(d){ba=d,We.setAnimationLoop(d),d===null?zi.stop():zi.start()},We.addEventListener("sessionstart",Go),We.addEventListener("sessionend",Wo),this.render=function(d,v){if(v!==void 0&&v.isCamera!==!0){Je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;X!==null&&X.renderStart(d,v);let R=We.enabled===!0&&We.isPresenting===!0,C=I!==null&&(N===null||R)&&I.begin(U,N);if(d.matrixWorldAutoUpdate===!0&&d.updateMatrixWorld(),v.parent===null&&v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),We.enabled===!0&&We.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(We.cameraAutoUpdate===!0&&We.updateCamera(v),v=We.getCamera()),d.isScene===!0&&d.onBeforeRender(U,d,v,N),T=Ae.get(d,E.length),T.init(v),T.state.textureUnits=le.getTextureUnits(),E.push(T),ut.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse),it.setFromProjectionMatrix(ut,hi,v.reversedDepth),Et=this.localClippingEnabled,ft=Ge.init(this.clippingPlanes,Et),A=ye.get(d,L.length),A.init(),L.push(A),We.enabled===!0&&We.isPresenting===!0){let j=U.xr.getDepthSensingMesh();j!==null&&cr(j,v,-1/0,U.sortObjects)}cr(d,v,0,U.sortObjects),A.finish(),X!==null&&X.updateLights(T.state.lightsArray),U.sortObjects===!0&&A.sort(De,$e),Bt=We.enabled===!1||We.isPresenting===!1||We.hasDepthSensing()===!1,Bt&&je.addToRenderList(A,d),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ft===!0&&Ge.beginShadows();let D=T.state.shadowsArray;if(ze.render(D,d,v),ft===!0&&Ge.endShadows(),(C&&I.hasRenderPass())===!1){let j=A.opaque,z=A.transmissive;if(T.setupLights(),v.isArrayCamera){let q=v.cameras;if(z.length>0)for(let Y=0,ce=q.length;Y<ce;Y++){let ne=q[Y];xa(j,z,d,ne)}Bt&&je.render(d);for(let Y=0,ce=q.length;Y<ce;Y++){let ne=q[Y];jo(A,d,ne,ne.viewport)}}else z.length>0&&xa(j,z,d,v),Bt&&je.render(d),jo(A,d,v)}N!==null&&re===0&&(le.updateMultisampleRenderTarget(N),le.updateRenderTargetMipmap(N)),C&&I.end(U),d.isScene===!0&&d.onAfterRender(U,d,v),Fe.resetDefaultState(),k=-1,$=null,E.pop(),E.length>0?(T=E[E.length-1],le.setTextureUnits(T.state.textureUnits),ft===!0&&Ge.setGlobalState(U.clippingPlanes,T.state.camera)):T=null,L.pop(),L.length>0?A=L[L.length-1]:A=null,X!==null&&X.renderEnd()};function cr(d,v,R,C){if(d.visible===!1)return;if(d.layers.test(v.layers)){if(d.isGroup)R=d.renderOrder;else if(d.isLOD)d.autoUpdate===!0&&d.update(v);else if(d.isLightProbeGrid)T.pushLightProbeGrid(d);else if(d.isLight)T.pushLight(d),d.castShadow&&T.pushShadow(d);else if(d.isSprite){if(!d.frustumCulled||d.intersectsFrustum(it)){C&&Wt.setFromMatrixPosition(d.matrixWorld).applyMatrix4(ut);let j=fe.update(d),z=d.material;z.visible&&A.push(d,j,z,R,Wt.z,null,v)}}else if((d.isMesh||d.isLine||d.isPoints)&&(!d.frustumCulled||d.intersectsFrustum(it))){let j=fe.update(d),z=d.material;if(C&&(d.boundingSphere!==void 0?(d.boundingSphere===null&&d.computeBoundingSphere(),Wt.copy(d.boundingSphere.center)):(j.boundingSphere===null&&j.computeBoundingSphere(),Wt.copy(j.boundingSphere.center)),Wt.applyMatrix4(d.matrixWorld).applyMatrix4(ut)),Array.isArray(z)){let q=j.groups;for(let Y=0,ce=q.length;Y<ce;Y++){let ne=q[Y],ie=z[ne.materialIndex];ie&&ie.visible&&A.push(d,j,ie,R,Wt.z,ne,v)}}else z.visible&&A.push(d,j,z,R,Wt.z,null,v)}}let P=d.children;for(let j=0,z=P.length;j<z;j++)cr(P[j],v,R,C)}function jo(d,v,R,C){let{opaque:D,transmissive:P,transparent:j}=d;T.setupLightsView(R),ft===!0&&Ge.setGlobalState(U.clippingPlanes,R),C&&w.viewport(ae.copy(C)),D.length>0&&hr(D,v,R),P.length>0&&hr(P,v,R),j.length>0&&hr(j,v,R),w.buffers.depth.setTest(!0),w.buffers.depth.setMask(!0),w.buffers.color.setMask(!0),w.setPolygonOffset(!1)}function xa(d,v,R,C){if((R.isScene===!0?R.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[C.id]===void 0){let ie=xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[C.id]=new hn(1,1,{generateMipmaps:!0,type:ie?vn:Hn,minFilter:ei,samples:Math.max(4,F.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ht.workingColorSpace})}let P=T.state.transmissionRenderTarget[C.id],j=C.viewport||ae;P.setSize(j.z*U.transmissionResolutionScale,j.w*U.transmissionResolutionScale);let z=U.getRenderTarget(),q=U.getActiveCubeFace(),Y=U.getActiveMipmapLevel();U.setRenderTarget(P),U.getClearColor(gt),et=U.getClearAlpha(),et<1&&U.setClearColor(16777215,.5),U.clear(),Bt&&je.render(R);let ce=U.toneMapping;U.toneMapping=gi;let ne=C.viewport;if(C.viewport!==void 0&&(C.viewport=void 0),T.setupLightsView(C),ft===!0&&Ge.setGlobalState(U.clippingPlanes,C),hr(d,R,C),le.updateMultisampleRenderTarget(P),le.updateRenderTargetMipmap(P),xt.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let xe=0,ge=v.length;xe<ge;xe++){let be=v[xe],{object:we,geometry:Ye,material:pe,group:Ze}=be;if(pe.side===bn&&we.layers.test(C.layers)){let _e=pe.side;pe.side=gn,pe.needsUpdate=!0,qo(we,R,C,Ye,pe,Ze),pe.side=_e,pe.needsUpdate=!0,ie=!0}}ie===!0&&(le.updateMultisampleRenderTarget(P),le.updateRenderTargetMipmap(P))}U.setRenderTarget(z,q,Y),U.setClearColor(gt,et),ne!==void 0&&(C.viewport=ne),U.toneMapping=ce}function hr(d,v,R){let C=v.isScene===!0?v.overrideMaterial:null;for(let D=0,P=d.length;D<P;D++){let j=d[D],{object:z,geometry:q,group:Y}=j,ce=j.material;ce.allowOverride===!0&&C!==null&&(ce=C),z.layers.test(R.layers)&&qo(z,v,R,q,ce,Y)}}function qo(d,v,R,C,D,P){X!==null&&D.isNodeMaterial&&X.setObject(d,D),d.onBeforeRender(U,v,R,C,D,P),d.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,d.matrixWorld),d.normalMatrix.getNormalMatrix(d.modelViewMatrix),D.onBeforeRender(U,v,R,C,d,P),D.transparent===!0&&D.side===bn&&D.forceSinglePass===!1?(D.side=gn,D.needsUpdate=!0,U.renderBufferDirect(R,v,C,D,d,P),D.side=Ii,D.needsUpdate=!0,U.renderBufferDirect(R,v,C,D,d,P),D.side=bn):U.renderBufferDirect(R,v,C,D,d,P),d.onAfterRender(U,v,R,C,D,P)}function Hi(d,v,R){v.isScene!==!0&&(v=dn);let C=ee.get(d),D=T.state.lights,P=T.state.shadowsArray,j=D.state.version,z=Ce.getParameters(d,D.state,P,v,R,T.state.lightProbeGridArray),q=Ce.getProgramCacheKey(z),Y=C.programs;C.environment=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?v.environment:null,C.fog=v.fog;let ce=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap;C.envMap=Se.get(d.envMap||C.environment,ce),C.envMapRotation=C.environment!==null&&d.envMap===null?v.environmentRotation:d.envMapRotation,Y===void 0&&(d.addEventListener("dispose",Yn),Y=new Map,C.programs=Y);let ne=Y.get(q);if(ne!==void 0){if(C.currentProgram===ne&&C.lightsStateVersion===j)return Xo(d,z),ne}else z.uniforms=Ce.getUniforms(d),X!==null&&d.isNodeMaterial&&X.build(d,R,z),d.onBeforeCompile(z,U),ne=Ce.acquireProgram(z,q),Y.set(q,ne),C.uniforms=z.uniforms;let ie=C.uniforms;return(!d.isShaderMaterial&&!d.isRawShaderMaterial||d.clipping===!0)&&(ie.clippingPlanes=Ge.uniform),Xo(d,z),C.needsLights=Bn(d),C.lightsStateVersion=j,C.needsLights&&(ie.ambientLightColor.value=D.state.ambient,ie.lightProbe.value=D.state.probe,ie.sunLights.value=D.state.sun,ie.sunLightShadows.value=D.state.sunShadow,ie.directionalLights.value=D.state.directional,ie.directionalLightShadows.value=D.state.directionalShadow,ie.spotLights.value=D.state.spot,ie.spotLightShadows.value=D.state.spotShadow,ie.rectAreaLights.value=D.state.rectArea,ie.ltc_1.value=D.state.rectAreaLTC1,ie.ltc_2.value=D.state.rectAreaLTC2,ie.pointLights.value=D.state.point,ie.pointLightShadows.value=D.state.pointShadow,ie.hemisphereLights.value=D.state.hemi,ie.sunShadowMatrix.value=D.state.sunShadowMatrix,ie.sunShadowCascade.value=D.state.sunShadowCascade,ie.directionalShadowMatrix.value=D.state.directionalShadowMatrix,ie.spotLightMatrix.value=D.state.spotLightMatrix,ie.spotLightMap.value=D.state.spotLightMap,ie.pointShadowMatrix.value=D.state.pointShadowMatrix),C.lightProbeGrid=T.state.lightProbeGridArray.length>0,C.currentProgram=ne,C.uniformsList=null,ne}function Ls(d){if(d.uniformsList===null){let v=d.currentProgram.getUniforms();d.uniformsList=ta.seqWithValue(v.seq,d.uniforms)}return d.uniformsList}function Xo(d,v){let R=ee.get(d);R.outputColorSpace=v.outputColorSpace,R.batching=v.batching,R.batchingColor=v.batchingColor,R.instancing=v.instancing,R.instancingColor=v.instancingColor,R.instancingMorph=v.instancingMorph,R.skinning=v.skinning,R.morphTargets=v.morphTargets,R.morphNormals=v.morphNormals,R.morphColors=v.morphColors,R.morphTargetsCount=v.morphTargetsCount,R.numClippingPlanes=v.numClippingPlanes,R.numIntersection=v.numClipIntersection,R.vertexAlphas=v.vertexAlphas,R.vertexTangents=v.vertexTangents,R.toneMapping=v.toneMapping}function ur(d,v){if(d.length===0)return null;if(d.length===1)return d[0].texture!==null?d[0]:null;S.setFromMatrixPosition(v.matrixWorld);for(let R=0,C=d.length;R<C;R++){let D=d[R];if(D.texture!==null&&D.boundingBox.containsPoint(S))return D}return null}function Ko(d,v,R,C,D){v.isScene!==!0&&(v=dn),le.resetTextureUnits();let P=v.fog,j=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?v.environment:null,z=N===null?U.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:ht.workingColorSpace,q=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap,Y=Se.get(C.envMap||j,q),ce=C.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,ne=!!R.attributes.tangent&&(!!C.normalMap||C.anisotropy>0),ie=!!R.morphAttributes.position,xe=!!R.morphAttributes.normal,ge=!!R.morphAttributes.color,be=gi;C.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(be=U.toneMapping);let we=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,Ye=we!==void 0?we.length:0,pe=ee.get(C),Ze=T.state.lights;if(ft===!0&&(Et===!0||d!==$)){let rt=d===$&&C.id===k;Ge.setState(C,d,rt)}let _e=!1;C.version===pe.__version?(pe.needsLights&&pe.lightsStateVersion!==Ze.state.version||pe.outputColorSpace!==z||D.isBatchedMesh&&pe.batching===!1||!D.isBatchedMesh&&pe.batching===!0||D.isBatchedMesh&&pe.batchingColor===!0&&D._colorsTexture===null||D.isBatchedMesh&&pe.batchingColor===!1&&D._colorsTexture!==null||D.isInstancedMesh&&pe.instancing===!1||!D.isInstancedMesh&&pe.instancing===!0||D.isSkinnedMesh&&pe.skinning===!1||!D.isSkinnedMesh&&pe.skinning===!0||D.isInstancedMesh&&pe.instancingColor===!0&&D.instanceColor===null||D.isInstancedMesh&&pe.instancingColor===!1&&D.instanceColor!==null||D.isInstancedMesh&&pe.instancingMorph===!0&&D.morphTexture===null||D.isInstancedMesh&&pe.instancingMorph===!1&&D.morphTexture!==null||pe.envMap!==Y||C.fog===!0&&pe.fog!==P||pe.numClippingPlanes!==void 0&&(pe.numClippingPlanes!==Ge.numPlanes||pe.numIntersection!==Ge.numIntersection)||pe.vertexAlphas!==ce||pe.vertexTangents!==ne||pe.morphTargets!==ie||pe.morphNormals!==xe||pe.morphColors!==ge||pe.toneMapping!==be||pe.morphTargetsCount!==Ye||!!pe.lightProbeGrid!=T.state.lightProbeGridArray.length>0)&&(_e=!0):(_e=!0,pe.__version=C.version);let Te=pe.currentProgram;_e===!0&&(Te=Hi(C,v,D),X&&C.isNodeMaterial&&X.onUpdateProgram(C,Te,pe));let Oe=!1,pt=!1,st=!1,Ne=Te.getUniforms(),qe=pe.uniforms;if(w.useProgram(Te.program)&&(Oe=!0,pt=!0,st=!0),C.id!==k&&(k=C.id,pt=!0),pe.needsLights){let rt=ur(T.state.lightProbeGridArray,D);pe.lightProbeGrid!==rt&&(pe.lightProbeGrid=rt,pt=!0)}if(Oe||$!==d){w.buffers.depth.getReversed()&&d.reversedDepth!==!0&&(d._reversedDepth=!0,d.updateProjectionMatrix()),Ne.setValue(G,"projectionMatrix",d.projectionMatrix),Ne.setValue(G,"viewMatrix",d.matrixWorldInverse);let bt=Ne.map.cameraPosition;bt!==void 0&&bt.setValue(G,Ut.setFromMatrixPosition(d.matrixWorld)),F.logarithmicDepthBuffer&&Ne.setValue(G,"logDepthBufFC",2/(Math.log(d.far+1)/Math.LN2)),(C.isMeshPhongMaterial||C.isMeshToonMaterial||C.isMeshLambertMaterial||C.isMeshBasicMaterial||C.isMeshStandardMaterial||C.isShaderMaterial)&&Ne.setValue(G,"isOrthographic",d.isOrthographicCamera===!0),$!==d&&($=d,pt=!0,st=!0)}if(pe.needsLights&&(Ze.state.sunShadowMap.length>0&&Ne.setValue(G,"sunShadowMap",Ze.state.sunShadowMap,le),Ze.state.directionalShadowMap.length>0&&Ne.setValue(G,"directionalShadowMap",Ze.state.directionalShadowMap,le),Ze.state.spotShadowMap.length>0&&Ne.setValue(G,"spotShadowMap",Ze.state.spotShadowMap,le),Ze.state.pointShadowMap.length>0&&Ne.setValue(G,"pointShadowMap",Ze.state.pointShadowMap,le)),D.isSkinnedMesh){Ne.setOptional(G,D,"bindMatrix"),Ne.setOptional(G,D,"bindMatrixInverse");let rt=D.skeleton;rt&&(rt.boneTexture===null&&rt.computeBoneTexture(),Ne.setValue(G,"boneTexture",rt.boneTexture,le))}D.isBatchedMesh&&(Ne.setOptional(G,D,"batchingTexture"),Ne.setValue(G,"batchingTexture",D._matricesTexture,le),Ne.setOptional(G,D,"batchingIdTexture"),Ne.setValue(G,"batchingIdTexture",D._indirectTexture,le),Ne.setOptional(G,D,"batchingColorTexture"),D._colorsTexture!==null&&Ne.setValue(G,"batchingColorTexture",D._colorsTexture,le));let At=R.morphAttributes;if((At.position!==void 0||At.normal!==void 0||At.color!==void 0)&&V.update(D,R,Te),(pt||pe.receiveShadow!==D.receiveShadow)&&(pe.receiveShadow=D.receiveShadow,Ne.setValue(G,"receiveShadow",D.receiveShadow)),(C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial)&&C.envMap===null&&v.environment!==null&&(qe.envMapIntensity.value=v.environmentIntensity),qe.dfgLUT!==void 0&&(qe.dfgLUT.value=ty()),pt){if(Ne.setValue(G,"toneMappingExposure",U.toneMappingExposure),pe.needsLights&&on(qe,st),P&&C.fog===!0&&Ue.refreshFogUniforms(qe,P),Ue.refreshMaterialUniforms(qe,C,de,Q,T.state.transmissionRenderTarget[d.id]),pe.needsLights&&pe.lightProbeGrid){let rt=pe.lightProbeGrid;qe.probesSH.value=rt.texture,qe.probesMin.value.copy(rt.boundingBox.min),qe.probesMax.value.copy(rt.boundingBox.max),qe.probesResolution.value.copy(rt.resolution)}ta.upload(G,Ls(pe),qe,le)}if(C.isShaderMaterial&&C.uniformsNeedUpdate===!0&&(ta.upload(G,Ls(pe),qe,le),C.uniformsNeedUpdate=!1),C.isSpriteMaterial&&Ne.setValue(G,"center",D.center),Ne.setValue(G,"modelViewMatrix",D.modelViewMatrix),Ne.setValue(G,"normalMatrix",D.normalMatrix),Ne.setValue(G,"modelMatrix",D.matrixWorld),C.uniformsGroups!==void 0){let rt=C.uniformsGroups;for(let bt=0,fn=rt.length;bt<fn;bt++){let Vi=rt[bt];me.update(Vi,Te),me.bind(Vi,Te)}}return Te}function on(d,v){d.ambientLightColor.needsUpdate=v,d.lightProbe.needsUpdate=v,d.sunLights.needsUpdate=v,d.sunLightShadows.needsUpdate=v,d.directionalLights.needsUpdate=v,d.directionalLightShadows.needsUpdate=v,d.pointLights.needsUpdate=v,d.pointLightShadows.needsUpdate=v,d.spotLights.needsUpdate=v,d.spotLightShadows.needsUpdate=v,d.rectAreaLights.needsUpdate=v,d.hemisphereLights.needsUpdate=v}function Bn(d){return d.isMeshLambertMaterial||d.isMeshToonMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isShadowMaterial||d.isShaderMaterial&&d.lights===!0}this.getActiveCubeFace=function(){return se},this.getActiveMipmapLevel=function(){return re},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(d,v,R){let C=ee.get(d);C.__autoAllocateDepthBuffer=d.resolveDepthBuffer===!1,C.__autoAllocateDepthBuffer===!1&&(C.__useRenderToTexture=!1),ee.get(d.texture).__webglTexture=v,ee.get(d.depthTexture).__webglTexture=C.__autoAllocateDepthBuffer?void 0:R,C.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(d,v){let R=ee.get(d);R.__webglFramebuffer=v,R.__useDefaultFramebuffer=v===void 0},this.setRenderTarget=function(d,v=0,R=0){N=d,se=v,re=R;let C=null,D=!1,P=!1;if(d){let z=ee.get(d);if(z.__useDefaultFramebuffer!==void 0){w.bindFramebuffer(G.FRAMEBUFFER,z.__webglFramebuffer),ae.copy(d.viewport),Ve.copy(d.scissor),Re=d.scissorTest,w.viewport(ae),w.scissor(Ve),w.setScissorTest(Re),k=-1;return}else if(z.__webglFramebuffer===void 0)le.setupRenderTarget(d);else if(z.__hasExternalTextures)le.rebindTextures(d,ee.get(d.texture).__webglTexture,ee.get(d.depthTexture).__webglTexture);else if(d.depthBuffer){let ce=d.depthTexture;if(z.__boundDepthTexture!==ce){if(ce!==null&&ee.has(ce)&&(d.width!==ce.image.width||d.height!==ce.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");le.setupDepthRenderbuffer(d)}}let q=d.texture;(q.isData3DTexture||q.isDataArrayTexture||q.isCompressedArrayTexture)&&(P=!0);let Y=ee.get(d).__webglFramebuffer;d.isWebGLCubeRenderTarget?(Array.isArray(Y[v])?C=Y[v][R]:C=Y[v],D=!0):d.samples>0&&le.useMultisampledRTT(d)===!1?C=ee.get(d).__webglMultisampledFramebuffer:Array.isArray(Y)?C=Y[R]:C=Y,ae.copy(d.viewport),Ve.copy(d.scissor),Re=d.scissorTest}else ae.copy(Be).multiplyScalar(de).floor(),Ve.copy(nt).multiplyScalar(de).floor(),Re=Ot;if(R!==0&&(C=J),w.bindFramebuffer(G.FRAMEBUFFER,C)&&w.drawBuffers(d,C),w.viewport(ae),w.scissor(Ve),w.setScissorTest(Re),D){let z=ee.get(d.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+v,z.__webglTexture,R)}else if(P){let z=v;for(let q=0;q<d.textures.length;q++){let Y=ee.get(d.textures[q]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+q,Y.__webglTexture,R,z)}}else if(d!==null&&R!==0){let z=ee.get(d.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,z.__webglTexture,R)}k=-1};function b(d){let v=ee.get(d);return(v.__readFormat!==d.format||v.__readType!==d.type)&&(v.__readFormat=d.format,v.__readType=d.type,v.__formatReadable=F.textureFormatReadable(d.format),v.__typeReadable=F.textureTypeReadable(d.type)),v}this.readRenderTargetPixels=function(d,v,R,C,D,P,j,z=0){if(!(d&&d.isWebGLRenderTarget)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let q=ee.get(d).__webglFramebuffer;if(d.isWebGLCubeRenderTarget&&j!==void 0&&(q=q[j]),q){w.bindFramebuffer(G.FRAMEBUFFER,q);try{let Y=d.textures[z],ce=Y.format,ne=Y.type;d.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+z);let ie=b(Y);if(ie.__formatReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ie.__typeReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}v>=0&&v<=d.width-C&&R>=0&&R<=d.height-D&&G.readPixels(v,R,C,D,Pe.convert(ce),Pe.convert(ne),P)}finally{let Y=N!==null?ee.get(N).__webglFramebuffer:null;w.bindFramebuffer(G.FRAMEBUFFER,Y)}}},this.readRenderTargetPixelsAsync=async function(d,v,R,C,D,P,j,z=0){if(!(d&&d.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let q=ee.get(d).__webglFramebuffer;if(d.isWebGLCubeRenderTarget&&j!==void 0&&(q=q[j]),q)if(v>=0&&v<=d.width-C&&R>=0&&R<=d.height-D){w.bindFramebuffer(G.FRAMEBUFFER,q);let Y=d.textures[z],ce=Y.format,ne=Y.type;d.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+z);let ie=b(Y);if(ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xe=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,xe),G.bufferData(G.PIXEL_PACK_BUFFER,P.byteLength,G.STREAM_READ),G.readPixels(v,R,C,D,Pe.convert(ce),Pe.convert(ne),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let ge=N!==null?ee.get(N).__webglFramebuffer:null;w.bindFramebuffer(G.FRAMEBUFFER,ge);let be=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Tp(G,be,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,xe),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,P),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(xe),G.deleteSync(be),P}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(d,v=null,R=0){let C=Math.pow(2,-R),D=Math.floor(d.image.width*C),P=Math.floor(d.image.height*C),j=v!==null?v.x:0,z=v!==null?v.y:0;le.setTexture2D(d,0),G.copyTexSubImage2D(G.TEXTURE_2D,R,0,0,j,z,D,P),w.unbindTexture()},this.copyTextureToTexture=function(d,v,R=null,C=null,D=0,P=0){let j,z,q,Y,ce,ne,ie,xe,ge,be=d.isCompressedTexture?d.mipmaps[P]:d.image;if(R!==null)j=R.max.x-R.min.x,z=R.max.y-R.min.y,q=R.isBox3?R.max.z-R.min.z:1,Y=R.min.x,ce=R.min.y,ne=R.isBox3?R.min.z:0;else{let qe=Math.pow(2,-D);j=Math.floor(be.width*qe),z=Math.floor(be.height*qe),d.isDataArrayTexture?q=be.depth:d.isData3DTexture?q=Math.floor(be.depth*qe):q=1,Y=0,ce=0,ne=0}C!==null?(ie=C.x,xe=C.y,ge=C.z):(ie=0,xe=0,ge=0);let we=Pe.convert(v.format),Ye=Pe.convert(v.type),pe;v.isData3DTexture?(le.setTexture3D(v,0),pe=G.TEXTURE_3D):v.isDataArrayTexture||v.isCompressedArrayTexture?(le.setTexture2DArray(v,0),pe=G.TEXTURE_2D_ARRAY):(le.setTexture2D(v,0),pe=G.TEXTURE_2D),w.activeTexture(G.TEXTURE0),w.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,v.flipY),w.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),w.pixelStorei(G.UNPACK_ALIGNMENT,v.unpackAlignment);let Ze=w.getParameter(G.UNPACK_ROW_LENGTH),_e=w.getParameter(G.UNPACK_IMAGE_HEIGHT),Te=w.getParameter(G.UNPACK_SKIP_PIXELS),Oe=w.getParameter(G.UNPACK_SKIP_ROWS),pt=w.getParameter(G.UNPACK_SKIP_IMAGES);w.pixelStorei(G.UNPACK_ROW_LENGTH,be.width),w.pixelStorei(G.UNPACK_IMAGE_HEIGHT,be.height),w.pixelStorei(G.UNPACK_SKIP_PIXELS,Y),w.pixelStorei(G.UNPACK_SKIP_ROWS,ce),w.pixelStorei(G.UNPACK_SKIP_IMAGES,ne);let st=d.isDataArrayTexture||d.isData3DTexture,Ne=v.isDataArrayTexture||v.isData3DTexture;if(d.isDepthTexture){let qe=ee.get(d),At=ee.get(v),rt=ee.get(qe.__renderTarget),bt=ee.get(At.__renderTarget);w.bindFramebuffer(G.READ_FRAMEBUFFER,rt.__webglFramebuffer),w.bindFramebuffer(G.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let fn=0;fn<q;fn++)st&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ee.get(d).__webglTexture,D,ne+fn),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ee.get(v).__webglTexture,P,ge+fn)),G.blitFramebuffer(Y,ce,j,z,ie,xe,j,z,G.DEPTH_BUFFER_BIT,G.NEAREST);w.bindFramebuffer(G.READ_FRAMEBUFFER,null),w.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(D!==0||d.isRenderTargetTexture||ee.has(d)){let qe=ee.get(d),At=ee.get(v);w.bindFramebuffer(G.READ_FRAMEBUFFER,H),w.bindFramebuffer(G.DRAW_FRAMEBUFFER,Z);for(let rt=0;rt<q;rt++)st?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,qe.__webglTexture,D,ne+rt):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,qe.__webglTexture,D),Ne?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,At.__webglTexture,P,ge+rt):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,At.__webglTexture,P),D!==0?G.blitFramebuffer(Y,ce,j,z,ie,xe,j,z,G.COLOR_BUFFER_BIT,G.NEAREST):Ne?G.copyTexSubImage3D(pe,P,ie,xe,ge+rt,Y,ce,j,z):G.copyTexSubImage2D(pe,P,ie,xe,Y,ce,j,z);w.bindFramebuffer(G.READ_FRAMEBUFFER,null),w.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Ne?d.isDataTexture||d.isData3DTexture?G.texSubImage3D(pe,P,ie,xe,ge,j,z,q,we,Ye,be.data):v.isCompressedArrayTexture?G.compressedTexSubImage3D(pe,P,ie,xe,ge,j,z,q,we,be.data):G.texSubImage3D(pe,P,ie,xe,ge,j,z,q,we,Ye,be):d.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,P,ie,xe,j,z,we,Ye,be.data):d.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,P,ie,xe,be.width,be.height,we,be.data):G.texSubImage2D(G.TEXTURE_2D,P,ie,xe,j,z,we,Ye,be);w.pixelStorei(G.UNPACK_ROW_LENGTH,Ze),w.pixelStorei(G.UNPACK_IMAGE_HEIGHT,_e),w.pixelStorei(G.UNPACK_SKIP_PIXELS,Te),w.pixelStorei(G.UNPACK_SKIP_ROWS,Oe),w.pixelStorei(G.UNPACK_SKIP_IMAGES,pt),P===0&&v.generateMipmaps&&G.generateMipmap(pe),w.unbindTexture()},this.initRenderTarget=function(d){ee.get(d).__webglFramebuffer===void 0&&le.setupRenderTarget(d)},this.initTexture=function(d){d.isCubeTexture?le.setTextureCube(d,0):d.isData3DTexture?le.setTexture3D(d,0):d.isDataArrayTexture||d.isCompressedArrayTexture?le.setTexture2DArray(d,0):le.setTexture2D(d,0),w.unbindTexture()},this.resetState=function(){se=0,re=0,N=null,w.reset(),Fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}};var om={type:"change"},Qu={type:"start"},cm={type:"end"},Zc=new Ti,lm=new wn,ny=Math.cos(70*Rn.DEG2RAD),sn=new B,Gn=2*Math.PI,Lt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},$u=1e-6,sa=class extends ro{constructor(e,t=null){super(e,t),this.state=Lt.NONE,this.target=new B,this.cursor=new B,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:An.ROTATE,MIDDLE:An.DOLLY,RIGHT:An.PAN},this.touches={ONE:zn.ROTATE,TWO:zn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new B,this._lastQuaternion=new $t,this._lastTargetPosition=new B,this._quat=new $t().setFromUnitVectors(e.up,new B(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Wr,this._sphericalDelta=new Wr,this._scale=1,this._panOffset=new B,this._rotateStart=new ke,this._rotateEnd=new ke,this._rotateDelta=new ke,this._panStart=new ke,this._panEnd=new ke,this._panDelta=new ke,this._dollyStart=new ke,this._dollyEnd=new ke,this._dollyDelta=new ke,this._dollyDirection=new B,this._mouse=new ke,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=sy.bind(this),this._onPointerDown=iy.bind(this),this._onPointerUp=ry.bind(this),this._onContextMenu=dy.bind(this),this._onMouseWheel=ly.bind(this),this._onKeyDown=cy.bind(this),this._onTouchStart=hy.bind(this),this._onTouchMove=uy.bind(this),this._onMouseDown=ay.bind(this),this._onMouseMove=oy.bind(this),this._interceptControlDown=fy.bind(this),this._interceptControlUp=py.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Lt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents();let e=this.domElement.getRootNode();e.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),e.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(om),this.update(),this.state=Lt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;sn.copy(t).sub(this.target),sn.applyQuaternion(this._quat),this._spherical.setFromVector3(sn),this.autoRotate&&this.state===Lt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Gn:n>Math.PI&&(n-=Gn),s<-Math.PI?s+=Gn:s>Math.PI&&(s-=Gn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(sn.setFromSpherical(this._spherical),sn.applyQuaternion(this._quatInverse),t.copy(this.target).add(sn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=sn.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new B(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new B(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=sn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Zc.origin.copy(this.object.position),Zc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Zc.direction))<ny?this.object.lookAt(this.target):(lm.setFromNormalAndCoplanarPoint(this.object.up,this.target),Zc.intersectPlane(lm,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>$u||8*(1-this._lastQuaternion.dot(this.object.quaternion))>$u||this._lastTargetPosition.distanceToSquared(this.target)>$u?(this.dispatchEvent(om),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Gn/60*this.autoRotateSpeed*e:Gn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){sn.setFromMatrixColumn(t,0),sn.multiplyScalar(-e),this._panOffset.add(sn)}_panUp(e,t){this.screenSpacePanning===!0?sn.setFromMatrixColumn(t,1):(sn.setFromMatrixColumn(t,0),sn.crossVectors(this.object.up,sn)),sn.multiplyScalar(e),this._panOffset.add(sn)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;sn.copy(s).sub(this.target);let r=sn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Gn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Gn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Gn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Gn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ke,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function iy(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function sy(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function ry(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(cm),this.state=Lt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function ay(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case An.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Lt.DOLLY;break;case An.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Lt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Lt.ROTATE}break;case An.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Lt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Lt.PAN}break;default:this.state=Lt.NONE}this.state!==Lt.NONE&&this.dispatchEvent(Qu)}function oy(i){switch(this.state){case Lt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Lt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Lt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function ly(i){this.enabled===!1||this.enableZoom===!1||this.state!==Lt.NONE||(i.preventDefault(),this.dispatchEvent(Qu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(cm))}function cy(i){this.enabled!==!1&&this._handleKeyDown(i)}function hy(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case zn.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Lt.TOUCH_ROTATE;break;case zn.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Lt.TOUCH_PAN;break;default:this.state=Lt.NONE}break;case 2:switch(this.touches.TWO){case zn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Lt.TOUCH_DOLLY_PAN;break;case zn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Lt.TOUCH_DOLLY_ROTATE;break;default:this.state=Lt.NONE}break;default:this.state=Lt.NONE}this.state!==Lt.NONE&&this.dispatchEvent(Qu)}function uy(i){switch(this._trackPointer(i),this.state){case Lt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Lt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Lt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Lt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Lt.NONE}}function dy(i){this.enabled!==!1&&i.preventDefault()}function fy(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function py(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var $c=class extends $i{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Ss;e.deleteAttribute("uv");let t=new En({side:gn}),n=new En,s=new as(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new vt(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Vs(e,n,6),o=new yt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new vt(e,ra(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new vt(e,ra(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new vt(e,ra(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let f=new vt(e,ra(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let h=new vt(e,ra(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);let p=new vt(e,ra(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function ra(i){return new js({color:0,emissive:16777215,emissiveIntensity:i})}var ti=Uint8Array,aa=Uint16Array,my=Int32Array,hm=new ti([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),um=new ti([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),gy=new ti([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),dm=function(i,e){for(var t=new aa(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var s=new my(t[30]),n=1;n<30;++n)for(var r=t[n];r<t[n+1];++r)s[r]=r-t[n]<<5|n;return{b:t,r:s}},fm=dm(hm,2),pm=fm.b,by=fm.r;pm[28]=258,by[258]=28;var mm=dm(um,0),xy=mm.b,lw=mm.r,nd=new aa(32768);for(Mt=0;Mt<32768;++Mt)hs=(Mt&43690)>>1|(Mt&21845)<<1,hs=(hs&52428)>>2|(hs&13107)<<2,hs=(hs&61680)>>4|(hs&3855)<<4,nd[Mt]=((hs&65280)>>8|(hs&255)<<8)>>1;var hs,Mt,yo=(function(i,e,t){for(var n=i.length,s=0,r=new aa(e);s<n;++s)i[s]&&++r[i[s]-1];var a=new aa(e);for(s=1;s<e;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(t){o=new aa(1<<e);var l=15-e;for(s=0;s<n;++s)if(i[s])for(var c=s<<4|i[s],u=e-i[s],f=a[i[s]-1]++<<u,h=f|(1<<u)-1;f<=h;++f)o[nd[f]>>l]=c}else for(o=new aa(n),s=0;s<n;++s)i[s]&&(o[s]=nd[a[i[s]-1]++]>>15-i[s]);return o}),So=new ti(288);for(Mt=0;Mt<144;++Mt)So[Mt]=8;var Mt;for(Mt=144;Mt<256;++Mt)So[Mt]=9;var Mt;for(Mt=256;Mt<280;++Mt)So[Mt]=7;var Mt;for(Mt=280;Mt<288;++Mt)So[Mt]=8;var Mt,gm=new ti(32);for(Mt=0;Mt<32;++Mt)gm[Mt]=5;var Mt;var vy=yo(So,9,1);var _y=yo(gm,5,1),ed=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},bi=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},td=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},yy=function(i){return(i+7)/8|0},Sy=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new ti(i.subarray(e,t))};var My=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],xi=function(i,e,t){var n=new Error(e||My[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,xi),!t)throw n;return n},wy=function(i,e,t,n){var s=i.length,r=n?n.length:0;if(!s||e.f&&!e.l)return t||new ti(0);var a=!t,o=a||e.i!=2,l=e.i;a&&(t=new ti(s*3));var c=function(Be){var nt=t.length;if(Be>nt){var Ot=new ti(Math.max(nt*2,Be));Ot.set(t),t=Ot}},u=e.f||0,f=e.p||0,h=e.b||0,p=e.l,x=e.d,y=e.m,g=e.n,m=s*8;do{if(!p){u=bi(i,f,1);var M=bi(i,f+1,3);if(f+=3,M)if(M==1)p=vy,x=_y,y=9,g=5;else if(M==2){var T=bi(i,f,31)+257,L=bi(i,f+10,15)+4,E=T+bi(i,f+5,31)+1;f+=14;for(var I=new ti(E),U=new ti(19),O=0;O<L;++O)U[gy[O]]=bi(i,f+O*3,7);f+=L*3;for(var X=ed(U),J=(1<<X)-1,H=yo(U,X,1),O=0;O<E;){var Z=H[bi(i,f,J)];f+=Z&15;var _=Z>>4;if(_<16)I[O++]=_;else{var se=0,re=0;for(_==16?(re=3+bi(i,f,3),f+=2,se=I[O-1]):_==17?(re=3+bi(i,f,7),f+=3):_==18&&(re=11+bi(i,f,127),f+=7);re--;)I[O++]=se}}var N=I.subarray(0,T),k=I.subarray(T);y=ed(N),g=ed(k),p=yo(N,y,1),x=yo(k,g,1)}else xi(1);else{var _=yy(f)+4,S=i[_-4]|i[_-3]<<8,A=_+S;if(A>s){l&&xi(0);break}o&&c(h+S),t.set(i.subarray(_,A),h),e.b=h+=S,e.p=f=A*8,e.f=u;continue}if(f>m){l&&xi(0);break}}o&&c(h+131072);for(var $=(1<<y)-1,ae=(1<<g)-1,Ve=f;;Ve=f){var se=p[td(i,f)&$],Re=se>>4;if(f+=se&15,f>m){l&&xi(0);break}if(se||xi(2),Re<256)t[h++]=Re;else if(Re==256){Ve=f,p=null;break}else{var gt=Re-254;if(Re>264){var O=Re-257,et=hm[O];gt=bi(i,f,(1<<et)-1)+pm[O],f+=et}var ct=x[td(i,f)&ae],Q=ct>>4;ct||xi(3),f+=ct&15;var k=xy[Q];if(Q>3){var et=um[Q];k+=td(i,f)&(1<<et)-1,f+=et}if(f>m){l&&xi(0);break}o&&c(h+131072);var de=h+gt;if(h<k){var De=r-k,$e=Math.min(k,de);for(De+h<0&&xi(3);h<$e;++h)t[h]=n[De+h]}for(;h<de;++h)t[h]=t[h-k]}}e.l=p,e.p=Ve,e.b=h,e.f=u,p&&(u=1,e.m=y,e.d=x,e.n=g)}while(!u);return h!=t.length&&a?Sy(t,0,h):t.subarray(0,h)};var Ey=new ti(0);var Ty=function(i,e){return((i[0]&15)!=8||i[0]>>4>7||(i[0]<<8|i[1])%31)&&xi(6,"invalid zlib data"),(i[1]>>5&1)==+!e&&xi(6,"invalid zlib data: "+(i[1]&32?"need":"unexpected")+" dictionary"),(i[1]>>3&4)+2};function oa(i,e){return wy(i.subarray(Ty(i,e&&e.dictionary),-4),{i:2},e&&e.out,e&&e.dictionary)}var Ay=typeof TextDecoder<"u"&&new TextDecoder,Ry=0;try{Ay.decode(Ey,{stream:!0}),Ry=1}catch{}var Qc=class extends Za{constructor(e){super(e),this.type=vn,this.outputFormat=jt,this.part=0}parse(e){let I=Math.pow(2.7182818,2.2),U=null;function O(b,d){let v=0;for(let C=0;C<65536;++C)(C==0||b[C>>3]&1<<(C&7))&&(d[v++]=C);let R=v-1;for(;v<65536;)d[v++]=0;return R}function X(b){for(let d=0;d<16384;d++)b[d]={},b[d].len=0,b[d].lit=0,b[d].p=null}let J={l:0,c:0,lc:0};function H(b,d,v,R,C){for(;v<b;)d=d<<8|Ae(R,C),v+=8;v-=b,J.l=d>>v&(1<<b)-1,J.c=d,J.lc=v}let Z=new Array(59);function se(b){for(let v=0;v<=58;++v)Z[v]=0;for(let v=0;v<65537;++v)Z[b[v]]+=1;let d=0;for(let v=58;v>0;--v){let R=d+Z[v]>>1;Z[v]=d,d=R}for(let v=0;v<65537;++v){let R=b[v];R>0&&(b[v]=R|Z[R]++<<6)}}function re(b,d,v,R,C,D){let P=d,j=0,z=0;for(;R<=C;R++){if(P.value-d.value>v)return!1;H(6,j,z,b,P);let q=J.l;if(j=J.c,z=J.lc,D[R]=q,q==63){if(P.value-d.value>v)throw new Error("THREE.EXRLoader: Something wrong with hufUnpackEncTable");H(8,j,z,b,P);let Y=J.l+6;if(j=J.c,z=J.lc,R+Y>C+1)throw new Error("THREE.EXRLoader: Something wrong with hufUnpackEncTable");for(;Y--;)D[R++]=0;R--}else if(q>=59){let Y=q-59+2;if(R+Y>C+1)throw new Error("THREE.EXRLoader: Something wrong with hufUnpackEncTable");for(;Y--;)D[R++]=0;R--}}se(D)}function N(b){return b&63}function k(b){return b>>6}function $(b,d,v,R){for(;d<=v;d++){let C=k(b[d]),D=N(b[d]);if(C>>D)throw new Error("THREE.EXRLoader: Invalid table entry");if(D>14){let P=R[C>>D-14];if(P.len)throw new Error("THREE.EXRLoader: Invalid table entry");if(P.lit++,P.p){let j=P.p;P.p=new Array(P.lit);for(let z=0;z<P.lit-1;++z)P.p[z]=j[z]}else P.p=new Array(1);P.p[P.lit-1]=d}else if(D){let P=0;for(let j=1<<14-D;j>0;j--){let z=R[(C<<14-D)+P];if(z.len||z.p)throw new Error("THREE.EXRLoader: Invalid table entry");z.len=D,z.lit=d,P++}}}return!0}let ae={c:0,lc:0};function Ve(b,d,v,R){b=b<<8|Ae(v,R),d+=8,ae.c=b,ae.lc=d}let Re={c:0,lc:0};function gt(b,d,v,R,C,D,P,j,z){if(b==d){R<8&&(Ve(v,R,C,D),v=ae.c,R=ae.lc),R-=8;let q=v>>R;if(q=new Uint8Array([q])[0],j.value+q>z)return!1;let Y=P[j.value-1];for(;q-- >0;)P[j.value++]=Y}else if(j.value<z)P[j.value++]=b;else return!1;Re.c=v,Re.lc=R}function et(b){return b&65535}function ct(b){let d=et(b);return d>32767?d-65536:d}let Q={a:0,b:0};function de(b,d){let v=ct(b),C=ct(d),D=v+(C&1)+(C>>1),P=D,j=D-C;Q.a=P,Q.b=j}function De(b,d){let v=et(b),R=et(d),C=v-(R>>1)&65535,D=R+C-32768&65535;Q.a=D,Q.b=C}function $e(b,d,v,R,C,D,P){let j=P<16384,z=v>C?C:v,q=1,Y,ce;for(;q<=z;)q<<=1;for(q>>=1,Y=q,q>>=1;q>=1;){ce=0;let ne=ce+D*(C-Y),ie=D*q,xe=D*Y,ge=R*q,be=R*Y,we,Ye,pe,Ze;for(;ce<=ne;ce+=xe){let _e=ce,Te=ce+R*(v-Y);for(;_e<=Te;_e+=be){let Oe=_e+ge,pt=_e+ie,st=pt+ge;j?(de(b[_e+d],b[pt+d]),we=Q.a,pe=Q.b,de(b[Oe+d],b[st+d]),Ye=Q.a,Ze=Q.b,de(we,Ye),b[_e+d]=Q.a,b[Oe+d]=Q.b,de(pe,Ze),b[pt+d]=Q.a,b[st+d]=Q.b):(De(b[_e+d],b[pt+d]),we=Q.a,pe=Q.b,De(b[Oe+d],b[st+d]),Ye=Q.a,Ze=Q.b,De(we,Ye),b[_e+d]=Q.a,b[Oe+d]=Q.b,De(pe,Ze),b[pt+d]=Q.a,b[st+d]=Q.b)}if(v&q){let Oe=_e+ie;j?de(b[_e+d],b[Oe+d]):De(b[_e+d],b[Oe+d]),we=Q.a,b[Oe+d]=Q.b,b[_e+d]=we}}if(C&q){let _e=ce,Te=ce+R*(v-Y);for(;_e<=Te;_e+=be){let Oe=_e+ge;j?de(b[_e+d],b[Oe+d]):De(b[_e+d],b[Oe+d]),we=Q.a,b[Oe+d]=Q.b,b[_e+d]=we}}Y=q,q>>=1}return ce}function Be(b,d,v,R,C,D,P,j,z){let q=0,Y=0,ce=P,ne=Math.trunc(R.value+(C+7)/8);for(;R.value<ne;)for(Ve(q,Y,v,R),q=ae.c,Y=ae.lc;Y>=14;){let xe=q>>Y-14&16383,ge=d[xe];if(ge.len)Y-=ge.len,gt(ge.lit,D,q,Y,v,R,j,z,ce),q=Re.c,Y=Re.lc;else{if(!ge.p)throw new Error("THREE.EXRLoader: hufDecode issues");let be;for(be=0;be<ge.lit;be++){let we=N(b[ge.p[be]]);for(;Y<we&&R.value<ne;)Ve(q,Y,v,R),q=ae.c,Y=ae.lc;if(Y>=we&&k(b[ge.p[be]])==(q>>Y-we&(1<<we)-1)){Y-=we,gt(ge.p[be],D,q,Y,v,R,j,z,ce),q=Re.c,Y=Re.lc;break}}if(be==ge.lit)throw new Error("THREE.EXRLoader: hufDecode issues")}}let ie=8-C&7;for(q>>=ie,Y-=ie;Y>0;){let xe=d[q<<14-Y&16383];if(xe.len)Y-=xe.len,gt(xe.lit,D,q,Y,v,R,j,z,ce),q=Re.c,Y=Re.lc;else throw new Error("THREE.EXRLoader: hufDecode issues")}return!0}function nt(b,d,v,R,C,D){let P={value:0},j=v.value,z=ye(d,v),q=ye(d,v);v.value+=4;let Y=ye(d,v);if(v.value+=4,z<0||z>=65537||q<0||q>=65537)throw new Error("THREE.EXRLoader: Something wrong with HUF_ENCSIZE");let ce=new Array(65537),ne=new Array(16384);X(ne);let ie=R-(v.value-j);if(re(b,v,ie,z,q,ce),Y>8*(R-(v.value-j)))throw new Error("THREE.EXRLoader: Something wrong with hufUncompress");$(ce,z,q,ne),Be(ce,ne,b,v,Y,q,D,C,P)}function Ot(b,d,v){for(let R=0;R<v;++R)d[R]=b[d[R]]}function it(b){for(let d=1;d<b.length;d++){let v=b[d-1]+b[d]-128;b[d]=v}}function ft(b,d){let v=0,R=Math.floor((b.length+1)/2),C=0,D=b.length-1;for(;!(C>D||(d[C++]=b[v++],C>D));)d[C++]=b[R++]}function Et(b){let d=b.byteLength,v=new Array,R=0,C=new DataView(b);for(;d>0;){let D=C.getInt8(R++);if(D<0){let P=-D;d-=P+1;for(let j=0;j<P;j++)v.push(C.getUint8(R++))}else{let P=D;d-=2;let j=C.getUint8(R++);for(let z=0;z<P+1;z++)v.push(j)}}return v}function ut(b,d,v,R,C,D){let P=new DataView(D.buffer),j=v[b.idx[0]].width,z=v[b.idx[0]].height,q=3,Y=Math.floor(j/8),ce=Math.ceil(j/8),ne=Math.ceil(z/8),ie=j-(ce-1)*8,xe=z-(ne-1)*8,ge={value:0},be=new Array(q),we=new Array(q),Ye=new Array(q),pe=new Array(q),Ze=new Array(q);for(let Te=0;Te<q;++Te)Ze[Te]=d[b.idx[Te]],be[Te]=Te<1?0:be[Te-1]+ce*ne,we[Te]=new Float32Array(64),Ye[Te]=new Uint16Array(64),pe[Te]=new Uint16Array(ce*64);for(let Te=0;Te<ne;++Te){let Oe=8;Te==ne-1&&(Oe=xe);let pt=8;for(let Ne=0;Ne<ce;++Ne){Ne==ce-1&&(pt=ie);for(let qe=0;qe<q;++qe)Ye[qe].fill(0),Ye[qe][0]=C[be[qe]++],Wt(ge,R,Ye[qe]),dn(Ye[qe],we[qe]),Bt(we[qe]);q==3&&Vt(we);for(let qe=0;qe<q;++qe)G(we[qe],pe[qe],Ne*64)}let st=0;for(let Ne=0;Ne<q;++Ne){let qe=v[b.idx[Ne]].type;for(let At=8*Te;At<8*Te+Oe;++At){st=Ze[Ne][At];for(let rt=0;rt<Y;++rt){let bt=rt*64+(At&7)*8;P.setUint16(st+0*qe,pe[Ne][bt+0],!0),P.setUint16(st+2*qe,pe[Ne][bt+1],!0),P.setUint16(st+4*qe,pe[Ne][bt+2],!0),P.setUint16(st+6*qe,pe[Ne][bt+3],!0),P.setUint16(st+8*qe,pe[Ne][bt+4],!0),P.setUint16(st+10*qe,pe[Ne][bt+5],!0),P.setUint16(st+12*qe,pe[Ne][bt+6],!0),P.setUint16(st+14*qe,pe[Ne][bt+7],!0),st+=16*qe}}if(Y!=ce)for(let At=8*Te;At<8*Te+Oe;++At){let rt=Ze[Ne][At]+8*Y*2*qe,bt=Y*64+(At&7)*8;for(let fn=0;fn<pt;++fn)P.setUint16(rt+fn*2*qe,pe[Ne][bt+fn],!0)}}}let _e=new Uint16Array(j);P=new DataView(D.buffer);for(let Te=0;Te<q;++Te){v[b.idx[Te]].decoded=!0;let Oe=v[b.idx[Te]].type;if(v[Te].type==2)for(let pt=0;pt<z;++pt){let st=Ze[Te][pt];for(let Ne=0;Ne<j;++Ne)_e[Ne]=P.getUint16(st+Ne*2*Oe,!0);for(let Ne=0;Ne<j;++Ne)P.setFloat32(st+Ne*2*Oe,te(_e[Ne]),!0)}}}function Ut(b,d,v,R,C,D){let P=new DataView(D.buffer),j=v[b],z=j.width,q=j.height,Y=Math.ceil(z/8),ce=Math.ceil(q/8),ne=Math.floor(z/8),ie=z-(Y-1)*8,xe=q-(ce-1)*8,ge={value:0},be=0,we=new Float32Array(64),Ye=new Uint16Array(64),pe=new Uint16Array(Y*64);for(let Ze=0;Ze<ce;++Ze){let _e=8;Ze==ce-1&&(_e=xe);for(let Te=0;Te<Y;++Te)Ye.fill(0),Ye[0]=C[be++],Wt(ge,R,Ye),dn(Ye,we),Bt(we),G(we,pe,Te*64);for(let Te=8*Ze;Te<8*Ze+_e;++Te){let Oe=d[b][Te];for(let pt=0;pt<ne;++pt){let st=pt*64+(Te&7)*8;for(let Ne=0;Ne<8;++Ne)P.setUint16(Oe+Ne*2*j.type,pe[st+Ne],!0);Oe+=16*j.type}if(Y!=ne){let pt=ne*64+(Te&7)*8;for(let st=0;st<ie;++st)P.setUint16(Oe+st*2*j.type,pe[pt+st],!0)}}}j.decoded=!0}function Wt(b,d,v){let R,C=1;for(;C<64;)R=d[b.value],R==65280?C=64:R>>8==255?C+=R&255:(v[C]=R,C++),b.value++}function dn(b,d){d[0]=te(b[0]),d[1]=te(b[1]),d[2]=te(b[5]),d[3]=te(b[6]),d[4]=te(b[14]),d[5]=te(b[15]),d[6]=te(b[27]),d[7]=te(b[28]),d[8]=te(b[2]),d[9]=te(b[4]),d[10]=te(b[7]),d[11]=te(b[13]),d[12]=te(b[16]),d[13]=te(b[26]),d[14]=te(b[29]),d[15]=te(b[42]),d[16]=te(b[3]),d[17]=te(b[8]),d[18]=te(b[12]),d[19]=te(b[17]),d[20]=te(b[25]),d[21]=te(b[30]),d[22]=te(b[41]),d[23]=te(b[43]),d[24]=te(b[9]),d[25]=te(b[11]),d[26]=te(b[18]),d[27]=te(b[24]),d[28]=te(b[31]),d[29]=te(b[40]),d[30]=te(b[44]),d[31]=te(b[53]),d[32]=te(b[10]),d[33]=te(b[19]),d[34]=te(b[23]),d[35]=te(b[32]),d[36]=te(b[39]),d[37]=te(b[45]),d[38]=te(b[52]),d[39]=te(b[54]),d[40]=te(b[20]),d[41]=te(b[22]),d[42]=te(b[33]),d[43]=te(b[38]),d[44]=te(b[46]),d[45]=te(b[51]),d[46]=te(b[55]),d[47]=te(b[60]),d[48]=te(b[21]),d[49]=te(b[34]),d[50]=te(b[37]),d[51]=te(b[47]),d[52]=te(b[50]),d[53]=te(b[56]),d[54]=te(b[59]),d[55]=te(b[61]),d[56]=te(b[35]),d[57]=te(b[36]),d[58]=te(b[48]),d[59]=te(b[49]),d[60]=te(b[57]),d[61]=te(b[58]),d[62]=te(b[62]),d[63]=te(b[63])}function Bt(b){let d=.5*Math.cos(.7853975),v=.5*Math.cos(3.14159/16),R=.5*Math.cos(3.14159/8),C=.5*Math.cos(3*3.14159/16),D=.5*Math.cos(5*3.14159/16),P=.5*Math.cos(3*3.14159/8),j=.5*Math.cos(7*3.14159/16),z=new Array(4),q=new Array(4),Y=new Array(4),ce=new Array(4);for(let ne=0;ne<8;++ne){let ie=ne*8;z[0]=R*b[ie+2],z[1]=P*b[ie+2],z[2]=R*b[ie+6],z[3]=P*b[ie+6],q[0]=v*b[ie+1]+C*b[ie+3]+D*b[ie+5]+j*b[ie+7],q[1]=C*b[ie+1]-j*b[ie+3]-v*b[ie+5]-D*b[ie+7],q[2]=D*b[ie+1]-v*b[ie+3]+j*b[ie+5]+C*b[ie+7],q[3]=j*b[ie+1]-D*b[ie+3]+C*b[ie+5]-v*b[ie+7],Y[0]=d*(b[ie+0]+b[ie+4]),Y[3]=d*(b[ie+0]-b[ie+4]),Y[1]=z[0]+z[3],Y[2]=z[1]-z[2],ce[0]=Y[0]+Y[1],ce[1]=Y[3]+Y[2],ce[2]=Y[3]-Y[2],ce[3]=Y[0]-Y[1],b[ie+0]=ce[0]+q[0],b[ie+1]=ce[1]+q[1],b[ie+2]=ce[2]+q[2],b[ie+3]=ce[3]+q[3],b[ie+4]=ce[3]-q[3],b[ie+5]=ce[2]-q[2],b[ie+6]=ce[1]-q[1],b[ie+7]=ce[0]-q[0]}for(let ne=0;ne<8;++ne)z[0]=R*b[16+ne],z[1]=P*b[16+ne],z[2]=R*b[48+ne],z[3]=P*b[48+ne],q[0]=v*b[8+ne]+C*b[24+ne]+D*b[40+ne]+j*b[56+ne],q[1]=C*b[8+ne]-j*b[24+ne]-v*b[40+ne]-D*b[56+ne],q[2]=D*b[8+ne]-v*b[24+ne]+j*b[40+ne]+C*b[56+ne],q[3]=j*b[8+ne]-D*b[24+ne]+C*b[40+ne]-v*b[56+ne],Y[0]=d*(b[ne]+b[32+ne]),Y[3]=d*(b[ne]-b[32+ne]),Y[1]=z[0]+z[3],Y[2]=z[1]-z[2],ce[0]=Y[0]+Y[1],ce[1]=Y[3]+Y[2],ce[2]=Y[3]-Y[2],ce[3]=Y[0]-Y[1],b[0+ne]=ce[0]+q[0],b[8+ne]=ce[1]+q[1],b[16+ne]=ce[2]+q[2],b[24+ne]=ce[3]+q[3],b[32+ne]=ce[3]-q[3],b[40+ne]=ce[2]-q[2],b[48+ne]=ce[1]-q[1],b[56+ne]=ce[0]-q[0]}function Vt(b){for(let d=0;d<64;++d){let v=b[0][d],R=b[1][d],C=b[2][d];b[0][d]=v+1.5747*C,b[1][d]=v-.1873*R-.4682*C,b[2][d]=v+1.8556*R}}function G(b,d,v){for(let R=0;R<64;++R)d[v+R]=pi.toHalfFloat(an(b[R]))}function an(b){return b<=1?Math.sign(b)*Math.pow(Math.abs(b),2.2):Math.sign(b)*Math.pow(I,Math.abs(b)-1)}function xt(b){return new DataView(b.array.buffer,b.offset.value,b.size)}function F(b){let d=b.viewer.buffer.slice(b.offset.value,b.offset.value+b.size),v=new Uint8Array(Et(d)),R=new Uint8Array(v.length);return it(v),ft(v,R),new DataView(R.buffer)}function w(b){let d=b.array.slice(b.offset.value,b.offset.value+b.size),v=oa(d),R=new Uint8Array(v.length);return it(v),ft(v,R),new DataView(R.buffer)}function K(b){let d=b.viewer,v={value:b.offset.value},R=new Uint16Array(b.columns*b.lines*(b.inputChannels.length*b.type)),C=new Uint8Array(8192),D=0,P=new Array(b.inputChannels.length);for(let xe=0,ge=b.inputChannels.length;xe<ge;xe++)P[xe]={},P[xe].start=D,P[xe].end=P[xe].start,P[xe].nx=b.columns,P[xe].ny=b.lines,P[xe].size=b.type,D+=P[xe].nx*P[xe].ny*P[xe].size;let j=ue(d,v),z=ue(d,v);if(z>=8192)throw new Error("THREE.EXRLoader: Something is wrong with PIZ_COMPRESSION BITMAP_SIZE");if(j<=z)for(let xe=0;xe<z-j+1;xe++)C[xe+j]=Ge(d,v);let q=new Uint16Array(65536),Y=O(C,q),ce=ye(d,v);nt(b.array,d,v,ce,R,D);for(let xe=0;xe<b.inputChannels.length;++xe){let ge=P[xe];for(let be=0;be<P[xe].size;++be)$e(R,ge.start+be,ge.nx,ge.size,ge.ny,ge.nx*ge.size,Y)}Ot(q,R,D);let ne=0,ie=new Uint8Array(R.buffer.byteLength);for(let xe=0;xe<b.lines;xe++)for(let ge=0;ge<b.inputChannels.length;ge++){let be=P[ge],we=be.nx*be.size,Ye=new Uint8Array(R.buffer,be.end*2,we*2);ie.set(Ye,ne),ne+=we*2,be.end+=we}return new DataView(ie.buffer)}function ee(b){let d=b.array.slice(b.offset.value,b.offset.value+b.size),v=oa(d),R=b.inputChannels.length*b.lines*b.columns*b.totalBytes,C=new ArrayBuffer(R),D=new DataView(C),P=0,j=0,z=new Array(4);for(let q=0;q<b.lines;q++)for(let Y=0;Y<b.inputChannels.length;Y++){let ce=0;switch(b.inputChannels[Y].pixelType){case 1:z[0]=P,z[1]=z[0]+b.columns,P=z[1]+b.columns;for(let ie=0;ie<b.columns;++ie){let xe=v[z[0]++]<<8|v[z[1]++];ce+=xe,D.setUint16(j,ce,!0),j+=2}break;case 2:z[0]=P,z[1]=z[0]+b.columns,z[2]=z[1]+b.columns,P=z[2]+b.columns;for(let ie=0;ie<b.columns;++ie){let xe=v[z[0]++]<<24|v[z[1]++]<<16|v[z[2]++]<<8;ce+=xe,D.setUint32(j,ce,!0),j+=4}break}}return D}function le(b){let d=b.array,v=b.offset.value,R=b.columns,C=b.lines,D=b.inputChannels,P=b.totalBytes,j=on.compression==="B44A_COMPRESSION",z=new Uint8Array(C*R*P),q=new Uint16Array(16),Y=0;for(let ce=0;ce<D.length;ce++){let ne=D[ce],ie=ne.pixelType*2,xe=Math.ceil(R/ne.xSampling),ge=Math.ceil(C/ne.ySampling),be=ne.xSampling===1&&ne.ySampling===1;if(ne.pixelType!==1){for(let pe=0;pe<ge;pe++)if(be){let Ze=pe*R*P+Y*R;for(let _e=0;_e<xe*ie;_e++)z[Ze+_e]=d[v++]}else v+=xe*ie;Y+=ie;continue}let we=Math.ceil(xe/4),Ye=Math.ceil(ge/4);for(let pe=0;pe<Ye;pe++)for(let Ze=0;Ze<we;Ze++){if(j&&d[v+2]>=52){let _e=d[v]<<8|d[v+1],Te=_e&32768?_e&32767:~_e&65535;q.fill(Te),v+=3}else{let _e=d[v]<<8|d[v+1],Te=d[v+2]>>2,Oe=32<<Te,pt=_e+((d[v+2]<<4|d[v+3]>>4)&63)*(1<<Te)-Oe&65535,st=pt+((d[v+3]<<2|d[v+4]>>6)&63)*(1<<Te)-Oe&65535,Ne=st+(d[v+4]&63)*(1<<Te)-Oe&65535,qe=_e+(d[v+5]>>2&63)*(1<<Te)-Oe&65535,At=pt+((d[v+5]<<4|d[v+6]>>4)&63)*(1<<Te)-Oe&65535,rt=st+((d[v+6]<<2|d[v+7]>>6)&63)*(1<<Te)-Oe&65535,bt=Ne+(d[v+7]&63)*(1<<Te)-Oe&65535,fn=qe+(d[v+8]>>2&63)*(1<<Te)-Oe&65535,Vi=At+((d[v+8]<<4|d[v+9]>>4)&63)*(1<<Te)-Oe&65535,va=rt+((d[v+9]<<2|d[v+10]>>6)&63)*(1<<Te)-Oe&65535,_i=bt+(d[v+10]&63)*(1<<Te)-Oe&65535,Ds=fn+(d[v+11]>>2&63)*(1<<Te)-Oe&65535,Yo=Vi+((d[v+11]<<4|d[v+12]>>4)&63)*(1<<Te)-Oe&65535,Jo=va+((d[v+12]<<2|d[v+13]>>6)&63)*(1<<Te)-Oe&65535,Zo=_i+(d[v+13]&63)*(1<<Te)-Oe&65535,_a=[_e,qe,fn,Ds,pt,At,Vi,Yo,st,rt,va,Jo,Ne,bt,_i,Zo];for(let dr=0;dr<16;dr++)q[dr]=_a[dr]&32768?_a[dr]&32767:~_a[dr]&65535;v+=14}if(ne.pLinear){if(U===null){U=new Uint16Array(65536);for(let _e=0;_e<65536;_e++)if((_e&31744)===31744||_e>32768)U[_e]=0;else{let Te=te(_e);U[_e]=Te<=0?0:pi.toHalfFloat(8*Math.log(Te))}}for(let _e=0;_e<16;_e++)q[_e]=U[q[_e]]}for(let _e=0;_e<4;_e++){let Te=pe*4+_e;if(!(Te>=ge))for(let Oe=0;Oe<4;Oe++){let pt=Ze*4+Oe;if(pt>=xe)continue;let st=q[_e*4+Oe];for(let Ne=0;Ne<ne.ySampling;Ne++){let qe=Te*ne.ySampling+Ne;if(!(qe>=C))for(let At=0;At<ne.xSampling;At++){let rt=pt*ne.xSampling+At;if(rt>=R)continue;let bt=qe*R*P+Y*R+rt*2;z[bt]=st&255,z[bt+1]=st>>8&255}}}}}Y+=2}return new DataView(z.buffer)}function Se(b){let d=b.viewer,v={value:b.offset.value},R=new Uint8Array(b.columns*b.lines*(b.inputChannels.length*b.type*2)),C={version:ze(d,v),unknownUncompressedSize:ze(d,v),unknownCompressedSize:ze(d,v),acCompressedSize:ze(d,v),dcCompressedSize:ze(d,v),rleCompressedSize:ze(d,v),rleUncompressedSize:ze(d,v),rleRawSize:ze(d,v),totalAcUncompressedCount:ze(d,v),totalDcUncompressedCount:ze(d,v),acCompression:ze(d,v)};if(C.version<2)throw new Error("THREE.EXRLoader: "+on.compression+" version "+C.version+" is unsupported");let D=new Array,P=ue(d,v)-2;for(;P>0;){let ge=Ee(d.buffer,v),be=Ge(d,v),we=be>>2&3,Ye=(be>>4)-1,pe=new Int8Array([Ye])[0],Ze=Ge(d,v);D.push({name:ge,index:pe,type:Ze,compression:we}),P-=ge.length+3}let j=on.channels,z=new Array(b.inputChannels.length);for(let ge=0;ge<b.inputChannels.length;++ge){let be=z[ge]={},we=j[ge];be.name=we.name,be.compression=0,be.decoded=!1,be.type=we.pixelType,be.pLinear=we.pLinear,be.width=b.columns,be.height=b.lines}let q={idx:new Array(3)};for(let ge=0;ge<b.inputChannels.length;++ge){let be=z[ge],we=be.name.lastIndexOf("."),Ye=we>=0?be.name.substring(we+1):be.name;for(let pe=0;pe<D.length;++pe){let Ze=D[pe];Ye===Ze.name&&be.type===Ze.type&&(be.compression=Ze.compression,Ze.index>=0&&(q.idx[Ze.index]=ge),be.offset=ge)}}let Y,ce,ne;if(C.acCompressedSize>0)switch(C.acCompression){case 0:Y=new Uint16Array(C.totalAcUncompressedCount),nt(b.array,d,v,C.acCompressedSize,Y,C.totalAcUncompressedCount);break;case 1:let ge=b.array.slice(v.value,v.value+C.totalAcUncompressedCount),be=oa(ge);Y=new Uint16Array(be.buffer),v.value+=C.totalAcUncompressedCount;break}if(C.dcCompressedSize>0){let ge={array:b.array,offset:v,size:C.dcCompressedSize};ce=new Uint16Array(w(ge).buffer),v.value+=C.dcCompressedSize}if(C.rleRawSize>0){let ge=b.array.slice(v.value,v.value+C.rleCompressedSize),be=oa(ge);ne=Et(be.buffer),v.value+=C.rleCompressedSize}let ie=0,xe=new Array(z.length);for(let ge=0;ge<xe.length;++ge)xe[ge]=new Array;for(let ge=0;ge<b.lines;++ge)for(let be=0;be<z.length;++be)xe[be].push(ie),ie+=z[be].width*b.type*2;q.idx[0]!==void 0&&z[q.idx[0]]&&ut(q,xe,z,Y,ce,R);for(let ge=0;ge<z.length;++ge){let be=z[ge];if(!be.decoded)switch(be.compression){case 2:let we=0,Ye=0;for(let pe=0;pe<b.lines;++pe){let Ze=xe[ge][we];for(let _e=0;_e<be.width;++_e){for(let Te=0;Te<2*be.type;++Te)R[Ze++]=ne[Ye+Te*be.width*be.height];Ye++}we++}break;case 1:Ut(ge,xe,z,Y,ce,R);break;default:throw new Error("THREE.EXRLoader: unsupported channel compression")}}return new DataView(R.buffer)}function Ee(b,d){let v=new Uint8Array(b),R=0;for(;v[d.value+R]!=0;)R+=1;let C=new TextDecoder().decode(v.slice(d.value,d.value+R));return d.value=d.value+R+1,C}function he(b,d,v){let R=new TextDecoder().decode(new Uint8Array(b).slice(d.value,d.value+v));return d.value=d.value+v,R}function fe(b,d){let v=Ue(b,d),R=ye(b,d);return[v,R]}function Ce(b,d){let v=ye(b,d),R=ye(b,d);return[v,R]}function Ue(b,d){let v=b.getInt32(d.value,!0);return d.value=d.value+4,v}function ye(b,d){let v=b.getUint32(d.value,!0);return d.value=d.value+4,v}function Ae(b,d){let v=b[d.value];return d.value=d.value+1,v}function Ge(b,d){let v=b.getUint8(d.value);return d.value=d.value+1,v}let ze=function(b,d){let v=Number(b.getBigInt64(d.value,!0));return d.value+=8,v};function je(b,d){let v=b.getFloat32(d.value,!0);return d.value+=4,v}function V(b,d){return pi.toHalfFloat(je(b,d))}function te(b){let d=(b&31744)>>10,v=b&1023;return(b>>15?-1:1)*(d?d===31?v?NaN:1/0:Math.pow(2,d-15)*(1+v/1024):6103515625e-14*(v/1024))}function ue(b,d){let v=b.getUint16(d.value,!0);return d.value+=2,v}function Pe(b,d){return te(ue(b,d))}function Fe(b,d,v,R){let C=v.value,D=[];for(;v.value<C+R-1;){let P=Ee(d,v),j=Ue(b,v),z=Ge(b,v);v.value+=3;let q=Ue(b,v),Y=Ue(b,v);D.push({name:P,pixelType:j,pLinear:z,xSampling:q,ySampling:Y})}return v.value+=1,D}function me(b,d){let v=je(b,d),R=je(b,d),C=je(b,d),D=je(b,d),P=je(b,d),j=je(b,d),z=je(b,d),q=je(b,d);return{redX:v,redY:R,greenX:C,greenY:D,blueX:P,blueY:j,whiteX:z,whiteY:q}}function Ke(b,d){let v=["NO_COMPRESSION","RLE_COMPRESSION","ZIPS_COMPRESSION","ZIP_COMPRESSION","PIZ_COMPRESSION","PXR24_COMPRESSION","B44_COMPRESSION","B44A_COMPRESSION","DWAA_COMPRESSION","DWAB_COMPRESSION"],R=Ge(b,d);return v[R]}function We(b,d){let v=Ue(b,d),R=Ue(b,d),C=Ue(b,d),D=Ue(b,d);return{xMin:v,yMin:R,xMax:C,yMax:D}}function Dt(b,d){let v=["INCREASING_Y","DECREASING_Y","RANDOM_Y"],R=Ge(b,d);return v[R]}function _t(b,d){let v=["ENVMAP_LATLONG","ENVMAP_CUBE"],R=Ge(b,d);return v[R]}function Wn(b,d){let v=["ONE_LEVEL","MIPMAP_LEVELS","RIPMAP_LEVELS"],R=["ROUND_DOWN","ROUND_UP"],C=ye(b,d),D=ye(b,d),P=Ge(b,d);return{xSize:C,ySize:D,levelMode:v[P&15],roundingMode:R[P>>4]}}function Yn(b,d){let v=je(b,d),R=je(b,d);return[v,R]}function _h(b,d){let v=je(b,d),R=je(b,d),C=je(b,d);return[v,R,C]}function yh(b,d,v,R,C){if(R==="string"||R==="stringvector"||R==="iccProfile")return he(d,v,C);if(R==="chlist")return Fe(b,d,v,C);if(R==="chromaticities")return me(b,v);if(R==="compression")return Ke(b,v);if(R==="box2i")return We(b,v);if(R==="envmap")return _t(b,v);if(R==="tiledesc")return Wn(b,v);if(R==="lineOrder")return Dt(b,v);if(R==="float")return je(b,v);if(R==="v2f")return Yn(b,v);if(R==="v3f")return _h(b,v);if(R==="int")return Ue(b,v);if(R==="rational")return fe(b,v);if(R==="timecode")return Ce(b,v);if(R==="preview"||R==="deepImageState"||R==="idmanifest")return v.value+=C,"skipped";v.value+=C}function Ho(b,d){let v=Math.log2(b);return d=="ROUND_DOWN"?Math.floor(v):Math.ceil(v)}function ba(b,d,v){let R=0;switch(b.levelMode){case"ONE_LEVEL":R=1;break;case"MIPMAP_LEVELS":R=Ho(Math.max(d,v),b.roundingMode)+1;break;case"RIPMAP_LEVELS":throw new Error("THREE.EXRLoader: RIPMAP_LEVELS tiles currently unsupported.")}return R}function Vo(b,d,v,R){let C=new Array(b);for(let D=0;D<b;D++){let P=1<<D,j=d/P|0;R=="ROUND_UP"&&j*P<d&&(j+=1);let z=Math.max(j,1);C[D]=(z+v-1)/v|0}return C}function Go(){let b=this,d=b.offset,v={value:0};for(let R=0;R<b.tileCount;R++){let C=Ue(b.viewer,d),D=Ue(b.viewer,d);d.value+=8,b.size=ye(b.viewer,d);let P=C*b.blockWidth,j=D*b.blockHeight;b.columns=P+b.blockWidth>b.width?b.width-P:b.blockWidth,b.lines=j+b.blockHeight>b.height?b.height-j:b.blockHeight;let z=b.columns*b.totalBytes,Y=b.size<b.lines*z?b.uncompress(b):xt(b);d.value+=b.size;for(let ce=0;ce<b.lines;ce++){let ne=ce*b.columns*b.totalBytes;for(let ie=0;ie<b.inputChannels.length;ie++){let xe=on.channels[ie].name,ge=b.channelByteOffsets[xe]*b.columns,be=b.decodeChannels[xe];if(be===void 0)continue;v.value=ne+ge;let we=(b.height-(1+j+ce))*b.outLineWidth;for(let Ye=0;Ye<b.columns;Ye++){let pe=we+(Ye+P)*b.outputChannels+be;b.byteArray[pe]=b.getter(Y,v)}}}}}function Wo(){let b=this,d=b.offset,v={value:0};for(let R=0;R<b.height/b.blockHeight;R++){let C=Ue(b.viewer,d)-on.dataWindow.yMin;b.size=ye(b.viewer,d),b.lines=C+b.blockHeight>b.height?b.height-C:b.blockHeight;let D=b.columns*b.totalBytes,j=b.size<b.lines*D?b.uncompress(b):xt(b);d.value+=b.size;for(let z=0;z<b.lines;z++){let q=C+z,Y=z*D,ce=(b.height-1-q)*b.outLineWidth;for(let ne=0;ne<b.inputChannels.length;ne++){let ie=on.channels[ne].name,xe=b.channelByteOffsets[ie]*b.columns,ge=b.decodeChannels[ie];if(ge!==void 0){v.value=Y+xe;for(let be=0;be<b.columns;be++){let we=ce+be*b.outputChannels+ge;b.byteArray[we]=b.getter(j,v)}}}}}}function zi(){let b=this,d=b.chunkOffsets,v={value:0};for(let R=0;R<d.length;R++){let C={value:d[R]};C.value+=4;let D=Ue(b.viewer,C)-on.dataWindow.yMin;b.size=ye(b.viewer,C),b.lines=D+b.blockHeight>b.height?b.height-D:b.blockHeight;let P=b.columns*b.totalBytes,j=b.size<b.lines*P,z=b.offset;b.offset=C;let q=j?b.uncompress(b):xt(b);b.offset=z;for(let Y=0;Y<b.lines;Y++){let ce=D+Y,ne=Y*P,ie=(b.height-1-ce)*b.outLineWidth;for(let xe=0;xe<b.inputChannels.length;xe++){let ge=on.channels[xe].name,be=b.channelByteOffsets[ge]*b.columns,we=b.decodeChannels[ge];if(we!==void 0){v.value=ne+be;for(let Ye=0;Ye<b.columns;Ye++){let pe=ie+Ye*b.outputChannels+we;b.byteArray[pe]=b.getter(q,v)}}}}}}function cr(b,d,v,R){if(v===0)return null;let C=b.slice(d,d+v);switch(R){case"NO_COMPRESSION":return new DataView(C.buffer,C.byteOffset,C.byteLength);case"RLE_COMPRESSION":{let D=new Uint8Array(Et(C.buffer.slice(C.byteOffset,C.byteOffset+C.byteLength))),P=new Uint8Array(D.length);return it(D),ft(D,P),new DataView(P.buffer)}case"ZIPS_COMPRESSION":{let D=oa(C),P=new Uint8Array(D.length);return it(D),ft(D,P),new DataView(P.buffer)}default:throw new Error("THREE.EXRLoader: "+R+" is unsupported for deep data")}}function jo(){let b=this,d=b.chunkOffsets,v=b.width,R=b.height,C=b.deepChannels,D=on.compression,P=b.multiPart,j=b.decodeChannels,z=b.outputChannels,q=b.byteArray instanceof Uint16Array,Y=-1;for(let ce=0;ce<C.length;ce++)if(C[ce].name==="A"){Y=ce;break}for(let ce=0;ce<d.length;ce++){let ne={value:d[ce]};P&&(ne.value+=4);let ie=Ue(b.viewer,ne)-on.dataWindow.yMin,xe=ze(b.viewer,ne),ge=ze(b.viewer,ne);ze(b.viewer,ne);let be=cr(b.array,ne.value,xe,D);if(ne.value+=xe,be===null)continue;let we=new Uint32Array(v);for(let Oe=0;Oe<v;Oe++)we[Oe]=be.getUint32(Oe*4,!0);let Ye=we[v-1];if(Ye===0){ne.value+=ge;continue}let pe=cr(b.array,ne.value,ge,D),Ze=[],_e=0;for(let Oe=0;Oe<C.length;Oe++)Ze.push(_e),_e+=Ye*C[Oe].bytesPerSample;let Te=(R-1-ie)*b.outLineWidth;for(let Oe=0;Oe<v;Oe++){let pt=Oe===0?0:we[Oe-1],Ne=we[Oe]-pt;if(Ne===0)continue;let qe=new Float32Array(z),At=0;for(let bt=0;bt<Ne;bt++){let fn=pt+bt,Vi=1-At;if(Vi<=0)break;let va=1;if(Y>=0){let _i=C[Y].bytesPerSample,Ds=Ze[Y]+fn*_i;va=_i===2?te(pe.getUint16(Ds,!0)):pe.getFloat32(Ds,!0)}for(let _i=0;_i<C.length;_i++){let Ds=C[_i],Yo=j[Ds.name];if(Yo===void 0)continue;let Jo=Ds.bytesPerSample,Zo=Ze[_i]+fn*Jo,_a=Jo===2?te(pe.getUint16(Zo,!0)):pe.getFloat32(Zo,!0);qe[Yo]+=_a*Vi}At+=va*Vi}j.A!==void 0&&(qe[j.A]=At);let rt=Te+Oe*z;for(let bt=0;bt<z;bt++)b.byteArray[rt+bt]=q?pi.toHalfFloat(qe[bt]):qe[bt]}}}function xa(b,d,v){let R={},C=!1;for(;;){let D=Ee(d,v);if(D==="")break;C=!0;let P=Ee(d,v),j=ye(b,v),z=yh(b,d,v,P,j);z===void 0?console.warn(`THREE.EXRLoader: Skipped unknown header attribute type '${P}'.`):R[D]=z}return C?R:null}function hr(b,d,v){if(b.getUint32(0,!0)!=20000630)throw new Error("THREE.EXRLoader: Provided file doesn't appear to be in OpenEXR format.");let R=b.getUint8(4),C=b.getUint8(5),D={singleTile:!!(C&2),longName:!!(C&4),deepFormat:!!(C&8),multiPart:!!(C&16)};v.value=8;let P=[];if(D.multiPart){for(;;){let j=xa(b,d,v);if(j===null)break;j.version=R,j.spec=D,P.push(j)}if(P.length===0)throw new Error("THREE.EXRLoader: No valid part headers found.")}else{let j=xa(b,d,v);j.version=R,j.spec=D,P.push(j)}return P}function qo(b,d,v,R,C,D){let P={size:0,viewer:d,array:v,offset:R,width:b.dataWindow.xMax-b.dataWindow.xMin+1,height:b.dataWindow.yMax-b.dataWindow.yMin+1,inputChannels:b.channels,channelByteOffsets:{},shouldExpand:!1,yCbCr:!1,totalBytes:null,columns:null,lines:null,type:null,uncompress:null,getter:null,format:null,colorSpace:zt};switch(b.compression){case"NO_COMPRESSION":P.blockHeight=1,P.uncompress=xt;break;case"RLE_COMPRESSION":P.blockHeight=1,P.uncompress=F;break;case"ZIPS_COMPRESSION":P.blockHeight=1,P.uncompress=w;break;case"ZIP_COMPRESSION":P.blockHeight=16,P.uncompress=w;break;case"PIZ_COMPRESSION":P.blockHeight=32,P.uncompress=K;break;case"PXR24_COMPRESSION":P.blockHeight=16,P.uncompress=ee;break;case"B44_COMPRESSION":case"B44A_COMPRESSION":P.blockHeight=32,P.uncompress=le;break;case"DWAA_COMPRESSION":P.blockHeight=32,P.uncompress=Se;break;case"DWAB_COMPRESSION":P.blockHeight=256,P.uncompress=Se;break;default:throw new Error("THREE.EXRLoader: "+b.compression+" is unsupported")}let j={};for(let ne of b.channels)switch(ne.name){case"BY":case"RY":case"Y":case"R":case"G":case"B":case"A":j[ne.name]=!0,P.type=ne.pixelType}let z=!1,q=!1;if(j.Y&&j.RY&&j.BY)P.outputChannels=4,P.yCbCr=!0;else if(j.R&&j.G&&j.B)P.outputChannels=4;else if(j.Y)P.outputChannels=1;else throw new Error("THREE.EXRLoader: file contains unsupported data channels.");switch(P.outputChannels){case 4:D==jt?(z=!j.A,P.format=jt,P.colorSpace=zt,P.outputChannels=4,P.decodeChannels={R:0,G:1,B:2,A:3}):D==Vn?(P.format=Vn,P.colorSpace=zt,P.outputChannels=2,P.decodeChannels={R:0,G:1}):D==ls?(P.format=ls,P.colorSpace=zt,P.outputChannels=1,P.decodeChannels={R:0}):q=!0;break;case 1:D==jt?(z=!0,P.format=jt,P.colorSpace=zt,P.outputChannels=4,P.shouldExpand=!0,P.decodeChannels={Y:0}):D==Vn?(P.format=Vn,P.colorSpace=zt,P.outputChannels=2,P.shouldExpand=!0,P.decodeChannels={Y:0}):D==ls?(P.format=ls,P.colorSpace=zt,P.outputChannels=1,P.decodeChannels={Y:0}):q=!0;break;default:q=!0}if(q)throw new Error("THREE.EXRLoader: invalid output format for specified file.");if(P.yCbCr&&(P.format=jt,P.outputChannels=4,P.decodeChannels={Y:0,RY:1,BY:2},z=!0),P.type==1)switch(C){case xn:P.getter=Pe;break;case vn:P.getter=ue;break}else if(P.type==2)switch(C){case xn:P.getter=je;break;case vn:P.getter=V}else throw new Error("THREE.EXRLoader: unsupported pixelType "+P.type+" for "+b.compression+".");P.columns=P.width;let Y=P.width*P.height*P.outputChannels;switch(C){case xn:P.byteArray=new Float32Array(Y),z&&P.byteArray.fill(1,0,Y);break;case vn:P.byteArray=new Uint16Array(Y),z&&P.byteArray.fill(15360,0,Y);break;default:console.error("THREE.EXRLoader: unsupported type: ",C);break}let ce=0;for(let ne of b.channels)P.decodeChannels[ne.name]!==void 0&&(P.channelByteOffsets[ne.name]=ce),ce+=ne.pixelType*2;if(P.totalBytes=ce,P.outLineWidth=P.width*P.outputChannels,b.spec.deepFormat){P.deepChannels=[];let ne=0;for(let ie of b.channels){let xe=ie.pixelType===0?4:ie.pixelType*2;P.deepChannels.push({name:ie.name,pixelType:ie.pixelType,bytesPerSample:xe}),ne+=xe}P.deepBytesPerSample=ne,P.chunkOffsets=b._chunkOffsets,P.multiPart=b.spec.multiPart,P.decode=jo.bind(P)}else if(b.spec.singleTile){P.blockHeight=b.tiles.ySize,P.blockWidth=b.tiles.xSize;let ne=ba(b.tiles,P.width,P.height),ie=Vo(ne,P.width,b.tiles.xSize,b.tiles.roundingMode),xe=Vo(ne,P.height,b.tiles.ySize,b.tiles.roundingMode);P.tileCount=ie[0]*xe[0];for(let ge=0;ge<ne;ge++)for(let be=0;be<xe[ge];be++)for(let we=0;we<ie[ge];we++)ze(d,R);P.decode=Go.bind(P)}else if(b.spec.multiPart)P.blockWidth=P.width,P.chunkOffsets=b._chunkOffsets,P.decode=zi.bind(P);else{P.blockWidth=P.width;let ne=Math.ceil(P.height/P.blockHeight);for(let ie=0;ie<ne;ie++)ze(d,R);P.decode=Wo.bind(P)}return P}let Hi={value:0},Ls=new DataView(e),Xo=new Uint8Array(e),ur=hr(Ls,e,Hi),Ko=Math.max(0,Math.min(this.part,ur.length-1)),on=ur[Ko];if(on.spec.multiPart||on.spec.deepFormat)for(let b=0;b<ur.length;b++){let d=ur[b].chunkCount;if(b===Ko){on._chunkOffsets=[];for(let v=0;v<d;v++)on._chunkOffsets.push(ze(Ls,Hi))}else for(let v=0;v<d;v++)ze(Ls,Hi)}let Bn=qo(on,Ls,Xo,Hi,this.type,this.outputFormat);if(Bn.decode(),Bn.shouldExpand){let b=Bn.byteArray;if(this.outputFormat==jt)for(let d=0;d<b.length;d+=4)b[d+2]=b[d+1]=b[d];else if(this.outputFormat==Vn)for(let d=0;d<b.length;d+=2)b[d+1]=b[d]}if(Bn.yCbCr){let b=Bn.byteArray,d=Bn.width*Bn.height;if(this.type===vn)for(let v=0;v<d;v++){let R=v*4,C=te(b[R]),D=te(b[R+1]),P=te(b[R+2]),j=(1+D)*C,z=(1+P)*C,q=(C-j*.2126-z*.0722)/.7152;b[R]=pi.toHalfFloat(Math.max(0,j)),b[R+1]=pi.toHalfFloat(Math.max(0,q)),b[R+2]=pi.toHalfFloat(Math.max(0,z))}else for(let v=0;v<d;v++){let R=v*4,C=b[R],D=b[R+1],P=b[R+2],j=(1+D)*C,z=(1+P)*C;b[R]=Math.max(0,j),b[R+1]=Math.max(0,(C-j*.2126-z*.0722)/.7152),b[R+2]=Math.max(0,z)}}return{header:on,width:Bn.width,height:Bn.height,data:Bn.byteArray,format:Bn.format,colorSpace:Bn.colorSpace,type:this.type,minFilter:Ct,magFilter:Ct,generateMipmaps:!1,flipY:!1}}setDataType(e){return this.type=e,this}setOutputFormat(e){return this.outputFormat=e,this}setPart(e){return this.part=e,this}};var id=new WeakMap,Cy=new eo,eh=class extends mn{constructor(e){super(e),this.libraryPath="",this.libraryPending=null,this.libraryBinary=null,this.libraryConfig={},this.url="",this.workerLimit=4,this.workerPool=[],this.workerNextTaskID=1,this.workerSourceURL="",this.workerConfig={},this.subdivisionLevel=3,this.materials=[],this.warnings=[]}setLibraryPath(e){return this.libraryPath=e,this}setWorkerLimit(e){return this.workerLimit=e,this}setSubdivisionLevel(e){return this.subdivisionLevel=e,this}load(e,t,n,s){let r=new $n(this.manager);r.setPath(this.path),r.setResponseType("arraybuffer"),r.setRequestHeader(this.requestHeader),this.url=e,r.load(e,a=>{if(id.has(a))return id.get(a).promise.then(t).catch(s);this.decodeObjects(a,e).then(o=>{o.userData.warnings=this.warnings,t(o)}).catch(o=>s(o))},n,s)}debug(){console.log("Task load: ",this.workerPool.map(e=>e._taskLoad))}decodeObjects(e,t){let n,s,r=e.byteLength,a=this._getWorker(r).then(o=>(n=o,s=this.workerNextTaskID++,new Promise((l,c)=>{n._callbacks[s]={resolve:l,reject:c},n.postMessage({type:"decode",id:s,buffer:e,subdivisionLevel:this.subdivisionLevel},[e])}))).then(o=>this._createGeometry(o.data)).catch(o=>{throw o});return a.catch(()=>!0).then(()=>{n&&s&&this._releaseTask(n,s)}),id.set(e,{url:t,promise:a}),a}parse(e,t,n){this.parseAsync(e).then(t).catch(n)}parseAsync(e){return this.decodeObjects(e,"").then(t=>(t.userData.warnings=this.warnings,t))}_compareMaterials(e){let t={};t.name=e.name,t.color={},t.color.r=e.color.r,t.color.g=e.color.g,t.color.b=e.color.b,t.type=e.type,t.vertexColors=e.vertexColors;let n=JSON.stringify(t);for(let s=0;s<this.materials.length;s++){let r=this.materials[s],a={};if(a.name=r.name,a.color={},a.color.r=r.color.r,a.color.g=r.color.g,a.color.b=r.color.b,a.type=r.type,a.vertexColors=r.vertexColors,JSON.stringify(a)===n)return r}return this.materials.push(e),e}_createMaterial(e,t){if(e===void 0)return new En({color:new Ie(1,1,1),metalness:.8,name:mn.DEFAULT_MATERIAL_NAME,side:bn});let n=new Tn({color:new Ie(e.diffuseColor.r/255,e.diffuseColor.g/255,e.diffuseColor.b/255),emissive:new Ie(e.emissionColor.r/255,e.emissionColor.g/255,e.emissionColor.b/255),flatShading:e.disableLighting,ior:e.indexOfRefraction,name:e.name,reflectivity:e.reflectivity,opacity:1-e.transparency,side:bn,specularColor:new Ie(e.specularColor.r/255,e.specularColor.g/255,e.specularColor.b/255),transparent:e.transparency>0});if(n.userData.id=e.id,e.pbrSupported){let r=e.pbr;n.anisotropy=r.anisotropic,n.anisotropyRotation=r.anisotropicRotation,n.color=new Ie(r.baseColor.r,r.baseColor.g,r.baseColor.b),n.clearcoat=r.clearcoat,n.clearcoatRoughness=r.clearcoatRoughness,n.metalness=r.metallic,n.roughness=r.roughness,n.sheen=r.sheen,n.specularIntensity=r.specular,n.thickness=r.subsurface,n.opacity=r.opacity,n.transparent=r.opacity<1}let s=new qs;for(let r=0;r<e.textures.length;r++){let a=e.textures[r];if(a.image!==null){let o=s.load(a.image);switch(a.type){case"Bump":n.bumpMap=o;break;case"Diffuse":n.map=o;break;case"Emap":n.envMap=o;break;case"Opacity":n.transmissionMap=o;break;case"Transparency":n.alphaMap=o,n.transparent=!0;break;case"PBR_Alpha":n.alphaMap=o,n.transparent=!0;break;case"PBR_AmbientOcclusion":n.aoMap=o;break;case"PBR_Anisotropic":n.anisotropyMap=o;break;case"PBR_BaseColor":n.map=o;break;case"PBR_Clearcoat":n.clearcoatMap=o;break;case"PBR_ClearcoatBump":n.clearcoatNormalMap=o;break;case"PBR_ClearcoatRoughness":n.clearcoatRoughnessMap=o;break;case"PBR_Displacement":n.displacementMap=o;break;case"PBR_Emission":n.emissiveMap=o;break;case"PBR_Metallic":n.metalnessMap=o;break;case"PBR_Roughness":n.roughnessMap=o;break;case"PBR_Sheen":n.sheenColorMap=o;break;case"PBR_Specular":n.specularColorMap=o;break;case"PBR_Subsurface":n.thicknessMap=o;break;default:this.warnings.push({message:`THREE.3DMLoader: No conversion exists for 3dm ${a.type}.`,type:"no conversion"});break}o.wrapS=a.wrapU===0?di:Zt,o.wrapT=a.wrapV===0?di:Zt,a.repeat&&o.repeat.set(a.repeat[0],a.repeat[1])}}return t&&new Qc().load(t.image,function(r){r.mapping=Kr,n.envMap=r}),n}_createGeometry(e){let t=new yt,n=[],s=[],r=[];t.userData.layers=e.layers,t.userData.views=e.views,t.userData.namedViews=e.namedViews,t.userData.groups=e.groups,t.userData.strings=e.strings,t.userData.settings=e.settings,t.userData.settings.renderSettings=e.renderSettings,t.userData.objectType="File3dm",t.name=this.url;let a=e.objects,o=e.materials;for(let l=0;l<a.length;l++){let c=a[l],u=c.attributes;switch(c.objectType){case"InstanceDefinition":s.push(c);break;case"InstanceReference":r.push(c);break;default:let f=null;switch(u.materialSource.name){case"ObjectMaterialSource_MaterialFromLayer":u.layerIndex>=0&&(f=e.layers[u.layerIndex].renderMaterialIndex);break;case"ObjectMaterialSource_MaterialFromObject":u.materialIndex>=0&&(f=u.materialIndex);break}let h=null;if(f>=0){let y=o[f];h=this._createMaterial(y,e.renderEnvironment)}let p=this._createObject(c,h);if(p===void 0)continue;let x=e.layers[u.layerIndex];p.visible=x?e.layers[u.layerIndex].visible:!0,u.isInstanceDefinitionObject?n.push(p):t.add(p);break}}for(let l=0;l<s.length;l++){let c=s[l];a=[];for(let u=0;u<c.attributes.objectIds.length;u++){let f=c.attributes.objectIds[u];for(let h=0;h<n.length;h++){let p=n[h].userData.attributes.id;f===p&&a.push(n[h])}}for(let u=0;u<r.length;u++){let f=r[u];if(f.geometry.parentIdefId===c.attributes.id){let h=new yt,p=f.geometry.xform.array,x=new Qe;x.set(...p),h.applyMatrix4(x);for(let y=0;y<a.length;y++)h.add(a[y].clone(!0));t.add(h)}}}return t.name="",t}_geometryFromData(e){if(e&&e.format==="buffers"){let t=new Ht;return e.position&&e.position.length&&t.setAttribute("position",new Pt(e.position,3)),e.normal&&e.normal.length&&t.setAttribute("normal",new Pt(e.normal,3)),e.uv&&e.uv.length&&t.setAttribute("uv",new Pt(e.uv,2)),e.color&&e.color.length&&t.setAttribute("color",new Pt(e.color,3)),e.index&&e.index.length&&t.setIndex(new Pt(e.index,1)),t}return Cy.parse(e)}_createObject(e,t){let n=e.attributes,s,r,a,o;switch(e.objectType){case"Point":case"PointSet":s=this._geometryFromData(e.geometry),s.hasAttribute("color")?r=new es({vertexColors:!0,sizeAttenuation:!1,size:2}):(a=n.drawColor,o=new Ie(a.r/255,a.g/255,a.b/255),r=new es({color:o,sizeAttenuation:!1,size:2})),r=this._compareMaterials(r);let l=new Ws(s,r);return l.userData.attributes=n,l.userData.objectType=e.objectType,n.name&&(l.name=n.name),l;case"Mesh":case"Extrusion":case"SubD":case"Brep":if(e.geometry===null)return;s=this._geometryFromData(e.geometry),t===null&&(t=this._createMaterial()),s.hasAttribute("color")&&(t.vertexColors=!0),t=this._compareMaterials(t);let c=new vt(s,t);return c.castShadow=n.castsShadows,c.receiveShadow=n.receivesShadows,c.userData.attributes=n,c.userData.objectType=e.objectType,n.name&&(c.name=n.name),c;case"Curve":s=this._geometryFromData(e.geometry),a=n.drawColor,o=new Ie(a.r/255,a.g/255,a.b/255),r=new Ri({color:o}),r=this._compareMaterials(r);let u=new Qi(s,r);return u.userData.attributes=n,u.userData.objectType=e.objectType,n.name&&(u.name=n.name),u;case"TextDot":s=e.geometry;let f=document.createElement("canvas").getContext("2d"),h=`${s.fontHeight}px ${s.fontFace}`;f.font=h;let p=f.measureText(s.text).width+10,x=s.fontHeight+10,y=window.devicePixelRatio;f.canvas.width=p*y,f.canvas.height=x*y,f.canvas.style.width=p+"px",f.canvas.style.height=x+"px",f.setTransform(y,0,0,y,0,0),f.font=h,f.textBaseline="middle",f.textAlign="center",o=n.drawColor,f.fillStyle=`rgba(${o.r},${o.g},${o.b},${o.a})`,f.fillRect(0,0,p,x),f.fillStyle="white",f.fillText(s.text,p/2,x/2);let g=new Wa(f.canvas);g.minFilter=Ct,g.generateMipmaps=!1,g.wrapS=Zt,g.wrapT=Zt,r=new zr({map:g,depthTest:!1});let m=new ka(r);return m.position.set(s.point[0],s.point[1],s.point[2]),m.scale.set(p/10,x/10,1),m.userData.attributes=n,m.userData.objectType=e.objectType,n.name&&(m.name=n.name),m;case"Light":s=e.geometry;let M;switch(s.lightStyle.name){case"LightStyle_WorldPoint":M=new as,M.castShadow=n.castsShadows,M.position.set(s.location[0],s.location[1],s.location[2]),M.shadow.normalBias=.1;break;case"LightStyle_WorldSpot":M=new Xs,M.castShadow=n.castsShadows,M.position.set(s.location[0],s.location[1],s.location[2]),M.target.position.set(s.direction[0],s.direction[1],s.direction[2]),M.angle=s.spotAngleRadians,M.shadow.normalBias=.1;break;case"LightStyle_WorldRectangular":M=new Qa;let _=Math.abs(s.width[2]),S=Math.abs(s.length[0]);M.position.set(s.location[0]-S/2,s.location[1],s.location[2]-_/2),M.height=S,M.width=_,M.lookAt(s.direction[0],s.direction[1],s.direction[2]);break;case"LightStyle_WorldDirectional":M=new Pi,M.castShadow=n.castsShadows,M.position.set(s.location[0],s.location[1],s.location[2]),M.target.position.set(s.direction[0],s.direction[1],s.direction[2]),M.shadow.normalBias=.1;break;case"LightStyle_WorldLinear":break;default:break}return M&&(M.intensity=s.intensity,a=s.diffuse,o=new Ie(a.r/255,a.g/255,a.b/255),M.color=o,M.userData.attributes=n,M.userData.objectType=e.objectType),M}}_initLibrary(){if(!this.libraryPending){let e=new $n(this.manager);e.setPath(this.libraryPath);let t=new Promise((r,a)=>{e.load("rhino3dm.js",r,void 0,a)}),n=new $n(this.manager);n.setPath(this.libraryPath),n.setResponseType("arraybuffer");let s=new Promise((r,a)=>{n.load("rhino3dm.wasm",r,void 0,a)});this.libraryPending=Promise.all([t,s]).then(([r,a])=>{this.libraryConfig.wasmBinary=a;let o=Py.toString(),l=["/* rhino3dm.js */",r,"/* worker */",o.substring(o.indexOf("{")+1,o.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([l]))})}return this.libraryPending}_getWorker(e){return this._initLibrary().then(()=>{if(this.workerPool.length<this.workerLimit){let n=new Worker(this.workerSourceURL);n._callbacks={},n._taskCosts={},n._taskLoad=0,n.postMessage({type:"init",libraryConfig:this.libraryConfig}),n.onmessage=s=>{let r=s.data;switch(r.type){case"warning":this.warnings.push(r.data),console.warn(r.data);break;case"decode":n._callbacks[r.id].resolve(r);break;case"error":n._callbacks[r.id].reject(r);break;default:console.error('THREE.Rhino3dmLoader: Unexpected message, "'+r.type+'"')}},this.workerPool.push(n)}else this.workerPool.sort(function(n,s){return n._taskLoad>s._taskLoad?-1:1});let t=this.workerPool[this.workerPool.length-1];return t._taskLoad+=e,t})}_releaseTask(e,t){e._taskLoad-=e._taskCosts[t],delete e._callbacks[t],delete e._taskCosts[t]}dispose(){for(let e=0;e<this.workerPool.length;++e)this.workerPool[e].terminate();this.workerPool.length=0}};function Py(){let i,e,t,n;onmessage=function(h){let p=h.data;switch(p.type){case"init":e=p.libraryConfig;let x=e.wasmBinary,y;i=new Promise(function(M){y={wasmBinary:x,onRuntimeInitialized:M},rhino3dm(y)}).then(()=>{t=y});break;case"decode":n=p.id;let g=p.buffer,m=p.subdivisionLevel;i.then(()=>{try{let M=a(t,g,m);self.postMessage({type:"decode",id:p.id,data:M},r(M))}catch(M){self.postMessage({type:"error",id:p.id,error:{message:M.message,stack:M.stack}})}});break}};function s(h){if(typeof h.toThreejsBuffers=="function"){let p=h.toThreejsBuffers(!1),x={format:"buffers",position:p.position};return p.normal&&(x.normal=p.normal),p.index&&(x.index=p.index),p.uv&&(x.uv=p.uv),p.color&&(x.color=p.color),x}return h.toThreejsJSON()}function r(h){let p=new Set;if(h&&h.objects)for(let x of h.objects){let y=x.geometry;if(y&&y.format==="buffers")for(let g of["position","normal","uv","color","index"])y[g]&&y[g].buffer&&p.add(y[g].buffer)}return Array.from(p)}function a(h,p,x){let y=new Uint8Array(p),g=h.File3dm.fromByteArray(y),m=[],M=[],_=[],S=[],A=[],T=[],L=[],E=g.objects(),I=E.count;for(let N=0;N<I;N++){let k=E.get(N),$=c(k,g,x);k.delete(),$&&m.push($)}for(let N=0;N<g.instanceDefinitions().count;N++){let k=g.instanceDefinitions().get(N),$=u(k);$.objectIds=k.getObjectIds(),m.push({geometry:null,attributes:$,objectType:"InstanceDefinition"})}let U=[h.TextureType.Diffuse,h.TextureType.Bump,h.TextureType.Transparency,h.TextureType.Opacity,h.TextureType.Emap],O=[h.TextureType.PBR_BaseColor,h.TextureType.PBR_Subsurface,h.TextureType.PBR_SubsurfaceScattering,h.TextureType.PBR_SubsurfaceScatteringRadius,h.TextureType.PBR_Metallic,h.TextureType.PBR_Specular,h.TextureType.PBR_SpecularTint,h.TextureType.PBR_Roughness,h.TextureType.PBR_Anisotropic,h.TextureType.PBR_Anisotropic_Rotation,h.TextureType.PBR_Sheen,h.TextureType.PBR_SheenTint,h.TextureType.PBR_Clearcoat,h.TextureType.PBR_ClearcoatBump,h.TextureType.PBR_ClearcoatRoughness,h.TextureType.PBR_OpacityIor,h.TextureType.PBR_OpacityRoughness,h.TextureType.PBR_Emission,h.TextureType.PBR_AmbientOcclusion,h.TextureType.PBR_Displacement];for(let N=0;N<g.materials().count;N++){let k=g.materials().get(N),$=u(k),ae=[];ae.push(...o(k,U,g)),$.pbrSupported=k.physicallyBased().supported,$.pbrSupported&&(ae.push(...o(k,O,g)),$.pbr=u(k.physicallyBased())),$.textures=ae,M.push($),k.delete()}for(let N=0;N<g.layers().count;N++){let k=g.layers().get(N),$=u(k);_.push($),k.delete()}for(let N=0;N<g.views().count;N++){let k=g.views().get(N),$=u(k);S.push($),k.delete()}for(let N=0;N<g.namedViews().count;N++){let k=g.namedViews().get(N),$=u(k);A.push($),k.delete()}for(let N=0;N<g.groups().count;N++){let k=g.groups().get(N),$=u(k);T.push($),k.delete()}let X=u(g.settings()),J=g.strings().count;for(let N=0;N<J;N++)L.push(g.strings().get(N));let H=g.settings().renderSettings().renderEnvironments.reflectionId,Z=g.renderContent(),se=null;for(let N=0;N<Z.count;N++){let k=Z.get(N);switch(k.kind){case"environment":if(k.id!==H)break;let Ve=k.findChild("texture").fileName;for(let Re=0;Re<g.embeddedFiles().count;Re++){let gt=g.embeddedFiles().get(Re).fileName;Ve===gt&&(se={type:"renderEnvironment",image:"data:image/png;base64,"+g.getEmbeddedFileAsBase64(Ve),name:Ve})}break}}let re={ambientLight:g.settings().renderSettings().ambientLight,backgroundColorTop:g.settings().renderSettings().backgroundColorTop,backgroundColorBottom:g.settings().renderSettings().backgroundColorBottom,useHiddenLights:g.settings().renderSettings().useHiddenLights,depthCue:g.settings().renderSettings().depthCue,flatShade:g.settings().renderSettings().flatShade,renderBackFaces:g.settings().renderSettings().renderBackFaces,renderPoints:g.settings().renderSettings().renderPoints,renderCurves:g.settings().renderSettings().renderCurves,renderIsoParams:g.settings().renderSettings().renderIsoParams,renderMeshEdges:g.settings().renderSettings().renderMeshEdges,renderAnnotations:g.settings().renderSettings().renderAnnotations,useViewportSize:g.settings().renderSettings().useViewportSize,scaleBackgroundToFit:g.settings().renderSettings().scaleBackgroundToFit,transparentBackground:g.settings().renderSettings().transparentBackground,imageDpi:g.settings().renderSettings().imageDpi,shadowMapLevel:g.settings().renderSettings().shadowMapLevel,namedView:g.settings().renderSettings().namedView,snapShot:g.settings().renderSettings().snapShot,specificViewport:g.settings().renderSettings().specificViewport,groundPlane:u(g.settings().renderSettings().groundPlane),safeFrame:u(g.settings().renderSettings().safeFrame),dithering:u(g.settings().renderSettings().dithering),skylight:u(g.settings().renderSettings().skylight),linearWorkflow:u(g.settings().renderSettings().linearWorkflow),renderChannels:u(g.settings().renderSettings().renderChannels),sun:u(g.settings().renderSettings().sun),renderEnvironments:u(g.settings().renderSettings().renderEnvironments),postEffects:u(g.settings().renderSettings().postEffects)};return g.delete(),{objects:m,materials:M,layers:_,views:S,namedViews:A,groups:T,strings:L,settings:X,renderSettings:re,renderEnvironment:se}}function o(h,p,x){let y=[];for(let g=0;g<p.length;g++){let m=h.getTexture(p[g]);if(m){let M=p[g].constructor.name;M=M.substring(12,M.length);let _=l(m,M,x);y.push(_),m.delete()}}return y}function l(h,p,x){let y={type:p},g=x.getEmbeddedFileAsBase64(h.fileName);y.wrapU=h.wrapU,y.wrapV=h.wrapV,y.wrapW=h.wrapW;let m=h.uvwTransform.toFloatArray(!0);return y.repeat=[m[0],m[5]],g?y.image="data:image/png;base64,"+g:(self.postMessage({type:"warning",id:n,data:{message:`THREE.3DMLoader: Image for ${p} texture not embedded in file.`,type:"missing resource"}}),y.image=null),y}function c(h,p,x){let y=h.geometry(),g=h.attributes(),m=y.objectType,M,_,S,A,T;switch(m){case t.ObjectType.Curve:let L=f(y,100);S={},_={},A={},S.itemSize=3,S.type="Float32Array",S.array=[];for(let X=0;X<L.length;X++)S.array.push(L[X][0]),S.array.push(L[X][1]),S.array.push(L[X][2]);_.position=S,A.attributes=_,M={data:A};break;case t.ObjectType.Point:let E=y.location;S={};let I={};_={},A={},S.itemSize=3,S.type="Float32Array",S.array=[E[0],E[1],E[2]];let U=g.drawColor(p);I.itemSize=3,I.type="Float32Array",I.array=[U.r/255,U.g/255,U.b/255],_.position=S,_.color=I,A.attributes=_,M={data:A};break;case t.ObjectType.PointSet:case t.ObjectType.Mesh:M=s(y);break;case t.ObjectType.Brep:let O=y.faces();T=new t.Mesh;for(let X=0;X<O.count;X++){let J=O.get(X),H=J.getMesh(t.MeshType.Any);H&&(T.append(H),H.delete()),J.delete()}T.faces().count>0&&(T.compact(),M=s(T),O.delete()),T.delete();break;case t.ObjectType.Extrusion:T=y.getMesh(t.MeshType.Any),T&&(M=s(T),T.delete());break;case t.ObjectType.TextDot:M=u(y);break;case t.ObjectType.Light:M=u(y),M.lightStyle.name==="LightStyle_WorldLinear"&&self.postMessage({type:"warning",id:n,data:{message:`THREE.3DMLoader: No conversion exists for ${m.constructor.name} ${M.lightStyle.name}`,type:"no conversion",guid:g.id}});break;case t.ObjectType.InstanceReference:M=u(y),M.xform=u(y.xform),M.xform.array=y.xform.toFloatArray(!0);break;case t.ObjectType.SubD:y.subdivide(x),T=t.Mesh.createFromSubDControlNet(y,!1),T&&(M=s(T),T.delete());break;default:self.postMessage({type:"warning",id:n,data:{message:`THREE.3DMLoader: Conversion not implemented for ${m.constructor.name}`,type:"not implemented",guid:g.id}});break}if(M)return _=u(g),_.geometry=u(y),g.groupCount>0&&(_.groupIds=g.getGroupList()),g.userStringCount>0&&(_.userStrings=g.getUserStrings()),y.userStringCount>0&&(_.geometry.userStrings=y.getUserStrings()),g.decals().count>0&&self.postMessage({type:"warning",id:n,data:{message:"THREE.3DMLoader: No conversion exists for the decals associated with this object.",type:"no conversion",guid:g.id}}),_.drawColor=g.drawColor(p),m=m.constructor.name,m=m.substring(11,m.length),{geometry:M,attributes:_,objectType:m};self.postMessage({type:"warning",id:n,data:{message:`THREE.3DMLoader: ${m.constructor.name} has no associated mesh geometry.`,type:"missing mesh",guid:g.id}})}function u(h){let p={};for(let x in h){let y=h[x];typeof y!="function"&&(typeof y=="object"&&y!==null&&y.hasOwnProperty("constructor")?p[x]={name:y.constructor.name,value:y.value}:typeof y=="object"&&y!==null?p[x]=u(y):p[x]=y)}return p}function f(h,p){let x=p,y=[],g=[];if(h instanceof t.LineCurve)return[h.pointAtStart,h.pointAtEnd];if(h instanceof t.PolylineCurve){x=h.pointCount;for(let _=0;_<x;_++)y.push(h.point(_));return y}if(h instanceof t.PolyCurve){let _=h.segmentCount;for(let S=0;S<_;S++){let A=h.segmentCurve(S),T=f(A,x);y=y.concat(T),A.delete()}return y}if(h instanceof t.ArcCurve&&(x=Math.floor(h.angleDegrees/5),x=x<2?2:x),h instanceof t.NurbsCurve&&h.degree===1){let _=h.tryGetPolyline();for(let S=0;S<_.count;S++)y.push(_.get(S));return _.delete(),y}let m=h.domain,M=x-1;for(let _=0;_<x;_++){let S=m[0]+_/M*(m[1]-m[0]);if(S===m[0]||S===m[1]){g.push(S);continue}let A=h.tangentAt(S),T=h.tangentAt(g.slice(-1)[0]),L=A[0]*A[0]+A[1]*A[1]+A[2]*A[2],E=T[0]*T[0]+T[1]*T[1]+T[2]*T[2],I=Math.sqrt(L*E),U;if(I===0)U=Math.PI/2;else{let O=(A.x*T.x+A.y*T.y+A.z*T.z)/I;U=Math.acos(Math.max(-1,Math.min(1,O)))}U<.1||g.push(S)}return y=g.map(_=>h.pointAt(_)),y}}function bm(i,e){let t=new DataView(i),n=e>=50?12:8;function s(p,x){if(p+n>x)return null;let y=t.getUint32(p,!0),g=p+n,m=0;if(!(y&2147483648)){if(n===12&&t.getUint32(p+8,!0)!==0)return null;m=t.getUint32(p+4,!0)}return g+m<=x?{type:y,start:g,end:g+m}:null}function r(p,x,y){for(;x<y;){let g=s(x,y);if(!g||g.type===4294967295)break;if(g.type===p)return g;x=g.end}}let a=r(268435477,32,t.byteLength),o=a&&r(536903988,a.start,a.end);if(!o||o.end-o.start<25)return null;let l=t.getUint8(o.start);if(l<18||l>=32)return null;let c=s(o.start+25,o.end);if(!c||c.type!==1073774592||c.end+16>o.end)return null;let u=new Uint8Array(i,c.end,16),f=Array.from(u,p=>p.toString(16).padStart(2,"0")),h=(...p)=>p.map(x=>f[x]).join("");return[h(3,2,1,0),h(5,4),h(7,6),h(8,9),h(10,11,12,13,14,15)].join("-")}function sd(i){let e=c=>Array.isArray(c)&&c.length===3&&c.every(u=>Number.isFinite(u)&&Math.abs(u)<1e30);if(!i||!e(i.location)||!e(i.direction)||!e(i.up))return!1;let[t,n,s]=i.direction,[r,a,o]=i.up;if(Math.hypot(n*o-s*a,s*r-t*o,t*a-n*r)<1e-10)return!1;let l=i.frustum;return l&&["left","right","top","bottom","near","far"].every(c=>Number.isFinite(l[c]))&&l.right>l.left&&l.top>l.bottom&&l.near>0&&l.far>l.near}var th=class{constructor(){this.size=new ke,this.target=new hn(1,1,{minFilter:kt,magFilter:kt,depthTexture:new Zn(1,1,Dn)}),this.material=new pn({depthTest:!1,depthWrite:!1,uniforms:{normals:{value:this.target.texture},depths:{value:this.target.depthTexture},texel:{value:new ke},radius:{value:1},supersampled:{value:!1},nearFar:{value:new ke},parallel:{value:!1}},vertexShader:`varying vec2 vUv;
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
        }`}),this.scene=new $i,this.quad=new vt(new mi(2,2),this.material),this.quad.frustumCulled=!1,this.scene.add(this.quad),this.camera=new rs}render(e,t,n,s){e.getDrawingBufferSize(this.size);let{x:r,y:a}=this.size,o=e.getPixelRatio(),l=e.capabilities.maxTextureSize,c=o<1.5&&4*r*a<=8388608&&2*Math.max(r,a)<=l?2:1;this.target.setSize(c*r,c*a);let u=this.material.uniforms;u.texel.value.set(1/(c*r),1/(c*a)),u.radius.value=.5*s*o*c,u.supersampled.value=c===2,u.nearFar.value.set(n.near,n.far),u.parallel.value=n.isOrthographicCamera===!0;let f=e.getRenderTarget();e.setRenderTarget(this.target);try{e.render(t,n)}finally{e.setRenderTarget(f)}e.render(this.scene,this.camera)}dispose(){this.target.dispose(),this.quad.geometry.dispose(),this.material.dispose()}};function rd(i,e){if(e===wu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===$r||e===go){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===$r)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function xm(i){let e=new Map,t=new Map,n=i.clone();return vm(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function vm(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)vm(i.children[n],e.children[n],t)}var nh=class extends mn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new dd(t)}),this.register(function(t){return new fd(t)}),this.register(function(t){return new Sd(t)}),this.register(function(t){return new Md(t)}),this.register(function(t){return new wd(t)}),this.register(function(t){return new md(t)}),this.register(function(t){return new gd(t)}),this.register(function(t){return new bd(t)}),this.register(function(t){return new xd(t)}),this.register(function(t){return new ud(t)}),this.register(function(t){return new vd(t)}),this.register(function(t){return new pd(t)}),this.register(function(t){return new yd(t)}),this.register(function(t){return new _d(t)}),this.register(function(t){return new cd(t)}),this.register(function(t){return new ih(t,dt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new ih(t,dt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Ed(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=os.extractUrlBase(e);a=os.resolveURL(c,this.path)}else a=os.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new $n(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===wm){try{a[dt.KHR_BINARY_GLTF]=new Td(e)}catch(f){s&&s(f);return}r=JSON.parse(a[dt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Dd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let f=this.pluginCallbacks[u](c);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[f.name]=f,a[f.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let f=r.extensionsUsed[u],h=r.extensionsRequired||[];switch(f){case dt.KHR_MATERIALS_UNLIT:a[f]=new hd;break;case dt.KHR_DRACO_MESH_COMPRESSION:a[f]=new Ad(r,this.dracoLoader);break;case dt.KHR_TEXTURE_TRANSFORM:a[f]=new Rd;break;case dt.KHR_MESH_QUANTIZATION:a[f]=new Cd;break;default:h.indexOf(f)>=0&&o[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function Iy(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function qt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var dt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},cd=class{constructor(e){this.parser=e,this.name=dt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Ie(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],zt);let f=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Pi(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new as(u),c.distance=f;break;case"spot":c=new Xs(u),c.distance=f,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Ni(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},hd=class{constructor(){this.name=dt.KHR_MATERIALS_UNLIT}getMaterialType(){return On}extendParams(e,t,n){let s=[];e.color=new Ie(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],zt),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Nt))}return Promise.all(s)}},ud=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},dd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Tn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ke(r,r)}return Promise.all(s)}},fd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Tn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},pd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Tn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},md=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SHEEN}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Tn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ie(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],zt)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Nt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},gd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Tn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},bd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_VOLUME}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Tn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ie().setRGB(r[0],r[1],r[2],zt),Promise.all(s)}},xd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IOR}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Tn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},vd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Tn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ie().setRGB(r[0],r[1],r[2],zt),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Nt)),Promise.all(s)}},_d=class{constructor(e){this.parser=e,this.name=dt.EXT_MATERIALS_BUMP}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Tn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},yd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Tn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Sd=class{constructor(e){this.parser=e,this.name=dt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Md=class{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},wd=class{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},ih=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,f=s.byteStride,h=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,f,h,s.mode,s.filter).then(function(p){return p.buffer}):a.ready.then(function(){let p=new ArrayBuffer(u*f);return a.decodeGltfBuffer(new Uint8Array(p),u,f,h,s.mode,s.filter),p})})}else return null}},Ed=class{constructor(e){this.name=dt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==ni.TRIANGLES&&c.mode!==ni.TRIANGLE_STRIP&&c.mode!==ni.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let u=c.pop(),f=u.isGroup?u.children:[u],h=c[0].count,p=[];for(let x of f){let y=new Qe,g=new B,m=new $t,M=new B(1,1,1),_=new Vs(x.geometry,x.material,h);for(let A=0;A<h;A++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,A),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,A),l.SCALE&&M.fromBufferAttribute(l.SCALE,A),_.setMatrixAt(A,y.compose(g,m,M));let S=null;for(let A in l)if(A==="_COLOR_0"){let T=l[A];_.instanceColor=new Ai(T.array,T.itemSize,T.normalized)}else if(A!=="TRANSLATION"&&A!=="ROTATION"&&A!=="SCALE"){if(S===null){let L=_.geometry;S=new Ht,S.name=L.name;for(let E in L.attributes)S.setAttribute(E,L.attributes[E]);for(let E in L.morphAttributes)S.morphAttributes[E]=L.morphAttributes[E];L.index!==null&&S.setIndex(L.index),S.morphTargetsRelative=L.morphTargetsRelative;for(let E of L.groups)S.addGroup(E.start,E.count,E.materialIndex);L.boundingBox!==null&&(S.boundingBox=L.boundingBox.clone()),L.boundingSphere!==null&&(S.boundingSphere=L.boundingSphere.clone()),S.drawRange.start=L.drawRange.start,S.drawRange.count=L.drawRange.count,S.userData=Object.assign({},L.userData),_.geometry=S}let T=l[A];S.setAttribute(A,new Ai(T.array,T.itemSize,T.normalized))}yt.prototype.copy.call(_,x),this.parser.assignFinalMaterial(_),p.push(_)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}},wm="glTF",Mo=12,_m={JSON:1313821514,BIN:5130562},Td=class{constructor(e){this.name=dt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Mo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==wm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Mo,r=new DataView(e,Mo),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===_m.JSON){let c=new Uint8Array(e,Mo+a,o);this.content=n.decode(c)}else if(l===_m.BIN){let c=Mo+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Ad=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=dt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let u in a){let f=Id[u]||u.toLowerCase();o[f]=a[u]}for(let u in e.attributes){let f=Id[u]||u.toLowerCase();if(a[u]!==void 0){let h=n.accessors[e.attributes[u]],p=la[h.componentType];c[f]=p.name,l[f]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(f,h){s.decodeDracoFile(u,function(p){for(let x in p.attributes){let y=p.attributes[x],g=l[x];g!==void 0&&(y.normalized=g)}f(p)},o,c,zt,h)})})}},Rd=class{constructor(){this.name=dt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Cd=class{constructor(){this.name=dt.KHR_MESH_QUANTIZATION}},sh=class extends Ci{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=s-t,f=(n-t)/u,h=f*f,p=h*f,x=e*c,y=x-c,g=-2*p+3*h,m=p-h,M=1-g,_=m-h+f;for(let S=0;S!==o;S++){let A=a[y+S+o],T=a[y+S+l]*u,L=a[x+S+o],E=a[x+S]*u;r[S]=M*A+_*T+g*L+m*E}return r}},Ly=new $t,Pd=class extends sh{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Ly.fromArray(r).normalize().toArray(r),r}},ni={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},la={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ym={9728:kt,9729:Ct,9984:ac,9985:Yr,9986:Zs,9987:ei},Sm={33071:Zt,33648:Dr,10497:di},ad={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Id={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},As={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Dy={CUBICSPLINE:void 0,LINEAR:zs,STEP:ks},od={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Fy(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new En({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ii})),i.DefaultMaterial}function tr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ni(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Ny(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let f=e[c];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(s=!0),f.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){let f=e[c];if(n){let h=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):i.attributes.position;a.push(h)}if(s){let h=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):i.attributes.normal;o.push(h)}if(r){let h=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):i.attributes.color;l.push(h)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let u=c[0],f=c[1],h=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=f),r&&(i.morphAttributes.color=h),i.morphTargetsRelative=!0,i})}function Uy(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function By(i){let e,t=i.extensions&&i.extensions[dt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ld(t.attributes):e=i.indices+":"+ld(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+ld(i.targets[n]);return e}function ld(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Ld(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Oy(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var ky=new Qe,Dd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Iy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new qs(this.options.manager):this.textureLoader=new to(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new $n(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return tr(r,o,s),Ni(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,u]of a.children.entries())r(u,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[dt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(os.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=ad[s.type],o=la[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new Pt(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=ad[s.type],c=la[s.componentType],u=c.BYTES_PER_ELEMENT,f=u*l,h=s.byteOffset||0,p=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,x=s.normalized===!0,y,g;if(p&&p!==f){let m=Math.floor(h/p),M="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,_=t.cache.get(M);_||(y=new c(o,m*p,s.count*p/u),_=new _s(y,p/u),t.cache.add(M,_)),g=new Ei(_,l,h%p/u,x)}else o===null?y=new c(s.count*l):y=new c(o,h,s.count*l),g=new Pt(y,l,x);if(s.sparse!==void 0){let m=ad.SCALAR,M=la[s.sparse.indices.componentType],_=s.sparse.indices.byteOffset||0,S=s.sparse.values.byteOffset||0,A=new M(a[1],_,s.sparse.count*m),T=new c(a[2],S,s.sparse.count*l);o!==null&&(g=new Pt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let L=0,E=A.length;L<E;L++){let I=A[L];if(g.setX(I,T[L*l]),l>=2&&g.setY(I,T[L*l+1]),l>=3&&g.setZ(I,T[L*l+2]),l>=4&&g.setW(I,T[L*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=x}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let h=(r.samplers||{})[a.sampler]||{};return u.magFilter=ym[h.magFilter]||Ct,u.minFilter=ym[h.minFilter]||ei,u.wrapS=Sm[h.wrapS]||di,u.wrapT=Sm[h.wrapT]||di,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==kt&&u.minFilter!==Ct,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(f){c=!0;let h=new Blob([f],{type:a.mimeType});return l=o.createObjectURL(h),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(f){return new Promise(function(h,p){let x=h;t.isImageBitmapLoader===!0&&(x=function(y){let g=new Qt(y);g.needsUpdate=!0,h(g)}),t.load(os.resolveURL(f,r.path),x,void 0,p)})}).then(function(f){return c===!0&&o.revokeObjectURL(l),Ni(f,a),f.userData.mimeType=a.mimeType||Oy(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[dt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[dt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[dt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new es,en.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Ri,en.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return En}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[dt.KHR_MATERIALS_UNLIT]){let f=s[dt.KHR_MATERIALS_UNLIT];a=f.getMaterialType(),c.push(f.extendParams(o,r,t))}else{let f=r.pbrMetallicRoughness||{};if(o.color=new Ie(1,1,1),o.opacity=1,Array.isArray(f.baseColorFactor)){let h=f.baseColorFactor;o.color.setRGB(h[0],h[1],h[2],zt),o.opacity=h[3]}f.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",f.baseColorTexture,Nt)),o.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,o.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",f.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",f.metallicRoughnessTexture))),a=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=bn);let u=r.alphaMode||od.OPAQUE;if(u===od.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===od.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==On&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new ke(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;o.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&a!==On&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==On){let f=r.emissiveFactor;o.emissive=new Ie().setRGB(f[0],f[1],f[2],zt)}return r.emissiveTexture!==void 0&&a!==On&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Nt)),Promise.all(c).then(function(){let f=new a(o);return r.name&&(f.name=r.name),Ni(f,r),t.associations.set(f,{materials:e}),r.extensions&&tr(s,f,r),f})}createUniqueName(e){let t=Ft.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[dt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Mm(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],u=By(c),f=s[u];if(f)a.push(f.promise);else{let h;c.extensions&&c.extensions[dt.KHR_DRACO_MESH_COMPRESSION]?h=r(c):h=Mm(new Ht,c,t),c.mode===ni.TRIANGLE_STRIP?h=h.then(p=>rd(p,go)):c.mode===ni.TRIANGLE_FAN&&(h=h.then(p=>rd(p,$r))),s[u]={primitive:c,promise:h},a.push(h)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let u=a[l].material===void 0?Fy(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],f=[];for(let p=0,x=u.length;p<x;p++){let y=u[p],g=a[p],m,M=c[p];if(g.mode===ni.TRIANGLES||g.mode===ni.TRIANGLE_STRIP||g.mode===ni.TRIANGLE_FAN||g.mode===void 0){let _=r.isSkinnedMesh===!0,S=y.hasAttribute("skinIndex")&&y.hasAttribute("skinWeight");_&&S===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=_&&S?new za(y,M):new vt(y,M),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===ni.LINES)m=new Gs(y,M);else if(g.mode===ni.LINE_STRIP)m=new Qi(y,M);else if(g.mode===ni.LINE_LOOP)m=new Va(y,M);else if(g.mode===ni.POINTS)m=new Ws(y,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&Uy(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Ni(m,r),g.extensions&&tr(s,m,g),t.assignFinalMaterial(m),f.push(m)}for(let p=0,x=f.length;p<x;p++)t.associations.set(f[p],{meshes:e,primitives:p});if(f.length===1)return r.extensions&&tr(s,f[0],r),f[0];let h=new Xn;r.extensions&&tr(s,h,r),t.associations.set(h,{meshes:e});for(let p=0,x=f.length;p<x;p++)h.add(f[p]);return h})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Kt(Rn.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Qn(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ni(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,u=a.length;c<u;c++){let f=a[c];if(f){o.push(f);let h=new Qe;r!==null&&h.fromArray(r.array,c*16),l.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ha(o,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let f=0,h=s.channels.length;f<h;f++){let p=s.channels[f],x=s.samplers[p.sampler],y=p.target,g=y.node,m=s.parameters!==void 0?s.parameters[x.input]:x.input,M=s.parameters!==void 0?s.parameters[x.output]:x.output;y.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",M)),c.push(x),u.push(y))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(f){let h=f[0],p=f[1],x=f[2],y=f[3],g=f[4],m=[];for(let _=0,S=h.length;_<S;_++){let A=h[_],T=p[_],L=x[_],E=y[_],I=g[_];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();let U=n._createAnimationTracks(A,T,L,E,I);if(U)for(let O=0;O<U.length;O++)m.push(U[O])}let M=new Ja(r,void 0,m);return Ni(M,s),M})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,u=o.length;c<u;c++)a.push(n.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let u=c[0],f=c[1],h=c[2];h!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(h,ky)});for(let p=0,x=f.length;p<x;p++)u.add(f[p]);if(u.userData.pivot!==void 0&&f.length>0){let p=u.userData.pivot,x=f[0];u.pivot=new B().fromArray(p),u.position.x-=p[0],u.position.y-=p[1],u.position.z-=p[2],x.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(r.isBone===!0?u=new Hr:c.length>1?u=new Xn:c.length===1?u=c[0]:u=new yt,u!==c[0])for(let f=0,h=c.length;f<h;f++)u.add(c[f]);if(r.name&&(u.userData.name=r.name,u.name=a),Ni(u,r),r.extensions&&tr(n,u,r),r.matrix!==void 0){let f=new Qe;f.fromArray(r.matrix),u.applyMatrix4(f)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let f=s.associations.get(u);s.associations.set(u,{...f})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Xn;n.name&&(r.name=s.createUniqueName(n.name)),Ni(r,n),n.extensions&&tr(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,f=l.length;u<f;u++){let h=l[u];h.parent!==null?r.add(xm(h)):r.add(h)}let c=u=>{let f=new Map;for(let[h,p]of s.associations)(h instanceof en||h instanceof Qt)&&f.set(h,p);return u.traverse(h=>{let p=s.associations.get(h);p!=null&&f.set(h,p)}),f};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(p){p.morphTargetInfluences&&l.push(p.name?p.name:p.uuid)}As[r.path]===As.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let u;switch(As[r.path]){case As.weights:u=ns;break;case As.rotation:u=is;break;case As.translation:case As.scale:u=Ms;break;default:switch(n.itemSize){case 1:u=ns;break;case 2:case 3:default:u=Ms;break}break}let f=s.interpolation!==void 0?Dy[s.interpolation]:zs,h=this._getArrayFromAccessor(n);for(let p=0,x=l.length;p<x;p++){let y=new u(l[p]+"."+As[r.path],t.array,h,f);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(y),a.push(y)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Ld(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof is?Pd:sh;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function zy(i,e,t){let n=e.attributes,s=new Gt;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new B(l[0],l[1],l[2]),new B(c[0],c[1],c[2])),o.normalized){let u=Ld(la[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new B,l=new B;for(let c=0,u=r.length;c<u;c++){let f=r[c];if(f.POSITION!==void 0){let h=t.json.accessors[f.POSITION],p=h.min,x=h.max;if(p!==void 0&&x!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(x[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(x[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(x[2]))),h.normalized){let y=Ld(la[h.componentType]);l.multiplyScalar(y)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new Ln;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Mm(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=Id[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return ht.workingColorSpace!==zt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ht.workingColorSpace}" not supported.`),Ni(i,e),zy(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Ny(i,e.targets,t):i})}var Em=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(m){r=m.instance,r.exports.__wasm_call_ctors()});function o(m){for(var M=new Uint8Array(m.length),_=0;_<m.length;++_){var S=m.charCodeAt(_);M[_]=S>96?S-97:S>64?S-39:S+4}for(var A=0,_=0;_<m.length;++_)M[A++]=M[_]<60?n[M[_]]:(M[_]-60)*64+M[++_];return M.buffer.slice(0,A)}function l(m,M,_,S,A,T,L){var E=m.exports.sbrk,I=S+3&-4,U=E(I*A),O=E(T.length),X=new Uint8Array(m.exports.memory.buffer);X.set(T,O);var J=M(U,S,A,O,T.length);if(J==0&&L&&L(U,I,A),_.set(X.subarray(U,U+S*A)),E(U-E(0)),J!=0)throw new Error("Malformed buffer data: "+J)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},f=[],h=0;function p(m){var M={object:new Worker(m),pending:0,requests:{}};return M.object.onmessage=function(_){var S=_.data;M.pending-=S.count,M.requests[S.id][S.action](S.value),delete M.requests[S.id]},M}function x(m){for(var M="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+l.toString()+g.toString(),_=new Blob([M],{type:"text/javascript"}),S=URL.createObjectURL(_),A=f.length;A<m;++A)f[A]=p(S);for(var A=m;A<f.length;++A)f[A].object.postMessage({});f.length=m,URL.revokeObjectURL(S)}function y(m,M,_,S,A){for(var T=f[0],L=1;L<f.length;++L)f[L].pending<T.pending&&(T=f[L]);return new Promise(function(E,I){var U=new Uint8Array(_),O=++h;T.pending+=m,T.requests[O]={resolve:E,reject:I},T.object.postMessage({id:O,count:m,size:M,source:U,mode:S,filter:A},[U.buffer])})}function g(m){var M=m.data;self.ready.then(function(_){if(!M.id)return self.close();try{var S=new Uint8Array(M.count*M.size);l(_,_.exports[M.mode],S,M.count,M.size,M.source,_.exports[M.filter]),self.postMessage({id:M.id,count:M.count,action:"resolve",value:S},[S.buffer])}catch(A){self.postMessage({id:M.id,count:M.count,action:"reject",value:A})}})}return{ready:a,supported:!0,useWorkers:function(m){x(m)},decodeVertexBuffer:function(m,M,_,S,A){l(r,r.exports.meshopt_decodeVertexBuffer,m,M,_,S,r.exports[c[A]])},decodeIndexBuffer:function(m,M,_,S){l(r,r.exports.meshopt_decodeIndexBuffer,m,M,_,S)},decodeIndexSequence:function(m,M,_,S){l(r,r.exports.meshopt_decodeIndexSequence,m,M,_,S)},decodeGltfBuffer:function(m,M,_,S,A,T){l(r,r.exports[u[A]],m,M,_,S,r.exports[c[T]])},decodeGltfBufferAsync:function(m,M,_,S,A){return f.length>0?y(m,M,_,u[S],c[A]):a.then(function(){var T=new Uint8Array(m*M);return l(r,r.exports[u[S]],T,m,M,_,r.exports[c[A]]),T})}}})();var Tm={scale:.034782608695652174,offset:[0,-1.1304347826086956,-1.1452121278514034],layers:[{name:"Default",color:{r:0,g:0,b:0,a:255}},{name:"House - Cedar",color:{r:125,g:78,b:47,a:255}},{name:"House - Dark timber",color:{r:64,g:47,b:39,a:255}},{name:"House - Washi",color:{r:233,g:221,b:191,a:255}},{name:"House - Plaster",color:{r:213,g:201,b:175,a:255}},{name:"House - Roof",color:{r:78,g:81,b:80,a:255}},{name:"House - Stone",color:{r:142,g:138,b:126,a:255}},{name:"Village - streets",color:{r:0,g:0,b:0,a:255}},{name:"Village - 01 dwelling",color:{r:0,g:0,b:0,a:255}},{name:"Village - 02 dwelling",color:{r:0,g:0,b:0,a:255}},{name:"Village - 03 dwelling",color:{r:0,g:0,b:0,a:255}},{name:"Village - 04 dwelling",color:{r:0,g:0,b:0,a:255}},{name:"Village - 05 dwelling",color:{r:0,g:0,b:0,a:255}},{name:"Village - 06 dwelling",color:{r:0,g:0,b:0,a:255}},{name:"Village - 07 dwelling",color:{r:0,g:0,b:0,a:255}},{name:"Village - 08 dwelling",color:{r:0,g:0,b:0,a:255}},{name:"Village - 09 dwelling",color:{r:0,g:0,b:0,a:255}},{name:"Village - gardens",color:{r:0,g:0,b:0,a:255}},{name:"Village - surrounding trees",color:{r:0,g:0,b:0,a:255}},{name:"Street life - villagers",color:{r:0,g:0,b:0,a:255}},{name:"Street life - bicycle",color:{r:0,g:0,b:0,a:255}},{name:"Street life - cats",color:{r:0,g:0,b:0,a:255}},{name:"Street life - lantern posts",color:{r:0,g:0,b:0,a:255}},{name:"Street life - paving",color:{r:0,g:0,b:0,a:255}},{name:"Street life - verge planting",color:{r:0,g:0,b:0,a:255}},{name:"Street life - Japanese dogs",color:{r:0,g:0,b:0,a:255}},{name:"Village - stone sculpture",color:{r:0,g:0,b:0,a:255}},{name:"House - Clear glass",color:{r:224,g:255,b:255,a:255}},{name:"Village - illuminated surfaces",color:{r:0,g:0,b:0,a:255}},{name:"Village gates",color:{r:0,g:0,b:0,a:255}},{name:"House interior - tatami and furniture",color:{r:0,g:0,b:0,a:255}},{name:"House interior - family",color:{r:0,g:0,b:0,a:255}},{name:"Landscape - landforms",color:{r:0,g:0,b:0,a:255}},{name:"Landscape - watercourse",color:{r:0,g:0,b:0,a:255}},{name:"Landscape - woodland",color:{r:0,g:0,b:0,a:255}}],objects:[[6,"Raised foundation","Extrusion"],[2,"Engawa fascia","Extrusion"],[1,"Engawa floorboard","Extrusion"],[1,"Engawa floorboard","Extrusion"],[1,"Engawa floorboard","Extrusion"],[1,"Engawa floorboard","Extrusion"],[6,"Entrance tread","Extrusion"],[6,"Entrance tread","Extrusion"],[2,"Corner post","Extrusion"],[2,"Corner post","Extrusion"],[2,"Facade beam","Extrusion"],[2,"Facade beam","Extrusion"],[2,"Facade beam","Extrusion"],[2,"Corner post","Extrusion"],[2,"Corner post","Extrusion"],[2,"Facade beam","Extrusion"],[2,"Facade beam","Extrusion"],[2,"Facade beam","Extrusion"],[2,"Corner post","Extrusion"],[2,"Corner post","Extrusion"],[2,"Facade beam","Extrusion"],[2,"Facade beam","Extrusion"],[2,"Facade beam","Extrusion"],[2,"Corner post","Extrusion"],[2,"Corner post","Extrusion"],[2,"Facade beam","Extrusion"],[2,"Facade beam","Extrusion"],[2,"Facade beam","Extrusion"],[27,"Ground floor | clear glass","Extrusion"],[2,"Sliding frame","Extrusion"],[2,"Sliding frame","Extrusion"],[1,"Shoji kumiko","Extrusion"],[1,"Shoji kumiko","Extrusion"],[2,"Sliding frame","Extrusion"],[2,"Sliding frame","Extrusion"],[1,"Shoji kumiko","Extrusion"],[1,"Shoji kumiko","Extrusion"],[1,"Shoji rail","Extrusion"],[1,"Shoji rail","Extrusion"],[1,"Shoji rail","Extrusion"],[1,"Shoji rail","Extrusion"],[1,"Shoji rail","Extrusion"],[1,"Shoji rail","Extrusion"],[1,"Shoji rail","Extrusion"],[2,"Entry jamb","Extrusion"],[2,"Entry jamb","Extrusion"],[2,"Entrance lintel","Extrusion"],[2,"Lattice backing","Extrusion"],[1,"Vertical cedar lattice","Extrusion"],[1,"Vertical cedar lattice","Extrusion"],[1,"Vertical cedar lattice","Extrusion"],[1,"Vertical cedar lattice","Extrusion"],[1,"Vertical cedar lattice","Extrusion"],[1,"Vertical cedar lattice","Extrusion"],[1,"Vertical cedar lattice","Extrusion"],[1,"Vertical cedar lattice","Extrusion"],[1,"Vertical cedar lattice","Extrusion"],[1,"Vertical cedar lattice","Extrusion"],[1,"Vertical cedar lattice","Extrusion"],[1,"Vertical cedar lattice","Extrusion"],[1,"Vertical cedar lattice","Extrusion"],[1,"Vertical cedar lattice","Extrusion"],[1,"Vertical cedar lattice","Extrusion"],[1,"Vertical cedar lattice","Extrusion"],[1,"Vertical cedar lattice","Extrusion"],[1,"Vertical cedar lattice","Extrusion"],[1,"Vertical cedar lattice","Extrusion"],[27,"Ground floor | clear glass","Extrusion"],[2,"Sliding frame","Extrusion"],[2,"Sliding frame","Extrusion"],[1,"Shoji kumiko","Extrusion"],[1,"Shoji kumiko","Extrusion"],[2,"Sliding frame","Extrusion"],[2,"Sliding frame","Extrusion"],[1,"Shoji kumiko","Extrusion"],[1,"Shoji kumiko","Extrusion"],[2,"Sliding frame","Extrusion"],[2,"Sliding frame","Extrusion"],[1,"Shoji kumiko","Extrusion"],[1,"Shoji kumiko","Extrusion"],[2,"Sliding frame","Extrusion"],[2,"Sliding frame","Extrusion"],[1,"Shoji kumiko","Extrusion"],[1,"Shoji kumiko","Extrusion"],[2,"Sliding frame","Extrusion"],[2,"Sliding frame","Extrusion"],[1,"Shoji kumiko","Extrusion"],[1,"Shoji kumiko","Extrusion"],[1,"Shoji rail","Extrusion"],[1,"Shoji rail","Extrusion"],[1,"Shoji rail","Extrusion"],[1,"Shoji rail","Extrusion"],[1,"Shoji rail","Extrusion"],[1,"Shoji rail","Extrusion"],[1,"Shoji rail","Extrusion"],[27,"Ground floor | clear glass","Extrusion"],[2,"Sliding frame","Extrusion"],[2,"Sliding frame","Extrusion"],[1,"Shoji kumiko","Extrusion"],[1,"Shoji kumiko","Extrusion"],[2,"Sliding frame","Extrusion"],[2,"Sliding frame","Extrusion"],[1,"Shoji kumiko","Extrusion"],[1,"Shoji kumiko","Extrusion"],[2,"Sliding frame","Extrusion"],[2,"Sliding frame","Extrusion"],[1,"Shoji kumiko","Extrusion"],[1,"Shoji kumiko","Extrusion"],[2,"Sliding frame","Extrusion"],[2,"Sliding frame","Extrusion"],[1,"Shoji kumiko","Extrusion"],[1,"Shoji kumiko","Extrusion"],[2,"Sliding frame","Extrusion"],[2,"Sliding frame","Extrusion"],[1,"Shoji kumiko","Extrusion"],[1,"Shoji kumiko","Extrusion"],[1,"Shoji rail","Extrusion"],[1,"Shoji rail","Extrusion"],[1,"Shoji rail","Extrusion"],[1,"Shoji rail","Extrusion"],[1,"Shoji rail","Extrusion"],[1,"Shoji rail","Extrusion"],[1,"Shoji rail","Extrusion"],[27,"Ground floor | clear glass","Extrusion"],[2,"Sliding frame","Extrusion"],[2,"Sliding frame","Extrusion"],[1,"Shoji kumiko","Extrusion"],[1,"Shoji kumiko","Extrusion"],[2,"Sliding frame","Extrusion"],[2,"Sliding frame","Extrusion"],[1,"Shoji kumiko","Extrusion"],[1,"Shoji kumiko","Extrusion"],[2,"Sliding frame","Extrusion"],[2,"Sliding frame","Extrusion"],[1,"Shoji kumiko","Extrusion"],[1,"Shoji kumiko","Extrusion"],[2,"Sliding frame","Extrusion"],[2,"Sliding frame","Extrusion"],[1,"Shoji kumiko","Extrusion"],[1,"Shoji kumiko","Extrusion"],[1,"Shoji rail","Extrusion"],[1,"Shoji rail","Extrusion"],[1,"Shoji rail","Extrusion"],[1,"Shoji rail","Extrusion"],[1,"Shoji rail","Extrusion"],[1,"Shoji rail","Extrusion"],[1,"Shoji rail","Extrusion"],[27,"Ground floor | clear glass","Extrusion"],[2,"Sliding frame","Extrusion"],[2,"Sliding frame","Extrusion"],[1,"Shoji kumiko","Extrusion"],[1,"Shoji kumiko","Extrusion"],[2,"Sliding frame","Extrusion"],[2,"Sliding frame","Extrusion"],[1,"Shoji kumiko","Extrusion"],[1,"Shoji kumiko","Extrusion"],[2,"Sliding frame","Extrusion"],[2,"Sliding frame","Extrusion"],[1,"Shoji kumiko","Extrusion"],[1,"Shoji kumiko","Extrusion"],[2,"Sliding frame","Extrusion"],[2,"Sliding frame","Extrusion"],[1,"Shoji kumiko","Extrusion"],[1,"Shoji kumiko","Extrusion"],[1,"Shoji rail","Extrusion"],[1,"Shoji rail","Extrusion"],[1,"Shoji rail","Extrusion"],[1,"Shoji rail","Extrusion"],[1,"Shoji rail","Extrusion"],[1,"Shoji rail","Extrusion"],[1,"Shoji rail","Extrusion"],[27,"Ground floor | clear glass","Brep"],[2,"Marumado circular frame","Brep"],[1,"Marumado crossbar","Extrusion"],[1,"Marumado crossbar","Extrusion"],[1,"Marumado crossbar","Extrusion"],[1,"Side privacy screen","Extrusion"],[1,"Side privacy screen","Extrusion"],[1,"Side privacy screen","Extrusion"],[1,"Side privacy screen","Extrusion"],[1,"Side privacy screen","Extrusion"],[1,"Side privacy screen","Extrusion"],[1,"Side privacy screen","Extrusion"],[1,"Side privacy screen","Extrusion"],[1,"Side privacy screen","Extrusion"],[1,"Side privacy screen","Extrusion"],[1,"Side privacy screen","Extrusion"],[1,"Side privacy screen","Extrusion"],[1,"Side privacy screen","Extrusion"],[2,"Entry canopy","Extrusion"],[1,"Canopy bracket","Extrusion"],[1,"Canopy bracket","Extrusion"],[7,"Main village street","Brep"],[7,"East lane","Brep"],[7,"Rear lane","Brep"],[7,"Roadside stone gutter","Brep"],[7,"Roadside stone gutter","Brep"],[7,"South gutter","Brep"],[7,"Entry paving","Brep"],[7,"Entry paving","Brep"],[7,"Entry paving","Brep"],[7,"Entry paving","Brep"],[8,"Stone footing","Brep"],[8,"Plastered gable house","Brep"],[8,"Overhanging roof","Brep"],[8,"Eaves fascia","Brep"],[8,"Overhanging roof","Brep"],[8,"Eaves fascia","Brep"],[8,"Capped ridge","Brep"],[8,"Facade post","Brep"],[8,"Facade post","Brep"],[8,"Facade post","Brep"],[8,"Facade post","Brep"],[8,"Timber rail","Brep"],[8,"Timber rail","Brep"],[8,"Sliding entrance","Brep"],[8,"Door lattice","Brep"],[8,"Door lattice","Brep"],[8,"Door lattice","Brep"],[8,"Door lattice","Brep"],[8,"Door lattice","Brep"],[8,"Door lattice","Brep"],[8,"Shoji window","Brep"],[8,"Window muntin","Brep"],[8,"Window muntin","Brep"],[8,"Window muntin","Brep"],[8,"Window muntin","Brep"],[8,"Window muntin","Brep"],[8,"Window muntin","Brep"],[8,"Window muntin","Brep"],[8,"Window rail","Brep"],[8,"Window rail","Brep"],[8,"Window rail","Brep"],[8,"Side timber frame","Brep"],[8,"Side timber frame","Brep"],[8,"Side timber frame","Brep"],[8,"Side timber frame","Brep"],[8,"Side timber frame","Brep"],[8,"Side timber frame","Brep"],[8,"Entrance stone","Brep"],[9,"Stone footing","Brep"],[9,"Plastered gable house","Brep"],[9,"Overhanging roof","Brep"],[9,"Eaves fascia","Brep"],[9,"Overhanging roof","Brep"],[9,"Eaves fascia","Brep"],[9,"Capped ridge","Brep"],[9,"Facade post","Brep"],[9,"Facade post","Brep"],[9,"Facade post","Brep"],[9,"Facade post","Brep"],[9,"Timber rail","Brep"],[9,"Timber rail","Brep"],[9,"Sliding entrance","Brep"],[9,"Door lattice","Brep"],[9,"Door lattice","Brep"],[9,"Door lattice","Brep"],[9,"Door lattice","Brep"],[9,"Door lattice","Brep"],[9,"Door lattice","Brep"],[9,"Shoji window","Brep"],[9,"Window muntin","Brep"],[9,"Window muntin","Brep"],[9,"Window muntin","Brep"],[9,"Window muntin","Brep"],[9,"Window muntin","Brep"],[9,"Window muntin","Brep"],[9,"Window muntin","Brep"],[9,"Window rail","Brep"],[9,"Window rail","Brep"],[9,"Window rail","Brep"],[9,"Side timber frame","Brep"],[9,"Side timber frame","Brep"],[9,"Side timber frame","Brep"],[9,"Side timber frame","Brep"],[9,"Side timber frame","Brep"],[9,"Side timber frame","Brep"],[9,"Entrance stone","Brep"],[10,"Stone footing","Brep"],[10,"Plastered gable house","Brep"],[10,"Overhanging roof","Brep"],[10,"Eaves fascia","Brep"],[10,"Overhanging roof","Brep"],[10,"Eaves fascia","Brep"],[10,"Capped ridge","Brep"],[10,"Facade post","Brep"],[10,"Facade post","Brep"],[10,"Facade post","Brep"],[10,"Facade post","Brep"],[10,"Timber rail","Brep"],[10,"Timber rail","Brep"],[10,"Sliding entrance","Brep"],[10,"Door lattice","Brep"],[10,"Door lattice","Brep"],[10,"Door lattice","Brep"],[10,"Door lattice","Brep"],[10,"Door lattice","Brep"],[10,"Door lattice","Brep"],[10,"Shoji window","Brep"],[10,"Window muntin","Brep"],[10,"Window muntin","Brep"],[10,"Window muntin","Brep"],[10,"Window muntin","Brep"],[10,"Window muntin","Brep"],[10,"Window muntin","Brep"],[10,"Window muntin","Brep"],[10,"Window rail","Brep"],[10,"Window rail","Brep"],[10,"Window rail","Brep"],[10,"Side timber frame","Brep"],[10,"Side timber frame","Brep"],[10,"Side timber frame","Brep"],[10,"Side timber frame","Brep"],[10,"Side timber frame","Brep"],[10,"Side timber frame","Brep"],[10,"Entrance stone","Brep"],[11,"Stone footing","Brep"],[11,"Plastered gable house","Brep"],[11,"Overhanging roof","Brep"],[11,"Eaves fascia","Brep"],[11,"Overhanging roof","Brep"],[11,"Eaves fascia","Brep"],[11,"Capped ridge","Brep"],[11,"Facade post","Brep"],[11,"Facade post","Brep"],[11,"Facade post","Brep"],[11,"Facade post","Brep"],[11,"Timber rail","Brep"],[11,"Timber rail","Brep"],[11,"Sliding entrance","Brep"],[11,"Door lattice","Brep"],[11,"Door lattice","Brep"],[11,"Door lattice","Brep"],[11,"Door lattice","Brep"],[11,"Door lattice","Brep"],[11,"Door lattice","Brep"],[11,"Shoji window","Brep"],[11,"Window muntin","Brep"],[11,"Window muntin","Brep"],[11,"Window muntin","Brep"],[11,"Window muntin","Brep"],[11,"Window muntin","Brep"],[11,"Window muntin","Brep"],[11,"Window muntin","Brep"],[11,"Window rail","Brep"],[11,"Window rail","Brep"],[11,"Window rail","Brep"],[11,"Side timber frame","Brep"],[11,"Side timber frame","Brep"],[11,"Side timber frame","Brep"],[11,"Side timber frame","Brep"],[11,"Side timber frame","Brep"],[11,"Side timber frame","Brep"],[11,"Entrance stone","Brep"],[12,"Stone footing","Brep"],[12,"Plastered gable house","Brep"],[12,"Overhanging roof","Brep"],[12,"Eaves fascia","Brep"],[12,"Overhanging roof","Brep"],[12,"Eaves fascia","Brep"],[12,"Capped ridge","Brep"],[12,"Facade post","Brep"],[12,"Facade post","Brep"],[12,"Facade post","Brep"],[12,"Facade post","Brep"],[12,"Timber rail","Brep"],[12,"Timber rail","Brep"],[12,"Sliding entrance","Brep"],[12,"Door lattice","Brep"],[12,"Door lattice","Brep"],[12,"Door lattice","Brep"],[12,"Door lattice","Brep"],[12,"Door lattice","Brep"],[12,"Door lattice","Brep"],[12,"Shoji window","Brep"],[12,"Window muntin","Brep"],[12,"Window muntin","Brep"],[12,"Window muntin","Brep"],[12,"Window muntin","Brep"],[12,"Window muntin","Brep"],[12,"Window muntin","Brep"],[12,"Window muntin","Brep"],[12,"Window rail","Brep"],[12,"Window rail","Brep"],[12,"Window rail","Brep"],[12,"Side timber frame","Brep"],[12,"Side timber frame","Brep"],[12,"Side timber frame","Brep"],[12,"Side timber frame","Brep"],[12,"Side timber frame","Brep"],[12,"Side timber frame","Brep"],[12,"Entrance stone","Brep"],[13,"Stone footing","Brep"],[13,"Plastered gable house","Brep"],[13,"Overhanging roof","Brep"],[13,"Eaves fascia","Brep"],[13,"Overhanging roof","Brep"],[13,"Eaves fascia","Brep"],[13,"Capped ridge","Brep"],[13,"Facade post","Brep"],[13,"Facade post","Brep"],[13,"Facade post","Brep"],[13,"Facade post","Brep"],[13,"Timber rail","Brep"],[13,"Timber rail","Brep"],[13,"Sliding entrance","Brep"],[13,"Door lattice","Brep"],[13,"Door lattice","Brep"],[13,"Door lattice","Brep"],[13,"Door lattice","Brep"],[13,"Door lattice","Brep"],[13,"Door lattice","Brep"],[13,"Shoji window","Brep"],[13,"Window muntin","Brep"],[13,"Window muntin","Brep"],[13,"Window muntin","Brep"],[13,"Window muntin","Brep"],[13,"Window muntin","Brep"],[13,"Window muntin","Brep"],[13,"Window muntin","Brep"],[13,"Window rail","Brep"],[13,"Window rail","Brep"],[13,"Window rail","Brep"],[13,"Side timber frame","Brep"],[13,"Side timber frame","Brep"],[13,"Side timber frame","Brep"],[13,"Side timber frame","Brep"],[13,"Side timber frame","Brep"],[13,"Side timber frame","Brep"],[13,"Entrance stone","Brep"],[14,"Stone footing","Brep"],[14,"Plastered gable house","Brep"],[14,"Overhanging roof","Brep"],[14,"Eaves fascia","Brep"],[14,"Overhanging roof","Brep"],[14,"Eaves fascia","Brep"],[14,"Capped ridge","Brep"],[14,"Facade post","Brep"],[14,"Facade post","Brep"],[14,"Facade post","Brep"],[14,"Facade post","Brep"],[14,"Timber rail","Brep"],[14,"Timber rail","Brep"],[14,"Sliding entrance","Brep"],[14,"Door lattice","Brep"],[14,"Door lattice","Brep"],[14,"Door lattice","Brep"],[14,"Door lattice","Brep"],[14,"Door lattice","Brep"],[14,"Door lattice","Brep"],[14,"Shoji window","Brep"],[14,"Window muntin","Brep"],[14,"Window muntin","Brep"],[14,"Window muntin","Brep"],[14,"Window muntin","Brep"],[14,"Window muntin","Brep"],[14,"Window muntin","Brep"],[14,"Window muntin","Brep"],[14,"Window rail","Brep"],[14,"Window rail","Brep"],[14,"Window rail","Brep"],[14,"Side timber frame","Brep"],[14,"Side timber frame","Brep"],[14,"Side timber frame","Brep"],[14,"Side timber frame","Brep"],[14,"Side timber frame","Brep"],[14,"Side timber frame","Brep"],[14,"Entrance stone","Brep"],[15,"Stone footing","Brep"],[15,"Plastered gable house","Brep"],[15,"Overhanging roof","Brep"],[15,"Eaves fascia","Brep"],[15,"Overhanging roof","Brep"],[15,"Eaves fascia","Brep"],[15,"Capped ridge","Brep"],[15,"Facade post","Brep"],[15,"Facade post","Brep"],[15,"Facade post","Brep"],[15,"Facade post","Brep"],[15,"Timber rail","Brep"],[15,"Timber rail","Brep"],[15,"Sliding entrance","Brep"],[15,"Door lattice","Brep"],[15,"Door lattice","Brep"],[15,"Door lattice","Brep"],[15,"Door lattice","Brep"],[15,"Door lattice","Brep"],[15,"Door lattice","Brep"],[15,"Shoji window","Brep"],[15,"Window muntin","Brep"],[15,"Window muntin","Brep"],[15,"Window muntin","Brep"],[15,"Window muntin","Brep"],[15,"Window muntin","Brep"],[15,"Window muntin","Brep"],[15,"Window muntin","Brep"],[15,"Window rail","Brep"],[15,"Window rail","Brep"],[15,"Window rail","Brep"],[15,"Side timber frame","Brep"],[15,"Side timber frame","Brep"],[15,"Side timber frame","Brep"],[15,"Side timber frame","Brep"],[15,"Side timber frame","Brep"],[15,"Side timber frame","Brep"],[15,"Entrance stone","Brep"],[16,"Stone footing","Brep"],[16,"Plastered gable house","Brep"],[16,"Overhanging roof","Brep"],[16,"Eaves fascia","Brep"],[16,"Overhanging roof","Brep"],[16,"Eaves fascia","Brep"],[16,"Capped ridge","Brep"],[16,"Facade post","Brep"],[16,"Facade post","Brep"],[16,"Facade post","Brep"],[16,"Facade post","Brep"],[16,"Timber rail","Brep"],[16,"Timber rail","Brep"],[16,"Sliding entrance","Brep"],[16,"Door lattice","Brep"],[16,"Door lattice","Brep"],[16,"Door lattice","Brep"],[16,"Door lattice","Brep"],[16,"Door lattice","Brep"],[16,"Door lattice","Brep"],[16,"Shoji window","Brep"],[16,"Window muntin","Brep"],[16,"Window muntin","Brep"],[16,"Window muntin","Brep"],[16,"Window muntin","Brep"],[16,"Window muntin","Brep"],[16,"Window muntin","Brep"],[16,"Window muntin","Brep"],[16,"Window rail","Brep"],[16,"Window rail","Brep"],[16,"Window rail","Brep"],[16,"Side timber frame","Brep"],[16,"Side timber frame","Brep"],[16,"Side timber frame","Brep"],[16,"Side timber frame","Brep"],[16,"Side timber frame","Brep"],[16,"Side timber frame","Brep"],[16,"Entrance stone","Brep"],[17,"Garden pine trunk","Brep"],[17,"Clipped pine crown","Brep"],[17,"Clipped pine crown","Brep"],[17,"Clipped pine crown","Brep"],[17,"Garden pine trunk","Brep"],[17,"Clipped pine crown","Brep"],[17,"Clipped pine crown","Brep"],[17,"Clipped pine crown","Brep"],[17,"Garden pine trunk","Brep"],[17,"Clipped pine crown","Brep"],[17,"Clipped pine crown","Brep"],[17,"Clipped pine crown","Brep"],[17,"Garden pine trunk","Brep"],[17,"Clipped pine crown","Brep"],[17,"Clipped pine crown","Brep"],[17,"Clipped pine crown","Brep"],[17,"Garden pine trunk","Brep"],[17,"Clipped pine crown","Brep"],[17,"Clipped pine crown","Brep"],[17,"Clipped pine crown","Brep"],[17,"Garden pine trunk","Brep"],[17,"Clipped pine crown","Brep"],[17,"Clipped pine crown","Brep"],[17,"Clipped pine crown","Brep"],[17,"Garden pine trunk","Brep"],[17,"Clipped pine crown","Brep"],[17,"Clipped pine crown","Brep"],[17,"Clipped pine crown","Brep"],[18,"Japanese black pine 01 | trunk and branches","Mesh"],[18,"Japanese black pine 01 | foliage","Mesh"],[18,"Japanese black pine 01 | new growth","Mesh"],[18,"Japanese maple 02 | trunk and branches","Mesh"],[18,"Japanese maple 02 | foliage","Mesh"],[18,"Japanese maple 02 | new growth","Mesh"],[18,"Japanese maple 03 | trunk and branches","Mesh"],[18,"Japanese maple 03 | foliage","Mesh"],[18,"Japanese maple 03 | new growth","Mesh"],[18,"Japanese black pine 04 | trunk and branches","Mesh"],[18,"Japanese black pine 04 | foliage","Mesh"],[18,"Japanese black pine 04 | new growth","Mesh"],[18,"Japanese maple 05 | trunk and branches","Mesh"],[18,"Japanese maple 05 | foliage","Mesh"],[18,"Japanese maple 05 | new growth","Mesh"],[18,"Japanese maple 06 | trunk and branches","Mesh"],[18,"Japanese maple 06 | foliage","Mesh"],[18,"Japanese maple 06 | new growth","Mesh"],[18,"Japanese black pine 07 | trunk and branches","Mesh"],[18,"Japanese black pine 07 | foliage","Mesh"],[18,"Japanese black pine 07 | new growth","Mesh"],[18,"Japanese maple 08 | trunk and branches","Mesh"],[18,"Japanese maple 08 | foliage","Mesh"],[18,"Japanese maple 08 | new growth","Mesh"],[18,"Japanese black pine 09 | trunk and branches","Mesh"],[18,"Japanese black pine 09 | foliage","Mesh"],[18,"Japanese black pine 09 | new growth","Mesh"],[18,"Japanese black pine 10 | trunk and branches","Mesh"],[18,"Japanese black pine 10 | foliage","Mesh"],[18,"Japanese black pine 10 | new growth","Mesh"],[18,"Japanese maple 11 | trunk and branches","Mesh"],[18,"Japanese maple 11 | foliage","Mesh"],[18,"Japanese maple 11 | new growth","Mesh"],[18,"Japanese maple 12 | trunk and branches","Mesh"],[18,"Japanese maple 12 | foliage","Mesh"],[18,"Japanese maple 12 | new growth","Mesh"],[18,"Japanese black pine 13 | trunk and branches","Mesh"],[18,"Japanese black pine 13 | foliage","Mesh"],[18,"Japanese black pine 13 | new growth","Mesh"],[19,"Villager 1 | pants","Mesh"],[19,"Villager 1 | sole","Mesh"],[19,"Villager 1 | indigo","Mesh"],[19,"Villager 1 | skin","Mesh"],[19,"Villager 1 | hair","Mesh"],[19,"Villager 2 | pants","Mesh"],[19,"Villager 2 | sole","Mesh"],[19,"Villager 2 | cream","Mesh"],[19,"Villager 2 | skin","Mesh"],[19,"Villager 2 | hair","Mesh"],[19,"Villager 3 | pants","Mesh"],[19,"Villager 3 | sole","Mesh"],[19,"Villager 3 | sage","Mesh"],[19,"Villager 3 | skin","Mesh"],[19,"Villager 3 | hair","Mesh"],[19,"Villager 3 | straw","Mesh"],[19,"Villager 4 | pants","Mesh"],[19,"Villager 4 | sole","Mesh"],[19,"Villager 4 | clay","Mesh"],[19,"Villager 4 | skin","Mesh"],[19,"Villager 4 | hair","Mesh"],[20,"Step-through town bicycle | iron","Mesh"],[20,"Step-through town bicycle | steel","Mesh"],[20,"Step-through town bicycle | blue","Mesh"],[20,"Step-through town bicycle | sole","Mesh"],[21,"Village cat 1 | tortie","Mesh"],[21,"Village cat 1 | hair","Mesh"],[21,"Village cat 1 | sole","Mesh"],[21,"Village cat 2 | white","Mesh"],[21,"Village cat 2 | hair","Mesh"],[21,"Village cat 2 | sole","Mesh"],[22,"Street lantern 1 | stone1","Mesh"],[22,"Street lantern 1 | iron","Mesh"],[22,"Street lantern 1 | glass","Mesh"],[22,"Street lantern 2 | stone1","Mesh"],[22,"Street lantern 2 | iron","Mesh"],[22,"Street lantern 2 | glass","Mesh"],[22,"Street lantern 3 | stone1","Mesh"],[22,"Street lantern 3 | iron","Mesh"],[22,"Street lantern 3 | glass","Mesh"],[22,"Street lantern 4 | stone1","Mesh"],[22,"Street lantern 4 | iron","Mesh"],[22,"Street lantern 4 | glass","Mesh"],[22,"Street lantern 5 | stone1","Mesh"],[22,"Street lantern 5 | iron","Mesh"],[22,"Street lantern 5 | glass","Mesh"],[22,"Street lantern 6 | stone1","Mesh"],[22,"Street lantern 6 | iron","Mesh"],[22,"Street lantern 6 | glass","Mesh"],[23,"Staggered stone carriageway | stone3","Mesh"],[23,"Staggered stone carriageway | stone0","Mesh"],[23,"Staggered stone carriageway | stone2","Mesh"],[23,"Staggered stone carriageway | stone1","Mesh"],[24,"Planted verge 1 | leaf","Mesh"],[24,"Planted verge 1 | fern","Mesh"],[24,"Planted verge 1 | flower","Mesh"],[24,"Planted verge 2 | leaf","Mesh"],[24,"Planted verge 2 | fern","Mesh"],[24,"Planted verge 2 | flower","Mesh"],[24,"Planted verge 3 | fern","Mesh"],[24,"Planted verge 3 | leaf","Mesh"],[24,"Planted verge 3 | flower","Mesh"],[24,"Planted verge 4 | fern","Mesh"],[24,"Planted verge 4 | leaf","Mesh"],[24,"Planted verge 4 | flower","Mesh"],[24,"Planted verge 5 | fern","Mesh"],[24,"Planted verge 5 | leaf","Mesh"],[24,"Planted verge 5 | flower","Mesh"],[24,"Planted verge 6 | fern","Mesh"],[24,"Planted verge 6 | leaf","Mesh"],[24,"Planted verge 6 | flower","Mesh"],[24,"Planted verge 7 | leaf","Mesh"],[24,"Planted verge 7 | flower","Mesh"],[24,"Planted verge 7 | fern","Mesh"],[25,"Red Shiba Inu | red sesame","Mesh"],[25,"Red Shiba Inu | ivory","Mesh"],[25,"Red Shiba Inu | black","Mesh"],[25,"Black sesame Shiba Inu | black sesame","Mesh"],[25,"Black sesame Shiba Inu | ivory","Mesh"],[25,"Black sesame Shiba Inu | black","Mesh"],[25,"Black sesame Shiba Inu | red sesame","Mesh"],[25,"Cream Akita Inu | ivory","Mesh"],[25,"Cream Akita Inu | black","Mesh"],[26,"Komainu open mouth | granite","Mesh"],[26,"Komainu open mouth | basalt","Mesh"],[26,"Komainu closed mouth | granite","Mesh"],[26,"Komainu closed mouth | basalt","Mesh"],[26,"Roadside Jizo with votive bib | basalt","Mesh"],[26,"Roadside Jizo with votive bib | granite","Mesh"],[26,"Roadside Jizo with votive bib | vermilion","Mesh"],[4,"Original cube | plaster house body","Brep"],[4,"Second floor | plaster shell","Brep"],[1,"Ground floor finish","Brep"],[1,"Second floor deck","Brep"],[1,"Second floor ceiling","Brep"],[27,"Second floor | clear glass","Brep"],[2,"Upper window mullion","Brep"],[2,"Upper window mullion","Brep"],[2,"Upper window mullion","Brep"],[2,"Upper window mullion","Brep"],[2,"Upper window mullion","Brep"],[1,"Upper window rail","Brep"],[1,"Upper window rail","Brep"],[1,"Upper window rail","Brep"],[2,"Upper corner post","Brep"],[2,"Upper corner post","Brep"],[2,"Storey beam","Brep"],[27,"Second floor | clear glass","Brep"],[2,"Upper window mullion","Brep"],[2,"Upper window mullion","Brep"],[2,"Upper window mullion","Brep"],[2,"Upper window mullion","Brep"],[2,"Upper window mullion","Brep"],[1,"Upper window rail","Brep"],[1,"Upper window rail","Brep"],[1,"Upper window rail","Brep"],[2,"Upper corner post","Brep"],[2,"Upper corner post","Brep"],[2,"Storey beam","Brep"],[27,"Second floor | clear glass","Brep"],[2,"Upper window mullion","Brep"],[2,"Upper window mullion","Brep"],[2,"Upper window mullion","Brep"],[2,"Upper window mullion","Brep"],[2,"Upper window mullion","Brep"],[1,"Upper window rail","Brep"],[1,"Upper window rail","Brep"],[1,"Upper window rail","Brep"],[2,"Upper corner post","Brep"],[2,"Upper corner post","Brep"],[2,"Storey beam","Brep"],[27,"Second floor | clear glass","Brep"],[2,"Upper window mullion","Brep"],[2,"Upper window mullion","Brep"],[2,"Upper window mullion","Brep"],[2,"Upper window mullion","Brep"],[2,"Upper window mullion","Brep"],[1,"Upper window rail","Brep"],[1,"Upper window rail","Brep"],[1,"Upper window rail","Brep"],[2,"Upper corner post","Brep"],[2,"Upper corner post","Brep"],[2,"Storey beam","Brep"],[1,"Eaves soffit","Extrusion"],[2,"Roof fascia","Extrusion"],[5,"Shallow hipped roof","Brep"],[29,"West gate | Stone","Mesh"],[29,"West gate | Lacquer","Mesh"],[29,"West gate | Vermilion","Mesh"],[29,"West gate | Lantern paper","Mesh"],[29,"West gate | Kawara tile","Mesh"],[29,"West gate | Gilt","Mesh"],[29,"East gate | Stone","Mesh"],[29,"East gate | Lacquer","Mesh"],[29,"East gate | Vermilion","Mesh"],[29,"East gate | Lantern paper","Mesh"],[29,"East gate | Kawara tile","Mesh"],[29,"East gate | Gilt","Mesh"],[30,"Ground tatami room | edge","Mesh"],[30,"Ground tatami room | rush pale","Mesh"],[30,"Ground tatami room | rush","Mesh"],[30,"Upper tatami room | edge","Mesh"],[30,"Upper tatami room | rush pale","Mesh"],[30,"Upper tatami room | rush","Mesh"],[30,"Chabudai tea table, tea service and zabuton | cedar","Mesh"],[30,"Chabudai tea table, tea service and zabuton | indigo","Mesh"],[30,"Chabudai tea table, tea service and zabuton | teal","Mesh"],[30,"Chabudai tea table, tea service and zabuton | ochre","Mesh"],[30,"Chabudai tea table, tea service and zabuton | stoneware","Mesh"],[30,"Chabudai tea table, tea service and zabuton | linen","Mesh"],[30,"Tansu chest with ikebana | cedar","Mesh"],[30,"Tansu chest with ikebana | rush pale","Mesh"],[30,"Tansu chest with ikebana | ink","Mesh"],[30,"Tansu chest with ikebana | stoneware","Mesh"],[30,"Tansu chest with ikebana | leaf","Mesh"],[30,"Tansu chest with ikebana | red","Mesh"],[30,"Low writing desk with origami | cedar","Mesh"],[30,"Low writing desk with origami | paper","Mesh"],[30,"Low writing desk with origami | red","Mesh"],[30,"Low writing desk with origami | teal","Mesh"],[30,"Low writing desk with origami | indigo","Mesh"],[30,"Futon and folded quilt | linen","Mesh"],[30,"Futon and folded quilt | indigo","Mesh"],[30,"Bookshelf | cedar","Mesh"],[30,"Bookshelf | teal","Mesh"],[30,"Bookshelf | linen","Mesh"],[30,"Bookshelf | red","Mesh"],[30,"Bookshelf | indigo","Mesh"],[31,"Adult pouring tea | indigo","Mesh"],[31,"Adult pouring tea | linen","Mesh"],[31,"Adult pouring tea | teal","Mesh"],[31,"Adult pouring tea | skin","Mesh"],[31,"Adult pouring tea | hair","Mesh"],[31,"Adult pouring tea | ink","Mesh"],[31,"Child joining tea | indigo","Mesh"],[31,"Child joining tea | linen","Mesh"],[31,"Child joining tea | ochre","Mesh"],[31,"Child joining tea | skin","Mesh"],[31,"Child joining tea | hair","Mesh"],[31,"Child joining tea | ink","Mesh"],[31,"Adult beside tansu | indigo","Mesh"],[31,"Adult beside tansu | linen","Mesh"],[31,"Adult beside tansu | red","Mesh"],[31,"Adult beside tansu | skin","Mesh"],[31,"Adult beside tansu | hair","Mesh"],[31,"Adult beside tansu | ink","Mesh"],[31,"Child folding origami | indigo","Mesh"],[31,"Child folding origami | linen","Mesh"],[31,"Child folding origami | red","Mesh"],[31,"Child folding origami | skin","Mesh"],[31,"Child folding origami | hair","Mesh"],[31,"Child folding origami | ink","Mesh"],[31,"Adult helping with origami | indigo","Mesh"],[31,"Adult helping with origami | linen","Mesh"],[31,"Adult helping with origami | skin","Mesh"],[31,"Adult helping with origami | hair","Mesh"],[31,"Adult helping with origami | ink","Mesh"],[31,"Child watching the street | indigo","Mesh"],[31,"Child watching the street | linen","Mesh"],[31,"Child watching the street | teal","Mesh"],[31,"Child watching the street | skin","Mesh"],[31,"Child watching the street | hair","Mesh"],[31,"Child watching the street | ink","Mesh"],[32,"Upland terrain","Mesh"],[32,"Gravel terrain","Mesh"],[32,"High ridge terrain","Mesh"],[32,"Foothill terrain","Mesh"],[32,"Rock terrain","Mesh"],[33,"Mountain stream and east village river","Mesh"],[33,"Current highlights","Mesh"],[34,"Bark groves","Mesh"],[34,"Evergreen groves","Mesh"],[34,"Cedar tips groves","Mesh"],[34,"Broadleaf groves","Mesh"]],views:[{name:"Aerial - Village and mountain river",parallel:!0,location:[91.61395295184145,-812.8582307075369,529.6562739201494],direction:[-25,231,-140],up:[0,0,1],target:[.22718153266593788,31.555537205644782,17.890353972766547],frustum:{left:-116.20940079254919,right:116.20940079254919,bottom:-58.28684679250116,top:58.28684679250116,near:44.385958723465166,far:5364.248323791975}},{name:"Top",parallel:!0,location:[6661338147750939e-31,6938893903907228e-33,80.2123006609122],direction:[0,0,-100],up:[0,1,0],target:[6661338147750939e-31,6938893903907228e-33,0],frustum:{left:-30.7745812487736,right:30.7745812487736,bottom:-15.425952158618928,top:15.425952158618928,near:68.75920017369974,far:81.80530199208555}},{name:"Front",parallel:!0,location:[-5.9655123477652925,-80.2123006609122,1.4647385279359861],direction:[0,100,0],up:[0,0,1],target:[-5.9655123477652925,0,1.4647385279359861],frustum:{left:-25.052989707282478,right:25.052989707282478,bottom:-12.495021248481336,top:12.495021248481336,near:51.14122451247438,far:118.6941177203149}},{name:"Right",parallel:!0,location:[80.2123006609122,0,0],direction:[-100,0,0],up:[0,0,1],target:[0,0,0],frustum:{left:-30.890760619904402,right:30.890760619904402,bottom:-15.425952158618928,top:15.425952158618928,near:37.617465830266184,far:116.69121121361765}}],namedViews:[{name:"Village - Day",parallel:!0,location:[97.8977091680598,-201.7201319821271,113.34124440256542],direction:[-32,68,-35],up:[0,0,1],target:[2.5000000000000018,.9999999999999982,9],frustum:{left:-33.8109459160695,right:33.8109459160695,bottom:-30.918448808798793,top:30.918448808798793,near:101.42867902972856,far:648.5972146170853}},{name:"Village - Night",parallel:!0,location:[97.8977091680598,-201.7201319821271,113.34124440256542],direction:[-32,68,-35],up:[0,0,1],target:[2.5000000000000018,.9999999999999982,9],frustum:{left:-33.8109459160695,right:33.8109459160695,bottom:-30.918448808798793,top:30.918448808798793,near:8.551746330202075,far:1719.3657628011301}},{name:"Aerial - Village and mountain river",parallel:!0,location:[11.12761399608112,-61.699153323789545,85.51463837805423],direction:[-25,231,-140],up:[0,0,1],target:[.5,36.5,26],frustum:{left:-143.4683960401841,right:143.4683960401841,bottom:-71.95907011419897,top:71.95907011419897,near:23.063401374497552,far:207.57061237047796}}]};async function Vy(i){let{scene:e}=await new nh().setMeshoptDecoder(Em).parseAsync(i,""),{layers:t,objects:n,views:s,namedViews:r,offset:a,scale:o}=Tm;e.userData={layers:t,settings:{modelUnitSystem:2},views:s,namedViews:r},e.scale.setScalar(1/o),e.position.fromArray(a).multiplyScalar(-1/o);let l=0;if(e.traverse(c=>{if(!c.isMesh)return;let[u,f,h]=n[l++],[p,x,y]=c.userData.display||[160,160,160];c.name=f,c.userData.objectType=h,c.userData.attributes={layerIndex:u,drawColor:{r:p,g:x,b:y}}}),l!==n.length)throw new Error("Village display data is incomplete.");return e}async function Gy(i,e,t){let n=await new Promise(r=>i.toBlob(r,e==="jpg"?"image/jpeg":"image/png",t/100));if(!n)throw new Error("Image encoding failed.");let s=document.createElement("a");s.href=URL.createObjectURL(n),s.download="Japanese_Village_Snippet_"+new Date().toISOString().replace(/[-:.]/g,"").replace("T","_").slice(0,15)+"."+e,s.click(),setTimeout(()=>URL.revokeObjectURL(s.href),3e4)}var Yt={decode:Vy,download:Gy,destination:yi==="zh-CN"?"\u4E0B\u8F7D\u5F53\u524D\u4E3B\u89C6\u53E3\u56FE\u50CF":"Download the main viewport to your device.",message:{url:"../media/village.glb",filename:"Japanese Village.glb"},prepareColors(i){for(let e of i)e.autoColor=new Ie(e.object.userData.auto)}};var _n=i=>document.getElementById(i),Wy=16*1024*1024,jy=256*1024;function qy(i){return new Promise((e,t)=>{i.toBlob(n=>{if(!n){t(new Error("PNG encoding failed"));return}let s=new FileReader;s.onerror=()=>t(s.error),s.onload=()=>e(s.result.slice(s.result.indexOf(",")+1)),s.readAsDataURL(n)},"image/png")})}function Am(i,e,t,n){let s=window.chrome?.webview;if(!s&&!Yt)return;let r=_n("snippetDialog"),a=_n("snippetFormat"),o=_n("snippetScale"),l=_n("saveSnippet"),c=_n("snippetStatus");Yt&&a.querySelector("[value=tiff]").remove();let u=i.getContext(),f=Math.min(8192,u.getParameter(u.MAX_RENDERBUFFER_SIZE),i.capabilities.maxTextureSize),h=null;function p(M){let _=i.getPixelRatio()*M;return[Math.floor(e.clientWidth*_),Math.floor(e.clientHeight*_)]}function x(){for(let M of o.options){let[_,S]=p(Number(M.value));M.textContent=M.value+"\xD7  \xB7  "+_+" \xD7 "+S+" px",M.disabled=_<1||S<1||_>f||S>f||_*S>Wy}if(o.selectedOptions[0]?.disabled){let M=Array.from(o.options).filter(_=>!_.disabled);o.value=M.at(-1)?.value||""}_n("jpegSettings").hidden=a.value!=="jpg",_n("jpegValue").value=_n("jpegQuality").value+"%",l.disabled=!!h||!o.value||!t.loaded,o.value||(c.textContent=Me("snippetTooLarge"))}function y(M){let[_,S]=p(M),A=i.getPixelRatio(),T=document.createElement("canvas");T.width=_,T.height=S;let L=T.getContext("2d",{alpha:!1}),E=getComputedStyle(e),I=L.createLinearGradient(0,0,0,S);I.addColorStop(0,E.getPropertyValue("--viewport-top").trim()),I.addColorStop(1,E.getPropertyValue("--viewport-base").trim()),L.fillStyle=E.backgroundImage==="none"?E.backgroundColor:I,L.fillRect(0,0,_,S);try{if(M!==1&&i.setPixelRatio(A*M),u.drawingBufferWidth!==_||u.drawingBufferHeight!==S||u.isContextLost())throw new Error(Me("snippetTooLarge"));n(),L.drawImage(i.domElement,0,0)}finally{M!==1&&i.setPixelRatio(A),n()}return T}window.__readSnippetChunk=(M,_)=>h?.id===M?h.data.slice(_,_+jy):null;function g(M){h=null,c.textContent=M,a.disabled=o.disabled=_n("jpegQuality").disabled=!1,x()}s?.addEventListener("message",M=>{M.data?.type==="snippetResult"&&h&&M.data.id===h.id&&g(M.data.error?Me("snippetFailed",M.data.error):Me("snippetSuccess",M.data.filename))}),_n("openSnippet").onclick=()=>{!t.loaded||r.open||(_n("snippetDestination").textContent=Yt?Yt.destination:Me("snippetDestination",t.filename),h||(c.textContent=""),x(),r.showModal())},_n("closeSnippet").onclick=()=>r.close(),a.onchange=o.onchange=x,_n("jpegQuality").oninput=x;let m=new ResizeObserver(()=>{r.open&&!h&&x()});m.observe(e),window.addEventListener("beforeunload",()=>m.disconnect(),{once:!0}),_n("snippetForm").onsubmit=async M=>{if(M.preventDefault(),x(),l.disabled)return;let _=crypto.randomUUID();h={id:_,data:""},l.disabled=a.disabled=o.disabled=_n("jpegQuality").disabled=!0,c.textContent=Me("snippetBusy");try{let S=y(Number(o.value));try{if(Yt){await Yt.download(S,a.value,_n("jpegQuality").valueAsNumber),g(""),r.close();return}h.data=await qy(S)}finally{S.width=S.height=1}s.postMessage({type:"saveSnippet",id:_,format:a.value,quality:_n("jpegQuality").valueAsNumber,chars:h.data.length})}catch(S){g(Me("snippetFailed",S.message))}}}function Cm(i){let e=new Set,t=new Set,n=new Ie;for(let s of i){let r=s.originalMaterial;for(let o of Array.isArray(r)?r:[r])if(!e.has(o)){e.add(o),o.color?.convertSRGBToLinear(),o.emissive?.convertSRGBToLinear(),o.specularColor?.convertSRGBToLinear();for(let l of[o.map,o.emissiveMap,o.sheenColorMap,o.specularColorMap])l&&(l.colorSpace=Nt);s.object.isMesh||(o.toneMapped=!1)}let a=s.object.geometry.getAttribute("color");if(!(!a||t.has(a))){t.add(a);for(let o=0;o<a.count;o++)n.fromBufferAttribute(a,o).convertSRGBToLinear(),a.setXYZ(o,n.r,n.g,n.b);a.needsUpdate=!0}}}function Rm(i){let e=i.color;return e?new Ie().setRGB(e.r/255,e.g/255,e.b/255,Nt):new Ie(12106426)}function Pm(i,e,t){if(!i.object.isMesh){if(!["color","arctic","pen"].includes(t))return e;let a=e.clone();return a.color.copy(t==="color"?i.autoColor:new Ie(5464426)),t==="pen"&&a.color.set(0),a.vertexColors=!1,a}let n=e.name===mn.DEFAULT_MATERIAL_NAME&&!e.userData.id,s=n&&!e.vertexColors?Rm(i):e.color;if(t==="original"){if(!n)return e;let a=e.clone();return a.color.copy(s),a.metalness=.04,a.roughness=.65,a}if(t==="flat")return new On({color:s,map:e.map,vertexColors:e.vertexColors,toneMapped:!1,side:e.side,opacity:e.opacity,transparent:e.transparent,alphaMap:e.alphaMap,alphaTest:e.alphaTest,depthWrite:e.depthWrite});let r=bn;switch(t){case"shaded":return new js({color:Rm(i),side:r});case"pen":return new Ka({side:r});case"ghosted":return new Xa({color:12965083,opacity:.32,transparent:!0,depthWrite:!1,shininess:24,side:r});case"arctic":return new En({color:15921903,roughness:1,side:r});case"wire":return new On({color:3557716,wireframe:!0,side:r});case"color":return new En({color:i.autoColor,roughness:.48,side:r});default:return new En({color:13161179,metalness:.08,roughness:.42,side:r})}}var Xy=512*1024*1024,Im=384*1024,nr=null;function ca(i,e){nr===i&&(nr=null,clearTimeout(i.timer),i.signal?.removeEventListener("abort",i.abort),e?i.reject(e):i.resolve(i.buffer.buffer))}function Lm(i){clearTimeout(i.timer),i.timer=setTimeout(()=>{i.send({type:"cancelModelTransfer",transferId:i.id}),ca(i,new Error(Me("timeout")))},2e4),i.send({type:"modelChunkRequest",modelToken:i.token,transferId:i.id,offset:i.received})}function Dm(i,{signal:e,progress:t=()=>{},send:n=s=>window.chrome.webview.postMessage(s)}={}){return nr&&nr.abort(),new Promise((s,r)=>{let a=Number(i.bytes);if(!Number.isSafeInteger(a)||a<=0||a>Xy||!i.modelToken){r(new Error(Me("badTransfer")));return}if(e?.aborted){r(new DOMException("Transfer cancelled","AbortError"));return}let o={id:i.modelToken+":"+crypto.randomUUID(),token:i.modelToken,received:0,total:a,buffer:new Uint8Array(a),resolve:s,reject:r,send:n,signal:e,progress:t,timer:null,abort:null};o.abort=()=>{nr===o&&(o.send({type:"cancelModelTransfer",transferId:o.id}),ca(o,new DOMException("Transfer cancelled","AbortError")))},nr=o,e?.addEventListener("abort",o.abort,{once:!0});try{Lm(o)}catch(l){ca(o,l)}})}function Fm(i){let e=nr;if(!(!e||i?.transferId!==e.id)){if(i.type==="modelTransferError"){ca(e,new Error(i.message||Me("hostFailed")));return}if(i.type==="modelChunk")try{if(i.offset!==e.received||i.total!==e.total)throw new Error(Me("transferOrder"));if(typeof i.base64!="string"||i.base64.length>Im*4/3+4)throw new Error(Me("badChunk"));let t=atob(i.base64);if(!t.length||t.length>Im||e.received+t.length>e.total)throw new Error(Me("badLength"));let n=e.received;for(let s=0;s<t.length;s++)e.buffer[n+s]=t.charCodeAt(s);if(e.received+=t.length,!!i.done!=(e.received===e.total))throw new Error(Me("incomplete"));e.progress(e.received,e.total),i.done?ca(e):Lm(e)}catch(t){e.send({type:"cancelModelTransfer",transferId:e.id}),ca(e,t)}}}var He=(i,e="none",t="currentColor")=>'<path d="'+i+'" fill="'+e+'" stroke="'+t+'"/>',rn=(i,e,t,n)=>'<circle cx="'+i+'" cy="'+e+'" r="'+t+'" fill="'+n+'"/>',wt="url(#steel)",Rs="url(#yellow)",Jt="url(#blue)",Fd="url(#orange)",us=(i=wt,e=wt,t=wt)=>He("M2 6.8 12 2l10 4.8-10 5z",i)+He("M2 6.8v10.4l10 5V11.8z",e)+He("M22 6.8v10.4l-10 5V11.8z",t),Nd=(i,e="#ffffff75")=>He("M9 15 2 22l-1-1 7-7z",wt)+rn(14.5,9.5,7.3,e)+i,Nm=i=>He("M9 16C9 13 5 12 5 8a7 7 0 0 1 14 0c0 4-4 5-4 8Z",i)+He("M9 17h6v3l-2 2h-2l-2-2zm0 2h6",wt),Ky=He("M5 2h10l4 4v16H5z",wt)+He("M15 2v5h4M8 11h8m-8 4h8m-8 4h5"),Yy=He("M1 15 10 4l13 5-9 11Z",wt)+He("m4 11 13 5M7 8l13 5M5 17 14 6M10 18l9-11"),Jy=He("M4 2v18l5-5 4 7 3-2-4-7h7Z",wt),wo=i=>rn(12,12,10,i)+He("M5 10Q6 5 11 5","none","#ffffffbb"),Zy={pointer:Jy,properties:Ky,pan:He("M8 20C6 16 1 12 2 10Q3 8 7 12L5 5Q5 2 8 4l2 6-1-7Q10 0 12 2l1 8V3q2-3 3 0v8l2-6q2-2 3 0l-1 9-3 6v2H9Z",wt),orbit:He("M2 12a10 4 0 1 0 20 0 10 4 0 1 0-20 0M12 2a4 10 0 1 0 0 20 4 10 0 1 0 0-20")+He("M5 12 1 9v6Z",Jt)+rn(12,12,1.7,Fd),zoomIn:Nd(He("M10 9.5h9M14.5 5v9")),zoomOut:Nd(He("M10 9.5h9")),zoomSelected:Nd(rn(14.5,9.5,4,Rs)),fit:rn(12,12,6,wt)+He("M2 8V2h6L2 8m14-6h6v6Zm6 14v6h-6Zm-14 6H2v-6z","currentColor"),four:He("M2 3h20v18H2z",wt)+He("M12 3h10v9H12Z",Jt)+He("M12 3v18M2 12h20"),single:He("M2 3h20v18H2z",wt)+He("M2 3h20v4H2z",Jt),iso:us(Jt,"#74c0fc","#339af0"),top:us(Jt),front:us(wt,Jt),right:us(wt,wt,Jt),left:us(wt,wt,"#ced4da")+He("M1 6 6 2v3h6v2H6v3Z",Jt),back:us()+He("M22 5 17 1v3h-6v2h6v3Z",Jt),bottom:us()+He("M2 17l10-5 10 5-10 5Z",Jt),projection:He("M2 7 22 2v20L2 17Z",wt)+He("M2 7h10v10H2Z",Jt)+He("M12 7 22 2M12 17l10 5"),layers:He("m2 11 12 4 8-4v6l-8 5-11-5z",Jt)+He("m2 7 12 4 8-4v6l-8 5-11-5z",wt)+He("M2 2 22 7l-8 6L3 9z","#ff6b6b"),objects:rn(8,14,7,Jt)+He("M12 4h10v10H12Z",Rs)+He("M17 10l6 12H11z","#b197fc"),views:He("M2 5h20v15H2z",wt)+He("M5 8h14v9H5z",Jt)+He("M5 17l6-6 4 4 2-2 2 4Z","#94d82d")+rn(16,10,1.5,Rs),sun:rn(12,12,6,Fd)+He("M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2","none","#f59f00"),snippet:He("M1 7h5l2-4h8l2 4h5v13H1Z",wt)+rn(12,13,5,"#495057")+rn(12,13,3,Jt)+He("M3 5h3v2H3z",Rs),immersive:He("M9 3H2v7M2 3l8 8M15 3h7v7m0-7-8 8M2 14v7h7m-7 0 8-8m12 1v7h-7m7 0-8-8"),panels:He("M1 3h22v18H1z",wt)+He("M15 3h8v18h-8Z",Jt)+He("M17 7h4m-4 4h4m-4 4h4"),theme:rn(12,12,10,wt)+He("M12 2a10 10 0 0 1 0 20Z","#495057"),grid:Yy,section:us()+He("M1 13 11 7l12 5-10 6Z","#8ce99acc")+He("M2 8v9l10 5 10-5v-6"),showAll:Nm(Rs),hide:Nm("#91a7bc")+He("M2 22 22 2","none","#fa5252"),isolate:rn(12,12,9,"none")+rn(12,12,5,Rs)+He("M12 1v4m0 14v4M1 12h4m14 0h4"),restore:He("M5 9a8 8 0 1 1 0 7l-2 1a10 10 0 1 0 0-9L1 6v7l7-2z",Jt),locked:He("M6 10V7a6 6 0 1 1 12 0v3h-3V7a3 3 0 1 0-6 0v3Z",wt)+He("M4 10h16v12H4Z",Rs)+He("M12 15v3"),unlocked:He("M9 11V7a6 6 0 0 1 12 0v1h-3V7a3 3 0 0 0-6 0v4Z",wt)+He("M2 11h14v11H2Z",Rs),onlyOn:He("M2 3h20l-8 10v7l-4 2v-9z",Jt),expand:He("M3 3h18v18H3z",wt)+He("M6 12h12M12 6v12"),collapse:He("M3 3h18v18H3z",wt)+He("M6 12h12"),clear:He("M5 3 12 10 19 3 21 5 14 12 21 19 19 21 12 14 5 21 3 19 10 12 3 5Z",wt),wire:us("none","none","none")+He("M2 17l10-5V2m0 10 10 5"),shaded:wo(wt),original:wo(Fd),flat:wo("#ffd8a8"),ghosted:rn(9,14,8,"#74c0fc70")+rn(15,10,8,"#d0ebff88"),pen:He("m3 21 1-9 7-5 6 6-5 7Z",wt)+He("m11 7 6-6 6 6-6 6z","#495057")+He("m3 21 6-6")+rn(10,14,1.5,"#343a40"),concept:He("m2 10 10-6 10 6v10H2Z","#ffe8cc")+He("M2 10h20L12 4Z",Jt)+He("M6 20v-7h5v7M15 14h4v3h-4Z",wt),arctic:wo("#f1f3f5")+He("M12 5v14M6 9l12 6M6 15l12-6","none","#74c0fc"),clay:wo("#e3bfa6"),color:rn(12,8,6,"#ff6b6b")+rn(7,15,6,"#a9e34b")+rn(17,15,6,Jt)};function Um(){let e=Object.entries({steel:["#ffffff","#9ba6b1"],blue:["#d0ebff","#4dabf7"],yellow:["#fff9db","#ffcb19"],orange:["#fff4e6","#ff811c"]}).map(([n,[s,r]])=>'<radialGradient id="'+n+'" cx="28%" cy="22%" r="76%"><stop stop-color="'+s+'"/><stop offset="1" stop-color="'+r+'"/></radialGradient>').join(""),t=Object.entries(Zy).map(([n,s])=>'<symbol id="icon-'+n+'" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round">'+s+"</symbol>").join("");document.body.insertAdjacentHTML("beforeend",'<svg width="0" height="0" aria-hidden="true" style="position:absolute"><defs>'+e+t+"</defs></svg>")}function ir(i){let e="http://www.w3.org/2000/svg",t=document.createElementNS(e,"svg");t.setAttribute("aria-hidden","true"),t.setAttribute("class","icon");let n=document.createElementNS(e,"use");return n.setAttribute("href","#icon-"+i),t.append(n),t}var Bm=i=>i.trim().replace(/^_/,"").replace(/\s+/g,"").toLowerCase();function Om({commands:i,input:e,list:t,history:n}){let s=yi==="zh-CN",r=i.map(x=>({command:x,keys:[x.name,...x.aliases||[],x.label].filter(Boolean).map(Bm)})),a=[],o=-1,l,c=x=>{n.textContent=x};e.setAttribute("role","combobox"),e.setAttribute("aria-autocomplete","list"),e.setAttribute("aria-controls",t.id),e.autocomplete="off",e.spellcheck=!1,t.setAttribute("role","listbox"),t.setAttribute("aria-label",s?"\u53EF\u7528\u547D\u4EE4":"Available commands"),n.setAttribute("aria-live","polite");function u(){o=-1,a=[],t.hidden=!0,t.replaceChildren(),e.setAttribute("aria-expanded","false"),e.removeAttribute("aria-activedescendant")}function f(x){o=(x+a.length)%a.length;for(let g of t.children){let m=g===t.children[o];g.classList.toggle("active",m),g.setAttribute("aria-selected",m)}let y=t.children[o];e.setAttribute("aria-activedescendant",y.id),y.scrollIntoView({block:"nearest"})}function h(x){u(),e.value="",l=x,c(x.label&&x.name.toLowerCase()!==x.label.toLowerCase()?x.name+" \xB7 "+x.label:x.name),x.run()}function p(x=!1){u();let y=Bm(e.value);if(!y&&!x)return;let g=[],m=[];for(let{command:M,keys:_}of r)_.includes(y)?g.push(M):_.some(S=>S.startsWith(y))&&m.push(M);a=g.concat(m),a.length&&(a.forEach((M,_)=>{let S=document.createElement("button");S.type="button",S.tabIndex=-1,S.id=t.id+"-"+_,S.dataset.command=M.name,S.setAttribute("role","option");let A=document.createElement("span"),T=document.createElement("small");A.textContent=M.name,T.textContent=M.label||"",S.append(A,T),S.addEventListener("click",()=>h(M)),t.append(S)}),t.hidden=!1,e.setAttribute("aria-expanded","true"),f(0))}return u(),t.addEventListener("mousedown",x=>x.preventDefault()),document.addEventListener("pointerdown",x=>{document.activeElement===e&&x.target!==e&&!t.contains(x.target)&&e.blur()}),e.addEventListener("blur",u),e.addEventListener("focus",()=>p()),e.addEventListener("input",()=>p()),e.addEventListener("keydown",x=>{if(x.isComposing||x.keyCode===229||x.altKey||x.ctrlKey||x.metaKey)return;let y=x.key;y==="Tab"&&(x.shiftKey||o<0||e.value===a[o].name)||["ArrowDown","ArrowUp","Enter","Escape","Tab"].includes(y)&&(x.preventDefault(),x.stopPropagation(),y==="Escape"?(e.value="",e.blur()):y==="Enter"?o>=0?h(a[o]):e.value.trim()&&(c((s?"\u672A\u77E5\u547D\u4EE4\uFF1A":"Unknown command: ")+e.value.trim()),e.select()):y==="Tab"?(e.value=a[o].name,p()):y==="ArrowUp"&&!e.value&&l&&t.hidden?(e.value=l.name,p()):t.hidden?p(!0):f(o+(y==="ArrowDown"?1:-1)))}),c}var St=i=>document.getElementById(i),Eo={wire:"wire",shaded:"shaded",original:"rendered",ghosted:"ghosted",pen:"pen",concept:"concept",arctic:"arctic",flat:"materialColors",clay:"clay",color:"objectColors"},rh=["iso","top","front","right","left","back","bottom"],km={standard:"pan orbit zoomIn zoomOut fit zoomSelected | four views | hide showAll isolate section | layers properties sun",setView:"iso top front right left back bottom | projection views | fit zoomSelected",display:Object.keys(Eo).join(" ")+" | grid section",select:"pointer clear objects properties | zoomSelected isolate hide showAll",layout:"four single | top iso front right | fit projection views",visibility:"hide showAll isolate restore | section grid layers objects",render:"original concept arctic pen | sun views | snippet immersive"},$y={layers:"layers",objects:"objects",properties:"properties",views:"namedViews",sun:"sun"},ah=i=>i[0].toUpperCase()+i.slice(1);function zm({state:i,chooseView:e,applyMode:t,panel:n,setTool:s,zoom:r,fit:a,zoomSelected:o,hide:l,clear:c,projection:u,layout:f}){Um();for(let N of document.querySelectorAll("[data-icon]"))N.prepend(ir(N.dataset.icon)),N.title&&N.matches("button")&&N.setAttribute("aria-label",N.title);let h={pointer:()=>s("pointer"),pan:()=>s("pan"),orbit:()=>s("orbit"),zoomIn:()=>r(1.35),zoomOut:()=>r(1/1.35),fit:a,zoomSelected:o,hide:l,clear:c,projection:u,four:()=>f(!0),single:()=>f(!1)},p={showAll:"showAll",isolate:"isolate",section:"sectionToggle",restore:"resetVisibility",grid:"grid",snippet:"openSnippet",immersive:"enterImmersive"},x=[],y=new Map;function g(N,k,$,ae,Ve=[]){let Re={name:k,label:Me($),run:ae,aliases:Ve};x.push(Re),y.set(N,Re)}let m={four:"fourView",single:"singleView",projection:"projectionTip",restore:"restoreTip",snippet:"saveImage",showAll:"showAllTip",section:"sectionTip",grid:"gridTip",isolate:"isolateTip",fit:"fitTip"},M={four:"4View",single:"MaxViewport",orbit:"RotateView",fit:"ZoomExtents",showAll:"Show",restore:"RestoreVisibility",clear:"SelNone",snippet:"ViewCaptureToFile",section:"ClippingPlane",immersive:"FullScreen",pointer:"Select"},_={fit:["ZE"],zoomSelected:["ZS"],four:["4Viewports"],clear:["SelNone"],snippet:["SaveImage"],showAll:["ShowAll"]};for(let[N,k]of Object.entries(p))h[N]=()=>St(k).click();for(let[N,k]of Object.entries(h))g(N,M[N]||ah(N),m[N]||N,()=>{if(["hide","zoomSelected","isolate"].includes(N)&&!i.selected)return A(Me("selectFirst"));k()},_[N]);for(let[N,k]of Object.entries($y))g(N,N==="views"?"NamedView":ah(N),k,()=>n(N),N==="views"?["NamedViews"]:[]);for(let N of rh)g(N,N==="iso"?"Perspective":ah(N),N==="iso"?"perspective":N,()=>e(N),N==="iso"?["Iso"]:[]);for(let[N,k]of Object.entries(Eo))g(N,N==="wire"?"Wireframe":ah(k),k,()=>t(N));let S=St("commandInput"),A=Om({commands:x,input:S,list:St("commandList"),history:St("commandHistory")});St("commandDrop").onclick=()=>{S.focus(),S.dispatchEvent(new KeyboardEvent("keydown",{key:"ArrowDown"}))};function T(N,k=!1){let $=document.createElement("button"),ae=y.get(N);return $.dataset.tool=N,$.title=ae.label,$.setAttribute("aria-label",ae.label),$.append(ir(N)),k&&$.append(ae.label),rh.includes(N)&&($.dataset.view=N),N in Eo&&($.dataset.mode=N),$.onclick=()=>{A(ae.name.toLowerCase()===ae.label.toLowerCase()?ae.name:ae.name+" \xB7 "+ae.label),ae.run(),Z()},$}function L(N,k){N.replaceChildren();for(let $ of k.split(" "))if($==="|")N.append(document.createElement("hr"));else{let ae=T($);$==="fit"&&N===St("tools")&&(ae.id="fit"),N.append(ae)}}function E(N){for(let k of St("toolPages").children)k.setAttribute("aria-pressed",k.dataset.page===N);St("toolSelector").value=N,U.replaceChildren(),L(St("tools"),km[N]),St("tools").scrollLeft=0,X(),Z()}for(let N of Object.keys(km)){let k=document.createElement("button");k.dataset.page=N,k.textContent=Me(N),k.onclick=()=>E(N),St("toolPages").append(k),St("toolSelector").add(new Option(Me(N),N))}St("toolSelector").onchange=N=>E(N.target.value);let I=St("moreTools"),U=St("extraTools");function O(){U.hidden=!0,I.setAttribute("aria-expanded","false")}function X(){O();let N=St("tools");if(N.append(...U.children),I.hidden=!0,!(N.scrollWidth<=N.clientWidth))for(I.hidden=!1;N.lastElementChild&&N.scrollWidth>N.clientWidth;)U.prepend(N.lastElementChild)}new ResizeObserver(X).observe(St("tools")),I.onclick=()=>{U.hidden=!U.hidden,I.setAttribute("aria-expanded",String(!U.hidden))},U.onclick=O,document.addEventListener("pointerdown",N=>{!U.contains(N.target)&&!I.contains(N.target)&&O()}),document.addEventListener("keydown",N=>{N.key==="Escape"&&!U.hidden&&(O(),I.focus(),N.preventDefault(),N.stopImmediatePropagation())}),L(St("palette"),"pointer pan orbit fit | top iso front right left back bottom projection | wire shaded original ghosted concept pen arctic clay flat color | grid section");let J=document.createElement("details"),H=document.createElement("summary");H.textContent=Me("setView"),J.append(H,...rh.map(N=>T(N,!0))),St("menuViews").append(J);for(let N of Object.keys(Eo))St("menuModes").append(T(N,!0));function Z(){let N={four:i.four,single:!i.four,section:i.section,grid:i.grid,isolate:i.isolated,projection:i.ortho,pan:i.tool==="pan",orbit:i.tool==="orbit",pointer:i.tool==="pointer"};for(let k of document.querySelectorAll("[data-tool]")){let $=k.dataset.tool,ae=$ in Eo?$===i.mode:rh.includes($)?$===i.view:N[$];ae!==void 0&&k.setAttribute("aria-pressed",!!ae),["isolate","zoomSelected","hide","clear"].includes($)&&(k.disabled=!i.selected),$==="snippet"&&(k.disabled=St("openSnippet").disabled)}St("fourView").setAttribute("aria-pressed",!!i.four),St("singleView").setAttribute("aria-pressed",!i.four),St("modeIcon").querySelector("use").setAttribute("href","#icon-"+i.mode);for(let k of["sectionToggle","grid","isolate"])St(k).setAttribute("aria-pressed",St(k).classList.contains("active"))}E("standard");let se=St("splitter"),re=N=>{let k=Math.min(Math.max(210,N),Math.floor(innerWidth*.5));St("sidebar").style.setProperty("--dock-width",k+"px"),se.setAttribute("aria-valuenow",k)};return se.onpointerdown=N=>se.setPointerCapture(N.pointerId),se.onpointermove=N=>{se.hasPointerCapture(N.pointerId)&&re(innerWidth-N.clientX)},se.onkeydown=N=>{["ArrowLeft","ArrowRight"].includes(N.key)&&(re(St("sidebar").offsetWidth+(N.key==="ArrowLeft"?10:-10)),N.preventDefault())},se.ondblclick=()=>St("sidebar").style.removeProperty("--dock-width"),{sync:Z,log:A}}function oh(){let i=St("sunDial"),e=i.getContext("2d"),t=getComputedStyle(i).color,n=St("azimuth").valueAsNumber*Math.PI/180;e.setTransform(2,0,0,2,188,188),e.clearRect(-94,-94,188,188),e.strokeStyle=t,e.fillStyle=t,e.font="12px Segoe UI",e.textAlign="center",e.textBaseline="middle";for(let[s,r,a]of[["N",0,-84],["S",0,84],["E",84,0],["W",-84,0]])e.fillText(s,r,a);e.save();for(let s=0;s<72;s++)e.globalAlpha=s%9===0?.9:.42,e.beginPath(),e.moveTo(0,-72),e.lineTo(0,s%9===0?-61:-68),e.stroke(),e.rotate(Math.PI/36);e.restore(),e.beginPath(),e.arc(0,0,58,0,Math.PI*2),e.strokeStyle="#8995a5",e.stroke(),e.save(),e.rotate(n),e.strokeStyle="#e78a15",e.lineWidth=2,e.beginPath(),e.moveTo(0,0),e.lineTo(0,-58),e.stroke(),e.fillStyle="#ffcf37",e.beginPath(),e.arc(0,-58,8,0,2*Math.PI),e.fill(),e.stroke(),e.restore(),e.beginPath(),e.arc(0,0,3,0,Math.PI*2),e.fill()}var Qy=[["top",[0,0,1],"X","Y"],["front",[0,-1,0],"X","Z"],["right",[1,0,0],"Y","Z"]],Hm={X:"#a53129",Y:"#216d41",Z:"#205f9a"};function eS(i,e,t,n){let s=Object.keys(Hm).find(r=>r!==e&&r!==t);i.save(),i.scale(n,n),i.translate(20,i.canvas.height/n-19),i.font='bold 11px "Segoe UI", sans-serif',i.textAlign="center",i.textBaseline="middle";for(let[r,a,o]of[[e,1,0],[t,0,-1],[s,0,0]]){i.strokeStyle=i.fillStyle=Hm[r],i.lineWidth=2,i.beginPath(),i.moveTo(0,0),i.lineTo(a*19,o*19),i.stroke();let l=a*26-(r===s?6:0),c=o*26+(r===s?6:0);i.lineWidth=2.5,i.strokeStyle="#e9edeb",i.strokeText(r,l,c),i.fillText(r,l,c)}i.restore()}function Vm({container:i,renderer:e,drawCamera:t,invalidate:n,bounds:s,maximize:r}){let a=[],o=!1;function l([p,x,y,g]){let m=document.createElement("section");m.className="aux-view "+p;let M=document.createElement("canvas");M.setAttribute("aria-label",Me(p));let _=document.createElement("button");_.type="button",_.className="aux-title",_.textContent=Me(p),_.title=yi==="zh-CN"?"\u53CC\u51FB\u6700\u5927\u5316\u89C6\u56FE":"Double-click to maximize viewport",_.ondblclick=()=>r(p,A,T.target),_.onclick=E=>{E.detail||r(p,A,T.target)},m.append(M,_),i.append(m);let S=new B(...x),A=new Qn(-1,1,1,-1,.001,200);A.up.set(0,g==="Y"?1:0,g==="Z"?1:0),A.position.copy(S).multiplyScalar(20);let T=new sa(A,M);T.enableRotate=!1,T.mouseButtons.LEFT=T.mouseButtons.RIGHT=An.PAN,T.touches.ONE=zn.PAN,T.zoomToCursor=!0,T.minZoom=.02,T.maxZoom=2e3;let L={section:m,canvas:M,ctx:M.getContext("2d"),camera:A,controls:T,direction:S,horizontal:y,vertical:g,dirty:!0,fit:!0,width:10,height:10};return T.addEventListener("change",()=>{L.dirty||(L.dirty=!0,n())}),L}function c(p){if(!(o||!!a.length===p)){if(p)for(let x of Qy)a.push(l(x));else{for(let x of a)x.controls.dispose(),x.canvas.width=x.canvas.height=0,x.section.remove();a.length=0}n()}}function u(){if(a.length){for(let p of a)p.dirty=!0;n()}}function f(){for(let p of a)p.fit=!0;u()}function h(){let p=e.domElement;if(!a.length||!p.width||!p.height)return;let x=p.width/p.height,y;for(let g of a){let{section:m,canvas:M,camera:_,controls:S,horizontal:A,vertical:T,ctx:L}=g;if(!(!g.dirty&&M.width===p.width&&M.height===p.height)&&!(!m.clientWidth||!m.clientHeight)){if(g.fit&&(y??(y=s()),!y.isEmpty())){let E=y.getSize(new B);g.width=E[A.toLowerCase()],g.height=E[T.toLowerCase()],y.getCenter(S.target),_.position.copy(S.target).addScaledVector(g.direction,10+E.length()),_.far=Math.max(200,20+3*E.length()),_.zoom=1,S.update(),g.fit=!1}_.top=Math.max(.01,g.height/2,g.width/(2*x))*1.09,_.bottom=-_.top,_.right=_.top*x,_.left=-_.right,_.updateProjectionMatrix(),t(_),M.width!==p.width&&(M.width=p.width),M.height!==p.height&&(M.height=p.height),L.globalCompositeOperation="copy",L.drawImage(p,0,0),L.globalCompositeOperation="source-over",eS(L,A,T,e.getPixelRatio()),g.dirty=!1}}}return{setEnabled:c,dirty:u,fit:f,render:h,dispose(){c(!1),o=!0}}}var lh=class{constructor(){this.size=new ke,this.target=new hn(1,1,{colorSpace:Nt,depthTexture:new Zn(1,1,Dn)}),this.material=new pn({depthTest:!1,depthWrite:!1,uniforms:{colors:{value:this.target.texture},depths:{value:this.target.depthTexture},texel:{value:new ke},radius:{value:1},projection:{value:new ke},supersample:{value:!1}},vertexShader:`varying vec2 vUv;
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
        }`}),this.quad=new vt(new mi(2,2),this.material),this.quad.frustumCulled=!1,this.camera=new rs}render(e,t,n,s=1){let{x:r,y:a}=e.getDrawingBufferSize(this.size),o=e.getPixelRatio(),l=o<1.5&&r*a<=2097152&&2*Math.max(r,a)<=e.capabilities.maxTextureSize?2:1;this.target.setSize(r*l,a*l);let c=this.material.uniforms;c.texel.value.set(1/(l*r),1/(l*a)),c.radius.value=Math.max(1,Math.round(.68*s*o*l)),c.supersample.value=l===2;let u=2/(l*a*Math.abs(n.projectionMatrix.elements[5])),f=n.far-n.near;n.isOrthographicCamera?c.projection.value.set(u/f,0):c.projection.value.set(u*n.far/f,u);let h=e.getRenderTarget();e.setRenderTarget(this.target);try{e.render(t,n)}finally{e.setRenderTarget(h)}e.render(this.quad,this.camera)}dispose(){this.target.dispose(),this.quad.geometry.dispose(),this.material.dispose()}};var oe=i=>document.getElementById(i),pa=i=>window.chrome?.webview?.postMessage(i),W={four:!1,tool:"pointer",classic:!1,records:[],layers:[],selected:null,mode:"original",tab:"layers",isolated:!1,section:!1,sectionAxis:"X",scale:1,unit:"",loading:!1,loaded:!1,warnings:[],filename:"",bytes:0,disposed:!1,grid:!0,penWeight:1,savedViewIndex:-1,ortho:!1,view:"iso"},fh=[],Fo,No,ki,Nn,zd=new B(0,0,1);function da(){ki?.dirty(),fs()}function ha(i){i&&!W.loaded||(W.four=i,oe("panes").classList.toggle("four",i),ki.setEnabled(i),i&&!["iso","saved"].includes(W.view)&&ua("iso"),Nn?.sync(),fa())}var Ui,sr=new B(-8,-10,16),mt,yn,ve,lt,un,ri,rr,Ps,si,ii,Hd,Vd,Ud=!1,Cs=0,Gd=null,To=null,hh,Un=oe("viewport"),ma=new no;ma.params.Line.threshold=.035;ma.params.Points.threshold=.05;var ph=new ke,Po=new wn(new B(1,0,0),0),Wd=new Set;function Ao(i,e,t){let n=oe("loading");n.title=i,oe("loadingDetail").textContent=i+" \xB7 "+e,n.classList.toggle("transferring",t!==void 0),t!==void 0&&n.style.setProperty("--received",100*t+"%")}function jd(i){return typeof i=="string"?i:i?.error?.message||i?.message||Me("parseError")}function Km(i){document.body.classList.toggle("immersive",i),ki?.dirty(),lt&&Lo(),si&&(si.visible=!i&&W.grid),ii&&(ii.visible=!i&&Is(W.selected.object)),oe(i?"exitImmersive":"enterImmersive").focus(),fa()}function Io(i){i&&!W.loaded||(window.chrome?.webview?pa({type:i?"enterImmersive":"exitImmersive"}):i?document.documentElement.requestFullscreen().catch(console.warn):document.fullscreenElement&&document.exitFullscreen().catch(console.warn))}function mh(i){document.body.classList.contains("immersive")&&Io(!1),oe("enterImmersive").disabled=!0,oe("openSnippet").disabled=!0,oe("loading").hidden=!0,oe("error").hidden=!1,oe("errorDetail").textContent=jd(i),W.loading=!1,W.loaded=!1,oe("status").textContent=Me("previewFailed"),pa({type:"error",message:jd(i)})}function qd(i,e=[]){let t=new Map;for(let s of e){let r=typeof s=="string"?s:[s?.type,s?.message].filter(Boolean).join(" \u2014 ");r&&t.set(r,(t.get(r)||0)+1)}let n=oe("decoderMessages");n.replaceChildren();for(let[s,r]of t){let a=document.createElement("li");a.textContent=r===1?s:s+" (\xD7"+Pn(r)+")",n.append(a)}oe("decoderDetails").open=!1,oe("decoderDetails").hidden=t.size===0,W.warnings=[...new Set(i.filter(Boolean))],oe("warnings").hidden=W.warnings.length===0&&t.size===0,oe("warningText").textContent=W.warnings.join("  \xB7  ")}function Jd(i=ve){W.mode==="pen"?(Fo??(Fo=new th),Fo.render(mt,yn,i,W.penWeight)):W.mode==="concept"?(No??(No=new lh),No.render(mt,yn,i)):mt.render(yn,i)}function fs(){Ud||W.disposed||!mt||(Ud=!0,requestAnimationFrame(()=>{Ud=!1,!W.disposed&&(lt.update(),W.four&&W.loaded&&!document.body.classList.contains("immersive")&&ki.render(),Jd(),lS())}))}function Ym(){let i=Math.max(1,Un.clientWidth)/Math.max(1,Un.clientHeight),e=W.ortho?new Qn(-6*i,6*i,6,-6,.01,2e4):new Kt(38,i,.01,2e4);return e.up.set(0,0,1),e}function tS(){yt.DEFAULT_UP.set(0,0,1),mt=new Kc({antialias:!0,alpha:!0,powerPreference:"high-performance"}),mt.setPixelRatio(Math.min(window.devicePixelRatio,2)),Yt&&(mt.domElement.addEventListener("wheel",s=>{!document.hasFocus()&&!document.fullscreenElement&&s.stopImmediatePropagation()},{capture:!0,passive:!0}),mt.domElement.addEventListener("pointerdown",()=>mt.domElement.focus({preventScroll:!0}))),mt.outputColorSpace=Nt,mt.toneMapping=Xr,mt.toneMappingExposure=1,mt.shadowMap.enabled=!0,mt.shadowMap.type=Ks,mt.localClippingEnabled=!0,Un.insertBefore(mt.domElement,Un.firstChild),mt.domElement.tabIndex=-1,yn=new $i,ve=Ym(),ve.position.set(13,-17,12),rS(mt.domElement),Qm();let i=new na(mt),e=new $c;yn.environment=i.fromScene(e,.04).texture,e.dispose(),i.dispose(),yn.environmentIntensity=.28,yn.add(new $a(16777215,11515066,.66)),Ui=new Pi(16777215,1.6),Ui.position.copy(sr),Ui.castShadow=!0,Ui.shadow.mapSize.set(2048,2048),Object.assign(Ui.shadow.camera,{left:-10,right:10,top:10,bottom:-10,near:.1,far:80}),Ui.shadow.normalBias=.025,Ui.shadow.bias=-2e-4,yn.add(Ui);let t=new Pi(16777215,.33);t.position.set(10,6,8),yn.add(t),ri=new Xn,yn.add(ri),Ps=new vt(new mi(2e3,2e3),new qa({opacity:.16})),Ps.receiveShadow=!0,yn.add(Ps),si=new io(20,20,7899287,6452357),si.rotation.x=Math.PI/2,si.material.transparent=!0,si.material.opacity=.19,si.material.depthWrite=!1,yn.add(si),ki=Vm({container:oe("panes"),renderer:mt,drawCamera:Jd,invalidate:fs,bounds:ds,maximize(s,r,a){ha(!1),vh(!0,r.up),ve.copy(r),lt.target.copy(a),W.view=s,lt.update(),ko(),fa()}}),Vd=new ResizeObserver(fa),Vd.observe(Un),mt.domElement.addEventListener("webglcontextlost",s=>{s.preventDefault(),mh(Me("contextLost"))});let n=null;mt.domElement.addEventListener("pointerdown",s=>{n={x:s.clientX,y:s.clientY,button:s.button}}),mt.domElement.addEventListener("pointerup",s=>{if(document.body.classList.contains("immersive")||!n||n.button!==0||Math.hypot(s.clientX-n.x,s.clientY-n.y)>5||W.tool!=="pointer")return;let r=Xd(s);ga(r?W.records.find(a=>a.object===r.object):null)}),mt.domElement.addEventListener("pointermove",nS),mt.domElement.addEventListener("pointerleave",()=>oe("coords").textContent=""),mt.domElement.addEventListener("dblclick",s=>{let r=Xd(s);r&&Oo(new Gt().setFromObject(r.object))}),fa()}var Bd=new wn,ch=new B;function nS(i){if(!W.loaded||document.body.classList.contains("immersive"))return;let e=mt.domElement.getBoundingClientRect();ph.set(2*(i.clientX-e.left)/e.width-1,1-2*(i.clientY-e.top)/e.height),ma.setFromCamera(ph,ve);let t=["front","back"].includes(W.view)?"y":["right","left"].includes(W.view)?"x":"z";Bd.normal.set(0,0,0)[t]=1,Bd.constant=-ri.position[t];let n=ma.ray.intersectPlane(Bd,ch);n&&ch.sub(ri.position).divideScalar(W.scale),oe("coords").textContent=n?["x","y","z"].map(s=>s+" "+Pn(Math.abs(ch[s])<1e-7?0:ch[s])).join("    "):""}function fa(){if(!mt)return;let i=Math.max(1,Un.clientWidth),e=Math.max(1,Un.clientHeight);if(mt.setSize(i,e),ve.view?.enabled&&(ve.view.fullWidth=ve.view.width=i/e),ve.isPerspectiveCamera)ve.aspect=i/e;else{let t=ve.top-ve.bottom;ve.left=-t*i/e/2,ve.right=-ve.left}ve.updateProjectionMatrix(),fs()}function Is(i){for(let e=i;e;e=e.parent)if(!e.visible)return!1;return!0}function ds(i=!0){let e=new Gt,t=new Gt;for(let n of W.records)i&&!Is(n.object)||(n.object.geometry.boundingBox||n.object.geometry.computeBoundingBox(),n.object.geometry.boundingBox&&e.union(t.copy(n.object.geometry.boundingBox).applyMatrix4(n.object.matrixWorld)));return e}function Oo(i,e){if(!i||i.isEmpty())return;ve.clearViewOffset();let t=i.getCenter(new B),n=i.getSize(new B),s=Math.max(n.length()/2,.01),r={iso:[1,-1.3,.9],front:[0,-1,1e-4],right:[1,0,1e-4],top:[0,-1e-4,1],left:[-1,0,0],back:[0,1,0],bottom:[0,1e-4,-1]},a=e?new B(...r[e]).normalize():ve.position.clone().sub(lt.target).normalize(),o=Math.max(1,Un.clientWidth)/Math.max(1,Un.clientHeight),l=new B().crossVectors(ve.up,a).normalize(),c=new B().crossVectors(a,l),u=new B,f=Math.tan(Rn.degToRad((ve.fov||38)/2)),h=.01,p=.01;for(let x of[i.min.x,i.max.x])for(let y of[i.min.y,i.max.y])for(let g of[i.min.z,i.max.z]){u.set(x,y,g).sub(t);let m=Math.max(Math.abs(u.dot(c)),Math.abs(u.dot(l))/o);p=Math.max(p,m),h=Math.max(h,u.dot(a)+m/f)}ve.isPerspectiveCamera?(h*=1.09,ve.position.copy(t).addScaledVector(a,h),ve.near=Math.max(1e-5,h/2e3),ve.far=Math.max(200,h*100)):(ve.zoom=1,ve.top=p*1.09,ve.bottom=-ve.top,ve.right=ve.top*o,ve.left=-ve.right,ve.position.copy(t).addScaledVector(a,s*4+10),ve.near=1e-5,ve.far=Math.max(200,s*100)),lt.target.copy(t),ve.lookAt(t),ve.updateProjectionMatrix(),lt.update(),fs()}function xh(i){un&&(un.updateWorldMatrix(!0,!0),Oo(ds(),i))}function Xd(i){if(!W.loaded||!mt)return null;let e=mt.domElement.getBoundingClientRect();return ph.set((i.clientX-e.left)/e.width*2-1,-(i.clientY-e.top)/e.height*2+1),ma.setFromCamera(ph,ve),ma.intersectObjects(W.records.filter(t=>!uh(t)&&Is(t.object)).map(t=>t.object),!1).find(t=>!W.section||Po.distanceToPoint(t.point)>=0)||null}function uh(i){if(i.locked)return!0;for(let e=W.layers[i.layerIndex],t=0;e&&t++<=W.layers.length;e=or.get(e.parentLayerId))if(e.locked)return!0;return!1}function Zd(i){let e=W.layers[i],t=new Set;for(;e&&!t.has(e.id);){if(!e.on)return!1;t.add(e.id),e=or.get(e.parentLayerId)}return!0}function Jm(){let i=oe("liveBounds");if(!i)return;let e=ds();i.textContent=Me("bounds",e.isEmpty()?Me("noVisible"):$d(e.getSize(new B).divideScalar(W.scale)))}function ar(){let i=new Map;for(let e of W.records)i.has(e.layerIndex)||i.set(e.layerIndex,Zd(e.layerIndex)),e.object.visible=e.on&&i.get(e.layerIndex)&&(!W.isolated||e===W.selected);Jm(),Nn?.sync(),ii&&W.selected&&(ii.visible=!document.body.classList.contains("immersive")&&Is(W.selected.object)),Fn(),da()}function iS(){W.layers.forEach(i=>i.on=i.initial),W.records.forEach(i=>i.on=i.initial),W.isolated=!1,oe("isolate").classList.remove("active"),ar()}function Gm(){W.layers.forEach(i=>i.on=!0),W.records.forEach(i=>i.on=!0),W.isolated=!1,oe("isolate").classList.remove("active"),ar(),xh(),ki.fit()}function ga(i){if(W.selected=i,ii&&(yn.remove(ii),ii.geometry.dispose(),ii.material.dispose(),ii=null),oe("selection").hidden=!i,oe("isolate").disabled=!i,i){let e=new Gt().setFromObject(i.object);ii=new so(e,16776960),yn.add(ii),ii.visible=Is(i.object);let t=e.getSize(new B).divideScalar(W.scale);oe("selection").textContent=Me("selection",i.name,i.type,$d(t))}if(Nn?.sync(),lr(),ki?.dirty(),W.isolated){i||(W.isolated=!1,oe("isolate").classList.remove("active")),ar();return}Fn(),fs()}function Uo(i){return Array.isArray(i)?i:[i]}function sS(i){let e=new Map;i.map((n,s)=>{let r=n.object.userData.attributes?.id||`${n.type}:${n.name}:${s}`,a=e.get(r)||0;return e.set(r,a+1),{record:n,key:`${r}:${a}`}}).sort((n,s)=>n.key<s.key?-1:n.key>s.key?1:0).forEach(({record:n},s)=>{let r=(.57+s*.618033988749895)%1,a=[.53,.61,.47][Math.floor(s/12)%3];n.autoColor=new Ie().setHSL(r,.62,a,Nt)})}function Ro(i){i!=="concept"&&(No?.dispose(),No=null),i!=="pen"&&(Fo?.dispose(),Fo=null),W.mode=i,oe("panes").dataset.mode=i,oe("displayMode").value=i,Un.dataset.mode=i,oe("penOptions").hidden=i!=="pen",oe("unlitSun").hidden=!["pen","flat","wire"].includes(i);let e=i==="original"||i==="concept",t=e?"original":i;mt.toneMapping=e?oo:Xr,mt.toneMappingExposure=e?1.45:1,yn.environmentIntensity=e?.48:.28,Ps.visible=!["flat","ghosted","pen"].includes(i);for(let n of W.records){if(!n.modes[t]){let s=Uo(n.originalMaterial).map(r=>{let a=Pm(n,r,t);return a!==r&&Wd.add(a),a});n.modes[t]=Array.isArray(n.originalMaterial)?s:s[0]}n.object.material=n.modes[t],n.object.receiveShadow=n.object.isMesh&&(i==="arctic"||e&&n.object.userData.attributes?.receivesShadows!==!1),Uo(n.object.material).forEach(s=>{s.clippingPlanes=W.section?[Po]:[]})}Nn?.sync(),lr(),Fn(),da()}function gh(){let i=oe("sectionAxis").value;Po.normal.set(i==="X"?1:0,i==="Y"?1:0,i==="Z"?1:0);let e=ds(!1);if(!e.isEmpty()){let t=e.min[i.toLowerCase()],n=e.max[i.toLowerCase()],s=(Number(oe("sectionSlider").value)+100)/200;Po.constant=-(t+(n-t)*s)}for(let t of W.records)Uo(t.object.material).forEach(n=>{n&&(n.clippingPlanes=W.section?[Po]:[],n.needsUpdate=!0)});oe("sectionPanel").hidden=!W.section,oe("sectionToggle").classList.toggle("active",W.section),Nn?.sync(),da()}function Wm(){W.section=!W.section,gh()}function Zm(i){if(W.ortho===i)return;let e=lt.target.clone(),t=ve.position.clone().sub(e),n=Rn.degToRad(ve.fov||38)/2,s=W.ortho?(ve.top-ve.bottom)/(2*ve.zoom):t.length()*Math.tan(n),{near:r,far:a}=ve;vh(i,ve.up),ve.near=r,ve.far=a,i?(ve.top=s,ve.bottom=-s,ve.right=s*Un.clientWidth/Math.max(1,Un.clientHeight),ve.left=-ve.right):t.setLength(s/Math.tan(Rn.degToRad(ve.fov)/2)),ve.position.copy(e).add(t),ve.updateProjectionMatrix(),lt.target.copy(e),lt.update()}function rS(i){let e=null;i.addEventListener("pointerdown",t=>{if(!lt.enableRotate||!t.isPrimary||t.pointerType==="touch")return;let n=t.button===2&&t.ctrlKey&&t.shiftKey,s=t.button===2?lt.mouseButtons.RIGHT:t.button===0?lt.mouseButtons.LEFT:null;if(!n&&(s!==An.ROTATE||t.shiftKey||t.ctrlKey||t.metaKey))return;t.stopImmediatePropagation(),i.focus({preventScroll:!0}),i.setPointerCapture(t.pointerId);let r=ve.position.clone().sub(lt.target),a=n&&Xd(t)?.point||lt.target.clone(),o=r.length();if(!o)return;let l=new B(1,0,0).applyQuaternion(ve.quaternion),c=Math.hypot(r.x,r.y)<o*1e-5?Math.atan2(l.y,l.x):Math.atan2(r.x,-r.y);e={id:t.pointerId,camera:ve,x:t.clientX,y:t.clientY,pivot:a,azimuth:c,elevation:Math.atan2(r.z,Math.hypot(r.x,r.y)),distance:o,start:ve.position.clone().sub(a),inverse:ve.quaternion.clone().invert(),speed:Math.PI/Math.max(1,i.clientHeight)},$m()},!0),i.addEventListener("pointermove",t=>{t.pointerType==="touch"&&t.isPrimary&&lt.touches.ONE===zn.ROTATE&&ve.up.copy(zd);let n=e;if(!n||n.id!==t.pointerId||ve!==n.camera||!lt.enableRotate)return;let s=n.azimuth-(t.clientX-n.x)*n.speed,r=Math.PI/2-1e-4,a=Rn.clamp(n.elevation+(t.clientY-n.y)*n.speed,-r,r),o=new $t().setFromEuler(new Kn(Math.PI/2-a,0,s,"ZXY"));ve.up.copy(zd),ve.position.copy(n.start).applyQuaternion(n.inverse).applyQuaternion(o).add(n.pivot),lt.target.set(0,0,-n.distance).applyQuaternion(o).add(ve.position),lt.update(),fs()},!0),i.addEventListener("wheel",t=>{e&&e.camera===ve&&(t.preventDefault(),t.stopImmediatePropagation())},{capture:!0,passive:!1});for(let t of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(t,n=>{e?.id===n.pointerId&&(e=null)},!0)}function $m(){W.view==="saved"&&(ve.near=Math.min(ve.near,Math.max(1e-5,lt.target.distanceTo(ve.position)/5e3)),ve.updateProjectionMatrix())}function Qm(){lt=new sa(ve,mt.domElement),lt.zoomToCursor=!0,lt.minDistance=.02,lt.maxDistance=1e4,lt.addEventListener("change",fs),lt.addEventListener("start",$m)}function vh(i,e){lt.dispose(),W.ortho=i,ve=Ym(),Qm(),ve.up.copy(e).normalize()}function Kd(i){let e=fh[i],t=e.frustum,n=W.scale,s=new B(...e.direction).normalize();vh(e.parallel,new B(...e.up)),ve.position.fromArray(e.location).multiplyScalar(n).add(ri.position);let r=new B;e.target?.every(c=>Number.isFinite(c)&&Math.abs(c)<1e30)&&r.fromArray(e.target).multiplyScalar(n).add(ri.position);let a=r.sub(ve.position).dot(s);lt.target.copy(ve.position).addScaledVector(s,a>0?a:n*(t.near+t.far)/2);let o=Un.clientWidth/Math.max(1,Un.clientHeight),l=Math.max(t.top-t.bottom,(t.right-t.left)/o);ve.near=n*t.near,ve.far=n*t.far,e.parallel?(ve.top=l*n/2,ve.bottom=-ve.top,ve.right=ve.top*o,ve.left=-ve.right):ve.fov=Rn.radToDeg(2*Math.atan(l/(2*t.near))),ve.setViewOffset(o,1,(t.right+t.left)/(2*l),-(t.top+t.bottom)/(2*l),o,1),lt.maxDistance=Math.max(lt.maxDistance,lt.target.distanceTo(ve.position)*2),lt.update(),W.savedViewIndex=i,W.view="saved",ko()}function aS(i){let e=(un.userData.views||[]).filter(sd),t=(un.userData.namedViews||[]).filter(sd);fh=e.concat(t);let n=oe("savedViews");n.replaceChildren(),W.savedViewIndex=-1;for(let[r,a,o]of[[t,e.length,"namedViews"],[e,0,"viewports"]]){if(!r.length)continue;let l=document.createElement("h3");l.textContent=Me(o),n.append(l),r.forEach((c,u)=>{let f=document.createElement("button");f.dataset.savedView=a+u,f.title=f.textContent=c.name||Me("savedViews"),f.prepend(ir("views")),f.onclick=()=>{Kd(a+u),Nn.log(f.title)},n.append(f)})}if(!fh.length)return n.textContent=Me("noViews"),!1;let s=e.findIndex(r=>r.id===i);return Kd(s<0?0:s),!0}function ko(){let i=W.view==="saved",e=i?fh[W.savedViewIndex].name||Me("savedViews"):Me(W.view==="iso"?W.ortho?"parallel":"perspective":W.view);oe("viewTitle").textContent=e,Nn&&lr();for(let t of oe("savedViews").querySelectorAll("button"))t.setAttribute("aria-pressed",i&&Number(t.dataset.savedView)===W.savedViewIndex);for(let t of document.querySelectorAll("[data-view]"))t.classList.toggle("active",t.dataset.view===W.view),t.setAttribute("aria-pressed",t.dataset.view===W.view);for(let t of document.querySelectorAll("[data-projection]"))t.setAttribute("aria-pressed",t.dataset.projection==="parallel"===W.ortho);document.querySelector('.view-tabs [data-view="iso"]').textContent=W.view==="iso"?e:Me("perspective"),Lo(),Nn?.sync(),fs()}function Lo(){let i=W.view==="saved"||W.view==="iso";lt.enableRotate=i;let t=document.body.classList.contains("immersive")?"orbit":W.tool;lt.mouseButtons.LEFT=t==="pan"||!i?An.PAN:t==="orbit"||W.classic?An.ROTATE:null,lt.mouseButtons.RIGHT=i&&!W.classic?An.ROTATE:An.PAN,lt.touches.ONE=i&&t!=="pan"?zn.ROTATE:zn.PAN,mt.domElement.style.cursor=t==="pan"?"grab":t==="orbit"?"move":"default",oe("mouseStyle").textContent=W.classic?Me("classic"):"Rhino"}function ua(i){W.four&&i!=="iso"&&ha(!1),!["iso"].includes(i)&&W.tool==="orbit"&&(W.tool="pointer"),(W.view==="saved"||!ve.up.equals(zd))&&vh(i!=="iso",new B(0,0,1)),W.view=i,Zm(i!=="iso"),xh(i),ko()}function Od(){Zm(!W.ortho),(!W.ortho||W.view==="saved")&&(W.view="iso"),ko()}var oS=[["X",new B(1,0,0),"#a53129"],["Y",new B(0,1,0),"#216d41"],["Z",new B(0,0,1),"#205f9a"]],jm=new $t,kd=new B;function lS(){let i=oe("axes").getContext("2d");i.setTransform(2,0,0,2,0,0),i.clearRect(0,0,72,72),jm.copy(ve.quaternion).invert(),i.font="bold 11px Segoe UI",i.textAlign="center",i.textBaseline="middle";for(let[e,t,n]of oS){kd.copy(t).applyQuaternion(jm);let s=kd.x,r=-kd.y;i.beginPath(),i.moveTo(34,36),i.lineTo(34+22*s,36+22*r),i.lineWidth=2,i.strokeStyle=n,i.stroke(),i.lineWidth=2.5,i.strokeStyle="#e9edeb",i.strokeText(e,34+29*s,36+29*r),i.fillStyle=n,i.fillText(e,34+29*s,36+29*r)}}function $d(i){return`${Pn(i.x)} \xD7 ${Pn(i.y)} \xD7 ${Pn(i.z)}${W.unit?" "+W.unit:Me("modelUnits")}`}function Pn(i){return i.toLocaleString(yi,{maximumFractionDigits:Math.abs(i)<1?3:2})}function cS(i){let e=i?.modelUnitSystem,t={1:"\u03BCm",2:"mm",3:"cm",4:"m",5:"km",8:"in",9:"ft",10:"mi"};if(typeof e=="number")return t[e]||"";if(e&&typeof e.value=="number")return t[e.value]||"";let n=String(e?.name||e||"");return Object.entries({Millimeters:"mm",Centimeters:"cm",Kilometers:"km",Meters:"m",Inches:"in",Feet:"ft",Microns:"\u03BCm"}).find(([s])=>n.includes(s))?.[1]||""}var or=new Map,zo=new Set,Oi=new Set,Bo=null;function lr(){let i=oe("propertiesPanel"),e=W.selected;i.replaceChildren();let t=(r,a)=>{let o=document.createElement("div"),l=document.createElement("span"),c=document.createElement("span");l.textContent=Me(r),c.textContent=a,o.append(l,c),i.append(o)},n=e?W.layers[e.layerIndex]:Bo,s=oe("currentLayer");if(s.textContent=n?.name||"",s.title=s.textContent,n?.color&&s.style.setProperty("--swatch","rgb("+[n.color.r,n.color.g,n.color.b].join(",")+")"),e){t("nameHeading",e.name),t("typeHeading",e.type),t("layer",n?.name||"\u2014"),e.color&&t("colorHeading",[e.color.r,e.color.g,e.color.b].join(", "));let r=new Gt().setFromObject(e.object);t("objectBounds",$d(r.getSize(new B).divideScalar(W.scale)))}else{let r=document.createElement("p");r.textContent=Me("noSelection"),i.append(r)}t("views",oe("viewTitle").textContent),t("projectionLabel",Me(W.ortho?"parallel":"perspective")),t("displayMode",oe("displayMode").selectedOptions[0].textContent)}function Yd(i,e){let t=or.get(i.parentLayerId);for(let n=0;t&&n<W.layers.length;n++,t=or.get(t.parentLayerId))if(e(t))return!0;return!1}var Do=21,Bi=oe("tree").parentElement,vi=[],qm=-1,Xm=-1,bh=new Map;function Fn(){oe("countHeading").textContent=Me(W.tab==="layers"?"countHeading":"typeHeading");let i=oe("search").value.trim().toLocaleLowerCase(),e=W.tab==="layers"?W.layers:W.records,t=W.tab==="layers",n=oe("onlyOn").getAttribute("aria-pressed")==="true";oe("nameHeading").textContent=Me(t?"layer":"object");for(let s of["expandTree","collapseTree"])oe(s).hidden=!t,oe(s).disabled=!W.layers.some(r=>zo.has(r.id))||!!i;oe("treeSelected").textContent=Me("layerSelected",+!!(t?Bo:W.selected)),vi=e.filter(s=>i&&!s.name.toLocaleLowerCase().includes(i)||n&&!(t?Zd(s.index):Is(s.object))?!1:!t||!!i||!Oi.size||!Yd(s,r=>Oi.has(r.id))),oe("tree").style.height=vi.length?vi.length*Do+"px":"",oe("treeNote").textContent=Me(W.tab==="layers"?"layerCount":"objectCount",Pn(vi.length)),dh(!0)}function dh(i=!1){let e=oe("tree"),t=Math.min(vi.length,Math.floor(Bi.scrollTop/Do)),n=Math.max(0,t-6),s=Math.min(vi.length,t+Math.ceil(Bi.clientHeight/Do)+6);if(!i&&n===qm&&s===Xm)return;qm=n,Xm=s;let r=e.contains(document.activeElement)?document.activeElement:null,a=r?.closest("[data-index]")?.dataset.index,o=document.createElement("div");o.className="tree-window",o.style.top=n*Do+"px",e.replaceChildren(o);for(let l=n;l<s;l++){let c=vi[l],u=document.createElement("div");u.className="tree-row",u.setAttribute("role","treeitem"),u.dataset.index=l,u.setAttribute("aria-setsize",vi.length),u.setAttribute("aria-posinset",l+1);let f=W.tab==="layers",h=f?Zd(c.index):Is(c.object);u.classList.toggle("off",!h),u.classList.toggle("selected",f?c===Bo:c===W.selected);let p=document.createElement("input");p.type="checkbox",p.checked=c.on,p.setAttribute("aria-label",Me(f?"showLayer":"showObject")+c.name);let x=document.createElement("label");x.className="lamp",x.append(p,ir("showAll")),x.title=c.on&&!h&&!W.isolated?Me("disabledLayer"):Me("onHeading");let y=document.createElement("button");y.className="lock",y.title=Me("lock"),y.setAttribute("aria-label",y.title+" "+c.name);let g=f?Yd(c,T=>T.locked):uh({layerIndex:c.layerIndex});y.disabled=g,y.append(ir(g||c.locked?"locked":"unlocked")),y.setAttribute("aria-pressed",!!c.locked||g),y.onclick=()=>{c.locked=!c.locked,W.selected&&uh(W.selected)?ga(null):Fn()},p.addEventListener("change",()=>{c.on=p.checked,ar()});let m=document.createElement("span");m.className="swatch";let M=c.color;m.style.background=W.mode==="color"&&W.tab==="objects"&&c.autoColor?"#"+c.autoColor.getHexString():M?`rgb(${M.r},${M.g},${M.b})`:"#8e9bad";let _=document.createElement("button");_.className="tree-name",_.textContent=c.name,_.title=c.name,_.addEventListener("click",()=>{if(W.tab==="objects")uh(c)?Nn.log(Me("lock")):ga(c);else{Bo=c;let T=new Gt;for(let L of W.records){let E=W.layers[L.layerIndex];E&&(E===c||Yd(E,I=>I===c))&&Is(L.object)&&T.union(new Gt().setFromObject(L.object))}lr(),Fn(),Oo(T)}});let S=document.createElement("div");if(S.className="name-cell",W.tab==="layers"){let T=0,L=c.parentLayerId,E=new Set;for(;L&&T<8&&!E.has(L);){E.add(L);let I=or.get(L);if(!I)break;T++,L=I.parentLayerId}if(S.style.paddingLeft=T*10+"px",zo.has(c.id)&&!oe("search").value.trim()){let I=document.createElement("button");I.textContent=Oi.has(c.id)?"\u25B8":"\u25BE",I.className="twist",I.setAttribute("aria-expanded",!Oi.has(c.id)),I.setAttribute("aria-label",c.name),I.onclick=()=>{Oi.has(c.id)?Oi.delete(c.id):Oi.add(c.id),Fn()},S.append(I)}}let A=document.createElement("span");A.className="tree-count",A.textContent=W.tab==="layers"?String(bh.get(c.index)||0):c.type,S.append(_),u.append(S,x,y,m,A),o.append(u),String(l)===a&&(r.tagName==="INPUT"?p:_).focus({preventScroll:!0})}if(!vi.length){let l=document.createElement("p");l.className="tree-empty",l.textContent=W.loaded?Me("noMatches"):Me("treeWaiting"),e.append(l)}}function eg(){oe("metadata").textContent=Me("waiting"),oe("enterImmersive").disabled=!0,oe("openSnippet").disabled=!0,document.body.classList.contains("immersive")&&Io(!1),ga(null),W.isolated=!1;let i=new Set,e=new Set(Wd),t=new Set;un&&un.traverse(n=>{n.geometry&&i.add(n.geometry),n.material&&Uo(n.material).forEach(s=>e.add(s))}),W.records.forEach(n=>Uo(n.originalMaterial).forEach(s=>e.add(s)));for(let n of e){for(let s of Object.values(n||{}))s?.isTexture&&t.add(s);n?.dispose()}t.forEach(n=>n.dispose()),i.forEach(n=>n.dispose()),Wd.clear(),un&&ri.remove(un),un=null,W.records=[],W.layers=[],W.selected=null,W.loaded=!1,or.clear(),Oi.clear(),zo.clear(),Bo=null,oe("savedViews").replaceChildren(),oe("coords").textContent="",oe("units").textContent="",oe("search").value="",oe("onlyOn").setAttribute("aria-pressed","false"),lr(),bh.clear(),Bi.scrollTop=0,Fn(),qd([]),ri.position.set(0,0,0),ri.scale.setScalar(1),rr?.dispose(),rr?.workerSourceURL&&URL.revokeObjectURL(rr.workerSourceURL),rr=null}async function hS(i,e){rr=new eh().setLibraryPath("./rhino/").setWorkerLimit(1).setSubdivisionLevel(2),rr.manager.setURLModifier(s=>{let r=new URL(s,location.href);return["data:","blob:"].includes(r.protocol)||r.origin===location.origin?s:"data:,"});let t=rr,n=await new Promise((s,r)=>t.parse(i,s,r));if(e!==Cs||W.disposed){t.dispose();return}return n}async function Co(i){let e=++Cs;To?.abort(),To=new AbortController,clearTimeout(hh),eg(),Gd=i,W.filename=i.filename||Me("fallbackName"),W.bytes=i.bytes||0,W.loading=!0,oe("loading").hidden=!1,oe("error").hidden=!0,oe("warnings").hidden=!0,document.title=W.filename,oe("status").textContent=Me("reading"),Ao(Me("readFile"),Me("localOnly")),hh=setTimeout(()=>{e===Cs&&W.loading&&Ao(Me("stillLoading"),Me("largeModels"))},25e3);let t="model";try{let n;if(i.transport==="host-chunks")n=await Dm(i,{signal:To.signal,progress:(m,M)=>Ao(Me("readHost"),Me("transferProgress",Pn(m/1048576),Pn(M/1048576)),m/M)});else{let m=await fetch(i.url,{signal:To.signal,cache:"no-store"});if(!m.ok)throw new Error(Me("readFailed",m.status));n=await m.arrayBuffer()}if(e!==Cs)return;let s=new TextDecoder().decode(new Uint8Array(n,0,Math.min(32,n.byteLength)));if(!Yt&&!s.startsWith("3D Geometry File Format"))throw new Error(Me("badHeader"));let r=Number(s.slice(24).trim()),a=Yt?null:bm(n,r),o=r>=50?String(r/10):String(r||"");W.bytes=n.byteLength,Ao(Me("parseMeshes"),Me("parseProgress",Pn(n.byteLength/1048576))),t="decoder";let l=Yt?await Yt.decode(n):await hS(n,e);if(e!==Cs||W.disposed)return;un=l,ri.add(un),W.unit=cS(un.userData.settings),W.layers=(un.userData.layers||[]).map((m,M)=>({...m,index:M,name:m.name||Me("layerName",M+1),on:m.visible!==!1,initial:m.visible!==!1}));for(let m of W.layers)m.id&&or.set(m.id,m),m.parentLayerId&&zo.add(m.parentLayerId);oe("units").textContent=W.unit||Me("modelUnits"),un.traverse(m=>{if(m.isLight){m.visible=!1;return}if(!m.geometry||!(m.isMesh||m.isLine||m.isPoints||m.isSprite))return;let M=m.userData.attributes||{},_=M.mode?.value??M.mode,S=M.visible!==!1&&_!==1&&_!=="ObjectMode_Hidden",A=m.userData.objectType||(m.isMesh?"Mesh":m.isLine?"Curve":"Point"),T={object:m,name:m.name||`${A} ${W.records.length+1}`,type:A,layerIndex:M.layerIndex??0,initial:S,on:S,color:M.drawColor,originalMaterial:m.material,modes:{}};m.castShadow=m.isMesh&&M.castsShadows!==!1,m.receiveShadow=!1,W.records.push(T),bh.set(T.layerIndex,(bh.get(T.layerIndex)||0)+1)}),Yt?Yt.prepareColors(W.records):(Cm(W.records),sS(W.records));let c=un.userData.warnings||[],u=c.some(m=>m?.type==="missing mesh")?[Me("meshWarning")]:[];if(!W.records.length)throw qd(u,c),new Error(Me("noGeometry"));un.updateWorldMatrix(!0,!0),ar();let f=ds();f.isEmpty()&&(f=ds(!1),u.push(Me("allHidden")));let h=f.getSize(new B),p=f.getCenter(new B);W.scale=8/Math.max(h.x,h.y,h.z,1e-6),ri.scale.setScalar(W.scale),ri.position.copy(p).multiplyScalar(-W.scale),un.updateWorldMatrix(!0,!0);let x=ds(!1);Ps.position.z=x.min.z-.015,si.position.z=Ps.position.z+.005;let y=0;W.records.forEach(m=>{m.object.isMesh&&(y+=(m.object.geometry.index?.count||m.object.geometry.attributes.position?.count||0)/3)}),y>15e5&&u.push(Me("denseMesh"));let g=Yt?"GLB":"3DM "+o;oe("metadata").replaceChildren();for(let m of[Me("summary",Pn(W.records.length),Pn(W.layers.length)),Me("triangles",Pn(Math.round(y))),null,`${Pn(W.bytes/1048576)} MiB \xB7 ${g}`]){let M=document.createElement("div");m===null?M.id="liveBounds":M.textContent=m,oe("metadata").append(M)}Jm(),oe("enterImmersive").disabled=!1,oe("openSnippet").disabled=!Yt&&!window.chrome?.webview,W.loaded=!0,W.loading=!1,Ro(W.mode),gh(),aS(a)?Yt&&Kd(un.userData.views.length):(ua("iso"),ds().isEmpty()&&Oo(ds(!1),"iso")),oe("loading").hidden=!0,oe("status").textContent=Me("status",Pn(W.records.length),Pn(Math.round(y))),Nn.log(W.filename+"  \xB7  "+g+"  \xB7  "+Pn(W.bytes/1048576)+" MiB"),lr(),ki.fit(),qd(u,c),Fn(),pa({type:"modelLoaded",count:W.records.length})}catch(n){e===Cs&&n.name!=="AbortError"&&(/failed to fetch/i.test(jd(n))?mh(t==="decoder"?Me("decoderFailed"):Me("transferFailed")):mh(n))}finally{e===Cs&&clearTimeout(hh)}}function uS(){Am(mt,Un,W,Jd);let i=oe("penWeight");try{let _=Number(localStorage.getItem("Rhino3DQL.penWeight"));_>=Number(i.min)&&_<=Number(i.max)&&(i.value=_)}catch{}function e(){W.penWeight=i.valueAsNumber,oe("penValue").value=W.penWeight.toFixed(2)+" px",da()}e(),i.oninput=e,i.onchange=()=>{try{localStorage.setItem("Rhino3DQL.penWeight",i.value)}catch{}};function t(_=!1){let S=oe("azimuth"),A=oe("altitude");if(_)Ui.position.copy(sr),S.value=Math.round((Rn.radToDeg(Math.atan2(sr.x,sr.y))+360)%360),A.value=Math.round(Rn.radToDeg(Math.asin(sr.z/sr.length())));else{let T=Rn.degToRad(S.valueAsNumber),L=Rn.degToRad(A.valueAsNumber);Ui.position.set(Math.sin(T)*Math.cos(L),Math.cos(T)*Math.cos(L),Math.sin(L)).multiplyScalar(sr.length())}oe("azimuthValue").value=S.value+"\xB0",oe("altitudeValue").value=A.value+"\xB0",oh(),da()}oe("azimuth").oninput=oe("altitude").oninput=()=>t();let n=oe("sunDial");function s(_){let S=n.getBoundingClientRect(),A=_.clientX-S.x-S.width/2,T=_.clientY-S.y-S.height/2;Math.hypot(A,T)<3||(oe("azimuth").value=(Math.atan2(A,-T)*180/Math.PI+360)%360,t())}n.onpointerdown=_=>{n.setPointerCapture(_.pointerId),s(_)},n.onpointermove=_=>{n.hasPointerCapture(_.pointerId)&&s(_)},oe("resetSun").onclick=()=>t(!0),t(!0),oe("displayMode").onchange=_=>Ro(_.target.value);for(let _ of document.querySelectorAll("[data-view]"))_.onclick=()=>ua(_.dataset.view);let r=oe("viewMenu"),a=r.querySelector("summary");a.title=Me("viewTitleTip"),a.oncontextmenu=_=>{_.preventDefault(),r.open=!0},a.ondblclick=_=>{_.preventDefault(),r.open=!1,ha(!W.four)},oe("fourView").onclick=()=>ha(!0),oe("singleView").onclick=()=>ha(!1);for(let _ of r.querySelectorAll("[data-projection]"))_.onclick=()=>{_.dataset.projection==="parallel"!==W.ortho&&Od()};let o="layers";function l(_){o=_,oe("dockTitle").textContent=oe(_+"Tab").title,oe("propertiesPanel").hidden=_!=="properties",_==="properties"&&lr(),_==="sun"&&oh();let S=_==="layers"||_==="objects";oe("treePanel").hidden=!S,oe("viewsPanel").hidden=_!=="views",oe("sunPanel").hidden=_!=="sun";for(let A of document.querySelectorAll("[data-panel]")){let T=A.dataset.panel===_;A.classList.toggle("active",T),A.setAttribute("aria-pressed",T)}S&&_!==W.tab&&(W.tab=_,Bi.scrollTop=0,Fn())}document.querySelectorAll("[data-panel]").forEach(_=>_.onclick=()=>l(_.dataset.panel));function c(){l(W.tab),f.matches&&u(!1)}document.addEventListener("pointerdown",_=>{r.contains(_.target)||(r.open=!1),o==="views"&&!oe("sidebar").contains(_.target)&&!oe("toggleSidebar").contains(_.target)&&c()}),ko(),oe("resetVisibility").onclick=iS,oe("showAll").onclick=Gm,oe("allOn").onclick=Gm,oe("onlyOn").onclick=()=>{let _=oe("onlyOn");_.setAttribute("aria-pressed",_.getAttribute("aria-pressed")!=="true"),Bi.scrollTop=0,Fn()},oe("collapseTree").onclick=()=>{for(let _ of zo)Oi.add(_);Fn()},oe("expandTree").onclick=()=>{Oi.clear(),Fn()},oe("unlockAll").onclick=()=>{for(let _ of W.layers)_.locked=!1;for(let _ of W.records)_.locked=!1;Fn()},oe("sectionToggle").onclick=Wm,oe("sectionAxis").onchange=gh,oe("sectionSlider").oninput=gh,oe("search").oninput=()=>{Bi.scrollTop=0,Fn()},Bi.addEventListener("scroll",()=>dh(),{passive:!0}),Hd=new ResizeObserver(()=>dh()),Hd.observe(Bi),oe("tree").addEventListener("keydown",_=>{let S=_.target.closest("[data-index]");if(!S)return;let A=Number(S.dataset.index),T={ArrowUp:A-1,ArrowDown:A+1,Home:0,End:vi.length-1}[_.key];T===void 0||T<0||T>=vi.length||(_.preventDefault(),Bi.scrollTop=Math.max(0,T*Do-Bi.clientHeight/2),dh(),oe("tree").querySelector('[data-index="'+T+'"] '+(_.target.tagName==="INPUT"?"input":"button"))?.focus({preventScroll:!0}))}),oe("enterImmersive").onclick=()=>Io(!0),oe("exitImmersive").onclick=()=>Io(!1),document.addEventListener("fullscreenchange",()=>Km(!!document.fullscreenElement));function u(_){document.body.classList.toggle("sidebar-hidden",!_),oe("toggleSidebar").setAttribute("aria-expanded",_),fa()}let f=matchMedia("(max-width:620px)");u(!f.matches),f.addEventListener("change",()=>u(!f.matches)),oe("toggleSidebar").onclick=()=>u(document.body.classList.contains("sidebar-hidden"));function h(_){document.body.classList.toggle("light",_),oh(),oe("theme").lastElementChild.textContent=_?Me("dark"):Me("light")}let p;try{p=localStorage.getItem("Rhino3DQL.theme")}catch{}let x=matchMedia("(prefers-color-scheme: light)");h(p?p==="light":x.matches),x.addEventListener("change",()=>{p||h(x.matches)}),oe("theme").onclick=()=>{let _=!document.body.classList.contains("light");p=_?"light":"dark",h(_);try{localStorage.setItem("Rhino3DQL.theme",p)}catch{}},oe("grid").onclick=()=>{W.grid=!W.grid,si.visible=W.grid,oe("grid").classList.toggle("active",W.grid),Nn.sync(),da()},oe("isolate").onclick=()=>{W.selected&&(W.isolated=!W.isolated,oe("isolate").classList.toggle("active",W.isolated),ar(),Nn.sync())};function y(_){u(!0),l(_)}function g(_){_==="orbit"&&!["iso","saved"].includes(W.view)&&ua("iso"),W.tool=_,Lo(),Nn.sync()}function m(_){if(ve.isOrthographicCamera)ve.zoom=Rn.clamp(ve.zoom*_,.01,2e3);else{let S=ve.position.clone().sub(lt.target);ve.position.copy(lt.target).add(S.divideScalar(_))}ve.updateProjectionMatrix(),lt.update(),fs()}function M(){xh(),ki.fit()}Nn=zm({state:W,chooseView:ua,applyMode:Ro,panel:y,setTool:g,zoom:m,fit:M,layout:ha,zoomSelected:()=>Oo(new Gt().setFromObject(W.selected.object)),clear:()=>ga(null),projection:Od,hide:()=>{W.selected.on=!1,ga(null),ar()}}),oe("closeDock").onclick=()=>u(!1);try{W.classic=localStorage.getItem("Rhino3DQL.mouse")==="classic"}catch{}oe("mouseStyle").onclick=()=>{W.classic=!W.classic,Lo();try{localStorage.setItem("Rhino3DQL.mouse",W.classic?"classic":"rhino")}catch{}Nn.log(W.classic?Me("navigation"):Me("mouseTip"))},l("layers"),Lo(),oe("closeWarnings").onclick=()=>oe("warnings").hidden=!0,oe("retry").onclick=()=>{Gd&&Co(Gd)},document.addEventListener("keydown",_=>{if(oe("snippetDialog").open)return;if(_.ctrlKey&&_.shiftKey&&_.key.toLowerCase()==="s"){_.preventDefault(),oe("openSnippet").click();return}if(document.body.classList.contains("immersive")){_.key==="Escape"&&(_.preventDefault(),Io(!1));return}if(_.key==="Escape"&&W.tool!=="pointer"&&!_.target.closest?.("input,select")){g("pointer"),_.preventDefault();return}if(r.open&&_.key==="Escape"){r.open=!1,r.querySelector("summary").focus(),_.preventDefault();return}if(o==="views"&&_.key==="Escape"){c(),oe(f.matches?"toggleSidebar":W.tab+"Tab").focus(),_.preventDefault();return}if(_.key===" "&&_.target.closest?.("button,summary"))return;if(_.target.closest?.("input,textarea,select,[contenteditable=true]")){_.key==="Escape"&&(_.target.blur(),_.preventDefault());return}if(!(_.ctrlKey||_.altKey||_.metaKey||_.repeat))switch(_.key.toLowerCase()){case" ":case"escape":_.preventDefault(),pa({type:"close"});break;case"f11":_.preventDefault(),pa({type:"fullscreen"});break;case"f":M();break;case"f3":_.preventDefault(),y("properties");break;case"f7":_.preventDefault(),oe("grid").click();break;case"/":_.preventDefault(),oe("commandInput").focus();break;case"s":Wm();break;case"o":Od();break;case"t":oe("toggleSidebar").click();break;case"w":Ro(W.mode==="wire"?"original":"wire");break;case"c":Ro(W.mode==="color"?"original":"color");break;case"i":oe("isolate").click();break;case"1":case"2":case"3":case"4":ua(["iso","front","right","top"][Number(_.key)-1]);break}}),window.addEventListener("beforeunload",tg)}function tg(){W.disposed||(W.disposed=!0,Cs++,To?.abort(),clearTimeout(hh),eg(),ki?.dispose(),No?.dispose(),Fo?.dispose(),Hd?.disconnect(),lt?.dispose(),Vd?.disconnect(),yn?.environment?.dispose(),Ps?.geometry.dispose(),Ps?.material.dispose(),si?.geometry.dispose(),si?.material.dispose(),mt?.dispose())}try{if(tf(),tS(),uS(),Fn(),Yt)oe("enterImmersive").hidden=!document.fullscreenEnabled,Co(Yt.message);else if(window.chrome?.webview)window.chrome.webview.addEventListener("message",i=>{i.data?.type==="load"?Co(i.data):i.data?.type==="immersiveChanged"?Km(i.data.active):Fm(i.data)}),pa({type:"ready"});else{let i=new URLSearchParams(location.search).get("model");i?Co({url:i,filename:decodeURIComponent(i.split("/").pop()),bytes:0}):Ao(Me("waitForHost"),Me("openInExplorer"))}window.__rhinoViewer={state:W,loadModel:Co,dispose:tg,fitAll:xh,get scene(){return yn},get camera(){return ve}}}catch(i){mh(Me("graphicsError",i.message))}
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
