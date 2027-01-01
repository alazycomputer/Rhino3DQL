var Dp={command:["Command:","\u547D\u4EE4:"],commands:["List preview commands","\u5217\u51FA\u9884\u89C8\u547D\u4EE4"],commandHelp:["Type a command","\u8F93\u5165\u547D\u4EE4"],tools:["Toolbars","\u5DE5\u5177\u680F"],standard:["Standard","\u6807\u51C6"],display:["Display","\u663E\u793A"],layout:["Viewport Layout","\u89C6\u53E3\u5E03\u5C40"],visibility:["Visibility","\u53EF\u89C1\u6027"],render:["Render Tools","\u6E32\u67D3\u5DE5\u5177"],select:["Select","\u9009\u62E9"],left:["Left","\u5DE6"],back:["Back","\u540E"],bottom:["Bottom","\u5E95"],properties:["Properties","\u5C5E\u6027"],concept:["Concept","\u6982\u5FF5"],layer:["Layer","\u56FE\u5C42"],object:["Object","\u5BF9\u8C61"],fourView:["4 Viewports","\u56DB\u89C6\u56FE"],singleView:["Maximize viewport","\u6700\u5927\u5316\u89C6\u53E3"],onlyOn:["Filter visible items","\u4EC5\u663E\u793A\u53EF\u89C1\u9879"],expand:["Expand all layers","\u5C55\u5F00\u6240\u6709\u56FE\u5C42"],collapse:["Collapse all layers","\u6298\u53E0\u6240\u6709\u56FE\u5C42"],lock:["Lock selection in preview","\u9501\u5B9A\u9884\u89C8\u9009\u62E9"],unlockAll:["Unlock all in preview","\u5728\u9884\u89C8\u4E2D\u5168\u90E8\u89E3\u9501"],closePanel:["Close panel","\u5173\u95ED\u9762\u677F"],resizePanel:["Resize panel","\u8C03\u6574\u9762\u677F\u5927\u5C0F"],pan:["Pan","\u5E73\u79FB"],orbit:["Rotate view","\u65CB\u8F6C\u89C6\u56FE"],pointer:["Select objects","\u9009\u62E9\u5BF9\u8C61"],zoomIn:["Zoom in","\u653E\u5927"],zoomOut:["Zoom out","\u7F29\u5C0F"],zoomSelected:["Zoom selected","\u7F29\u653E\u81F3\u9009\u53D6\u5BF9\u8C61"],hide:["Hide selected object","\u9690\u85CF\u9009\u53D6\u5BF9\u8C61"],clear:["Deselect all","\u53D6\u6D88\u9009\u62E9"],world:["World","\u4E16\u754C"],layerSelected:["{0} selected","\u5DF2\u9009 {0} \u9879"],mouseTip:["Switch mouse controls \xB7 Rhino: right-drag to orbit around world Z, Ctrl+Shift+right-drag to orbit at cursor, Shift + right-drag to pan \xB7 Classic: left-drag to rotate, right-drag to pan","\u5207\u6362\u9F20\u6807\u64CD\u4F5C \xB7 Rhino \u53F3\u952E\u7ED5\u4E16\u754C Z \u8F74\u65CB\u8F6C\uFF0CCtrl+Shift+\u53F3\u952E\u7ED5\u5149\u6807\u5904\u65CB\u8F6C\uFF0CShift+\u53F3\u952E\u5E73\u79FB \xB7 \u7ECF\u5178 \u5DE6\u952E\u65CB\u8F6C\uFF0C\u53F3\u952E\u5E73\u79FB"],classic:["Classic","\u7ECF\u5178"],readOnly:["Read-only","\u53EA\u8BFB"],noSelection:["Select an object to see its properties.","\u8BF7\u9009\u62E9\u5BF9\u8C61\u4EE5\u67E5\u770B\u5176\u5C5E\u6027\u3002"],selectFirst:["Select a visible, unlocked object first.","\u8BF7\u5148\u9009\u62E9\u672A\u9501\u5B9A\u4E14\u53EF\u89C1\u7684\u5BF9\u8C61\u3002"],objectBounds:["Bounding box","\u5305\u56F4\u76D2"],projection:["Projection","\u6295\u5F71"],showLayer:["Show layer ","\u663E\u793A\u56FE\u5C42 "],disabledLayer:["Hidden by parent layer","\u7236\u56FE\u5C42\u5DF2\u9690\u85CF"],viewTitleTip:["Click for viewport settings \xB7 Double-click to toggle 4 Viewports","\u5355\u51FB\u8BBE\u7F6E\u89C6\u53E3 \xB7 \u53CC\u51FB\u5207\u6362\u56DB\u89C6\u56FE"],immersive:["Immersive view","\u6C89\u6D78\u89C6\u56FE"],exitImmersive:["Exit immersive view","\u9000\u51FA\u6C89\u6D78\u89C6\u56FE"],decoderDetails:["Decoder details","\u89E3\u7801\u8BE6\u60C5"],noVisible:["No visible geometry","\u6CA1\u6709\u53EF\u89C1\u51E0\u4F55\u4F53"],nameHeading:["Name","\u540D\u79F0"],onHeading:["On","\u5F00"],colorHeading:["Color","\u989C\u8272"],countHeading:["Count","\u6570\u91CF"],typeHeading:["Type","\u7C7B\u578B"],views:["Viewport views","\u89C6\u56FE"],projectionLabel:["Projection","\u6295\u5F71\u65B9\u5F0F"],subtitle:["Local model preview","\u672C\u5730\u6A21\u578B\u9884\u89C8"],displayModes:["Display modes","\u663E\u793A\u6A21\u5F0F"],displayMode:["Display mode","\u663E\u793A\u6A21\u5F0F"],rendered:["Rendered","\u6E32\u67D3"],materialColors:["Material colors","\u6750\u8D28\u989C\u8272"],shaded:["Shaded","\u7740\u8272"],ghosted:["Ghosted","\u534A\u900F\u660E"],saveImage:["Save image","\u4FDD\u5B58\u56FE\u50CF"],snippetTip:["Save current view as an image \xB7 Ctrl+Shift+S","\u4FDD\u5B58\u5F53\u524D\u89C6\u56FE\u4E3A\u56FE\u50CF \xB7 Ctrl+Shift+S"],snippetDestination:["Saves beside {0}","\u4FDD\u5B58\u81F3 {0} \u6240\u5728\u6587\u4EF6\u5939"],snippetFormat:["Format","\u683C\u5F0F"],snippetResolution:["Resolution","\u5206\u8FA8\u7387"],jpegQuality:["JPEG quality","JPEG \u8D28\u91CF"],snippetSave:["Save","\u4FDD\u5B58"],snippetClose:["Close","\u5173\u95ED"],snippetBusy:["Saving image\u2026","\u6B63\u5728\u4FDD\u5B58\u56FE\u50CF\u2026"],snippetSuccess:["Saved {0}","\u5DF2\u4FDD\u5B58 {0}"],snippetFailed:["Couldn\u2019t save the image. {0}","\u65E0\u6CD5\u4FDD\u5B58\u56FE\u50CF\u3002{0}"],snippetTooLarge:["Choose a smaller resolution or reduce the preview window size.","\u8BF7\u9009\u62E9\u8F83\u4F4E\u5206\u8FA8\u7387\u6216\u7F29\u5C0F\u9884\u89C8\u7A97\u53E3\u3002"],lineWeight:["Line weight","\u7EBF\u5BBD"],sun:["Sun","\u592A\u9633"],azimuthTip:["Clockwise from +Y toward +X","\u4ECE +Y \u8F74\u671D +X \u8F74\u987A\u65F6\u9488\u65CB\u8F6C"],azimuth:["Azimuth","\u65B9\u4F4D\u89D2"],altitude:["Altitude","\u9AD8\u5EA6\u89D2"],resetSun:["Reset direction","\u91CD\u7F6E\u65B9\u5411"],unlitSun:["Choose a shaded display mode to see the sun.","\u5207\u6362\u5230\u7740\u8272\u663E\u793A\u6A21\u5F0F\u4EE5\u67E5\u770B\u5149\u7167\u3002"],noViews:["No saved views in this model","\u6A21\u578B\u4E2D\u6CA1\u6709\u5DF2\u4FDD\u5B58\u7684\u89C6\u56FE"],setView:["Set view","\u8BBE\u7F6E\u89C6\u56FE"],pen:["Pen","\u94A2\u7B14"],viewports:["Viewports","\u89C6\u53E3"],namedViews:["Named views","\u547D\u540D\u89C6\u56FE"],savedViews:["Saved views","\u5DF2\u4FDD\u5B58\u89C6\u56FE"],arctic:["Arctic","\u5317\u6781"],original:["Original","\u539F\u59CB"],originalTip:["File materials and object colors","\u6587\u4EF6\u6750\u8D28 / \u7269\u4F53\u8272"],clay:["Clay","\u7070\u6A21"],clayTip:["Uniform clay shading","\u7EDF\u4E00\u7070\u6A21"],wire:["Wireframe","\u7EBF\u6846"],wireTip:["Wireframe \xB7 W","\u7EBF\u6846 \xB7 W"],objectColors:["Object colors","\u5F69\u8272"],objectColorsTip:["Color by object \xB7 C","\u81EA\u52A8\u4E3A\u4E0D\u540C\u5BF9\u8C61\u5206\u914D\u989C\u8272 \xB7 C"],projectionTip:["Switch between Parallel and Perspective \xB7 O","\u5207\u6362\u6B63\u4EA4 / \u900F\u89C6 \xB7 O"],perspective:["Perspective","\u900F\u89C6"],parallel:["Parallel","\u6B63\u4EA4"],themeTip:["Switch background","\u5207\u6362\u80CC\u666F"],light:["Light","\u6D45\u8272"],dark:["Dark","\u6DF1\u8272"],structure:["Model structure","\u6A21\u578B\u7ED3\u6784"],restore:["Restore","\u6062\u590D"],restoreTip:["Restore visibility saved in the file","\u6062\u590D\u6587\u4EF6\u539F\u59CB\u663E\u9690"],layers:["Layers","\u56FE\u5C42"],objects:["Objects","\u5BF9\u8C61"],search:["Search","\u641C\u7D22"],searchLabel:["Find layers or objects","\u67E5\u627E\u56FE\u5C42\u6216\u5BF9\u8C61"],modelInfo:["Model info","\u6A21\u578B\u4FE1\u606F"],waiting:["Waiting for model","\u7B49\u5F85\u8F7D\u5165"],viewport:["3D model preview","\u4E09\u7EF4\u6A21\u578B\u9884\u89C8"],panel:["Panels","\u9762\u677F"],panelTip:["Model structure \xB7 T","\u6A21\u578B\u7ED3\u6784 \xB7 T"],iso:["Iso","\u7B49\u8F74"],isoTip:["Perspective view \xB7 1","\u900F\u89C6\u89C6\u56FE \xB7 1"],front:["Front","\u524D"],frontTip:["Front view \xB7 2","\u524D\u89C6 \xB7 2"],right:["Right","\u53F3"],rightTip:["Right view \xB7 3","\u53F3\u89C6 \xB7 3"],top:["Top","\u9876"],topTip:["Top view \xB7 4","\u9876\u89C6 \xB7 4"],fit:["Zoom extents","\u9002\u5E94"],fitTip:["Fit visible geometry \xB7 F","\u9002\u5E94\u53EF\u89C1\u6A21\u578B \xB7 F"],grid:["Grid","\u7F51\u683C"],gridTip:["Ground grid","\u5730\u9762\u7F51\u683C"],section:["Clip","\u5256\u5207"],sectionTip:["Clipping plane \xB7 S","\u5256\u5207 \xB7 S"],isolate:["Isolate","\u72EC\u663E"],isolateTip:["Show selected object only \xB7 I","\u4EC5\u663E\u793A\u9009\u4E2D\u5BF9\u8C61 \xB7 I"],showAll:["Show all","\u5168\u663E"],showAllTip:["Show all objects, including those hidden in the file","\u663E\u793A\u6240\u6709\u5BF9\u8C61\uFF0C\u5305\u62EC\u539F\u59CB\u9690\u85CF\u5BF9\u8C61"],axis:["Clipping axis","\u5256\u5207\u8F74"],position:["Clipping position","\u5256\u5207\u4F4D\u7F6E"],uncapped:["Uncapped","\u65E0\u5C01\u53E3"],loading:["Loading","\u52A0\u8F7D\u4E2D"],init:["Starting the local renderer\u2026","\u6B63\u5728\u521D\u59CB\u5316\u672C\u5730\u6E32\u67D3\u7EC4\u4EF6\u2026"],unavailable:["Unable to preview this model","\u65E0\u6CD5\u9884\u89C8\u6B64\u6A21\u578B"],retry:["Reload","\u91CD\u65B0\u8F7D\u5165"],dismiss:["Dismiss warning","\u6536\u8D77\u63D0\u793A"],initialStatus:["Rhino3DQL v0.3.1 \xB7 Preview","Rhino3DQL v0.3.1 \xB7 \u6D4B\u8BD5\u7248"],navigation:["Left drag to orbit \xB7 Right drag to pan \xB7 Scroll to zoom \xB7 Double-click to focus \xB7 Space to close","\u5DE6\u952E\u65CB\u8F6C \xB7 \u53F3\u952E\u5E73\u79FB \xB7 \u6EDA\u8F6E\u7F29\u653E \xB7 \u53CC\u51FB\u805A\u7126 \xB7 \u7A7A\u683C\u5173\u95ED"],language:["Language (changing reloads the preview)","\u8BED\u8A00\uFF08\u5207\u6362\u540E\u91CD\u65B0\u8F7D\u5165\u9884\u89C8\uFF09"],system:["System default","\u8DDF\u968F\u7CFB\u7EDF"],parseError:["The file could not be read or contains unsupported geometry.","\u6587\u4EF6\u89E3\u6790\u5931\u8D25\u6216\u6B64\u6587\u4EF6\u5305\u542B\u5C1A\u4E0D\u652F\u6301\u7684\u51E0\u4F55\u7C7B\u578B\u3002"],previewFailed:["Preview failed \xB7 Close and reopen to try again","3DM v0.3.1 \xB7 \u9884\u89C8\u5931\u8D25 \xB7 \u53EF\u5173\u95ED\u540E\u91CD\u8BD5"],contextLost:["The graphics device lost its rendering context. Close and reopen the preview.","\u663E\u5361\u6E32\u67D3\u4E0A\u4E0B\u6587\u5DF2\u4E22\u5931\u3002\u8BF7\u5173\u95ED\u9884\u89C8\u540E\u91CD\u8BD5\u3002"],modelUnits:[" model units"," \u6A21\u578B\u5355\u4F4D"],showObject:["Show ","\u663E\u793A "],noMatches:["No matches","\u6CA1\u6709\u5339\u914D\u7684\u6761\u76EE"],treeWaiting:["Layers and objects appear when the model loads","\u8F7D\u5165\u6A21\u578B\u540E\u663E\u793A\u56FE\u5C42\u548C\u5BF9\u8C61"],fallbackName:["Rhino model.3dm","Rhino \u6A21\u578B.3dm"],reading:["Reading model\u2026","\u8BFB\u53D6\u6A21\u578B\u2026"],readFile:["Reading 3DM file","\u8BFB\u53D6 3DM \u6587\u4EF6"],localOnly:["The file is processed on this device.","\u6587\u4EF6\u4EC5\u5728\u672C\u673A\u89E3\u6790\uFF0C\u4E0D\u4E0A\u4F20\u5230\u7F51\u7EDC\u3002"],stillLoading:["Still reading the model","\u6A21\u578B\u4ECD\u5728\u89E3\u6790"],largeModels:["Large files, complex blocks, and dense SubD objects can take longer. Close the preview to cancel.","\u5927\u6587\u4EF6\u3001\u590D\u6742\u5757\u6216\u9AD8\u5BC6\u5EA6 SubD \u9700\u8981\u66F4\u591A\u65F6\u95F4\u3002\u53EF\u5173\u95ED\u9884\u89C8\u53D6\u6D88\u3002"],readHost:["Reading model from QuickLook","\u4ECE QuickLook \u8BFB\u53D6\u6A21\u578B"],badHeader:["This file has an invalid Rhino 3DM header.","\u6B64\u6587\u4EF6\u6CA1\u6709\u6709\u6548\u7684 Rhino 3DM \u6587\u4EF6\u5934\u3002"],parseMeshes:["Reading geometry and display meshes","\u89E3\u6790\u6A21\u578B\u4E0E\u663E\u793A\u7F51\u683C"],meshWarning:["Some surfaces or solids may lack saved display meshes. In Rhino, open a Shaded viewport and save with Save small turned off.","\u90E8\u5206\u66F2\u9762\u6216\u5B9E\u4F53\u6CA1\u6709\u4FDD\u5B58\u663E\u793A\u7F51\u683C\u3002\u8BF7\u5728 Rhino \u4E2D\u5207\u5230\u7740\u8272\u89C6\u56FE\uFF0C\u6267\u884C Save\uFF0C\u518D\u53D6\u6D88\u201C\u4EC5\u4FDD\u5B58\u51E0\u4F55\u4F53 / Save small\u201D\u3002"],noGeometry:["No displayable geometry was found. If the model contains surfaces or solids, open a Shaded viewport in Rhino and save with Save small turned off. Empty documents and unsupported objects can also produce this result.",`\u6CA1\u6709\u8BFB\u53D6\u5230\u53EF\u663E\u793A\u7684\u51E0\u4F55\u4F53\u3002
\u82E5\u6A21\u578B\u5305\u542B\u66F2\u9762\u6216\u5B9E\u4F53\uFF0C\u8BF7\u5728 Rhino \u4E2D\u5207\u6362\u5230\u7740\u8272\u89C6\u56FE\uFF0C\u4FDD\u5B58\u6587\u4EF6\u65F6\u53D6\u6D88\u201C\u4EC5\u4FDD\u5B58\u51E0\u4F55\u4F53 / Save small\u201D\uFF0C\u518D\u8BD5\u4E00\u6B21\u3002
\u7A7A\u6587\u6863\u3001\u65E0\u663E\u793A\u7F51\u683C\u6216\u4E0D\u652F\u6301\u7684\u5BF9\u8C61\u4E5F\u4F1A\u51FA\u73B0\u6B64\u63D0\u793A\u3002`],allHidden:["All objects are hidden in the file. Choose Show all to see them.","\u6A21\u578B\u4E2D\u7684\u5BF9\u8C61\u521D\u59CB\u5747\u4E0D\u53EF\u89C1\u3002\u53EF\u70B9\u51FB\u201C\u5168\u663E\u201D\u67E5\u770B\u3002"],denseMesh:["This model has a dense mesh. Navigation speed depends on your graphics hardware.","\u6A21\u578B\u7F51\u683C\u8F83\u5BC6\uFF0C\u4EA4\u4E92\u901F\u5EA6\u53D6\u51B3\u4E8E\u663E\u5361\u6027\u80FD\u3002"],decoderFailed:["Unable to load the local 3DM decoder. Reinstall the full plugin and check that rhino3dm.js and rhino3dm.wasm are available in Assets/rhino.","\u672C\u5730 3DM \u89E3\u7801\u7EC4\u4EF6\u8BFB\u53D6\u5931\u8D25\u3002\u8BF7\u786E\u8BA4\u5DF2\u5B8C\u6574\u5B89\u88C5 v0.3.1\uFF0CAssets/rhino \u4E2D\u7684 rhino3dm.js \u548C rhino3dm.wasm \u672A\u88AB\u62E6\u622A\u6216\u5220\u9664\u3002"],transferFailed:["Model transfer failed. Reinstall the full plugin and restart QuickLook.","\u6A21\u578B\u6587\u4EF6\u4F20\u8F93\u5931\u8D25\u3002\u8BF7\u5B89\u88C5\u5B8C\u6574\u7684 v0.3.1 \u63D2\u4EF6\u5E76\u91CD\u542F QuickLook\u3002"],waitForHost:["Waiting for QuickLook","\u7B49\u5F85 QuickLook \u8F7D\u5165\u6A21\u578B"],openInExplorer:["Select a .3dm file in File Explorer and press Space.","\u8BF7\u5B89\u88C5\u63D2\u4EF6\u540E\uFF0C\u5728\u8D44\u6E90\u7BA1\u7406\u5668\u4E2D\u9009\u4E2D .3dm \u6587\u4EF6\u5E76\u6309\u7A7A\u683C\u3002"],timeout:["QuickLook timed out while reading the file. Reload and check that the file is available locally.","\u5BBF\u4E3B\u4F20\u8F93\u6A21\u578B\u8D85\u65F6\u3002\u8BF7\u91CD\u65B0\u8F7D\u5165\uFF1B\u82E5\u4ECD\u5931\u8D25\uFF0C\u8BF7\u786E\u8BA4\u6587\u4EF6\u5DF2\u4E0B\u8F7D\u5230\u672C\u673A\u3002"],badTransfer:["Invalid transfer parameters or file larger than 512 MiB. Check the file and plugin installation.","\u6A21\u578B\u4F20\u8F93\u53C2\u6570\u65E0\u6548\uFF0C\u6216\u6587\u4EF6\u8D85\u8FC7 512 MB\u3002\u8BF7\u5B89\u88C5\u5B8C\u6574\u7684 v0.3.1 \u63D2\u4EF6\u540E\u518D\u8BD5\u3002"],hostFailed:["QuickLook could not read the selected file.","\u5BBF\u4E3B\u65E0\u6CD5\u8BFB\u53D6\u6240\u9009\u6A21\u578B\u6587\u4EF6\u3002"],transferOrder:["The file size or chunk order changed. Reload the preview.","\u6A21\u578B\u6587\u4EF6\u5927\u5C0F\u6216\u4F20\u8F93\u987A\u5E8F\u53D1\u751F\u53D8\u5316\uFF0C\u8BF7\u91CD\u65B0\u8F7D\u5165\u3002"],badChunk:["Invalid model chunk. Reload the preview.","\u6A21\u578B\u5206\u5757\u5185\u5BB9\u65E0\u6548\uFF0C\u8BF7\u91CD\u65B0\u8F7D\u5165\u3002"],badLength:["The model data length is inconsistent. Reload the preview.","\u6A21\u578B\u6570\u636E\u957F\u5EA6\u4E0D\u4E00\u81F4\uFF0C\u8BF7\u91CD\u65B0\u8F7D\u5165\u3002"],incomplete:["Model transfer was incomplete. Reload the preview.","\u6A21\u578B\u4F20\u8F93\u5C1A\u672A\u5B8C\u6574\u7ED3\u675F\uFF0C\u8BF7\u91CD\u65B0\u8F7D\u5165\u3002"],selection:["{0} \xB7 {1} \xB7 Bounds {2}","{0} \xB7 {1} \xB7 \u5305\u56F4\u76D2 {2}"],layerCount:["Layers: {0}","{0} \u4E2A\u56FE\u5C42"],objectCount:["Previewable objects: {0}","{0} \u4E2A\u53EF\u9884\u89C8\u5BF9\u8C61"],transferProgress:["{0} / {1} MiB \xB7 Local transfer","{0} / {1} MiB \xB7 \u672C\u673A\u5206\u5757\u4F20\u8F93"],readFailed:["Unable to read the file (HTTP {0}). Check that it is still available locally.","\u65E0\u6CD5\u8BFB\u53D6\u6A21\u578B\u6587\u4EF6\uFF08{0}\uFF09\u3002\u8BF7\u786E\u8BA4\u6587\u4EF6\u4ECD\u5728\u539F\u4F4D\u7F6E\u4E14\u5DF2\u4E0B\u8F7D\u5230\u672C\u673A\u3002"],parseProgress:["{0} MiB \xB7 Reading layers, objects, and materials\u2026","{0} MiB \xB7 \u6B63\u5728\u8BFB\u53D6\u56FE\u5C42\u3001\u5BF9\u8C61\u548C\u6750\u8D28\u2026"],layerName:["Layer {0}","\u56FE\u5C42 {0}"],summary:["Objects: {0} \xB7 Layers: {1}","{0} \u4E2A\u53EF\u9884\u89C8\u5BF9\u8C61 \xB7 {1} \u4E2A\u56FE\u5C42"],triangles:["Mesh triangles: {0}","\u7F51\u683C\u4E09\u89D2\u9762 {0}"],bounds:["Visible bounds: {0}","\u53EF\u89C1\u5305\u56F4\u76D2 {0}"],status:["Objects: {0} \xB7 Triangles: {1} \xB7 Read-only preview","{0} \u5BF9\u8C61 \xB7 {1} \u4E09\u89D2\u9762 \xB7 \u53EA\u8BFB\u9884\u89C8"],graphicsError:[`Unable to start 3D rendering. {0}
Check your WebView2 runtime and graphics driver.`,`\u4E09\u7EF4\u6E32\u67D3\u521D\u59CB\u5316\u5931\u8D25\uFF1A{0}
\u8BF7\u66F4\u65B0 WebView2 Runtime \u548C\u663E\u5361\u9A71\u52A8\u3002`],brand:["Rhino3DQL v0.3.1 \xB7 Offline preview","Rhino3DQL v0.3.1 \xB7 \u79BB\u7EBF\u9884\u89C8"]},Xu=new URLSearchParams(location.search),Pa=window.chrome?.webview,qu="Rhino3DQL.language";function Np(){if(Pa)return Xu.get("language")||"auto";try{return localStorage.getItem(qu)||"auto"}catch{return"auto"}}var La=Np(),Up=Pa&&Xu.get("system")||navigator.language,qi=La==="auto"?/^zh(?:-|$)/i.test(Up)?"zh-CN":"en":La==="zh-CN"?"zh-CN":"en";function Me(i,...e){return Dp[i][qi==="zh-CN"?1:0].replace(/\{(\d+)\}/g,(t,n)=>e[n])}function Yu(){document.documentElement.lang=qi;for(let e of["textContent","title","aria-label","placeholder"]){let t=e==="textContent"?"data-i18n":"data-i18n-"+e;for(let n of document.querySelectorAll("["+t+"]")){let s=Me(n.getAttribute(t));e==="textContent"?n.textContent=s:n.setAttribute(e,s)}}let i=document.getElementById("language");i.value=La,i.onchange=()=>{if(Pa)Pa.postMessage({type:"setLanguage",language:i.value});else{try{localStorage.setItem(qu,i.value)}catch{i.value=La;return}location.reload()}}}var xn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Pn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Rd=0,Dh=1,Id=2;var Ts=1,Pd=2,Er=3,os=0,cn=1,wn=2,fi=0,Tr=1,Nh=2,Uh=3,Fh=4,Ld=5;var As=100,Dd=101,Nd=102,Ud=103,Fd=104,Od=200,Bd=201,kd=202,zd=203,Oh=204,Bh=205,Vd=206,Hd=207,Gd=208,Wd=209,Xd=210,qd=211,Yd=212,Zd=213,jd=214,cl=0,hl=1,ul=2,ur=3,dl=4,fl=5,pl=6,ml=7,zo=0,Jd=1,Kd=2,ri=0,Vo=1,kh=2,zh=3,Vh=4,Hh=5,Gh=6,Ar=7;var Wh=300,as=301,Cs=302,Cr=303,kl=304,Ho=306,vs=1e3,on=1001,gl=1002,zt=1003,$d=1004;var Go=1005;var Dt=1006,zl=1007;var Bi=1008;var Ln=1009,Xh=1010,qh=1011,Rr=1012,Vl=1013,En=1014,vn=1015,hn=1016,Hl=1017,Gl=1018,Ir=1020,Yh=35902,Zh=35899,jh=1021,Jh=1022,Ht=1023,ui=1026,ls=1027,ki=1028,Wl=1029,Dn=1030,Xl=1031;var ql=1033,Wo=33776,Xo=33777,qo=33778,Yo=33779,Yl=35840,Zl=35841,jl=35842,Jl=35843,Kl=36196,$l=37492,Ql=37496,ec=37488,tc=37489,Zo=37490,nc=37491,ic=37808,sc=37809,rc=37810,oc=37811,ac=37812,lc=37813,cc=37814,hc=37815,uc=37816,dc=37817,fc=37818,pc=37819,mc=37820,gc=37821,_c=36492,xc=36494,vc=36495,yc=36283,bc=36284,jo=36285,Sc=36286;var ho=2300,_l=2301,al=2302,bh=2303,Sh=2400,Mh=2401,wh=2402;var Qd=3200;var Rs=0,ef=1,zi="",kt="srgb",kn="srgb-linear",uo="linear",Mt="srgb";var ll=7680;var tf=519,nf=512,sf=513,rf=514,Mc=515,of=516,af=517,wc=518,lf=519,Kh=35044;var $h="300 es",ei=2e3,dr=2001;function Fp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Op={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function Da(i,e){return new Op[i](e)}function Bp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function fr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function cf(){let i=fr("canvas");return i.style.display="block",i}var Zu={},pr=null;function fo(...i){let e="THREE."+i.shift();pr?pr("log",e,...i):console.log(e,...i)}function hf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function je(...i){i=hf(i);let e="THREE."+i.shift();if(pr)pr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Je(...i){i=hf(i);let e="THREE."+i.shift();if(pr)pr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function xs(...i){let e=i.join(" ");e in Zu||(Zu[e]=!0,je(...i))}function uf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var df={[cl]:hl,[ul]:pl,[dl]:ml,[ur]:fl,[hl]:cl,[pl]:ul,[ml]:dl,[fl]:ur},ti=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ju=1234567,lo=Math.PI/180,ys=180/Math.PI;function Li(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]+"-"+fn[e&255]+fn[e>>8&255]+"-"+fn[e>>16&15|64]+fn[e>>24&255]+"-"+fn[t&63|128]+fn[t>>8&255]+"-"+fn[t>>16&255]+fn[t>>24&255]+fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]).toLowerCase()}function rt(i,e,t){return Math.max(e,Math.min(t,i))}function Qh(i,e){return(i%e+e)%e}function kp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function zp(i,e,t){return i!==e?(t-i)/(e-i):0}function co(i,e,t){return(1-t)*i+t*e}function Vp(i,e,t,n){return co(i,e,1-Math.exp(-t*n))}function Hp(i,e=1){return e-Math.abs(Qh(i,e*2)-e)}function Gp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Wp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Xp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function qp(i,e){return i+Math.random()*(e-i)}function Yp(i){return i*(.5-Math.random())}function Zp(i){i!==void 0&&(ju=i);let e=ju+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function jp(i){return i*lo}function Jp(i){return i*ys}function Kp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function $p(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Qp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function em(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),f=o((e+n)/2),p=r((e-n)/2),d=o((e-n)/2),u=r((n-e)/2),_=o((n-e)/2);switch(s){case"XYX":i.set(a*f,c*p,c*d,a*l);break;case"YZY":i.set(c*d,a*f,c*p,a*l);break;case"ZXZ":i.set(c*p,c*d,a*f,a*l);break;case"XZX":i.set(a*f,c*_,c*u,a*l);break;case"YXY":i.set(c*u,a*f,c*_,a*l);break;case"ZYZ":i.set(c*_,c*u,a*f,a*l);break;default:je("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Qn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Tt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Nn={DEG2RAD:lo,RAD2DEG:ys,generateUUID:Li,clamp:rt,euclideanModulo:Qh,mapLinear:kp,inverseLerp:zp,lerp:co,damp:Vp,pingpong:Hp,smoothstep:Gp,smootherstep:Wp,randInt:Xp,randFloat:qp,randFloatSpread:Yp,seededRandom:Zp,degToRad:jp,radToDeg:Jp,isPowerOfTwo:Kp,ceilPowerOfTwo:$p,floorPowerOfTwo:Qp,setQuaternionFromProperEuler:em,normalize:Tt,denormalize:Qn},Ve=class i{static{i.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},gn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],f=n[s+2],p=n[s+3],d=r[o+0],u=r[o+1],_=r[o+2],M=r[o+3];if(p!==M||c!==d||l!==u||f!==_){let x=c*d+l*u+f*_+p*M;x<0&&(d=-d,u=-u,_=-_,M=-M,x=-x);let m=1-a;if(x<.9995){let S=Math.acos(x),y=Math.sin(S);m=Math.sin(m*S)/y,a=Math.sin(a*S)/y,c=c*m+d*a,l=l*m+u*a,f=f*m+_*a,p=p*m+M*a}else{c=c*m+d*a,l=l*m+u*a,f=f*m+_*a,p=p*m+M*a;let S=1/Math.sqrt(c*c+l*l+f*f+p*p);c*=S,l*=S,f*=S,p*=S}}e[t]=c,e[t+1]=l,e[t+2]=f,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],f=n[s+3],p=r[o],d=r[o+1],u=r[o+2],_=r[o+3];return e[t]=a*_+f*p+c*u-l*d,e[t+1]=c*_+f*d+l*p-a*u,e[t+2]=l*_+f*u+a*d-c*p,e[t+3]=f*_-a*p-c*d-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),f=a(s/2),p=a(r/2),d=c(n/2),u=c(s/2),_=c(r/2);switch(o){case"XYZ":this._x=d*f*p+l*u*_,this._y=l*u*p-d*f*_,this._z=l*f*_+d*u*p,this._w=l*f*p-d*u*_;break;case"YXZ":this._x=d*f*p+l*u*_,this._y=l*u*p-d*f*_,this._z=l*f*_-d*u*p,this._w=l*f*p+d*u*_;break;case"ZXY":this._x=d*f*p-l*u*_,this._y=l*u*p+d*f*_,this._z=l*f*_+d*u*p,this._w=l*f*p-d*u*_;break;case"ZYX":this._x=d*f*p-l*u*_,this._y=l*u*p+d*f*_,this._z=l*f*_-d*u*p,this._w=l*f*p+d*u*_;break;case"YZX":this._x=d*f*p+l*u*_,this._y=l*u*p+d*f*_,this._z=l*f*_-d*u*p,this._w=l*f*p-d*u*_;break;case"XZY":this._x=d*f*p-l*u*_,this._y=l*u*p-d*f*_,this._z=l*f*_+d*u*p,this._w=l*f*p+d*u*_;break;default:je("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],f=t[6],p=t[10],d=n+a+p;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(f-c)*u,this._y=(r-l)*u,this._z=(o-s)*u}else if(n>a&&n>p){let u=2*Math.sqrt(1+n-a-p);this._w=(f-c)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+l)/u}else if(a>p){let u=2*Math.sqrt(1+a-n-p);this._w=(r-l)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(c+f)/u}else{let u=2*Math.sqrt(1+p-n-a);this._w=(o-s)/u,this._x=(r+l)/u,this._y=(c+f)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,f=t._w;return this._x=n*f+o*a+s*l-r*c,this._y=s*f+o*c+r*a-n*l,this._z=r*f+o*l+n*c-s*a,this._w=o*f-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),f=Math.sin(l);c=Math.sin(c*l)/f,t=Math.sin(t*l)/f,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class i{static{i.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ju.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ju.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),f=2*(a*t-r*s),p=2*(r*n-o*t);return this.x=t+c*l+o*p-a*f,this.y=n+c*f+a*l-r*p,this.z=s+c*p+r*f-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return $c.copy(this).projectOnVector(e),this.sub($c)}reflect(e){return this.sub($c.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$c=new F,Ju=new gn,et=class i{static{i.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let f=this.elements;return f[0]=e,f[1]=s,f[2]=a,f[3]=t,f[4]=r,f[5]=c,f[6]=n,f[7]=o,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],f=n[4],p=n[7],d=n[2],u=n[5],_=n[8],M=s[0],x=s[3],m=s[6],S=s[1],y=s[4],w=s[7],C=s[2],A=s[5],D=s[8];return r[0]=o*M+a*S+c*C,r[3]=o*x+a*y+c*A,r[6]=o*m+a*w+c*D,r[1]=l*M+f*S+p*C,r[4]=l*x+f*y+p*A,r[7]=l*m+f*w+p*D,r[2]=d*M+u*S+_*C,r[5]=d*x+u*y+_*A,r[8]=d*m+u*w+_*D,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8];return t*o*f-t*a*l-n*r*f+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8],p=f*o-a*l,d=a*c-f*r,u=l*r-o*c,_=t*p+n*d+s*u;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/_;return e[0]=p*M,e[1]=(s*l-f*n)*M,e[2]=(a*n-s*o)*M,e[3]=d*M,e[4]=(f*t-s*c)*M,e[5]=(s*r-a*t)*M,e[6]=u*M,e[7]=(n*c-l*t)*M,e[8]=(o*t-n*r)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return xs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Qc.makeScale(e,t)),this}rotate(e){return xs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Qc.makeRotation(-e)),this}translate(e,t){return xs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Qc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Qc=new et,Ku=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$u=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function tm(){let i={enabled:!0,workingColorSpace:kn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Mt&&(s.r=Di(s.r),s.g=Di(s.g),s.b=Di(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Mt&&(s.r=cr(s.r),s.g=cr(s.g),s.b=cr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zi?uo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return xs("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return xs("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[kn]:{primaries:e,whitePoint:n,transfer:uo,toXYZ:Ku,fromXYZ:$u,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:kt},outputColorSpaceConfig:{drawingBufferColorSpace:kt}},[kt]:{primaries:e,whitePoint:n,transfer:Mt,toXYZ:Ku,fromXYZ:$u,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:kt}}}),i}var pt=tm();function Di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function cr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ws,xl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ws===void 0&&(Ws=fr("canvas")),Ws.width=e.width,Ws.height=e.height;let s=Ws.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ws}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=fr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Di(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Di(t[n]/255)*255):t[n]=Di(t[n]);return{data:t,width:e.width,height:e.height}}else return je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},nm=0,mr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=Li(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(eh(s[o].image)):r.push(eh(s[o]))}else r=eh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function eh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(je("Texture: Unable to serialize Texture."),{})}var im=0,th=new F,_n=class i extends ti{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=on,s=on,r=Dt,o=Bi,a=Ht,c=Ln,l=i.DEFAULT_ANISOTROPY,f=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=Li(),this.name="",this.source=new mr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ve(0,0),this.repeat=new Ve(1,1),this.center=new Ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(th).x}get height(){return this.source.getSize(th).y}get depth(){return this.source.getSize(th).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vs:e.x=e.x-Math.floor(e.x);break;case on:e.x=e.x<0?0:1;break;case gl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vs:e.y=e.y-Math.floor(e.y);break;case on:e.y=e.y<0?0:1;break;case gl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=Wh;_n.DEFAULT_ANISOTROPY=1;var Ft=class i{static{i.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],f=c[4],p=c[8],d=c[1],u=c[5],_=c[9],M=c[2],x=c[6],m=c[10];if(Math.abs(f-d)<.01&&Math.abs(p-M)<.01&&Math.abs(_-x)<.01){if(Math.abs(f+d)<.1&&Math.abs(p+M)<.1&&Math.abs(_+x)<.1&&Math.abs(l+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,w=(u+1)/2,C=(m+1)/2,A=(f+d)/4,D=(p+M)/4,E=(_+x)/4;return y>w&&y>C?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=A/n,r=D/n):w>C?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=A/s,r=E/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=D/r,s=E/r),this.set(n,s,r,t),this}let S=Math.sqrt((x-_)*(x-_)+(p-M)*(p-M)+(d-f)*(d-f));return Math.abs(S)<.001&&(S=1),this.x=(x-_)/S,this.y=(p-M)/S,this.z=(d-f)/S,this.w=Math.acos((l+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vl=class extends ti{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ft(0,0,e,t),this.scissorTest=!1,this.viewport=new Ft(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:n.depth},r=new _n(s),o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Dt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new mr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},tn=class extends vl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},po=class extends _n{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=zt,this.minFilter=zt,this.wrapR=on,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var yl=class extends _n{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=zt,this.minFilter=zt,this.wrapR=on,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var xt=class i{static{i.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,c,l,f,p,d,u,_,M,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,f,p,d,u,_,M,x)}set(e,t,n,s,r,o,a,c,l,f,p,d,u,_,M,x){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=f,m[10]=p,m[14]=d,m[3]=u,m[7]=_,m[11]=M,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Xs.setFromMatrixColumn(e,0).length(),r=1/Xs.setFromMatrixColumn(e,1).length(),o=1/Xs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),f=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let d=o*f,u=o*p,_=a*f,M=a*p;t[0]=c*f,t[4]=-c*p,t[8]=l,t[1]=u+_*l,t[5]=d-M*l,t[9]=-a*c,t[2]=M-d*l,t[6]=_+u*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*f,u=c*p,_=l*f,M=l*p;t[0]=d+M*a,t[4]=_*a-u,t[8]=o*l,t[1]=o*p,t[5]=o*f,t[9]=-a,t[2]=u*a-_,t[6]=M+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*f,u=c*p,_=l*f,M=l*p;t[0]=d-M*a,t[4]=-o*p,t[8]=_+u*a,t[1]=u+_*a,t[5]=o*f,t[9]=M-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*f,u=o*p,_=a*f,M=a*p;t[0]=c*f,t[4]=_*l-u,t[8]=d*l+M,t[1]=c*p,t[5]=M*l+d,t[9]=u*l-_,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,u=o*l,_=a*c,M=a*l;t[0]=c*f,t[4]=M-d*p,t[8]=_*p+u,t[1]=p,t[5]=o*f,t[9]=-a*f,t[2]=-l*f,t[6]=u*p+_,t[10]=d-M*p}else if(e.order==="XZY"){let d=o*c,u=o*l,_=a*c,M=a*l;t[0]=c*f,t[4]=-p,t[8]=l*f,t[1]=d*p+M,t[5]=o*f,t[9]=u*p-_,t[2]=_*p-u,t[6]=a*f,t[10]=M*p+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sm,e,rm)}lookAt(e,t,n){let s=this.elements;return On.subVectors(e,t),On.lengthSq()===0&&(On.z=1),On.normalize(),Yi.crossVectors(n,On),Yi.lengthSq()===0&&(Math.abs(n.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),Yi.crossVectors(n,On)),Yi.normalize(),Na.crossVectors(On,Yi),s[0]=Yi.x,s[4]=Na.x,s[8]=On.x,s[1]=Yi.y,s[5]=Na.y,s[9]=On.y,s[2]=Yi.z,s[6]=Na.z,s[10]=On.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],f=n[1],p=n[5],d=n[9],u=n[13],_=n[2],M=n[6],x=n[10],m=n[14],S=n[3],y=n[7],w=n[11],C=n[15],A=s[0],D=s[4],E=s[8],P=s[12],U=s[1],B=s[5],K=s[9],j=s[13],H=s[2],$=s[6],re=s[10],oe=s[14],k=s[3],O=s[7],J=s[11],ee=s[15];return r[0]=o*A+a*U+c*H+l*k,r[4]=o*D+a*B+c*$+l*O,r[8]=o*E+a*K+c*re+l*J,r[12]=o*P+a*j+c*oe+l*ee,r[1]=f*A+p*U+d*H+u*k,r[5]=f*D+p*B+d*$+u*O,r[9]=f*E+p*K+d*re+u*J,r[13]=f*P+p*j+d*oe+u*ee,r[2]=_*A+M*U+x*H+m*k,r[6]=_*D+M*B+x*$+m*O,r[10]=_*E+M*K+x*re+m*J,r[14]=_*P+M*j+x*oe+m*ee,r[3]=S*A+y*U+w*H+C*k,r[7]=S*D+y*B+w*$+C*O,r[11]=S*E+y*K+w*re+C*J,r[15]=S*P+y*j+w*oe+C*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],f=e[2],p=e[6],d=e[10],u=e[14],_=e[3],M=e[7],x=e[11],m=e[15],S=c*u-l*d,y=a*u-l*p,w=a*d-c*p,C=o*u-l*f,A=o*d-c*f,D=o*p-a*f;return t*(M*S-x*y+m*w)-n*(_*S-x*C+m*A)+s*(_*y-M*C+m*D)-r*(_*w-M*A+x*D)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],f=e[10];return t*(o*f-a*l)-n*(r*f-a*c)+s*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8],p=e[9],d=e[10],u=e[11],_=e[12],M=e[13],x=e[14],m=e[15],S=t*a-n*o,y=t*c-s*o,w=t*l-r*o,C=n*c-s*a,A=n*l-r*a,D=s*l-r*c,E=f*M-p*_,P=f*x-d*_,U=f*m-u*_,B=p*x-d*M,K=p*m-u*M,j=d*m-u*x,H=S*j-y*K+w*B+C*U-A*P+D*E;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let $=1/H;return e[0]=(a*j-c*K+l*B)*$,e[1]=(s*K-n*j-r*B)*$,e[2]=(M*D-x*A+m*C)*$,e[3]=(d*A-p*D-u*C)*$,e[4]=(c*U-o*j-l*P)*$,e[5]=(t*j-s*U+r*P)*$,e[6]=(x*w-_*D-m*y)*$,e[7]=(f*D-d*w+u*y)*$,e[8]=(o*K-a*U+l*E)*$,e[9]=(n*U-t*K-r*E)*$,e[10]=(_*A-M*w+m*S)*$,e[11]=(p*w-f*A-u*S)*$,e[12]=(a*P-o*B-c*E)*$,e[13]=(t*B-n*P+s*E)*$,e[14]=(M*y-_*C-x*S)*$,e[15]=(f*C-p*y+d*S)*$,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,f=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,f*a+n,f*c-s*o,0,l*c-s*a,f*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,f=o+o,p=a+a,d=r*l,u=r*f,_=r*p,M=o*f,x=o*p,m=a*p,S=c*l,y=c*f,w=c*p,C=n.x,A=n.y,D=n.z;return s[0]=(1-(M+m))*C,s[1]=(u+w)*C,s[2]=(_-y)*C,s[3]=0,s[4]=(u-w)*A,s[5]=(1-(d+m))*A,s[6]=(x+S)*A,s[7]=0,s[8]=(_+y)*D,s[9]=(x-S)*D,s[10]=(1-(d+M))*D,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Xs.set(s[0],s[1],s[2]).length(),a=Xs.set(s[4],s[5],s[6]).length(),c=Xs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Jn.copy(this);let l=1/o,f=1/a,p=1/c;return Jn.elements[0]*=l,Jn.elements[1]*=l,Jn.elements[2]*=l,Jn.elements[4]*=f,Jn.elements[5]*=f,Jn.elements[6]*=f,Jn.elements[8]*=p,Jn.elements[9]*=p,Jn.elements[10]*=p,t.setFromRotationMatrix(Jn),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,s,r,o,a=ei,c=!1){let l=this.elements,f=2*r/(t-e),p=2*r/(n-s),d=(t+e)/(t-e),u=(n+s)/(n-s),_,M;if(c)_=r/(o-r),M=o*r/(o-r);else if(a===ei)_=-(o+r)/(o-r),M=-2*o*r/(o-r);else if(a===dr)_=-o/(o-r),M=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=p,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=M,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ei,c=!1){let l=this.elements,f=2/(t-e),p=2/(n-s),d=-(t+e)/(t-e),u=-(n+s)/(n-s),_,M;if(c)_=1/(o-r),M=o/(o-r);else if(a===ei)_=-2/(o-r),M=-(o+r)/(o-r);else if(a===dr)_=-1/(o-r),M=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=p,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=_,l[14]=M,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Xs=new F,Jn=new xt,sm=new F(0,0,0),rm=new F(1,1,1),Yi=new F,Na=new F,On=new F,Qu=new xt,ed=new gn,zn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],f=s[9],p=s[2],d=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(rt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-rt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(rt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,u),this._y=0);break;default:je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Qu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Qu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ed.setFromEuler(this),this.setFromQuaternion(ed,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zn.DEFAULT_ORDER="XYZ";var gr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},om=0,td=new F,qs=new gn,Mi=new xt,Ua=new F,$r=new F,am=new F,lm=new gn,nd=new F(1,0,0),id=new F(0,1,0),sd=new F(0,0,1),rd={type:"added"},cm={type:"removed"},Ys={type:"childadded",child:null},nh={type:"childremoved",child:null},Rt=class i extends ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=Li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new zn,n=new gn,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xt},normalMatrix:{value:new et}}),this.matrix=new xt,this.matrixWorld=new xt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qs.setFromAxisAngle(e,t),this.quaternion.multiply(qs),this}rotateOnWorldAxis(e,t){return qs.setFromAxisAngle(e,t),this.quaternion.premultiply(qs),this}rotateX(e){return this.rotateOnAxis(nd,e)}rotateY(e){return this.rotateOnAxis(id,e)}rotateZ(e){return this.rotateOnAxis(sd,e)}translateOnAxis(e,t){return td.copy(e).applyQuaternion(this.quaternion),this.position.add(td.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(nd,e)}translateY(e){return this.translateOnAxis(id,e)}translateZ(e){return this.translateOnAxis(sd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ua.copy(e):Ua.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),$r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt($r,Ua,this.up):Mi.lookAt(Ua,$r,this.up),this.quaternion.setFromRotationMatrix(Mi),s&&(Mi.extractRotation(s.matrixWorld),qs.setFromRotationMatrix(Mi),this.quaternion.premultiply(qs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(rd),Ys.child=e,this.dispatchEvent(Ys),Ys.child=null):Je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(cm),nh.child=e,this.dispatchEvent(nh),nh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(rd),Ys.child=e,this.dispatchEvent(Ys),Ys.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,e,am),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,lm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){let p=c[l];r(e.shapes,p)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),f=o(e.images),p=o(e.shapes),d=o(e.skeletons),u=o(e.animations),_=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),f.length>0&&(n.images=f),p.length>0&&(n.shapes=p),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){let c=[];for(let l in a){let f=a[l];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Rt.DEFAULT_UP=new F(0,1,0);Rt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Pi=class extends Rt{constructor(){super(),this.isGroup=!0,this.type="Group"}},hm={type:"move"},_r=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let M of e.hand.values()){let x=t.getJointPose(M,n),m=this._getHandJoint(l,M);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}let f=l.joints["index-finger-tip"],p=l.joints["thumb-tip"],d=f.position.distanceTo(p.position),u=.02,_=.005;l.inputState.pinching&&d>u+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=u-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(hm)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Pi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ff={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zi={h:0,s:0,l:0},Fa={h:0,s:0,l:0};function ih(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var He=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,pt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=pt.workingColorSpace){if(e=Qh(e,1),t=rt(t,0,1),n=rt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=ih(o,r,e+1/3),this.g=ih(o,r,e),this.b=ih(o,r,e-1/3)}return pt.colorSpaceToWorking(this,s),this}setStyle(e,t=kt){function n(r){r!==void 0&&parseFloat(r)<1&&je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kt){let n=ff[e.toLowerCase()];return n!==void 0?this.setHex(n,t):je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Di(e.r),this.g=Di(e.g),this.b=Di(e.b),this}copyLinearToSRGB(e){return this.r=cr(e.r),this.g=cr(e.g),this.b=cr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kt){return pt.workingToColorSpace(pn.copy(this),e),Math.round(rt(pn.r*255,0,255))*65536+Math.round(rt(pn.g*255,0,255))*256+Math.round(rt(pn.b*255,0,255))}getHexString(e=kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.workingToColorSpace(pn.copy(this),t);let n=pn.r,s=pn.g,r=pn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,f=(a+o)/2;if(a===o)c=0,l=0;else{let p=o-a;switch(l=f<=.5?p/(o+a):p/(2-o-a),o){case n:c=(s-r)/p+(s<r?6:0);break;case s:c=(r-n)/p+2;break;case r:c=(n-s)/p+4;break}c/=6}return e.h=c,e.s=l,e.l=f,e}getRGB(e,t=pt.workingColorSpace){return pt.workingToColorSpace(pn.copy(this),t),e.r=pn.r,e.g=pn.g,e.b=pn.b,e}getStyle(e=kt){pt.workingToColorSpace(pn.copy(this),e);let t=pn.r,n=pn.g,s=pn.b;return e!==kt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Zi),this.setHSL(Zi.h+e,Zi.s+t,Zi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Zi),e.getHSL(Fa);let n=co(Zi.h,Fa.h,t),s=co(Zi.s,Fa.s,t),r=co(Zi.l,Fa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new He;He.NAMES=ff;var Ni=class extends Rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Kn=new F,wi=new F,sh=new F,Ei=new F,Zs=new F,js=new F,od=new F,rh=new F,oh=new F,ah=new F,lh=new Ft,ch=new Ft,hh=new Ft,Ri=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Kn.subVectors(e,t),s.cross(Kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Kn.subVectors(s,t),wi.subVectors(n,t),sh.subVectors(e,t);let o=Kn.dot(Kn),a=Kn.dot(wi),c=Kn.dot(sh),l=wi.dot(wi),f=wi.dot(sh),p=o*l-a*a;if(p===0)return r.set(0,0,0),null;let d=1/p,u=(l*c-a*f)*d,_=(o*f-a*c)*d;return r.set(1-u-_,_,u)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Ei)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ei.x),c.addScaledVector(o,Ei.y),c.addScaledVector(a,Ei.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return lh.setScalar(0),ch.setScalar(0),hh.setScalar(0),lh.fromBufferAttribute(e,t),ch.fromBufferAttribute(e,n),hh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(lh,r.x),o.addScaledVector(ch,r.y),o.addScaledVector(hh,r.z),o}static isFrontFacing(e,t,n,s){return Kn.subVectors(n,t),wi.subVectors(e,t),Kn.cross(wi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Kn.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),Kn.cross(wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Zs.subVectors(s,n),js.subVectors(r,n),rh.subVectors(e,n);let c=Zs.dot(rh),l=js.dot(rh);if(c<=0&&l<=0)return t.copy(n);oh.subVectors(e,s);let f=Zs.dot(oh),p=js.dot(oh);if(f>=0&&p<=f)return t.copy(s);let d=c*p-f*l;if(d<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(n).addScaledVector(Zs,o);ah.subVectors(e,r);let u=Zs.dot(ah),_=js.dot(ah);if(_>=0&&u<=_)return t.copy(r);let M=u*l-c*_;if(M<=0&&l>=0&&_<=0)return a=l/(l-_),t.copy(n).addScaledVector(js,a);let x=f*_-u*p;if(x<=0&&p-f>=0&&u-_>=0)return od.subVectors(r,s),a=(p-f)/(p-f+(u-_)),t.copy(s).addScaledVector(od,a);let m=1/(x+M+d);return o=M*m,a=d*m,t.copy(n).addScaledVector(Zs,o).addScaledVector(js,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Wt=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint($n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint($n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=$n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,$n):$n.fromBufferAttribute(r,o),$n.applyMatrix4(e.matrixWorld),this.expandByPoint($n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Oa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Oa.copy(n.boundingBox)),Oa.applyMatrix4(e.matrixWorld),this.union(Oa)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,$n),$n.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Qr),Ba.subVectors(this.max,Qr),Js.subVectors(e.a,Qr),Ks.subVectors(e.b,Qr),$s.subVectors(e.c,Qr),ji.subVectors(Ks,Js),Ji.subVectors($s,Ks),ps.subVectors(Js,$s);let t=[0,-ji.z,ji.y,0,-Ji.z,Ji.y,0,-ps.z,ps.y,ji.z,0,-ji.x,Ji.z,0,-Ji.x,ps.z,0,-ps.x,-ji.y,ji.x,0,-Ji.y,Ji.x,0,-ps.y,ps.x,0];return!uh(t,Js,Ks,$s,Ba)||(t=[1,0,0,0,1,0,0,0,1],!uh(t,Js,Ks,$s,Ba))?!1:(ka.crossVectors(ji,Ji),t=[ka.x,ka.y,ka.z],uh(t,Js,Ks,$s,Ba))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($n).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ti=[new F,new F,new F,new F,new F,new F,new F,new F],$n=new F,Oa=new Wt,Js=new F,Ks=new F,$s=new F,ji=new F,Ji=new F,ps=new F,Qr=new F,Ba=new F,ka=new F,ms=new F;function uh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ms.fromArray(i,r);let a=s.x*Math.abs(ms.x)+s.y*Math.abs(ms.y)+s.z*Math.abs(ms.z),c=e.dot(ms),l=t.dot(ms),f=n.dot(ms);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>a)return!1}return!0}var Ii=um();function um(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,f=0;for(;(l&8388608)===0;)l<<=1,f-=8388608;l&=-8388609,f+=947912704,r[c]=l|f}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function dm(i){Math.abs(i)>65504&&je("DataUtils.toHalfFloat(): Value out of range."),i=rt(i,-65504,65504),Ii.floatView[0]=i;let e=Ii.uint32View[0],t=e>>23&511;return Ii.baseTable[t]+((e&8388607)>>Ii.shiftTable[t])}function fm(i){let e=i>>10;return Ii.uint32View[0]=Ii.mantissaTable[Ii.offsetTable[e]+(i&1023)]+Ii.exponentTable[e],Ii.floatView[0]}var ni=class{static toHalfFloat(e){return dm(e)}static fromHalfFloat(e){return fm(e)}},Vt=new F,za=new Ve,pm=0,Ut=class extends ti{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Kh,this.updateRanges=[],this.gpuType=vn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)za.fromBufferAttribute(this,t),za.applyMatrix3(e),this.setXY(t,za.x,za.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Qn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Tt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Qn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Qn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Qn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Qn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array),s=Tt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array),s=Tt(s,this.array),r=Tt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var mo=class extends Ut{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var go=class extends Ut{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var an=class extends Ut{constructor(e,t,n){super(new Float32Array(e),t,n)}},mm=new Wt,eo=new F,dh=new F,ii=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):mm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;eo.subVectors(e,this.center);let t=eo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(eo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(dh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(eo.copy(e.center).add(dh)),this.expandByPoint(eo.copy(e.center).sub(dh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},gm=0,Wn=new xt,fh=new Rt,Qs=new F,Bn=new Wt,to=new Wt,Qt=new F,Xt=class i extends ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=Li(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Fp(e)?go:mo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new et().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Wn.makeRotationFromQuaternion(e),this.applyMatrix4(Wn),this}rotateX(e){return Wn.makeRotationX(e),this.applyMatrix4(Wn),this}rotateY(e){return Wn.makeRotationY(e),this.applyMatrix4(Wn),this}rotateZ(e){return Wn.makeRotationZ(e),this.applyMatrix4(Wn),this}translate(e,t,n){return Wn.makeTranslation(e,t,n),this.applyMatrix4(Wn),this}scale(e,t,n){return Wn.makeScale(e,t,n),this.applyMatrix4(Wn),this}lookAt(e){return fh.lookAt(e),fh.updateMatrix(),this.applyMatrix4(fh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qs).negate(),this.translate(Qs.x,Qs.y,Qs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new an(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Bn.setFromBufferAttribute(r),this.morphTargetsRelative?(Qt.addVectors(this.boundingBox.min,Bn.min),this.boundingBox.expandByPoint(Qt),Qt.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(Qt)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(Bn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];to.setFromBufferAttribute(a),this.morphTargetsRelative?(Qt.addVectors(Bn.min,to.min),Bn.expandByPoint(Qt),Qt.addVectors(Bn.max,to.max),Bn.expandByPoint(Qt)):(Bn.expandByPoint(to.min),Bn.expandByPoint(to.max))}Bn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Qt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Qt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,f=a.count;l<f;l++)Qt.fromBufferAttribute(a,l),c&&(Qs.fromBufferAttribute(e,l),Qt.add(Qs)),s=Math.max(s,n.distanceToSquared(Qt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ut(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[];for(let E=0;E<n.count;E++)a[E]=new F,c[E]=new F;let l=new F,f=new F,p=new F,d=new Ve,u=new Ve,_=new Ve,M=new F,x=new F;function m(E,P,U){l.fromBufferAttribute(n,E),f.fromBufferAttribute(n,P),p.fromBufferAttribute(n,U),d.fromBufferAttribute(r,E),u.fromBufferAttribute(r,P),_.fromBufferAttribute(r,U),f.sub(l),p.sub(l),u.sub(d),_.sub(d);let B=1/(u.x*_.y-_.x*u.y);isFinite(B)&&(M.copy(f).multiplyScalar(_.y).addScaledVector(p,-u.y).multiplyScalar(B),x.copy(p).multiplyScalar(u.x).addScaledVector(f,-_.x).multiplyScalar(B),a[E].add(M),a[P].add(M),a[U].add(M),c[E].add(x),c[P].add(x),c[U].add(x))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let E=0,P=S.length;E<P;++E){let U=S[E],B=U.start,K=U.count;for(let j=B,H=B+K;j<H;j+=3)m(e.getX(j+0),e.getX(j+1),e.getX(j+2))}let y=new F,w=new F,C=new F,A=new F;function D(E){C.fromBufferAttribute(s,E),A.copy(C);let P=a[E];y.copy(P),y.sub(C.multiplyScalar(C.dot(P))).normalize(),w.crossVectors(A,P);let B=w.dot(c[E])<0?-1:1;o.setXYZW(E,y.x,y.y,y.z,B)}for(let E=0,P=S.length;E<P;++E){let U=S[E],B=U.start,K=U.count;for(let j=B,H=B+K;j<H;j+=3)D(e.getX(j+0)),D(e.getX(j+1)),D(e.getX(j+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ut(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new F,r=new F,o=new F,a=new F,c=new F,l=new F,f=new F,p=new F;if(e)for(let d=0,u=e.count;d<u;d+=3){let _=e.getX(d+0),M=e.getX(d+1),x=e.getX(d+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,M),o.fromBufferAttribute(t,x),f.subVectors(o,r),p.subVectors(s,r),f.cross(p),a.fromBufferAttribute(n,_),c.fromBufferAttribute(n,M),l.fromBufferAttribute(n,x),a.add(f),c.add(f),l.add(f),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(M,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let d=0,u=t.count;d<u;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),f.subVectors(o,r),p.subVectors(s,r),f.cross(p),n.setXYZ(d+0,f.x,f.y,f.z),n.setXYZ(d+1,f.x,f.y,f.z),n.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Qt.fromBufferAttribute(e,t),Qt.normalize(),e.setXYZ(t,Qt.x,Qt.y,Qt.z)}toNonIndexed(){function e(a,c){let l=a.array,f=a.itemSize,p=a.normalized,d=new l.constructor(c.length*f),u=0,_=0;for(let M=0,x=c.length;M<x;M++){a.isInterleavedBufferAttribute?u=c[M]*a.data.stride+a.offset:u=c[M]*f;for(let m=0;m<f;m++)d[_++]=l[u++]}return new Ut(d,f,p)}if(this.index===null)return je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let f=0,p=l.length;f<p;f++){let d=l[f],u=e(d,n);c.push(u)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],f=[];for(let p=0,d=l.length;p<d;p++){let u=l[p];f.push(u.toJSON(e.data))}f.length>0&&(s[c]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let f=s[l];this.setAttribute(l,f.clone(t))}let r=e.morphAttributes;for(let l in r){let f=[],p=r[l];for(let d=0,u=p.length;d<u;d++)f.push(p[d].clone(t));this.morphAttributes[l]=f}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,f=o.length;l<f;l++){let p=o[l];this.addGroup(p.start,p.count,p.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},_o=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Kh,this.updateRanges=[],this.version=0,this.uuid=Li()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Li()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Li()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}},Sn=new F,bs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyMatrix4(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyNormalMatrix(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.transformDirection(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Qn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Tt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Qn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Qn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Qn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Qn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array),s=Tt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array),s=Tt(s,this.array),r=Tt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){fo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ut(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){fo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ph=new F,_m=new F,xm=new et,mn=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ph.subVectors(n,t).cross(_m.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(ph),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||xm.getNormalMatrix(e),s=this.coplanarPoint(ph).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},vm=0,Mn=class extends ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=Li(),this.name="",this.type="Material",this.blending=Tr,this.side=os,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oh,this.blendDst=Bh,this.blendEquation=As,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ll,this.stencilZFail=ll,this.stencilZPass=ll,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){je(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new He().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new mn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ve().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ve().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},xr=class extends Mn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},er,no=new F,tr=new F,nr=new F,ir=new Ve,io=new Ve,pf=new xt,Va=new F,so=new F,Ha=new F,ad=new Ve,mh=new Ve,ld=new Ve,xo=class extends Rt{constructor(e=new xr){if(super(),this.isSprite=!0,this.type="Sprite",er===void 0){er=new Xt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new _o(t,5);er.setIndex([0,1,2,0,2,3]),er.setAttribute("position",new bs(n,3,0,!1)),er.setAttribute("uv",new bs(n,2,3,!1))}this.geometry=er,this.material=e,this.center=new Ve(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Je('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),tr.setFromMatrixScale(this.matrixWorld),pf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),nr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&tr.multiplyScalar(-nr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Ga(Va.set(-.5,-.5,0),nr,o,tr,s,r),Ga(so.set(.5,-.5,0),nr,o,tr,s,r),Ga(Ha.set(.5,.5,0),nr,o,tr,s,r),ad.set(0,0),mh.set(1,0),ld.set(1,1);let a=e.ray.intersectTriangle(Va,so,Ha,!1,no);if(a===null&&(Ga(so.set(-.5,.5,0),nr,o,tr,s,r),mh.set(0,1),a=e.ray.intersectTriangle(Va,Ha,so,!1,no),a===null))return;let c=e.ray.origin.distanceTo(no);c<e.near||c>e.far||t.push({distance:c,point:no.clone(),uv:Ri.getInterpolation(no,Va,so,Ha,ad,mh,ld,new Ve),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Ga(i,e,t,n,s,r){ir.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(io.x=r*ir.x-s*ir.y,io.y=s*ir.x+r*ir.y):io.copy(ir),i.copy(e),i.x+=io.x,i.y+=io.y,i.applyMatrix4(pf)}var Ai=new F,gh=new F,Wa=new F,Xa=new F,Ui=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ai.copy(this.origin).addScaledVector(this.direction,t),Ai.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){gh.copy(e).add(t).multiplyScalar(.5),Wa.copy(t).sub(e).normalize(),Xa.copy(this.origin).sub(gh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Wa),a=Xa.dot(this.direction),c=-Xa.dot(Wa),l=Xa.lengthSq(),f=Math.abs(1-o*o),p,d,u,_;if(f>0)if(p=o*c-a,d=o*a-c,_=r*f,p>=0)if(d>=-_)if(d<=_){let M=1/f;p*=M,d*=M,u=p*(p+o*d+2*a)+d*(o*p+d+2*c)+l}else d=r,p=Math.max(0,-(o*d+a)),u=-p*p+d*(d+2*c)+l;else d=-r,p=Math.max(0,-(o*d+a)),u=-p*p+d*(d+2*c)+l;else d<=-_?(p=Math.max(0,-(-o*r+a)),d=p>0?-r:Math.min(Math.max(-r,-c),r),u=-p*p+d*(d+2*c)+l):d<=_?(p=0,d=Math.min(Math.max(-r,-c),r),u=d*(d+2*c)+l):(p=Math.max(0,-(o*r+a)),d=p>0?r:Math.min(Math.max(-r,-c),r),u=-p*p+d*(d+2*c)+l);else d=o>0?-r:r,p=Math.max(0,-(o*d+a)),u=-p*p+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(gh).addScaledVector(Wa,d),u}intersectSphere(e,t){if(e.radius<0)return null;Ai.subVectors(e.center,this.origin);let n=Ai.dot(this.direction),s=Ai.dot(Ai)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,f=1/this.direction.y,p=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),f>=0?(r=(e.min.y-d.y)*f,o=(e.max.y-d.y)*f):(r=(e.max.y-d.y)*f,o=(e.min.y-d.y)*f),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),p>=0?(a=(e.min.z-d.z)*p,c=(e.max.z-d.z)*p):(a=(e.max.z-d.z)*p,c=(e.min.z-d.z)*p),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ai)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,f=a.z,p=e.x-o.x,d=e.y-o.y,u=e.z-o.z,_=t.x-o.x,M=t.y-o.y,x=t.z-o.z,m=n.x-o.x,S=n.y-o.y,y=n.z-o.z,w=Math.abs(c),C=Math.abs(l),A=Math.abs(f),D,E,P,U,B,K,j,H,$,re,oe,k;if(w>=C&&w>=A?(P=c,K=p,$=_,k=m,c>=0?(D=l,E=f,U=d,B=u,j=M,H=x,re=S,oe=y):(D=f,E=l,U=u,B=d,j=x,H=M,re=y,oe=S)):C>=A?(P=l,K=d,$=M,k=S,l>=0?(D=f,E=c,U=u,B=p,j=x,H=_,re=y,oe=m):(D=c,E=f,U=p,B=u,j=_,H=x,re=m,oe=y)):(P=f,K=u,$=x,k=y,f>=0?(D=c,E=l,U=p,B=d,j=_,H=M,re=m,oe=S):(D=l,E=c,U=d,B=p,j=M,H=_,re=S,oe=m)),P===0)return null;let O=D/P,J=E/P,ee=1/P,ze=U-O*K,Ce=B-J*K,ht=j-O*$,Qe=H-J*$,lt=re-O*k,Q=oe-J*k,de=lt*Qe-Q*ht,Le=ze*Q-Ce*lt,$e=ht*Ce-Qe*ze;if(s){if(de<0||Le<0||$e<0)return null}else if((de<0||Le<0||$e<0)&&(de>0||Le>0||$e>0))return null;let Fe=de+Le+$e;if(Fe===0)return null;let tt=ee*(de*K+Le*$+$e*k);return(Fe>0?tt<0:tt>0)?null:this.at(tt/Fe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$i=class extends Mn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=zo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},cd=new xt,gs=new Ui,qa=new ii,hd=new F,Ya=new F,Za=new F,ja=new F,_h=new F,Ja=new F,ud=new F,Ka=new F,wt=class extends Rt{constructor(e=new Xt,t=new $i){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ja.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let f=a[c],p=r[c];f!==0&&(_h.fromBufferAttribute(p,e),o?Ja.addScaledVector(_h,f):Ja.addScaledVector(_h.sub(t),f))}t.add(Ja)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qa.copy(n.boundingSphere),qa.applyMatrix4(r),gs.copy(e.ray).recast(e.near),!(qa.containsPoint(gs.origin)===!1&&(gs.intersectSphere(qa,hd)===null||gs.origin.distanceToSquared(hd)>(e.far-e.near)**2))&&(cd.copy(r).invert(),gs.copy(e.ray).applyMatrix4(cd),!(n.boundingBox!==null&&gs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,gs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,p=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,M=d.length;_<M;_++){let x=d[_],m=o[x.materialIndex],S=Math.max(x.start,u.start),y=Math.min(a.count,Math.min(x.start+x.count,u.start+u.count));for(let w=S,C=y;w<C;w+=3){let A=a.getX(w),D=a.getX(w+1),E=a.getX(w+2);s=$a(this,m,e,n,l,f,p,A,D,E),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let _=Math.max(0,u.start),M=Math.min(a.count,u.start+u.count);for(let x=_,m=M;x<m;x+=3){let S=a.getX(x),y=a.getX(x+1),w=a.getX(x+2);s=$a(this,o,e,n,l,f,p,S,y,w),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let _=0,M=d.length;_<M;_++){let x=d[_],m=o[x.materialIndex],S=Math.max(x.start,u.start),y=Math.min(c.count,Math.min(x.start+x.count,u.start+u.count));for(let w=S,C=y;w<C;w+=3){let A=w,D=w+1,E=w+2;s=$a(this,m,e,n,l,f,p,A,D,E),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let _=Math.max(0,u.start),M=Math.min(c.count,u.start+u.count);for(let x=_,m=M;x<m;x+=3){let S=x,y=x+1,w=x+2;s=$a(this,o,e,n,l,f,p,S,y,w),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function ym(i,e,t,n,s,r,o,a){let c;if(e.side===cn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===os,a),c===null)return null;Ka.copy(a),Ka.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ka);return l<t.near||l>t.far?null:{distance:l,point:Ka.clone(),object:i}}function $a(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Ya),i.getVertexPosition(c,Za),i.getVertexPosition(l,ja);let f=ym(i,e,t,n,Ya,Za,ja,ud);if(f){let p=new F;Ri.getBarycoord(ud,Ya,Za,ja,p),s&&(f.uv=Ri.getInterpolatedAttribute(s,a,c,l,p,new Ve)),r&&(f.uv1=Ri.getInterpolatedAttribute(r,a,c,l,p,new Ve)),o&&(f.normal=Ri.getInterpolatedAttribute(o,a,c,l,p,new F),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new F,materialIndex:0};Ri.getNormal(Ya,Za,ja,d.normal),f.face=d,f.barycoord=p}return f}var Ss=class extends _n{constructor(e=null,t=1,n=1,s,r,o,a,c,l=zt,f=zt,p,d){super(null,o,a,c,l,f,s,r,p,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vr=class extends Ut{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},sr=new xt,dd=new xt,Qa=[],fd=new Wt,bm=new xt,ro=new wt,oo=new ii,vo=class extends wt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,bm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Wt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,sr),fd.copy(e.boundingBox).applyMatrix4(sr),this.boundingBox.union(fd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ii),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,sr),oo.copy(e.boundingSphere).applyMatrix4(sr),this.boundingSphere.union(oo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ro.geometry=this.geometry,ro.material=this.material,ro.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oo.copy(this.boundingSphere),oo.applyMatrix4(n),e.ray.intersectsSphere(oo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,sr),dd.multiplyMatrices(n,sr),ro.matrixWorld=dd,ro.raycast(e,Qa);for(let o=0,a=Qa.length;o<a;o++){let c=Qa[o];c.instanceId=r,c.object=this,t.push(c)}Qa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new vr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ss(new Float32Array(s*this.count),s,this.count,ki,vn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},_s=new ii,Sm=new Ve(.5,.5),el=new F,yr=class{constructor(e=new mn,t=new mn,n=new mn,s=new mn,r=new mn,o=new mn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ei,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],f=r[4],p=r[5],d=r[6],u=r[7],_=r[8],M=r[9],x=r[10],m=r[11],S=r[12],y=r[13],w=r[14],C=r[15];if(s[0].setComponents(l-o,u-f,m-_,C-S).normalize(),s[1].setComponents(l+o,u+f,m+_,C+S).normalize(),s[2].setComponents(l+a,u+p,m+M,C+y).normalize(),s[3].setComponents(l-a,u-p,m-M,C-y).normalize(),n)s[4].setComponents(c,d,x,w).normalize(),s[5].setComponents(l-c,u-d,m-x,C-w).normalize();else if(s[4].setComponents(l-c,u-d,m-x,C-w).normalize(),t===ei)s[5].setComponents(l+c,u+d,m+x,C+w).normalize();else if(t===dr)s[5].setComponents(c,d,x,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(e){_s.center.set(0,0,0);let t=Sm.distanceTo(e.center);return _s.radius=.7071067811865476+t,_s.applyMatrix4(e.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(el.x=s.normal.x>0?e.max.x:e.min.x,el.y=s.normal.y>0?e.max.y:e.min.y,el.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(el)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Qi=class extends Mn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new He(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},bl=new F,Sl=new F,pd=new xt,ao=new Ui,tl=new ii,xh=new F,md=new F,br=class extends Rt{constructor(e=new Xt,t=new Qi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)bl.fromBufferAttribute(t,s-1),Sl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=bl.distanceTo(Sl);e.setAttribute("lineDistance",new an(n,1))}else je("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),tl.copy(n.boundingSphere),tl.applyMatrix4(s),tl.radius+=r,e.ray.intersectsSphere(tl)===!1)return;pd.copy(s).invert(),ao.copy(e.ray).applyMatrix4(pd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,f=n.index,d=n.attributes.position;if(f!==null){let u=Math.max(0,o.start),_=Math.min(f.count,o.start+o.count);for(let M=u,x=_-1;M<x;M+=l){let m=f.getX(M),S=f.getX(M+1),y=nl(this,e,ao,c,m,S,M);y&&t.push(y)}if(this.isLineLoop){let M=f.getX(_-1),x=f.getX(u),m=nl(this,e,ao,c,M,x,_-1);m&&t.push(m)}}else{let u=Math.max(0,o.start),_=Math.min(d.count,o.start+o.count);for(let M=u,x=_-1;M<x;M+=l){let m=nl(this,e,ao,c,M,M+1,M);m&&t.push(m)}if(this.isLineLoop){let M=nl(this,e,ao,c,_-1,u,_-1);M&&t.push(M)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function nl(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(bl.fromBufferAttribute(a,s),Sl.fromBufferAttribute(a,r),t.distanceSqToSegment(bl,Sl,xh,md)>n)return;xh.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(xh);if(!(l<e.near||l>e.far))return{distance:l,point:md.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var gd=new F,_d=new F,yo=class extends br{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)gd.fromBufferAttribute(t,s),_d.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+gd.distanceTo(_d);e.setAttribute("lineDistance",new an(n,1))}else je("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ms=class extends Mn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},xd=new xt,Eh=new Ui,il=new ii,sl=new F,bo=class extends Rt{constructor(e=new Xt,t=new Ms){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),il.copy(n.boundingSphere),il.applyMatrix4(s),il.radius+=r,e.ray.intersectsSphere(il)===!1)return;xd.copy(s).invert(),Eh.copy(e.ray).applyMatrix4(xd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,p=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),u=Math.min(l.count,o.start+o.count);for(let _=d,M=u;_<M;_++){let x=l.getX(_);sl.fromBufferAttribute(p,x),vd(sl,x,c,s,e,t,this)}}else{let d=Math.max(0,o.start),u=Math.min(p.count,o.start+o.count);for(let _=d,M=u;_<M;_++)sl.fromBufferAttribute(p,_),vd(sl,_,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function vd(i,e,t,n,s,r,o){let a=Eh.distanceSqToPoint(i);if(a<t){let c=new F;Eh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var So=class extends _n{constructor(e=[],t=as,n,s,r,o,a,c,l,f){super(e,t,n,s,r,o,a,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Mo=class extends _n{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Xn=class extends _n{constructor(e,t,n=En,s,r,o,a=zt,c=zt,l,f=ui,p=1){if(f!==ui&&f!==ls)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:p};super(d,s,r,o,a,c,f,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new mr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ml=class extends Xn{constructor(e,t=En,n=as,s,r,o=zt,a=zt,c,l=ui){let f={width:e,height:e,depth:1},p=[f,f,f,f,f,f];super(e,e,t,n,s,r,o,a,c,l),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},wo=class extends _n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},es=class i extends Xt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],f=[],p=[],d=0,u=0;_("z","y","x",-1,-1,n,t,e,o,r,0),_("z","y","x",1,-1,n,t,-e,o,r,1),_("x","z","y",1,1,e,n,t,s,o,2),_("x","z","y",1,-1,e,n,-t,s,o,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new an(l,3)),this.setAttribute("normal",new an(f,3)),this.setAttribute("uv",new an(p,2));function _(M,x,m,S,y,w,C,A,D,E,P){let U=w/D,B=C/E,K=w/2,j=C/2,H=A/2,$=D+1,re=E+1,oe=0,k=0,O=new F;for(let J=0;J<re;J++){let ee=J*B-j;for(let ze=0;ze<$;ze++){let Ce=ze*U-K;O[M]=Ce*S,O[x]=ee*y,O[m]=H,l.push(O.x,O.y,O.z),O[M]=0,O[x]=0,O[m]=A>0?1:-1,f.push(O.x,O.y,O.z),p.push(ze/D),p.push(1-J/E),oe+=1}}for(let J=0;J<E;J++)for(let ee=0;ee<D;ee++){let ze=d+ee+$*J,Ce=d+ee+$*(J+1),ht=d+(ee+1)+$*(J+1),Qe=d+(ee+1)+$*J;c.push(ze,Ce,Qe),c.push(Ce,ht,Qe),k+=6}a.addGroup(u,k,P),u+=k,d+=oe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var si=class i extends Xt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,f=c+1,p=e/a,d=t/c,u=[],_=[],M=[],x=[];for(let m=0;m<f;m++){let S=m*d-o;for(let y=0;y<l;y++){let w=y*p-r;_.push(w,-S,0),M.push(0,0,1),x.push(y/a),x.push(1-m/c)}}for(let m=0;m<c;m++)for(let S=0;S<a;S++){let y=S+l*m,w=S+l*(m+1),C=S+1+l*(m+1),A=S+1+l*m;u.push(y,w,A),u.push(w,C,A)}this.setIndex(u),this.setAttribute("position",new an(_,3)),this.setAttribute("normal",new an(M,3)),this.setAttribute("uv",new an(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Eo=class extends Mn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new He(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function Is(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(yd(s))s.isRenderTargetTexture?(je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(yd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function yn(i){let e={};for(let t=0;t<i.length;t++){let n=Is(i[t]);for(let s in n)e[s]=n[s]}return e}function yd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Mm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function eu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}var mf={clone:Is,merge:yn},wm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Em=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ln=class extends Mn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wm,this.fragmentShader=Em,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Is(e.uniforms),this.uniformsGroups=Mm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new He().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ve().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ft().fromArray(s.value);break;case"m3":this.uniforms[n].value=new et().fromArray(s.value);break;case"m4":this.uniforms[n].value=new xt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},wl=class extends ln{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Vn=class extends Mn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rs,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},To=class extends Vn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ve(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return rt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new He(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new He(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new He(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Ao=class extends Mn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new He(16777215),this.specular=new He(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rs,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=zo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Co=class extends Mn{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rs,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},ws=class extends Mn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rs,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=zo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},El=class extends Mn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Tl=class extends Mn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function rr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function vh(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ts=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Al=class extends ts{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sh,endingEnd:Sh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Mh:r=e,a=2*t-n;break;case wh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Mh:o=e,c=2*n-t;break;case wh:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,f=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,f=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,u=this._weightNext,_=(n-t)/(s-t),M=_*_,x=M*_,m=-d*x+2*d*M-d*_,S=(1+d)*x+(-1.5-2*d)*M+(-.5+d)*_+1,y=(-1-u)*x+(1.5+u)*M+.5*_,w=u*x-u*M;for(let C=0;C!==a;++C)r[C]=m*o[f+C]+S*o[l+C]+y*o[c+C]+w*o[p+C];return r}},Cl=class extends ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,f=(n-t)/(s-t),p=1-f;for(let d=0;d!==a;++d)r[d]=o[l+d]*p+o[c+d]*f;return r}},Rl=class extends ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Il=class extends ts{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,f=this.inTangents,p=this.outTangents;if(!f||!p){let _=(n-t)/(s-t),M=1-_;for(let x=0;x!==a;++x)r[x]=o[l+x]*M+o[c+x]*_;return r}let d=a*2,u=e-1;for(let _=0;_!==a;++_){let M=o[l+_],x=o[c+_],m=u*d+_*2,S=p[m],y=p[m+1],w=e*d+_*2,C=f[w],A=f[w+1],D=Am(n,t,S,C,s);r[_]=gf(D,M,y,A,x)}return r}};function gf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Tm(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Am(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=gf(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let c=Tm(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Hn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=rr(t,this.TimeBufferType),this.values=rr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:rr(e.times,Array),values:rr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),vh(e.settings)&&(n.settings={inTangents:rr(e.settings.inTangents,Array),outTangents:rr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Il(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ho:t=this.InterpolantFactoryMethodDiscrete;break;case _l:t=this.InterpolantFactoryMethodLinear;break;case al:t=this.InterpolantFactoryMethodSmooth;break;case bh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return je("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ho;case this.InterpolantFactoryMethodLinear:return _l;case this.InterpolantFactoryMethodSmooth:return al;case this.InterpolantFactoryMethodBezier:return bh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;vh(this.settings)&&(bd(this.settings.inTangents,e),bd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Je("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Je("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Je("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){Je("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Bp(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Je("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===al,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],f=e[a+1];if(l!==f&&(a!==1||l!==e[0]))if(s)c=!0;else{let p=a*n,d=p-n,u=p+n;for(let _=0;_!==n;++_){let M=t[p+_];if(M!==t[d+_]||M!==t[u+_]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let p=a*n,d=o*n;for(let u=0;u!==n;++u)t[d+u]=t[p+u]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,vh(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function bd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Hn.prototype.ValueTypeName="";Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=_l;var ns=class extends Hn{constructor(e,t,n){super(e,t,n)}};ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=ho;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Pl=class extends Hn{constructor(e,t,n,s){super(e,t,n,s)}};Pl.prototype.ValueTypeName="color";var Ll=class extends Hn{constructor(e,t,n,s){super(e,t,n,s)}};Ll.prototype.ValueTypeName="number";var Dl=class extends ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let f=l+a;l!==f;l+=4)gn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Ro=class extends Hn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Dl(this.times,this.values,this.getValueSize(),e)}};Ro.prototype.ValueTypeName="quaternion";Ro.prototype.InterpolantFactoryMethodSmooth=void 0;var is=class extends Hn{constructor(e,t,n){super(e,t,n)}};is.prototype.ValueTypeName="string";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=ho;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var Nl=class extends Hn{constructor(e,t,n,s){super(e,t,n,s)}};Nl.prototype.ValueTypeName="vector";var hr={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Sd(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Sd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Sd(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Sr=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,p){return l.push(f,p),this},this.removeHandler=function(f){let p=l.indexOf(f);return p!==-1&&l.splice(p,2),this},this.getHandler=function(f){for(let p=0,d=l.length;p<d;p+=2){let u=l[p],_=l[p+1];if(u.global&&(u.lastIndex=0),u.test(f))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},_f=new Sr,In=class{constructor(e){this.manager=e!==void 0?e:_f,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};In.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ci={},Th=class extends Error{constructor(e,t){super(e),this.response=t}},Fi=class extends In{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=hr.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Ci[e]!==void 0){Ci[e].push({onLoad:t,onProgress:n,onError:s});return}Ci[e]=[],Ci[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&je("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let f=Ci[e],p=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),u=d?parseInt(d):0,_=u!==0,M=0,x=new ReadableStream({start(m){S();function S(){p.read().then(({done:y,value:w})=>{if(y)m.close();else{M+=w.byteLength;let C=new ProgressEvent("progress",{lengthComputable:_,loaded:M,total:u});for(let A=0,D=f.length;A<D;A++){let E=f[A];E.onProgress&&E.onProgress(C)}m.enqueue(w),S()}},y=>{m.error(y)})}}});return new Response(x)}else throw new Th(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(f=>new DOMParser().parseFromString(f,a));case"json":return l.json();default:if(a==="")return l.text();{let p=/charset="?([^;"\s]*)"?/i.exec(a),d=p&&p[1]?p[1].toLowerCase():void 0,u=new TextDecoder(d);return l.arrayBuffer().then(_=>u.decode(_))}}}).then(l=>{hr.add(`file:${e}`,l);let f=Ci[e];delete Ci[e];for(let p=0,d=f.length;p<d;p++){let u=f[p];u.onLoad&&u.onLoad(l)}}).catch(l=>{let f=Ci[e];if(f===void 0)throw this.manager.itemError(e),l;delete Ci[e];for(let p=0,d=f.length;p<d;p++){let u=f[p];u.onError&&u.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var or=new WeakMap,Ul=class extends In{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=hr.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let p=or.get(o);p===void 0&&(p=[],or.set(o,p)),p.push({onLoad:t,onError:s})}return o}let a=fr("img");function c(){f(),t&&t(this);let p=or.get(this)||[];for(let d=0;d<p.length;d++){let u=p[d];u.onLoad&&u.onLoad(this)}or.delete(this),r.manager.itemEnd(e)}function l(p){f(),s&&s(p),hr.remove(`image:${e}`);let d=or.get(this)||[];for(let u=0;u<d.length;u++){let _=d[u];_.onError&&_.onError(p)}or.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function f(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),hr.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Io=class extends In{constructor(e){super(e)}load(e,t,n,s){let r=this,o=new Ss,a=new Fi(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(e,function(c){let l;try{l=r.parse(c)}catch(f){s!==void 0?s(f):Je(f);return}r._applyTexData(o,l),t&&t(o,l)},n,s),o}createDataTexture(e){let t=new Ss;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image!==void 0?e.image=t.image:t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data),e.wrapS=t.wrapS!==void 0?t.wrapS:on,e.wrapT=t.wrapT!==void 0?t.wrapT:on,e.magFilter=t.magFilter!==void 0?t.magFilter:Dt,e.minFilter=t.minFilter!==void 0?t.minFilter:Dt,e.anisotropy=t.anisotropy!==void 0?t.anisotropy:1,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=Bi),t.mipmapCount===1&&(e.minFilter=Dt),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},Po=class extends In{constructor(e){super(e)}load(e,t,n,s){let r=new _n,o=new Ul(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},ss=class extends Rt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Lo=class extends ss{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new He(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},yh=new xt,Md=new F,wd=new F,Mr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ve(512,512),this.mapType=Ln,this.map=null,this.mapPass=null,this.matrix=new xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yr,this._frameExtents=new Ve(1,1),this._viewportCount=1,this._viewports=[new Ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Md.setFromMatrixPosition(e.matrixWorld),t.position.copy(Md),wd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){yh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(yh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===dr||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(yh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},rl=new F,ol=new gn,hi=new F,Oi=class extends Rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xt,this.projectionMatrix=new xt,this.projectionMatrixInverse=new xt,this.coordinateSystem=ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(rl,ol,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rl,ol,hi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(rl,ol,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rl,ol,hi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ki=new F,Ed=new Ve,Td=new Ve,en=class extends Oi{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ys*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(lo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ys*2*Math.atan(Math.tan(lo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ki.x,Ki.y).multiplyScalar(-e/Ki.z),Ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ki.x,Ki.y).multiplyScalar(-e/Ki.z)}getViewSize(e,t){return this.getViewBounds(e,Ed,Td),t.subVectors(Td,Ed)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(lo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ah=class extends Mr{constructor(){super(new en(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ys*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Do=class extends ss{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Ah}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Ch=class extends Mr{constructor(){super(new en(90,1,.5,500)),this.isPointLightShadow=!0}},Es=class extends ss{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ch}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},di=class extends Oi{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=f*this.view.offsetY,c=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Rh=class extends Mr{constructor(){super(new di(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},rs=class extends ss{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.shadow=new Rh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var No=class extends ss{constructor(e,t,n=10,s=10){super(e,t),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=s}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e){return super.copy(e),this.width=e.width,this.height=e.height,this}toJSON(e){let t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}};var Fl=class extends Xt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Uo=class extends In{constructor(e){super(e)}load(e,t,n,s){let r=this,o=new Fi(r.manager);o.setPath(r.path),o.setRequestHeader(r.requestHeader),o.setWithCredentials(r.withCredentials),o.load(e,function(a){try{t(r.parse(JSON.parse(a)))}catch(c){s?s(c):Je(c),r.manager.itemError(e)}},n,s)}parse(e){let t={},n={};function s(u,_){if(t[_]!==void 0)return t[_];let x=u.interleavedBuffers[_],m=r(u,x.buffer),S=Da(x.type,m),y=new _o(S,x.stride);return y.uuid=x.uuid,x.usage!==void 0&&y.setUsage(x.usage),t[_]=y,y}function r(u,_){if(n[_]!==void 0)return n[_];let x=u.arrayBuffers[_],m=new Uint32Array(x).buffer;return n[_]=m,m}let o=e.isInstancedBufferGeometry?new Fl:new Xt,a=e.data.index;if(a!==void 0){let u=Da(a.type,a.array);o.setIndex(new Ut(u,1))}let c=e.data.attributes;for(let u in c){let _=c[u],M;if(_.isInterleavedBufferAttribute){let x=s(e.data,_.data);M=new bs(x,_.itemSize,_.offset,_.normalized)}else{let x=Da(_.type,_.array),m=_.isInstancedBufferAttribute?vr:Ut;M=new m(x,_.itemSize,_.normalized)}_.name!==void 0&&(M.name=_.name),_.usage!==void 0&&M.setUsage(_.usage),_.gpuType!==void 0&&(M.gpuType=_.gpuType),o.setAttribute(u,M)}let l=e.data.morphAttributes;if(l)for(let u in l){let _=l[u],M=[];for(let x=0,m=_.length;x<m;x++){let S=_[x],y;if(S.isInterleavedBufferAttribute){let w=s(e.data,S.data);y=new bs(w,S.itemSize,S.offset,S.normalized)}else{let w=Da(S.type,S.array);y=new Ut(w,S.itemSize,S.normalized)}S.name!==void 0&&(y.name=S.name),S.usage!==void 0&&y.setUsage(S.usage),S.gpuType!==void 0&&(y.gpuType=S.gpuType),M.push(y)}o.morphAttributes[u]=M}e.data.morphTargetsRelative&&(o.morphTargetsRelative=!0);let p=e.data.groups||e.data.drawcalls||e.data.offsets;if(p!==void 0)for(let u=0,_=p.length;u!==_;++u){let M=p[u];o.addGroup(M.start,M.count,M.materialIndex)}let d=e.data.boundingSphere;return d!==void 0&&(o.boundingSphere=new ii().fromJSON(d)),e.name&&(o.name=e.name),e.userData&&(o.userData=e.userData),o}};var ar=-90,lr=1,Ol=class extends Rt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new en(ar,lr,e,t);s.layers=this.layers,this.add(s);let r=new en(ar,lr,e,t);r.layers=this.layers,this.add(r);let o=new en(ar,lr,e,t);o.layers=this.layers,this.add(o);let a=new en(ar,lr,e,t);a.layers=this.layers,this.add(a);let c=new en(ar,lr,e,t);c.layers=this.layers,this.add(c);let l=new en(ar,lr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===ei)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===dr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,f]=this.children,p=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.generateMipmaps=M,e.setRenderTarget(n,5,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(p,d,u),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Bl=class extends en{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var tu="\\[\\]\\.:\\/",Cm=new RegExp("["+tu+"]","g"),nu="[^"+tu+"]",Rm="[^"+tu.replace("\\.","")+"]",Im=/((?:WC+[\/:])*)/.source.replace("WC",nu),Pm=/(WCOD+)?/.source.replace("WCOD",Rm),Lm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nu),Dm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nu),Nm=new RegExp("^"+Im+Pm+Lm+Dm+"$"),Um=["material","materials","bones","map"],Ih=class{constructor(e,t,n){let s=n||Lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Lt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Cm,"")}static parseTrackName(e){let t=Nm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Um.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){je("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===l){l=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;Je("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lt.Composite=Ih;Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray];Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ey=new Float32Array(1);var Ad=new xt,Fo=class{constructor(e,t,n=0,s=1/0){this.ray=new Ui(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new gr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Je("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ad.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ad),this}intersectObject(e,t=!0,n=[]){return Ph(e,this,n,t),n.sort(Cd),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Ph(e[s],this,n,t);return n.sort(Cd),n}};function Cd(i,e){return i.distance-e.distance}function Ph(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Ph(r[o],e,t,!0)}}var wr=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=rt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(rt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Lh=class i{static{i.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};var Oo=class extends yo{constructor(e=10,t=10,n=4473924,s=8947848){n=new He(n),s=new He(s);let r=t/2,o=e/t,a=e/2,c=[],l=[];for(let d=0,u=0,_=-a;d<=t;d++,_+=o){c.push(-a,0,_,a,0,_),c.push(_,0,-a,_,0,a);let M=d===r?n:s;M.toArray(l,u),u+=3,M.toArray(l,u),u+=3,M.toArray(l,u),u+=3,M.toArray(l,u),u+=3}let f=new Xt;f.setAttribute("position",new an(c,3)),f.setAttribute("color",new an(l,3));let p=new Qi({vertexColors:!0,toneMapped:!1});super(f,p),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};var Bo=class extends yo{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new Xt;r.setIndex(new Ut(n,1)),r.setAttribute("position",new an(s,3)),super(r,new Qi({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};var ko=class extends ti{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function iu(i,e,t,n){let s=Fm(n);switch(t){case jh:return i*e;case ki:return i*e/s.components*s.byteLength;case Wl:return i*e/s.components*s.byteLength;case Dn:return i*e*2/s.components*s.byteLength;case Xl:return i*e*2/s.components*s.byteLength;case Jh:return i*e*3/s.components*s.byteLength;case Ht:return i*e*4/s.components*s.byteLength;case ql:return i*e*4/s.components*s.byteLength;case Wo:case Xo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case qo:case Yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zl:case Jl:return Math.max(i,16)*Math.max(e,8)/4;case Yl:case jl:return Math.max(i,8)*Math.max(e,8)/2;case Kl:case $l:case ec:case tc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ql:case Zo:case nc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ic:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case sc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case rc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case oc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ac:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case lc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case cc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case hc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case uc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case dc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case fc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case pc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case mc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case gc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case _c:case xc:case vc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case yc:case bc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case jo:case Sc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Fm(i){switch(i){case Ln:case Xh:return{byteLength:1,components:1};case Rr:case qh:case hn:return{byteLength:2,components:1};case Hl:case Gl:return{byteLength:2,components:4};case En:case Vl:case vn:return{byteLength:4,components:1};case Yh:case Zh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function kf(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Bm(i){let e=new WeakMap;function t(a,c){let l=a.array,f=a.usage,p=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,f),a.onUploadCallback();let u;if(l instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=i.SHORT;else if(l instanceof Uint32Array)u=i.UNSIGNED_INT;else if(l instanceof Int32Array)u=i.INT;else if(l instanceof Int8Array)u=i.BYTE;else if(l instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:p}}function n(a,c,l){let f=c.array,p=c.updateRanges;if(i.bindBuffer(l,a),p.length===0)i.bufferSubData(l,0,f);else{p.sort((u,_)=>u.start-_.start);let d=0;for(let u=1;u<p.length;u++){let _=p[d],M=p[u];M.start<=_.start+_.count+1?_.count=Math.max(_.count,M.start+M.count-_.start):(++d,p[d]=M)}p.length=d+1;for(let u=0,_=p.length;u<_;u++){let M=p[u];i.bufferSubData(l,M.start*f.BYTES_PER_ELEMENT,f,M.start,M.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var km=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zm=`#ifdef USE_ALPHAHASH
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
#endif`,Vm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xm=`#ifdef USE_AOMAP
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
#endif`,qm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ym=`#ifdef USE_BATCHING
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
#endif`,Zm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Km=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$m=`#ifdef USE_IRIDESCENCE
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
#endif`,Qm=`#ifdef USE_BUMPMAP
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
#endif`,eg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,tg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ng=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ig=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,og=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,lg=`#define PI 3.141592653589793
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
} // validated`,cg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,hg=`vec3 transformedNormal = objectNormal;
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
#endif`,ug=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mg="gl_FragColor = linearToOutputTexel( gl_FragColor );",gg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_g=`#ifdef USE_ENVMAP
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
#endif`,xg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,vg=`#ifdef USE_ENVMAP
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
#endif`,yg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bg=`#ifdef USE_ENVMAP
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
#endif`,Sg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Mg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Eg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tg=`#ifdef USE_GRADIENTMAP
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
}`,Ag=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ig=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Pg=`#ifdef USE_ENVMAP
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
#endif`,Lg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ng=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fg=`PhysicalMaterial material;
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
#endif`,Og=`uniform sampler2D dfgLUT;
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
}`,Bg=`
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
#endif`,kg=`#if defined( RE_IndirectDiffuse )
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
#endif`,zg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vg=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Hg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jg=`#if defined( USE_POINTS_UV )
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
#endif`,Jg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$g=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,e0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,t0=`#ifdef USE_MORPHTARGETS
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
#endif`,n0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,s0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,r0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,l0=`#ifdef USE_NORMALMAP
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
#endif`,c0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,h0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,u0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,d0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,f0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,p0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,m0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,g0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,x0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,v0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,y0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,b0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,S0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,M0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,w0=`float getShadowMask() {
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
}`,E0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,T0=`#ifdef USE_SKINNING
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
#endif`,A0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,C0=`#ifdef USE_SKINNING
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
#endif`,R0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,I0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,P0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,L0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,D0=`#ifdef USE_TRANSMISSION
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
#endif`,N0=`#ifdef USE_TRANSMISSION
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
#endif`,U0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,k0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,z0=`uniform sampler2D t2D;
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
}`,V0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,G0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X0=`#include <common>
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
}`,q0=`#if DEPTH_PACKING == 3200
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
}`,Y0=`#define DISTANCE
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
}`,Z0=`#define DISTANCE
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
}`,j0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,J0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K0=`uniform float scale;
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
}`,$0=`uniform vec3 diffuse;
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
}`,Q0=`#include <common>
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
}`,e_=`uniform vec3 diffuse;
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
}`,t_=`#define LAMBERT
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
}`,n_=`#define LAMBERT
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
}`,i_=`#define MATCAP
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
}`,s_=`#define MATCAP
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
}`,r_=`#define NORMAL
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
}`,o_=`#define NORMAL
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
}`,a_=`#define PHONG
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
}`,l_=`#define PHONG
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
}`,c_=`#define STANDARD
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
}`,h_=`#define STANDARD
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
}`,u_=`#define TOON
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
}`,d_=`#define TOON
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
}`,f_=`uniform float size;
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
}`,p_=`uniform vec3 diffuse;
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
}`,m_=`#include <common>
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
}`,g_=`uniform vec3 color;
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
}`,__=`uniform float rotation;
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
}`,x_=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:km,alphahash_pars_fragment:zm,alphamap_fragment:Vm,alphamap_pars_fragment:Hm,alphatest_fragment:Gm,alphatest_pars_fragment:Wm,aomap_fragment:Xm,aomap_pars_fragment:qm,batching_pars_vertex:Ym,batching_vertex:Zm,begin_vertex:jm,beginnormal_vertex:Jm,bsdfs:Km,iridescence_fragment:$m,bumpmap_pars_fragment:Qm,clipping_planes_fragment:eg,clipping_planes_pars_fragment:tg,clipping_planes_pars_vertex:ng,clipping_planes_vertex:ig,color_fragment:sg,color_pars_fragment:rg,color_pars_vertex:og,color_vertex:ag,common:lg,cube_uv_reflection_fragment:cg,defaultnormal_vertex:hg,displacementmap_pars_vertex:ug,displacementmap_vertex:dg,emissivemap_fragment:fg,emissivemap_pars_fragment:pg,colorspace_fragment:mg,colorspace_pars_fragment:gg,envmap_fragment:_g,envmap_common_pars_fragment:xg,envmap_pars_fragment:vg,envmap_pars_vertex:yg,envmap_physical_pars_fragment:Pg,envmap_vertex:bg,fog_vertex:Sg,fog_pars_vertex:Mg,fog_fragment:wg,fog_pars_fragment:Eg,gradientmap_pars_fragment:Tg,lightmap_pars_fragment:Ag,lights_lambert_fragment:Cg,lights_lambert_pars_fragment:Rg,lights_pars_begin:Ig,lights_toon_fragment:Lg,lights_toon_pars_fragment:Dg,lights_phong_fragment:Ng,lights_phong_pars_fragment:Ug,lights_physical_fragment:Fg,lights_physical_pars_fragment:Og,lights_fragment_begin:Bg,lights_fragment_maps:kg,lights_fragment_end:zg,lightprobes_pars_fragment:Vg,logdepthbuf_fragment:Hg,logdepthbuf_pars_fragment:Gg,logdepthbuf_pars_vertex:Wg,logdepthbuf_vertex:Xg,map_fragment:qg,map_pars_fragment:Yg,map_particle_fragment:Zg,map_particle_pars_fragment:jg,metalnessmap_fragment:Jg,metalnessmap_pars_fragment:Kg,morphinstance_vertex:$g,morphcolor_vertex:Qg,morphnormal_vertex:e0,morphtarget_pars_vertex:t0,morphtarget_vertex:n0,normal_fragment_begin:i0,normal_fragment_maps:s0,normal_pars_fragment:r0,normal_pars_vertex:o0,normal_vertex:a0,normalmap_pars_fragment:l0,clearcoat_normal_fragment_begin:c0,clearcoat_normal_fragment_maps:h0,clearcoat_pars_fragment:u0,iridescence_pars_fragment:d0,opaque_fragment:f0,packing:p0,premultiplied_alpha_fragment:m0,project_vertex:g0,dithering_fragment:_0,dithering_pars_fragment:x0,roughnessmap_fragment:v0,roughnessmap_pars_fragment:y0,shadowmap_pars_fragment:b0,shadowmap_pars_vertex:S0,shadowmap_vertex:M0,shadowmask_pars_fragment:w0,skinbase_vertex:E0,skinning_pars_vertex:T0,skinning_vertex:A0,skinnormal_vertex:C0,specularmap_fragment:R0,specularmap_pars_fragment:I0,tonemapping_fragment:P0,tonemapping_pars_fragment:L0,transmission_fragment:D0,transmission_pars_fragment:N0,uv_pars_fragment:U0,uv_pars_vertex:F0,uv_vertex:O0,worldpos_vertex:B0,background_vert:k0,background_frag:z0,backgroundCube_vert:V0,backgroundCube_frag:H0,cube_vert:G0,cube_frag:W0,depth_vert:X0,depth_frag:q0,distance_vert:Y0,distance_frag:Z0,equirect_vert:j0,equirect_frag:J0,linedashed_vert:K0,linedashed_frag:$0,meshbasic_vert:Q0,meshbasic_frag:e_,meshlambert_vert:t_,meshlambert_frag:n_,meshmatcap_vert:i_,meshmatcap_frag:s_,meshnormal_vert:r_,meshnormal_frag:o_,meshphong_vert:a_,meshphong_frag:l_,meshphysical_vert:c_,meshphysical_frag:h_,meshtoon_vert:u_,meshtoon_frag:d_,points_vert:f_,points_frag:p_,shadow_vert:m_,shadow_frag:g_,sprite_vert:__,sprite_frag:x_},Pe={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new Ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new F},probesMax:{value:new F},probesResolution:{value:new F}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new Ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},mi={basic:{uniforms:yn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:yn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new He(0)},envMapIntensity:{value:1}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:yn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:yn([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:yn([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new He(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:yn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:yn([Pe.points,Pe.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:yn([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:yn([Pe.common,Pe.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:yn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:yn([Pe.sprite,Pe.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:yn([Pe.common,Pe.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:yn([Pe.lights,Pe.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};mi.physical={uniforms:yn([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new Ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new Ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new Ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var Ec={r:0,b:0,g:0},v_=new xt,zf=new et;zf.set(-1,0,0,0,1,0,0,0,1);function y_(i,e,t,n,s,r){let o=new He(0),a=s===!0?0:1,c,l,f=null,p=0,d=null;function u(S){let y=S.isScene===!0?S.background:null;if(y&&y.isTexture){let w=S.backgroundBlurriness>0;y=e.get(y,w)}return y}function _(S){let y=!1,w=u(S);w===null?x(o,a):w&&w.isColor&&(x(w,1),y=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?t.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(S,y){let w=u(y);w&&(w.isCubeTexture||w.mapping===Ho)?(l===void 0&&(l=new wt(new es(1,1,1),new ln({name:"BackgroundCubeMaterial",uniforms:Is(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(C,A,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=w,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(v_.makeRotationFromEuler(y.backgroundRotation)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(zf),l.material.toneMapped=pt.getTransfer(w.colorSpace)!==Mt,(f!==w||p!==w.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,f=w,p=w.version,d=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new wt(new si(2,2),new ln({name:"BackgroundMaterial",uniforms:Is(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:os,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=pt.getTransfer(w.colorSpace)!==Mt,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(f!==w||p!==w.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=w,p=w.version,d=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function x(S,y){S.getRGB(Ec,eu(i)),t.buffers.color.setClear(Ec.r,Ec.g,Ec.b,y,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,y=1){o.set(S),a=y,x(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,x(o,a)},render:_,addToRenderList:M,dispose:m}}function b_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(B,K,j,H,$){let re=!1,oe=p(B,H,j,K);r!==oe&&(r=oe,l(r.object)),re=u(B,H,j,$),re&&_(B,H,j,$),$!==null&&e.update($,i.ELEMENT_ARRAY_BUFFER),(re||o)&&(o=!1,w(B,K,j,H),$!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function c(){return i.createVertexArray()}function l(B){return i.bindVertexArray(B)}function f(B){return i.deleteVertexArray(B)}function p(B,K,j,H){let $=H.wireframe===!0,re=n[K.id];re===void 0&&(re={},n[K.id]=re);let oe=B.isInstancedMesh===!0?B.id:0,k=re[oe];k===void 0&&(k={},re[oe]=k);let O=k[j.id];O===void 0&&(O={},k[j.id]=O);let J=O[$];return J===void 0&&(J=d(c()),O[$]=J),J}function d(B){let K=[],j=[],H=[];for(let $=0;$<t;$++)K[$]=0,j[$]=0,H[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:K,enabledAttributes:j,attributeDivisors:H,object:B,attributes:{},index:null}}function u(B,K,j,H){let $=r.attributes,re=K.attributes,oe=0,k=j.getAttributes();for(let O in k)if(k[O].location>=0){let ee=$[O],ze=re[O];if(ze===void 0&&(O==="instanceMatrix"&&B.instanceMatrix&&(ze=B.instanceMatrix),O==="instanceColor"&&B.instanceColor&&(ze=B.instanceColor)),ee===void 0||ee.attribute!==ze||ze&&ee.data!==ze.data)return!0;oe++}return r.attributesNum!==oe||r.index!==H}function _(B,K,j,H){let $={},re=K.attributes,oe=0,k=j.getAttributes();for(let O in k)if(k[O].location>=0){let ee=re[O];ee===void 0&&(O==="instanceMatrix"&&B.instanceMatrix&&(ee=B.instanceMatrix),O==="instanceColor"&&B.instanceColor&&(ee=B.instanceColor));let ze={};ze.attribute=ee,ee&&ee.data&&(ze.data=ee.data),$[O]=ze,oe++}r.attributes=$,r.attributesNum=oe,r.index=H}function M(){let B=r.newAttributes;for(let K=0,j=B.length;K<j;K++)B[K]=0}function x(B){m(B,0)}function m(B,K){let j=r.newAttributes,H=r.enabledAttributes,$=r.attributeDivisors;j[B]=1,H[B]===0&&(i.enableVertexAttribArray(B),H[B]=1),$[B]!==K&&(i.vertexAttribDivisor(B,K),$[B]=K)}function S(){let B=r.newAttributes,K=r.enabledAttributes;for(let j=0,H=K.length;j<H;j++)K[j]!==B[j]&&(i.disableVertexAttribArray(j),K[j]=0)}function y(B,K,j,H,$,re,oe){oe===!0?i.vertexAttribIPointer(B,K,j,$,re):i.vertexAttribPointer(B,K,j,H,$,re)}function w(B,K,j,H){M();let $=H.attributes,re=j.getAttributes(),oe=K.defaultAttributeValues;for(let k in re){let O=re[k];if(O.location>=0){let J=$[k];if(J===void 0&&(k==="instanceMatrix"&&B.instanceMatrix&&(J=B.instanceMatrix),k==="instanceColor"&&B.instanceColor&&(J=B.instanceColor)),J!==void 0){let ee=J.normalized,ze=J.itemSize,Ce=e.get(J);if(Ce===void 0)continue;let ht=Ce.buffer,Qe=Ce.type,lt=Ce.bytesPerElement,Q=Qe===i.INT||Qe===i.UNSIGNED_INT||J.gpuType===Vl;if(J.isInterleavedBufferAttribute){let de=J.data,Le=de.stride,$e=J.offset;if(de.isInstancedInterleavedBuffer){for(let Fe=0;Fe<O.locationSize;Fe++)m(O.location+Fe,de.meshPerAttribute);B.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Fe=0;Fe<O.locationSize;Fe++)x(O.location+Fe);i.bindBuffer(i.ARRAY_BUFFER,ht);for(let Fe=0;Fe<O.locationSize;Fe++)y(O.location+Fe,ze/O.locationSize,Qe,ee,Le*lt,($e+ze/O.locationSize*Fe)*lt,Q)}else{if(J.isInstancedBufferAttribute){for(let de=0;de<O.locationSize;de++)m(O.location+de,J.meshPerAttribute);B.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let de=0;de<O.locationSize;de++)x(O.location+de);i.bindBuffer(i.ARRAY_BUFFER,ht);for(let de=0;de<O.locationSize;de++)y(O.location+de,ze/O.locationSize,Qe,ee,ze*lt,ze/O.locationSize*de*lt,Q)}}else if(oe!==void 0){let ee=oe[k];if(ee!==void 0)switch(ee.length){case 2:i.vertexAttrib2fv(O.location,ee);break;case 3:i.vertexAttrib3fv(O.location,ee);break;case 4:i.vertexAttrib4fv(O.location,ee);break;default:i.vertexAttrib1fv(O.location,ee)}}}}S()}function C(){P();for(let B in n){let K=n[B];for(let j in K){let H=K[j];for(let $ in H){let re=H[$];for(let oe in re)f(re[oe].object),delete re[oe];delete H[$]}}delete n[B]}}function A(B){if(n[B.id]===void 0)return;let K=n[B.id];for(let j in K){let H=K[j];for(let $ in H){let re=H[$];for(let oe in re)f(re[oe].object),delete re[oe];delete H[$]}}delete n[B.id]}function D(B){for(let K in n){let j=n[K];for(let H in j){let $=j[H];if($[B.id]===void 0)continue;let re=$[B.id];for(let oe in re)f(re[oe].object),delete re[oe];delete $[B.id]}}}function E(B){for(let K in n){let j=n[K],H=B.isInstancedMesh===!0?B.id:0,$=j[H];if($!==void 0){for(let re in $){let oe=$[re];for(let k in oe)f(oe[k].object),delete oe[k];delete $[re]}delete j[H],Object.keys(j).length===0&&delete n[K]}}}function P(){U(),o=!0,r!==s&&(r=s,l(r.object))}function U(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:U,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfObject:E,releaseStatesOfProgram:D,initAttributes:M,enableAttribute:x,disableUnusedAttributes:S}}function S_(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,f){f!==0&&(i.drawArraysInstanced(n,c,l,f),t.update(l,n,f))}function a(c,l,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,f);let d=0;for(let u=0;u<f;u++)d+=l[u];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function M_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let D=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(D){return!(D!==Ht&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(D){let E=D===hn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(D!==Ln&&D!==vn&&!E&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(D){if(D==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",f=c(l);f!==l&&(je("WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);let p=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&d===!1&&je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:p,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:S,maxVaryings:y,maxFragmentUniforms:w,maxSamples:C,samples:A}}function w_(i){let e=this,t=null,n=0,s=!1,r=!1,o=new mn,a=new et,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){let u=p.length!==0||d||n!==0||s;return s=d,n=p.length,u},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,d){t=f(p,d,0)},this.setState=function(p,d,u){let _=p.clippingPlanes,M=p.clipIntersection,x=p.clipShadows,m=i.get(p);if(!s||_===null||_.length===0||r&&!x)r?f(null):l();else{let S=r?0:n,y=S*4,w=m.clippingState||null;c.value=w,w=f(_,d,y,u);for(let C=0;C!==y;++C)w[C]=t[C];m.clippingState=w,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(p,d,u,_){let M=p!==null?p.length:0,x=null;if(M!==0){if(x=c.value,_!==!0||x===null){let m=u+M*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(x===null||x.length<m)&&(x=new Float32Array(m));for(let y=0,w=u;y!==M;++y,w+=4)o.copy(p[y]).applyMatrix4(S,a),o.normal.toArray(x,w),x[w+3]=o.constant}c.value=x,c.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,x}}var Lr=4,E_=6,T_=20,A_=256,Jo=new di,xf=new He,su=null,ru=0,ou=0,au=!1,C_=new F,Ps=new F,Nr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=C_}=r;su=this._renderer.getRenderTarget(),ru=this._renderer.getActiveCubeFace(),ou=this._renderer.getActiveMipmapLevel(),au=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(su,ru,ou),this._renderer.xr.enabled=au,e.scissorTest=!1,Pr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===as||e.mapping===Cs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),su=this._renderer.getRenderTarget(),ru=this._renderer.getActiveCubeFace(),ou=this._renderer.getActiveMipmapLevel(),au=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Dt,minFilter:Dt,generateMipmaps:!1,type:hn,format:Ht,colorSpace:kn,depthBuffer:!1},s=vf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vf(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=R_(r)),this._blurMaterial=P_(r,e,t),this._ggxMaterial=I_(r,e,t)}return s}_compileMaterial(e){let t=new wt(new Xt,e);this._renderer.compile(t,Jo)}_sceneToCubeUV(e,t,n,s,r){let c=new en(90,1,t,n),l=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],p=this._renderer,d=p.autoClear,u=p.toneMapping;p.getClearColor(xf),p.toneMapping=ri,p.autoClear=!1,p.state.buffers.depth.getReversed()&&(p.setRenderTarget(s),p.clearDepth(),p.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new wt(new es,new $i({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1})));let M=this._backgroundBox,x=M.material,m=!1,S=e.background;S?S.isColor&&(x.color.copy(S),e.background=null,m=!0):(x.color.copy(xf),m=!0);for(let y=0;y<6;y++){let w=y%3;w===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+f[y],r.y,r.z)):w===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+f[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+f[y]));let C=this._cubeSize;Pr(s,w*C,y>2?C:0,C,C),p.setRenderTarget(s),m&&p.render(M,c),p.render(e,c)}p.toneMapping=u,p.autoClear=d,e.background=S}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===as||e.mapping===Cs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=bf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Pr(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Jo)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;let c=o.uniforms,l=n/(this._lodMeshes.length-1),f=t/(this._lodMeshes.length-1),p=Math.sqrt(l*l-f*f),d=l*1.25,u=p*d,{_lodMax:_}=this,M=this._sizeLods[n],x=3*M*(n>_-Lr?n-_+Lr:0),m=4*(this._cubeSize-M);c.envMap.value=e.texture,c.roughness.value=u,c.mipInt.value=_-t,Pr(r,x,m,3*M,2*M),s.setRenderTarget(r),s.render(a,Jo),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=_-n,Pr(e,x,m,3*M,2*M),s.setRenderTarget(e),s.render(a,Jo)}_blur(e,t,n,s){let r=this._pingPongRenderTarget,o=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,n,o),this._blurPass(r,e,n,n,o)}_blurPass(e,t,n,s,r){let o=this._renderer,a=this._blurMaterial,c=this._lodMeshes[s];c.material=a;let l=a.uniforms;l.envMap.value=e.texture,l.sigma.value=r,l.mipInt.value=this._lodMax-n;let f=this._sizeLods[s],p=3*f*(s>this._lodMax-Lr?s-this._lodMax+Lr:0),d=4*(this._cubeSize-f);Pr(t,p,d,3*f,2*f),o.setRenderTarget(t),o.render(c,Jo)}};function R_(i){let e=[],t=[],n=i,s=i-Lr+1+E_;for(let r=0;r<s;r++){let o=Math.pow(2,n);e.push(o);let a=1/(o-2),c=-a,l=1+a,f=[c,c,l,c,l,l,c,c,l,l,c,l],p=6,d=6,u=3,_=new Float32Array(u*d*p),M=new Float32Array(u*d*p);for(let m=0;m<p;m++){let S=m%3*2/3-1,y=m>2?0:-1,w=[S,y,0,S+2/3,y,0,S+2/3,y+1,0,S,y,0,S+2/3,y+1,0,S,y+1,0];_.set(w,u*d*m);for(let C=0;C<d;C++){let A=f[C*2]*2-1,D=f[C*2+1]*2-1;m===0?Ps.set(1,D,A):m===1?Ps.set(-A,1,-D):m===2?Ps.set(-A,D,1):m===3?Ps.set(-1,D,-A):m===4?Ps.set(-A,-1,D):Ps.set(A,D,-1),Ps.toArray(M,(m*d+C)*u)}}let x=new Xt;x.setAttribute("position",new Ut(_,u)),x.setAttribute("outputDirection",new Ut(M,u)),t.push(new wt(x,null)),n>Lr&&n--}return{lodMeshes:t,sizeLods:e}}function vf(i,e,t){let n=new tn(i,e,t);return n.texture.mapping=Ho,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Pr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function I_(i,e,t){return new ln({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:A_,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Rc(),fragmentShader:`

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
		`,blending:fi,depthTest:!1,depthWrite:!1})}function P_(i,e,t){return new ln({name:"SphericalGaussianBlur",defines:{SAMPLES:T_,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Rc(),fragmentShader:`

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
		`,blending:fi,depthTest:!1,depthWrite:!1})}function yf(){return new ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rc(),fragmentShader:`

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
		`,blending:fi,depthTest:!1,depthWrite:!1})}function bf(){return new ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fi,depthTest:!1,depthWrite:!1})}function Rc(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Ac=class extends tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new So(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new es(5,5,5),r=new ln({name:"CubemapFromEquirect",uniforms:Is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:fi});r.uniforms.tEquirect.value=t;let o=new wt(s,r),a=t.minFilter;return t.minFilter===Bi&&(t.minFilter=Dt),new Ol(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}};function L_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,u=!1){return d==null?null:u?o(d):r(d)}function r(d){if(d&&d.isTexture){let u=d.mapping;if(u===Cr||u===kl)if(e.has(d)){let _=e.get(d).texture;return a(_,d.mapping)}else{let _=d.image;if(_&&_.height>0){let M=new Ac(_.height);return M.fromEquirectangularTexture(i,d),e.set(d,M),d.addEventListener("dispose",l),a(M.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture){let u=d.mapping,_=u===Cr||u===kl,M=u===as||u===Cs;if(_||M){let x=t.get(d),m=x!==void 0?x.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Nr(i)),x=_?n.fromEquirectangular(d,x):n.fromCubemap(d,x),x.texture.pmremVersion=d.pmremVersion,t.set(d,x),x.texture;if(x!==void 0)return x.texture;{let S=d.image;return _&&S&&S.height>0||M&&S&&c(S)?(n===null&&(n=new Nr(i)),x=_?n.fromEquirectangular(d):n.fromCubemap(d),x.texture.pmremVersion=d.pmremVersion,t.set(d,x),d.addEventListener("dispose",f),x.texture):null}}}return d}function a(d,u){return u===Cr?d.mapping=as:u===kl&&(d.mapping=Cs),d}function c(d){let u=0,_=6;for(let M=0;M<_;M++)d[M]!==void 0&&u++;return u===_}function l(d){let u=d.target;u.removeEventListener("dispose",l);let _=e.get(u);_!==void 0&&(e.delete(u),_.dispose())}function f(d){let u=d.target;u.removeEventListener("dispose",f);let _=t.get(u);_!==void 0&&(t.delete(u),_.dispose())}function p(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function D_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&xs("WebGLRenderer: "+n+" extension not supported."),s}}}function N_(i,e,t,n){let s={},r=new WeakMap;function o(p){let d=p.target;d.index!==null&&e.remove(d.index);for(let _ in d.attributes)e.remove(d.attributes[_]);d.removeEventListener("dispose",o),delete s[d.id];let u=r.get(d);u&&(e.remove(u),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(p,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(p){let d=p.attributes;for(let u in d)e.update(d[u],i.ARRAY_BUFFER)}function l(p){let d=[],u=p.index,_=p.attributes.position,M=0;if(_===void 0)return;if(u!==null){let S=u.array;M=u.version;for(let y=0,w=S.length;y<w;y+=3){let C=S[y+0],A=S[y+1],D=S[y+2];d.push(C,A,A,D,D,C)}}else{let S=_.array;M=_.version;for(let y=0,w=S.length/3-1;y<w;y+=3){let C=y+0,A=y+1,D=y+2;d.push(C,A,A,D,D,C)}}let x=new(_.count>=65535?go:mo)(d,1);x.version=M;let m=r.get(p);m&&e.remove(m),r.set(p,x)}function f(p){let d=r.get(p);if(d){let u=p.index;u!==null&&d.version<u.version&&l(p)}else l(p);return r.get(p)}return{get:a,update:c,getWireframeAttribute:f}}function U_(i,e,t){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function c(p,d){i.drawElements(n,d,r,p*o),t.update(d,n,1)}function l(p,d,u){u!==0&&(i.drawElementsInstanced(n,d,r,p*o,u),t.update(d,n,u))}function f(p,d,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,p,0,u);let M=0;for(let x=0;x<u;x++)M+=d[x];t.update(M,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=f}function F_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Je("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function O_(i,e,t){let n=new WeakMap,s=new Ft;function r(o,a,c){let l=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=f!==void 0?f.length:0,d=n.get(a);if(d===void 0||d.count!==p){let P=function(){D.dispose(),n.delete(a),a.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],y=0;u===!0&&(y=1),_===!0&&(y=2),M===!0&&(y=3);let w=a.attributes.position.count*y,C=1;w>e.maxTextureSize&&(C=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let A=new Float32Array(w*C*4*p),D=new po(A,w,C,p);D.type=vn,D.needsUpdate=!0;let E=y*4;for(let U=0;U<p;U++){let B=x[U],K=m[U],j=S[U],H=w*C*4*U;for(let $=0;$<B.count;$++){let re=$*E;u===!0&&(s.fromBufferAttribute(B,$),A[H+re+0]=s.x,A[H+re+1]=s.y,A[H+re+2]=s.z,A[H+re+3]=0),_===!0&&(s.fromBufferAttribute(K,$),A[H+re+4]=s.x,A[H+re+5]=s.y,A[H+re+6]=s.z,A[H+re+7]=0),M===!0&&(s.fromBufferAttribute(j,$),A[H+re+8]=s.x,A[H+re+9]=s.y,A[H+re+10]=s.z,A[H+re+11]=j.itemSize===4?s.w:1)}}d={count:p,texture:D,size:new Ve(w,C)},n.set(a,d),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let u=0;for(let M=0;M<l.length;M++)u+=l[M];let _=a.morphTargetsRelative?1:1-u;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function B_(i,e,t,n,s){let r=new WeakMap;function o(l){let f=s.render.frame,p=l.geometry,d=e.get(l,p);if(r.get(d)!==f&&(e.update(d),r.set(d,f)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==f&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,f))),l.isSkinnedMesh){let u=l.skeleton;r.get(u)!==f&&(u.update(),r.set(u,f))}return d}function a(){r=new WeakMap}function c(l){let f=l.target;f.removeEventListener("dispose",c),n.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:o,dispose:a}}var k_={[Vo]:"LINEAR_TONE_MAPPING",[kh]:"REINHARD_TONE_MAPPING",[zh]:"CINEON_TONE_MAPPING",[Vh]:"ACES_FILMIC_TONE_MAPPING",[Gh]:"AGX_TONE_MAPPING",[Ar]:"NEUTRAL_TONE_MAPPING",[Hh]:"CUSTOM_TONE_MAPPING"};function z_(i,e,t,n,s,r){let o=new tn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=new Xt;l.setAttribute("position",new an([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new an([0,2,0,0,2,0],2));let f=new wl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new wt(l,f),d=new di(-1,1,1,-1,0,1),u=null,_=null,M=!1,x,m=null,S=[],y=!1;this.setSize=function(w,C){o.setSize(w,C),a!==null&&a.setSize(w,C),c!==null&&c.setSize(w,C);for(let A=0;A<S.length;A++){let D=S[A];D.setSize&&D.setSize(w,C)}},this.setEffects=function(w){S=w,y=S.length>0&&S[0].isRenderPass===!0;let C=o.width,A=o.height;S.length>0&&a===null&&(a=new tn(C,A,{type:hn,depthBuffer:!1,stencilBuffer:!1}),c=new tn(C,A,{type:hn,depthBuffer:!1,stencilBuffer:!1}));for(let D=0;D<S.length;D++){let E=S[D];E.setSize&&E.setSize(C,A)}},this.begin=function(w,C){if(M||w.toneMapping===ri&&S.length===0)return!1;if(m=C,C!==null){let A=C.width,D=C.height;(o.width!==A||o.height!==D)&&this.setSize(A,D)}return y===!1&&w.setRenderTarget(o),x=w.toneMapping,w.toneMapping=ri,!0},this.hasRenderPass=function(){return y},this.end=function(w,C){w.toneMapping=x,M=!0;let A=o,D=a;for(let E=0;E<S.length;E++){let P=S[E];P.enabled!==!1&&(P.render(w,D,A,C),P.needsSwap!==!1&&(A=D,D=D===a?c:a))}if(u!==w.outputColorSpace||_!==w.toneMapping){u=w.outputColorSpace,_=w.toneMapping,f.defines={},pt.getTransfer(u)===Mt&&(f.defines.SRGB_TRANSFER="");let E=k_[_];E&&(f.defines[E]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=A.texture,w.setRenderTarget(m),w.render(p,d),m=null,M=!1},this.isCompositing=function(){return M},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l.dispose(),f.dispose()}}var Vf=new _n,hu=new Xn(1,1),Hf=new po,Gf=new yl,Wf=new So,Sf=[],Mf=[],wf=new Float32Array(16),Ef=new Float32Array(9),Tf=new Float32Array(4);function Ur(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Sf[s];if(r===void 0&&(r=new Float32Array(s),Sf[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function qt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Yt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ic(i,e){let t=Mf[e];t===void 0&&(t=new Int32Array(e),Mf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function V_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function H_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;i.uniform2fv(this.addr,e),Yt(t,e)}}function G_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qt(t,e))return;i.uniform3fv(this.addr,e),Yt(t,e)}}function W_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;i.uniform4fv(this.addr,e),Yt(t,e)}}function X_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,n))return;Tf.set(n),i.uniformMatrix2fv(this.addr,!1,Tf),Yt(t,n)}}function q_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,n))return;Ef.set(n),i.uniformMatrix3fv(this.addr,!1,Ef),Yt(t,n)}}function Y_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,n))return;wf.set(n),i.uniformMatrix4fv(this.addr,!1,wf),Yt(t,n)}}function Z_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function j_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;i.uniform2iv(this.addr,e),Yt(t,e)}}function J_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;i.uniform3iv(this.addr,e),Yt(t,e)}}function K_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;i.uniform4iv(this.addr,e),Yt(t,e)}}function $_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Q_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;i.uniform2uiv(this.addr,e),Yt(t,e)}}function ex(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;i.uniform3uiv(this.addr,e),Yt(t,e)}}function tx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;i.uniform4uiv(this.addr,e),Yt(t,e)}}function nx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(hu.compareFunction=t.isReversedDepthBuffer()?wc:Mc,r=hu):r=Vf,t.setTexture2D(e||r,s)}function ix(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Gf,s)}function sx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Wf,s)}function rx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Hf,s)}function ox(i){switch(i){case 5126:return V_;case 35664:return H_;case 35665:return G_;case 35666:return W_;case 35674:return X_;case 35675:return q_;case 35676:return Y_;case 5124:case 35670:return Z_;case 35667:case 35671:return j_;case 35668:case 35672:return J_;case 35669:case 35673:return K_;case 5125:return $_;case 36294:return Q_;case 36295:return ex;case 36296:return tx;case 35678:case 36198:case 36298:case 36306:case 35682:return nx;case 35679:case 36299:case 36307:return ix;case 35680:case 36300:case 36308:case 36293:return sx;case 36289:case 36303:case 36311:case 36292:return rx}}function ax(i,e){i.uniform1fv(this.addr,e)}function lx(i,e){let t=Ur(e,this.size,2);i.uniform2fv(this.addr,t)}function cx(i,e){let t=Ur(e,this.size,3);i.uniform3fv(this.addr,t)}function hx(i,e){let t=Ur(e,this.size,4);i.uniform4fv(this.addr,t)}function ux(i,e){let t=Ur(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function dx(i,e){let t=Ur(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function fx(i,e){let t=Ur(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function px(i,e){i.uniform1iv(this.addr,e)}function mx(i,e){i.uniform2iv(this.addr,e)}function gx(i,e){i.uniform3iv(this.addr,e)}function _x(i,e){i.uniform4iv(this.addr,e)}function xx(i,e){i.uniform1uiv(this.addr,e)}function vx(i,e){i.uniform2uiv(this.addr,e)}function yx(i,e){i.uniform3uiv(this.addr,e)}function bx(i,e){i.uniform4uiv(this.addr,e)}function Sx(i,e,t){let n=this.cache,s=e.length,r=Ic(t,s);qt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=hu:o=Vf;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Mx(i,e,t){let n=this.cache,s=e.length,r=Ic(t,s);qt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Gf,r[o])}function wx(i,e,t){let n=this.cache,s=e.length,r=Ic(t,s);qt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Wf,r[o])}function Ex(i,e,t){let n=this.cache,s=e.length,r=Ic(t,s);qt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Hf,r[o])}function Tx(i){switch(i){case 5126:return ax;case 35664:return lx;case 35665:return cx;case 35666:return hx;case 35674:return ux;case 35675:return dx;case 35676:return fx;case 5124:case 35670:return px;case 35667:case 35671:return mx;case 35668:case 35672:return gx;case 35669:case 35673:return _x;case 5125:return xx;case 36294:return vx;case 36295:return yx;case 36296:return bx;case 35678:case 36198:case 36298:case 36306:case 35682:return Sx;case 35679:case 36299:case 36307:return Mx;case 35680:case 36300:case 36308:case 36293:return wx;case 36289:case 36303:case 36311:case 36292:return Ex}}var uu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ox(t.type)}},du=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Tx(t.type)}},fu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},lu=/(\w+)(\])?(\[|\.)?/g;function Af(i,e){i.seq.push(e),i.map[e.id]=e}function Ax(i,e,t){let n=i.name,s=n.length;for(lu.lastIndex=0;;){let r=lu.exec(n),o=lu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Af(t,l===void 0?new uu(a,i,e):new du(a,i,e));break}else{let p=t.map[a];p===void 0&&(p=new fu(a),Af(t,p)),t=p}}}var Dr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);Ax(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Cf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Cx=37297,Rx=0;function Ix(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Rf=new et;function Px(i){pt._getMatrix(Rf,pt.workingColorSpace,i);let e=`mat3( ${Rf.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(i)){case uo:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return je("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function If(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Ix(i.getShaderSource(e),a)}else return r}function Lx(i,e){let t=Px(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var Dx={[Vo]:"Linear",[kh]:"Reinhard",[zh]:"Cineon",[Vh]:"ACESFilmic",[Gh]:"AgX",[Ar]:"Neutral",[Hh]:"Custom"};function Nx(i,e){let t=Dx[e];return t===void 0?(je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Tc=new F;function Ux(){pt.getLuminanceCoefficients(Tc);let i=Tc.x.toFixed(4),e=Tc.y.toFixed(4),t=Tc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($o).join(`
`)}function Ox(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Bx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function $o(i){return i!==""}function Pf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Lf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var kx=/^[ \t]*#include +<([\w\d./]+)>/gm;function pu(i){return i.replace(kx,Vx)}var zx=new Map;function Vx(i,e){let t=ot[e];if(t===void 0){let n=zx.get(e);if(n!==void 0)t=ot[n],je('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return pu(t)}var Hx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Df(i){return i.replace(Hx,Gx)}function Gx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Nf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Wx={[Ts]:"SHADOWMAP_TYPE_PCF",[Er]:"SHADOWMAP_TYPE_VSM"};function Xx(i){return Wx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var qx={[as]:"ENVMAP_TYPE_CUBE",[Cs]:"ENVMAP_TYPE_CUBE",[Ho]:"ENVMAP_TYPE_CUBE_UV"};function Yx(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":qx[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var Zx={[Cs]:"ENVMAP_MODE_REFRACTION"};function jx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Zx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Jx={[zo]:"ENVMAP_BLENDING_MULTIPLY",[Jd]:"ENVMAP_BLENDING_MIX",[Kd]:"ENVMAP_BLENDING_ADD"};function Kx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Jx[i.combine]||"ENVMAP_BLENDING_NONE"}function $x(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Qx(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Xx(t),l=Yx(t),f=jx(t),p=Kx(t),d=$x(t),u=Fx(t),_=Ox(r),M=s.createProgram(),x,m,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter($o).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter($o).join(`
`),m.length>0&&(m+=`
`)):(x=[Nf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($o).join(`
`),m=[Nf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+f:"",t.envMap?"#define "+p:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ri?"#define TONE_MAPPING":"",t.toneMapping!==ri?ot.tonemapping_pars_fragment:"",t.toneMapping!==ri?Nx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,Lx("linearToOutputTexel",t.outputColorSpace),Ux(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter($o).join(`
`)),o=pu(o),o=Pf(o,t),o=Lf(o,t),a=pu(a),a=Pf(a,t),a=Lf(a,t),o=Df(o),a=Df(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===$h?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===$h?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=S+x+o,w=S+m+a,C=Cf(s,s.VERTEX_SHADER,y),A=Cf(s,s.FRAGMENT_SHADER,w);s.attachShader(M,C),s.attachShader(M,A),t.index0AttributeName!==void 0?s.bindAttribLocation(M,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function D(B){if(i.debug.checkShaderErrors){let K=s.getProgramInfoLog(M)||"",j=s.getShaderInfoLog(C)||"",H=s.getShaderInfoLog(A)||"",$=K.trim(),re=j.trim(),oe=H.trim(),k=!0,O=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,M,C,A);else{let J=If(s,C,"vertex"),ee=If(s,A,"fragment");Je("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+$+`
`+J+`
`+ee)}else $!==""?je("WebGLProgram: Program Info Log:",$):(re===""||oe==="")&&(O=!1);O&&(B.diagnostics={runnable:k,programLog:$,vertexShader:{log:re,prefix:x},fragmentShader:{log:oe,prefix:m}})}s.deleteShader(C),s.deleteShader(A),E=new Dr(s,M),P=Bx(s,M)}let E;this.getUniforms=function(){return E===void 0&&D(this),E};let P;this.getAttributes=function(){return P===void 0&&D(this),P};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(M,Cx)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Rx++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=C,this.fragmentShader=A,this}var ev=0,mu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new gu(e),t.set(e,n)),n}},gu=class{constructor(e){this.id=ev++,this.code=e,this.usedTimes=0}};function tv(i){return i===Dn||i===Zo||i===jo}function nv(i,e,t,n,s,r){let o=new gr,a=new mu,c=new Set,l=[],f=new Map,p=n.logarithmicDepthBuffer,d=n.precision,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return c.add(E),E===0?"uv":`uv${E}`}function M(E,P,U,B,K,j){let H=B.fog,$=K.geometry,re=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?B.environment:null,oe=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap,k=e.get(E.envMap||re,oe),O=k&&k.mapping===Ho?k.image.height:null,J=u[E.type];E.precision!==null&&(d=n.getMaxPrecision(E.precision),d!==E.precision&&je("WebGLProgram.getParameters:",E.precision,"not supported, using",d,"instead."));let ee=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,ze=ee!==void 0?ee.length:0,Ce=0;$.morphAttributes.position!==void 0&&(Ce=1),$.morphAttributes.normal!==void 0&&(Ce=2),$.morphAttributes.color!==void 0&&(Ce=3);let ht,Qe,lt,Q;if(J){let Ct=mi[J];ht=Ct.vertexShader,Qe=Ct.fragmentShader}else{ht=E.vertexShader,Qe=E.fragmentShader;let Ct=a.getVertexShaderStage(E),_t=a.getFragmentShaderStage(E);a.update(E,Ct,_t),lt=Ct.id,Q=_t.id}let de=i.getRenderTarget(),Le=i.state.buffers.depth.getReversed(),$e=K.isInstancedMesh===!0,Fe=K.isBatchedMesh===!0,tt=!!E.map,Nt=!!E.matcap,nt=!!k,ut=!!E.aoMap,St=!!E.lightMap,ct=!!E.bumpMap&&E.wireframe===!1,It=!!E.normalMap,Bt=!!E.displacementMap,sn=!!E.emissiveMap,Pt=!!E.metalnessMap,Ot=!!E.roughnessMap,W=E.anisotropy>0,Kt=E.clearcoat>0,gt=E.dispersion>0,N=E.retroreflectivity>0,b=E.iridescence>0,Y=E.sheen>0,te=E.transmission>0,le=W&&!!E.anisotropyMap,Se=Kt&&!!E.clearcoatMap,Ee=Kt&&!!E.clearcoatNormalMap,he=Kt&&!!E.clearcoatRoughnessMap,fe=b&&!!E.iridescenceMap,Re=b&&!!E.iridescenceThicknessMap,Ue=Y&&!!E.sheenColorMap,be=Y&&!!E.sheenRoughnessMap,Ae=!!E.specularMap,Ge=!!E.specularColorMap,Be=!!E.specularIntensityMap,Xe=te&&!!E.transmissionMap,V=te&&!!E.thicknessMap,ne=!!E.gradientMap,ue=!!E.alphaMap,Ie=E.alphaTest>0,De=!!E.alphaHash,me=!!E.extensions,Ye=ri;E.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(Ye=i.toneMapping);let We={shaderID:J,shaderType:E.type,shaderName:E.name,vertexShader:ht,fragmentShader:Qe,defines:E.defines,customVertexShaderID:lt,customFragmentShaderID:Q,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:d,batching:Fe,batchingColor:Fe&&K._colorsTexture!==null,instancing:$e,instancingColor:$e&&K.instanceColor!==null,instancingMorph:$e&&K.morphTexture!==null,outputColorSpace:de===null?i.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:pt.workingColorSpace,alphaToCoverage:!!E.alphaToCoverage,map:tt,matcap:Nt,envMap:nt,envMapMode:nt&&k.mapping,envMapCubeUVHeight:O,aoMap:ut,lightMap:St,bumpMap:ct,normalMap:It,displacementMap:Bt,emissiveMap:sn,normalMapObjectSpace:It&&E.normalMapType===ef,normalMapTangentSpace:It&&E.normalMapType===Rs,packedNormalMap:It&&E.normalMapType===Rs&&tv(E.normalMap.format),metalnessMap:Pt,roughnessMap:Ot,anisotropy:W,anisotropyMap:le,clearcoat:Kt,clearcoatMap:Se,clearcoatNormalMap:Ee,clearcoatRoughnessMap:he,dispersion:gt,retroreflection:N,iridescence:b,iridescenceMap:fe,iridescenceThicknessMap:Re,sheen:Y,sheenColorMap:Ue,sheenRoughnessMap:be,specularMap:Ae,specularColorMap:Ge,specularIntensityMap:Be,transmission:te,transmissionMap:Xe,thicknessMap:V,gradientMap:ne,opaque:E.transparent===!1&&E.blending===Tr&&E.alphaToCoverage===!1,alphaMap:ue,alphaTest:Ie,alphaHash:De,combine:E.combine,mapUv:tt&&_(E.map.channel),aoMapUv:ut&&_(E.aoMap.channel),lightMapUv:St&&_(E.lightMap.channel),bumpMapUv:ct&&_(E.bumpMap.channel),normalMapUv:It&&_(E.normalMap.channel),displacementMapUv:Bt&&_(E.displacementMap.channel),emissiveMapUv:sn&&_(E.emissiveMap.channel),metalnessMapUv:Pt&&_(E.metalnessMap.channel),roughnessMapUv:Ot&&_(E.roughnessMap.channel),anisotropyMapUv:le&&_(E.anisotropyMap.channel),clearcoatMapUv:Se&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:Ee&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:fe&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:be&&_(E.sheenRoughnessMap.channel),specularMapUv:Ae&&_(E.specularMap.channel),specularColorMapUv:Ge&&_(E.specularColorMap.channel),specularIntensityMapUv:Be&&_(E.specularIntensityMap.channel),transmissionMapUv:Xe&&_(E.transmissionMap.channel),thicknessMapUv:V&&_(E.thicknessMap.channel),alphaMapUv:ue&&_(E.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(It||W),vertexNormals:!!$.attributes.normal,vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:K.isPoints===!0&&!!$.attributes.uv&&(tt||ue),fog:!!H,useFog:E.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:E.wireframe===!1&&(E.flatShading===!0||$.attributes.normal===void 0&&It===!1&&(E.isMeshLambertMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isMeshPhysicalMaterial)),sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Le,skinning:K.isSkinnedMesh===!0,hasPositionAttribute:$.attributes.position!==void 0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:ze,morphTextureStride:Ce,numSunLights:P.sun.length,numDirLights:P.directional.length,numPointLights:P.point.length,numSpotLights:P.spot.length,numSpotLightMaps:P.spotLightMap.length,numRectAreaLights:P.rectArea.length,numHemiLights:P.hemi.length,numSunLightShadows:P.sunShadowMap.length,numDirLightShadows:P.directionalShadowMap.length,numPointLightShadows:P.pointShadowMap.length,numSpotLightShadows:P.spotShadowMap.length,numSpotLightShadowsWithMaps:P.numSpotLightShadowsWithMaps,numLightProbes:P.numLightProbes,numLightProbeGrids:j.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ye,decodeVideoTexture:tt&&E.map.isVideoTexture===!0&&pt.getTransfer(E.map.colorSpace)===Mt,decodeVideoTextureEmissive:sn&&E.emissiveMap.isVideoTexture===!0&&pt.getTransfer(E.emissiveMap.colorSpace)===Mt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===wn,flipSided:E.side===cn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:me&&E.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(me&&E.extensions.multiDraw===!0||Fe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return We.vertexUv1s=c.has(1),We.vertexUv2s=c.has(2),We.vertexUv3s=c.has(3),c.clear(),We}function x(E){let P=[];if(E.shaderID?P.push(E.shaderID):(P.push(E.customVertexShaderID),P.push(E.customFragmentShaderID)),E.defines!==void 0)for(let U in E.defines)P.push(U),P.push(E.defines[U]);return E.isRawShaderMaterial===!1&&(m(P,E),S(P,E),P.push(i.outputColorSpace)),P.push(E.customProgramCacheKey),P.join()}function m(E,P){E.push(P.precision),E.push(P.outputColorSpace),E.push(P.envMapMode),E.push(P.envMapCubeUVHeight),E.push(P.mapUv),E.push(P.alphaMapUv),E.push(P.lightMapUv),E.push(P.aoMapUv),E.push(P.bumpMapUv),E.push(P.normalMapUv),E.push(P.displacementMapUv),E.push(P.emissiveMapUv),E.push(P.metalnessMapUv),E.push(P.roughnessMapUv),E.push(P.anisotropyMapUv),E.push(P.clearcoatMapUv),E.push(P.clearcoatNormalMapUv),E.push(P.clearcoatRoughnessMapUv),E.push(P.iridescenceMapUv),E.push(P.iridescenceThicknessMapUv),E.push(P.sheenColorMapUv),E.push(P.sheenRoughnessMapUv),E.push(P.specularMapUv),E.push(P.specularColorMapUv),E.push(P.specularIntensityMapUv),E.push(P.transmissionMapUv),E.push(P.thicknessMapUv),E.push(P.combine),E.push(P.fogExp2),E.push(P.sizeAttenuation),E.push(P.morphTargetsCount),E.push(P.morphAttributeCount),E.push(P.numSunLights),E.push(P.numDirLights),E.push(P.numPointLights),E.push(P.numSpotLights),E.push(P.numSpotLightMaps),E.push(P.numHemiLights),E.push(P.numRectAreaLights),E.push(P.numSunLightShadows),E.push(P.numDirLightShadows),E.push(P.numPointLightShadows),E.push(P.numSpotLightShadows),E.push(P.numSpotLightShadowsWithMaps),E.push(P.numLightProbes),E.push(P.shadowMapType),E.push(P.toneMapping),E.push(P.numClippingPlanes),E.push(P.numClipIntersection),E.push(P.depthPacking)}function S(E,P){o.disableAll(),P.instancing&&o.enable(0),P.instancingColor&&o.enable(1),P.instancingMorph&&o.enable(2),P.matcap&&o.enable(3),P.envMap&&o.enable(4),P.normalMapObjectSpace&&o.enable(5),P.normalMapTangentSpace&&o.enable(6),P.clearcoat&&o.enable(7),P.iridescence&&o.enable(8),P.alphaTest&&o.enable(9),P.vertexColors&&o.enable(10),P.vertexAlphas&&o.enable(11),P.vertexUv1s&&o.enable(12),P.vertexUv2s&&o.enable(13),P.vertexUv3s&&o.enable(14),P.vertexTangents&&o.enable(15),P.anisotropy&&o.enable(16),P.alphaHash&&o.enable(17),P.batching&&o.enable(18),P.dispersion&&o.enable(19),P.retroreflection&&o.enable(24),P.batchingColor&&o.enable(20),P.gradientMap&&o.enable(21),P.packedNormalMap&&o.enable(22),P.vertexNormals&&o.enable(23),E.push(o.mask),o.disableAll(),P.fog&&o.enable(0),P.useFog&&o.enable(1),P.flatShading&&o.enable(2),P.logarithmicDepthBuffer&&o.enable(3),P.reversedDepthBuffer&&o.enable(4),P.skinning&&o.enable(5),P.morphTargets&&o.enable(6),P.morphNormals&&o.enable(7),P.morphColors&&o.enable(8),P.premultipliedAlpha&&o.enable(9),P.shadowMapEnabled&&o.enable(10),P.doubleSided&&o.enable(11),P.flipSided&&o.enable(12),P.useDepthPacking&&o.enable(13),P.dithering&&o.enable(14),P.transmission&&o.enable(15),P.sheen&&o.enable(16),P.opaque&&o.enable(17),P.pointsUvs&&o.enable(18),P.decodeVideoTexture&&o.enable(19),P.decodeVideoTextureEmissive&&o.enable(20),P.alphaToCoverage&&o.enable(21),P.numLightProbeGrids>0&&o.enable(22),P.hasPositionAttribute&&o.enable(23),E.push(o.mask)}function y(E){let P=u[E.type],U;if(P){let B=mi[P];U=mf.clone(B.uniforms)}else U=E.uniforms;return U}function w(E,P){let U=f.get(P);return U!==void 0?++U.usedTimes:(U=new Qx(i,P,E,s),l.push(U),f.set(P,U)),U}function C(E){if(--E.usedTimes===0){let P=l.indexOf(E);l[P]=l[l.length-1],l.pop(),f.delete(E.cacheKey),E.destroy()}}function A(E){a.remove(E)}function D(){a.dispose()}return{getParameters:M,getProgramCacheKey:x,getUniforms:y,acquireProgram:w,releaseProgram:C,releaseShaderCache:A,programs:l,dispose:D}}function iv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function sv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Uf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ff(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function a(d,u,_,M,x,m){let S=i[e];return S===void 0?(S={id:d.id,object:d,geometry:u,material:_,materialVariant:o(d),groupOrder:M,renderOrder:d.renderOrder,z:x,group:m},i[e]=S):(S.id=d.id,S.object=d,S.geometry=u,S.material=_,S.materialVariant=o(d),S.groupOrder=M,S.renderOrder=d.renderOrder,S.z=x,S.group=m),e++,S}function c(d,u,_,M,x,m,S){S.reversedDepth===!0&&(x=-x);let y=a(d,u,_,M,x,m);_.transmission>0?n.push(y):_.transparent===!0?s.push(y):t.push(y)}function l(d,u,_,M,x,m){let S=a(d,u,_,M,x,m);_.transmission>0?n.unshift(S):_.transparent===!0?s.unshift(S):t.unshift(S)}function f(d,u){t.length>1&&t.sort(d||sv),n.length>1&&n.sort(u||Uf),s.length>1&&s.sort(u||Uf)}function p(){for(let d=e,u=i.length;d<u;d++){let _=i[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:p,sort:f}}function rv(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Ff,i.set(n,[o])):s>=r.length?(o=new Ff,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function ov(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new He};break;case"SpotLight":t={position:new F,direction:new F,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function av(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var lv=0;function cv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function hv(i){let e=new ov,t=av(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new F);let s=new F,r=new xt,o=new xt;function a(l){let f=0,p=0,d=0;for(let K=0;K<9;K++)n.probe[K].set(0,0,0);let u=0,_=0,M=0,x=0,m=0,S=0,y=0,w=0,C=0,A=0,D=0,E=0,P=0,U=0;l.sort(cv);for(let K=0,j=l.length;K<j;K++){let H=l[K],$=H.color,re=H.intensity,oe=H.distance,k=null;if(H.shadow&&H.shadow.map&&(H.shadow.map.texture.format===Dn?k=H.shadow.map.texture:k=H.shadow.map.depthTexture||H.shadow.map.texture),H.isAmbientLight)f+=$.r*re,p+=$.g*re,d+=$.b*re;else if(H.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(H.sh.coefficients[O],re);U++}else if(H.isSunLight){let O=e.get(H);if(O.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){let J=H.shadow,ee=t.get(H);ee.shadowIntensity=J.intensity,ee.shadowBias=J.bias,ee.shadowNormalBias=J.normalBias,ee.shadowRadius=J.radius,ee.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),n.sunShadow[_]=ee,n.sunShadowMap[_]=k;let ze=J.getViewportCount();for(let Ce=0;Ce<ze;Ce++)n.sunShadowMatrix[M+Ce]=J.getMatrix(Ce),n.sunShadowCascade[M+Ce]=J._cascadeData[Ce];M+=ze,_++}n.sun[u]=O,u++}else if(H.isDirectionalLight){let O=e.get(H);if(O.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){let J=H.shadow,ee=t.get(H);ee.shadowIntensity=J.intensity,ee.shadowBias=J.bias,ee.shadowNormalBias=J.normalBias,ee.shadowRadius=J.radius,ee.shadowMapSize=J.mapSize,n.directionalShadow[x]=ee,n.directionalShadowMap[x]=k,n.directionalShadowMatrix[x]=H.shadow.matrix,C++}n.directional[x]=O,x++}else if(H.isSpotLight){let O=e.get(H);O.position.setFromMatrixPosition(H.matrixWorld),O.color.copy($).multiplyScalar(re),O.distance=oe,O.coneCos=Math.cos(H.angle),O.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),O.decay=H.decay,n.spot[S]=O;let J=H.shadow;if(H.map&&(n.spotLightMap[E]=H.map,E++,J.updateMatrices(H),H.castShadow&&P++),n.spotLightMatrix[S]=J.matrix,H.castShadow){let ee=t.get(H);ee.shadowIntensity=J.intensity,ee.shadowBias=J.bias,ee.shadowNormalBias=J.normalBias,ee.shadowRadius=J.radius,ee.shadowMapSize=J.mapSize,n.spotShadow[S]=ee,n.spotShadowMap[S]=k,D++}S++}else if(H.isRectAreaLight){let O=e.get(H);O.color.copy($).multiplyScalar(re),O.halfWidth.set(H.width*.5,0,0),O.halfHeight.set(0,H.height*.5,0),n.rectArea[y]=O,y++}else if(H.isPointLight){let O=e.get(H);if(O.color.copy(H.color).multiplyScalar(H.intensity),O.distance=H.distance,O.decay=H.decay,H.castShadow){let J=H.shadow,ee=t.get(H);ee.shadowIntensity=J.intensity,ee.shadowBias=J.bias,ee.shadowNormalBias=J.normalBias,ee.shadowRadius=J.radius,ee.shadowMapSize=J.mapSize,ee.shadowCameraNear=J.camera.near,ee.shadowCameraFar=J.camera.far,n.pointShadow[m]=ee,n.pointShadowMap[m]=k,n.pointShadowMatrix[m]=H.shadow.matrix,A++}n.point[m]=O,m++}else if(H.isHemisphereLight){let O=e.get(H);O.skyColor.copy(H.color).multiplyScalar(re),O.groundColor.copy(H.groundColor).multiplyScalar(re),n.hemi[w]=O,w++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=p,n.ambient[2]=d;let B=n.hash;(B.sunLength!==u||B.directionalLength!==x||B.pointLength!==m||B.spotLength!==S||B.rectAreaLength!==y||B.hemiLength!==w||B.numSunShadows!==_||B.numDirectionalShadows!==C||B.numPointShadows!==A||B.numSpotShadows!==D||B.numSpotMaps!==E||B.numLightProbes!==U)&&(n.sun.length=u,n.directional.length=x,n.spot.length=S,n.rectArea.length=y,n.point.length=m,n.hemi.length=w,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=D,n.spotShadowMap.length=D,n.spotLightMatrix.length=D+E-P,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=U,B.sunLength=u,B.directionalLength=x,B.pointLength=m,B.spotLength=S,B.rectAreaLength=y,B.hemiLength=w,B.numSunShadows=_,B.numDirectionalShadows=C,B.numPointShadows=A,B.numSpotShadows=D,B.numSpotMaps=E,B.numLightProbes=U,n.version=lv++)}function c(l,f){let p=0,d=0,u=0,_=0,M=0,x=0,m=f.matrixWorldInverse;for(let S=0,y=l.length;S<y;S++){let w=l[S];if(w.isSunLight){let C=n.sun[p];C.direction.setFromMatrixPosition(w.matrixWorld),C.direction.transformDirection(m),p++}else if(w.isDirectionalLight){let C=n.directional[d];C.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(m),d++}else if(w.isSpotLight){let C=n.spot[_];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(m),C.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(m),_++}else if(w.isRectAreaLight){let C=n.rectArea[M];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(m),o.identity(),r.copy(w.matrixWorld),r.premultiply(m),o.extractRotation(r),C.halfWidth.set(w.width*.5,0,0),C.halfHeight.set(0,w.height*.5,0),C.halfWidth.applyMatrix4(o),C.halfHeight.applyMatrix4(o),M++}else if(w.isPointLight){let C=n.point[u];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(m),u++}else if(w.isHemisphereLight){let C=n.hemi[x];C.direction.setFromMatrixPosition(w.matrixWorld),C.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function Of(i){let e=new hv(i),t=[],n=[],s=[];function r(d){p.camera=d,t.length=0,n.length=0,s.length=0}function o(d){t.push(d)}function a(d){n.push(d)}function c(d){s.push(d)}function l(){e.setup(t)}function f(d){e.setupView(t,d)}let p={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:p,setupLights:l,setupLightsView:f,pushLight:o,pushShadow:a,pushLightProbeGrid:c}}function uv(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Of(i),e.set(s,[a])):r>=o.length?(a=new Of(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var dv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fv=`uniform sampler2D shadow_pass;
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
}`,pv=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],mv=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Bf=new xt,Ko=new F,cu=new F;function gv(i,e,t){let n=new yr,s=new Ve,r=new Ve,o=new Ft,a=new El,c=new Tl,l={},f=t.maxTextureSize,p={[os]:cn,[cn]:os,[wn]:wn},d=new ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ve},radius:{value:4}},vertexShader:dv,fragmentShader:fv}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let _=new Xt;_.setAttribute("position",new Ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new wt(_,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ts;let m=this.type;this.render=function(A,D,E){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||A.length===0)return;this.type===Pd&&(je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ts);let P=i.getRenderTarget(),U=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),K=i.state;K.setBlending(fi),K.buffers.depth.getReversed()===!0?K.buffers.color.setClear(0,0,0,0):K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);let j=m!==this.type;j&&D.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach($=>$.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,$=A.length;H<$;H++){let re=A[H],oe=re.shadow;if(oe===void 0){je("WebGLShadowMap:",re,"has no shadow.");continue}if(oe.autoUpdate===!1&&oe.needsUpdate===!1)continue;s.copy(oe.mapSize);let k=oe.getFrameExtents();s.multiply(k),r.copy(oe.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/k.x),s.x=r.x*k.x,oe.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/k.y),s.y=r.y*k.y,oe.mapSize.y=r.y));let O=i.state.buffers.depth.getReversed();if(oe.camera._reversedDepth=O,oe.map===null||j===!0){if(oe.map!==null&&(oe.map.depthTexture!==null&&(oe.map.depthTexture.dispose(),oe.map.depthTexture=null),oe.map.dispose()),this.type===Er){if(re.isPointLight){je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}oe.map=new tn(s.x,s.y,{format:Dn,type:hn,minFilter:Dt,magFilter:Dt,generateMipmaps:!1}),oe.map.texture.name=re.name+".shadowMap",oe.map.depthTexture=new Xn(s.x,s.y,vn),oe.map.depthTexture.name=re.name+".shadowMapDepth",oe.map.depthTexture.format=ui,oe.map.depthTexture.compareFunction=null,oe.map.depthTexture.minFilter=zt,oe.map.depthTexture.magFilter=zt}else re.isPointLight?(oe.map=new Ac(s.x),oe.map.depthTexture=new Ml(s.x,En)):(oe.map=new tn(s.x,s.y),oe.map.depthTexture=new Xn(s.x,s.y,En)),oe.map.depthTexture.name=re.name+".shadowMap",oe.map.depthTexture.format=ui,this.type===Ts?(oe.map.depthTexture.compareFunction=O?wc:Mc,oe.map.depthTexture.minFilter=Dt,oe.map.depthTexture.magFilter=Dt):(oe.map.depthTexture.compareFunction=null,oe.map.depthTexture.minFilter=zt,oe.map.depthTexture.magFilter=zt);oe.camera.updateProjectionMatrix()}oe.map.isWebGLCubeRenderTarget!==!0&&(oe.map.width!==s.x||oe.map.height!==s.y)&&oe.map.setSize(s.x,s.y);let J=oe.map.isWebGLCubeRenderTarget?6:oe.getViewportCount();re.isPointLight!==!0&&oe.updateMatrices(re,E);for(let ee=0;ee<J;ee++){let ze=oe.getCamera(ee);if(re.isPointLight){let Ce=oe.camera,ht=oe.matrix,Qe=re.distance||Ce.far;Qe!==Ce.far&&(Ce.far=Qe,Ce.updateProjectionMatrix()),Ko.setFromMatrixPosition(re.matrixWorld),Ce.position.copy(Ko),cu.copy(Ce.position),cu.add(pv[ee]),Ce.up.copy(mv[ee]),Ce.lookAt(cu),Ce.updateMatrixWorld(),ht.makeTranslation(-Ko.x,-Ko.y,-Ko.z),Bf.multiplyMatrices(Ce.projectionMatrix,Ce.matrixWorldInverse),oe._frustum.setFromProjectionMatrix(Bf,Ce.coordinateSystem,Ce.reversedDepth)}if(oe.map.isWebGLCubeRenderTarget)i.setRenderTarget(oe.map,ee),i.clear();else{ee===0&&(i.setRenderTarget(oe.map),i.clear());let Ce=oe.getViewport(ee);o.set(r.x*Ce.x,r.y*Ce.y,r.x*Ce.z,r.y*Ce.w),K.viewport(o)}n=oe.getFrustum(ee),w(D,E,ze,re,this.type)}oe.isPointLightShadow!==!0&&this.type===Er&&S(oe,E),oe.needsUpdate=!1}m=this.type,x.needsUpdate=!1,i.setRenderTarget(P,U,B)};function S(A,D){let E=e.update(M);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,u.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),A.mapPass===null?A.mapPass=new tn(s.x,s.y,{format:Dn,type:hn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),d.uniforms.shadow_pass.value=A.map.depthTexture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(D,null,E,d,M,null),u.uniforms.shadow_pass.value=A.mapPass.texture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(D,null,E,u,M,null)}function y(A,D,E,P){let U=null,B=E.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(B!==void 0)U=B;else if(U=E.isPointLight===!0?c:a,i.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0||D.alphaToCoverage===!0){let K=U.uuid,j=D.uuid,H=l[K];H===void 0&&(H={},l[K]=H);let $=H[j];$===void 0&&($=U.clone(),H[j]=$,D.addEventListener("dispose",C)),U=$}if(U.visible=D.visible,U.wireframe=D.wireframe,P===Er?U.side=D.shadowSide!==null?D.shadowSide:D.side:U.side=D.shadowSide!==null?D.shadowSide:p[D.side],U.alphaMap=D.alphaMap,U.alphaTest=D.alphaToCoverage===!0?.5:D.alphaTest,U.map=D.map,U.clipShadows=D.clipShadows,U.clippingPlanes=D.clippingPlanes,U.clipIntersection=D.clipIntersection,U.displacementMap=D.displacementMap,U.displacementScale=D.displacementScale,U.displacementBias=D.displacementBias,U.wireframeLinewidth=D.wireframeLinewidth,U.linewidth=D.linewidth,E.isPointLight===!0&&U.isMeshDistanceMaterial===!0){let K=i.properties.get(U);K.light=E}return U}function w(A,D,E,P,U){if(A.visible===!1)return;if(A.layers.test(D.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&U===Er)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,A.matrixWorld);let j=e.update(A),H=A.material;if(Array.isArray(H)){let $=j.groups;for(let re=0,oe=$.length;re<oe;re++){let k=$[re],O=H[k.materialIndex];if(O&&O.visible){let J=y(A,O,P,U);A.onBeforeShadow(i,A,D,E,j,J,k),i.renderBufferDirect(E,null,j,J,A,k),A.onAfterShadow(i,A,D,E,j,J,k)}}}else if(H.visible){let $=y(A,H,P,U);A.onBeforeShadow(i,A,D,E,j,$,null),i.renderBufferDirect(E,null,j,$,A,null),A.onAfterShadow(i,A,D,E,j,$,null)}}let K=A.children;for(let j=0,H=K.length;j<H;j++)w(K[j],D,E,P,U)}function C(A){A.target.removeEventListener("dispose",C);for(let E in l){let P=l[E],U=A.target.uuid;U in P&&(P[U].dispose(),delete P[U])}}}function _v(i,e){function t(){let V=!1,ne=new Ft,ue=null,Ie=new Ft(0,0,0,0);return{setMask:function(De){ue!==De&&!V&&(i.colorMask(De,De,De,De),ue=De)},setLocked:function(De){V=De},setClear:function(De,me,Ye,We,Ct){Ct===!0&&(De*=We,me*=We,Ye*=We),ne.set(De,me,Ye,We),Ie.equals(ne)===!1&&(i.clearColor(De,me,Ye,We),Ie.copy(ne))},reset:function(){V=!1,ue=null,Ie.set(-1,0,0,0)}}}function n(){let V=!1,ne=!1,ue=null,Ie=null,De=null;return{setReversed:function(me){if(ne!==me){let Ye=e.get("EXT_clip_control");me?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT),ne=me;let We=De;De=null,this.setClear(We)}},getReversed:function(){return ne},setTest:function(me){me?de(i.DEPTH_TEST):Le(i.DEPTH_TEST)},setMask:function(me){ue!==me&&!V&&(i.depthMask(me),ue=me)},setFunc:function(me){if(ne&&(me=df[me]),Ie!==me){switch(me){case cl:i.depthFunc(i.NEVER);break;case hl:i.depthFunc(i.ALWAYS);break;case ul:i.depthFunc(i.LESS);break;case ur:i.depthFunc(i.LEQUAL);break;case dl:i.depthFunc(i.EQUAL);break;case fl:i.depthFunc(i.GEQUAL);break;case pl:i.depthFunc(i.GREATER);break;case ml:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ie=me}},setLocked:function(me){V=me},setClear:function(me){De!==me&&(De=me,ne&&(me=1-me),i.clearDepth(me))},reset:function(){V=!1,ue=null,Ie=null,De=null,ne=!1}}}function s(){let V=!1,ne=null,ue=null,Ie=null,De=null,me=null,Ye=null,We=null,Ct=null;return{setTest:function(_t){V||(_t?de(i.STENCIL_TEST):Le(i.STENCIL_TEST))},setMask:function(_t){ne!==_t&&!V&&(i.stencilMask(_t),ne=_t)},setFunc:function(_t,Fn,Gn){(ue!==_t||Ie!==Fn||De!==Gn)&&(i.stencilFunc(_t,Fn,Gn),ue=_t,Ie=Fn,De=Gn)},setOp:function(_t,Fn,Gn){(me!==_t||Ye!==Fn||We!==Gn)&&(i.stencilOp(_t,Fn,Gn),me=_t,Ye=Fn,We=Gn)},setLocked:function(_t){V=_t},setClear:function(_t){Ct!==_t&&(i.clearStencil(_t),Ct=_t)},reset:function(){V=!1,ne=null,ue=null,Ie=null,De=null,me=null,Ye=null,We=null,Ct=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,f={},p={},d={},u=new WeakMap,_=[],M=null,x=!1,m=null,S=null,y=null,w=null,C=null,A=null,D=null,E=new He(0,0,0),P=0,U=!1,B=null,K=null,j=null,H=null,$=null,re=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),oe=!1,k=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(O)[1]),oe=k>=1):O.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),oe=k>=2);let J=null,ee={},ze=i.getParameter(i.SCISSOR_BOX),Ce=i.getParameter(i.VIEWPORT),ht=new Ft().fromArray(ze),Qe=new Ft().fromArray(Ce);function lt(V,ne,ue,Ie){let De=new Uint8Array(4),me=i.createTexture();i.bindTexture(V,me),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ye=0;Ye<ue;Ye++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(ne,0,i.RGBA,1,1,Ie,0,i.RGBA,i.UNSIGNED_BYTE,De):i.texImage2D(ne+Ye,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,De);return me}let Q={};Q[i.TEXTURE_2D]=lt(i.TEXTURE_2D,i.TEXTURE_2D,1),Q[i.TEXTURE_CUBE_MAP]=lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[i.TEXTURE_2D_ARRAY]=lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Q[i.TEXTURE_3D]=lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),de(i.DEPTH_TEST),o.setFunc(ur),ct(!1),It(Dh),de(i.CULL_FACE),ut(fi);function de(V){f[V]!==!0&&(i.enable(V),f[V]=!0)}function Le(V){f[V]!==!1&&(i.disable(V),f[V]=!1)}function $e(V,ne){return d[V]!==ne?(i.bindFramebuffer(V,ne),d[V]=ne,V===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ne),V===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ne),!0):!1}function Fe(V,ne){let ue=_,Ie=!1;if(V){ue=u.get(ne),ue===void 0&&(ue=[],u.set(ne,ue));let De=V.textures;if(ue.length!==De.length||ue[0]!==i.COLOR_ATTACHMENT0){for(let me=0,Ye=De.length;me<Ye;me++)ue[me]=i.COLOR_ATTACHMENT0+me;ue.length=De.length,Ie=!0}}else ue[0]!==i.BACK&&(ue[0]=i.BACK,Ie=!0);Ie&&i.drawBuffers(ue)}function tt(V){return M!==V?(i.useProgram(V),M=V,!0):!1}let Nt={[As]:i.FUNC_ADD,[Dd]:i.FUNC_SUBTRACT,[Nd]:i.FUNC_REVERSE_SUBTRACT};Nt[Ud]=i.MIN,Nt[Fd]=i.MAX;let nt={[Od]:i.ZERO,[Bd]:i.ONE,[kd]:i.SRC_COLOR,[Oh]:i.SRC_ALPHA,[Xd]:i.SRC_ALPHA_SATURATE,[Gd]:i.DST_COLOR,[Vd]:i.DST_ALPHA,[zd]:i.ONE_MINUS_SRC_COLOR,[Bh]:i.ONE_MINUS_SRC_ALPHA,[Wd]:i.ONE_MINUS_DST_COLOR,[Hd]:i.ONE_MINUS_DST_ALPHA,[qd]:i.CONSTANT_COLOR,[Yd]:i.ONE_MINUS_CONSTANT_COLOR,[Zd]:i.CONSTANT_ALPHA,[jd]:i.ONE_MINUS_CONSTANT_ALPHA};function ut(V,ne,ue,Ie,De,me,Ye,We,Ct,_t){if(V===fi){x===!0&&(Le(i.BLEND),x=!1);return}if(x===!1&&(de(i.BLEND),x=!0),V!==Ld){if(V!==m||_t!==U){if((S!==As||C!==As)&&(i.blendEquation(i.FUNC_ADD),S=As,C=As),_t)switch(V){case Tr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nh:i.blendFunc(i.ONE,i.ONE);break;case Uh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Fh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Je("WebGLState: Invalid blending: ",V);break}else switch(V){case Tr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Uh:Je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fh:Je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Je("WebGLState: Invalid blending: ",V);break}y=null,w=null,A=null,D=null,E.set(0,0,0),P=0,m=V,U=_t}return}De=De||ne,me=me||ue,Ye=Ye||Ie,(ne!==S||De!==C)&&(i.blendEquationSeparate(Nt[ne],Nt[De]),S=ne,C=De),(ue!==y||Ie!==w||me!==A||Ye!==D)&&(i.blendFuncSeparate(nt[ue],nt[Ie],nt[me],nt[Ye]),y=ue,w=Ie,A=me,D=Ye),(We.equals(E)===!1||Ct!==P)&&(i.blendColor(We.r,We.g,We.b,Ct),E.copy(We),P=Ct),m=V,U=!1}function St(V,ne){V.side===wn?Le(i.CULL_FACE):de(i.CULL_FACE);let ue=V.side===cn;ne&&(ue=!ue),ct(ue),V.blending===Tr&&V.transparent===!1?ut(fi):ut(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let Ie=V.stencilWrite;a.setTest(Ie),Ie&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),sn(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?de(i.SAMPLE_ALPHA_TO_COVERAGE):Le(i.SAMPLE_ALPHA_TO_COVERAGE)}function ct(V){B!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),B=V)}function It(V){V!==Rd?(de(i.CULL_FACE),V!==K&&(V===Dh?i.cullFace(i.BACK):V===Id?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Le(i.CULL_FACE),K=V}function Bt(V){V!==j&&(oe&&i.lineWidth(V),j=V)}function sn(V,ne,ue){V?(de(i.POLYGON_OFFSET_FILL),(H!==ne||$!==ue)&&(H=ne,$=ue,o.getReversed()&&(ne=-ne),i.polygonOffset(ne,ue))):Le(i.POLYGON_OFFSET_FILL)}function Pt(V){V?de(i.SCISSOR_TEST):Le(i.SCISSOR_TEST)}function Ot(V){V===void 0&&(V=i.TEXTURE0+re-1),J!==V&&(i.activeTexture(V),J=V)}function W(V,ne,ue){ue===void 0&&(J===null?ue=i.TEXTURE0+re-1:ue=J);let Ie=ee[ue];Ie===void 0&&(Ie={type:void 0,texture:void 0},ee[ue]=Ie),(Ie.type!==V||Ie.texture!==ne)&&(J!==ue&&(i.activeTexture(ue),J=ue),i.bindTexture(V,ne||Q[V]),Ie.type=V,Ie.texture=ne)}function Kt(){let V=ee[J];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function gt(){try{i.compressedTexImage2D(...arguments)}catch(V){Je("WebGLState:",V)}}function N(){try{i.compressedTexImage3D(...arguments)}catch(V){Je("WebGLState:",V)}}function b(){try{i.texSubImage2D(...arguments)}catch(V){Je("WebGLState:",V)}}function Y(){try{i.texSubImage3D(...arguments)}catch(V){Je("WebGLState:",V)}}function te(){try{i.compressedTexSubImage2D(...arguments)}catch(V){Je("WebGLState:",V)}}function le(){try{i.compressedTexSubImage3D(...arguments)}catch(V){Je("WebGLState:",V)}}function Se(){try{i.texStorage2D(...arguments)}catch(V){Je("WebGLState:",V)}}function Ee(){try{i.texStorage3D(...arguments)}catch(V){Je("WebGLState:",V)}}function he(){try{i.texImage2D(...arguments)}catch(V){Je("WebGLState:",V)}}function fe(){try{i.texImage3D(...arguments)}catch(V){Je("WebGLState:",V)}}function Re(V){return p[V]!==void 0?p[V]:i.getParameter(V)}function Ue(V,ne){p[V]!==ne&&(i.pixelStorei(V,ne),p[V]=ne)}function be(V){ht.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),ht.copy(V))}function Ae(V){Qe.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),Qe.copy(V))}function Ge(V,ne){let ue=l.get(ne);ue===void 0&&(ue=new WeakMap,l.set(ne,ue));let Ie=ue.get(V);Ie===void 0&&(Ie=i.getUniformBlockIndex(ne,V.name),ue.set(V,Ie))}function Be(V,ne){let Ie=l.get(ne).get(V);c.get(ne)!==Ie&&(i.uniformBlockBinding(ne,Ie,V.__bindingPointIndex),c.set(ne,Ie))}function Xe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},p={},J=null,ee={},d={},u=new WeakMap,_=[],M=null,x=!1,m=null,S=null,y=null,w=null,C=null,A=null,D=null,E=new He(0,0,0),P=0,U=!1,B=null,K=null,j=null,H=null,$=null,ht.set(0,0,i.canvas.width,i.canvas.height),Qe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:de,disable:Le,bindFramebuffer:$e,drawBuffers:Fe,useProgram:tt,setBlending:ut,setMaterial:St,setFlipSided:ct,setCullFace:It,setLineWidth:Bt,setPolygonOffset:sn,setScissorTest:Pt,activeTexture:Ot,bindTexture:W,unbindTexture:Kt,compressedTexImage2D:gt,compressedTexImage3D:N,texImage2D:he,texImage3D:fe,pixelStorei:Ue,getParameter:Re,updateUBOMapping:Ge,uniformBlockBinding:Be,texStorage2D:Se,texStorage3D:Ee,texSubImage2D:b,texSubImage3D:Y,compressedTexSubImage2D:te,compressedTexSubImage3D:le,scissor:be,viewport:Ae,reset:Xe}}function xv(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ve,f=new WeakMap,p=new Set,d,u=new WeakMap,_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(N,b){return _?new OffscreenCanvas(N,b):fr("canvas")}function x(N,b,Y){let te=1,le=gt(N);if((le.width>Y||le.height>Y)&&(te=Y/Math.max(le.width,le.height)),te<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let Se=Math.floor(te*le.width),Ee=Math.floor(te*le.height);d===void 0&&(d=M(Se,Ee));let he=b?M(Se,Ee):d;return he.width=Se,he.height=Ee,he.getContext("2d").drawImage(N,0,0,Se,Ee),je("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+Se+"x"+Ee+")."),he}else return"data"in N&&je("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),N;return N}function m(N){return N.generateMipmaps}function S(N){i.generateMipmap(N)}function y(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(N,b,Y,te,le,Se=!1){if(N!==null){if(i[N]!==void 0)return i[N];je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Ee;te&&(Ee=e.get("EXT_texture_norm16"),Ee||je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let he=b;if(b===i.RED&&(Y===i.FLOAT&&(he=i.R32F),Y===i.HALF_FLOAT&&(he=i.R16F),Y===i.UNSIGNED_BYTE&&(he=i.R8),Y===i.UNSIGNED_SHORT&&Ee&&(he=Ee.R16_EXT),Y===i.SHORT&&Ee&&(he=Ee.R16_SNORM_EXT)),b===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(he=i.R8UI),Y===i.UNSIGNED_SHORT&&(he=i.R16UI),Y===i.UNSIGNED_INT&&(he=i.R32UI),Y===i.BYTE&&(he=i.R8I),Y===i.SHORT&&(he=i.R16I),Y===i.INT&&(he=i.R32I)),b===i.RG&&(Y===i.FLOAT&&(he=i.RG32F),Y===i.HALF_FLOAT&&(he=i.RG16F),Y===i.UNSIGNED_BYTE&&(he=i.RG8),Y===i.UNSIGNED_SHORT&&Ee&&(he=Ee.RG16_EXT),Y===i.SHORT&&Ee&&(he=Ee.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(he=i.RG8UI),Y===i.UNSIGNED_SHORT&&(he=i.RG16UI),Y===i.UNSIGNED_INT&&(he=i.RG32UI),Y===i.BYTE&&(he=i.RG8I),Y===i.SHORT&&(he=i.RG16I),Y===i.INT&&(he=i.RG32I)),b===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(he=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(he=i.RGB16UI),Y===i.UNSIGNED_INT&&(he=i.RGB32UI),Y===i.BYTE&&(he=i.RGB8I),Y===i.SHORT&&(he=i.RGB16I),Y===i.INT&&(he=i.RGB32I)),b===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(he=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(he=i.RGBA16UI),Y===i.UNSIGNED_INT&&(he=i.RGBA32UI),Y===i.BYTE&&(he=i.RGBA8I),Y===i.SHORT&&(he=i.RGBA16I),Y===i.INT&&(he=i.RGBA32I)),b===i.RGB&&(Y===i.UNSIGNED_SHORT&&Ee&&(he=Ee.RGB16_EXT),Y===i.SHORT&&Ee&&(he=Ee.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(he=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(he=i.R11F_G11F_B10F)),b===i.RGBA){let fe=Se?uo:pt.getTransfer(le);Y===i.FLOAT&&(he=i.RGBA32F),Y===i.HALF_FLOAT&&(he=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(he=fe===Mt?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&Ee&&(he=Ee.RGBA16_EXT),Y===i.SHORT&&Ee&&(he=Ee.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(he=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(he=i.RGB5_A1)}return(he===i.R16F||he===i.R32F||he===i.RG16F||he===i.RG32F||he===i.RGBA16F||he===i.RGBA32F)&&e.get("EXT_color_buffer_float"),he}function C(N,b){let Y;return N?b===null||b===En||b===Ir?Y=i.DEPTH24_STENCIL8:b===vn?Y=i.DEPTH32F_STENCIL8:b===Rr&&(Y=i.DEPTH24_STENCIL8,je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===En||b===Ir?Y=i.DEPTH_COMPONENT24:b===vn?Y=i.DEPTH_COMPONENT32F:b===Rr&&(Y=i.DEPTH_COMPONENT16),Y}function A(N,b){return m(N)===!0||N.isFramebufferTexture&&N.minFilter!==zt&&N.minFilter!==Dt?Math.log2(Math.max(b.width,b.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?b.mipmaps.length:1}function D(N){let b=N.target;b.removeEventListener("dispose",D),P(b),b.isVideoTexture&&f.delete(b),b.isHTMLTexture&&p.delete(b)}function E(N){let b=N.target;b.removeEventListener("dispose",E),B(b)}function P(N){let b=n.get(N);if(b.__webglInit===void 0)return;let Y=N.source,te=u.get(Y);if(te){let le=te[b.__cacheKey];le.usedTimes--,le.usedTimes===0&&U(N),Object.keys(te).length===0&&u.delete(Y)}n.remove(N)}function U(N){let b=n.get(N);i.deleteTexture(b.__webglTexture);let Y=N.source,te=u.get(Y);delete te[b.__cacheKey],o.memory.textures--}function B(N){let b=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(b.__webglFramebuffer[te]))for(let le=0;le<b.__webglFramebuffer[te].length;le++)i.deleteFramebuffer(b.__webglFramebuffer[te][le]);else i.deleteFramebuffer(b.__webglFramebuffer[te]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[te])}else{if(Array.isArray(b.__webglFramebuffer))for(let te=0;te<b.__webglFramebuffer.length;te++)i.deleteFramebuffer(b.__webglFramebuffer[te]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let te=0;te<b.__webglColorRenderbuffer.length;te++)b.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[te]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let Y=N.textures;for(let te=0,le=Y.length;te<le;te++){let Se=n.get(Y[te]);Se.__webglTexture&&(i.deleteTexture(Se.__webglTexture),o.memory.textures--),n.remove(Y[te])}n.remove(N)}let K=0;function j(){K=0}function H(){return K}function $(N){K=N}function re(){let N=K;return N>=s.maxTextures&&je("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),K+=1,N}function oe(N){let b=[];return b.push(N.wrapS),b.push(N.wrapT),b.push(N.wrapR||0),b.push(N.magFilter),b.push(N.minFilter),b.push(N.anisotropy),b.push(N.internalFormat),b.push(N.format),b.push(N.type),b.push(N.generateMipmaps),b.push(N.premultiplyAlpha),b.push(N.flipY),b.push(N.unpackAlignment),b.push(N.colorSpace),b.join()}function k(N,b){let Y=n.get(N);if(N.isVideoTexture&&W(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&Y.__version!==N.version){let te=N.image;if(te===null)je("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)je("WebGLRenderer: Texture marked for update but image is incomplete");else{Le(Y,N,b);return}}else N.isExternalTexture&&(Y.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+b)}function O(N,b){let Y=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Y.__version!==N.version){Le(Y,N,b);return}else N.isExternalTexture&&(Y.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+b)}function J(N,b){let Y=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Y.__version!==N.version){Le(Y,N,b);return}t.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+b)}function ee(N,b){let Y=n.get(N);if(N.isCubeDepthTexture!==!0&&N.version>0&&Y.__version!==N.version){$e(Y,N,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+b)}let ze={[vs]:i.REPEAT,[on]:i.CLAMP_TO_EDGE,[gl]:i.MIRRORED_REPEAT},Ce={[zt]:i.NEAREST,[$d]:i.NEAREST_MIPMAP_NEAREST,[Go]:i.NEAREST_MIPMAP_LINEAR,[Dt]:i.LINEAR,[zl]:i.LINEAR_MIPMAP_NEAREST,[Bi]:i.LINEAR_MIPMAP_LINEAR},ht={[nf]:i.NEVER,[lf]:i.ALWAYS,[sf]:i.LESS,[Mc]:i.LEQUAL,[rf]:i.EQUAL,[wc]:i.GEQUAL,[of]:i.GREATER,[af]:i.NOTEQUAL};function Qe(N,b){if(b.type===vn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Dt||b.magFilter===zl||b.magFilter===Go||b.magFilter===Bi||b.minFilter===Dt||b.minFilter===zl||b.minFilter===Go||b.minFilter===Bi)&&je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,ze[b.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,ze[b.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,ze[b.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,Ce[b.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,Ce[b.minFilter]),b.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,ht[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===zt||b.minFilter!==Go&&b.minFilter!==Bi||b.type===vn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");i.texParameterf(N,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function lt(N,b){let Y=!1;N.__webglInit===void 0&&(N.__webglInit=!0,b.addEventListener("dispose",D));let te=b.source,le=u.get(te);le===void 0&&(le={},u.set(te,le));let Se=oe(b);if(Se!==N.__cacheKey){le[Se]===void 0&&(le[Se]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),le[Se].usedTimes++;let Ee=le[N.__cacheKey];Ee!==void 0&&(le[N.__cacheKey].usedTimes--,Ee.usedTimes===0&&U(b)),N.__cacheKey=Se,N.__webglTexture=le[Se].texture}return Y}function Q(N,b,Y){return Math.floor(Math.floor(N/Y)/b)}function de(N,b,Y,te){let Se=N.updateRanges;if(Se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,Y,te,b.data);else{Se.sort((Ue,be)=>Ue.start-be.start);let Ee=0;for(let Ue=1;Ue<Se.length;Ue++){let be=Se[Ee],Ae=Se[Ue],Ge=be.start+be.count,Be=Q(Ae.start,b.width,4),Xe=Q(be.start,b.width,4);Ae.start<=Ge+1&&Be===Xe&&Q(Ae.start+Ae.count-1,b.width,4)===Be?be.count=Math.max(be.count,Ae.start+Ae.count-be.start):(++Ee,Se[Ee]=Ae)}Se.length=Ee+1;let he=t.getParameter(i.UNPACK_ROW_LENGTH),fe=t.getParameter(i.UNPACK_SKIP_PIXELS),Re=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let Ue=0,be=Se.length;Ue<be;Ue++){let Ae=Se[Ue],Ge=Math.floor(Ae.start/4),Be=Math.ceil(Ae.count/4),Xe=Ge%b.width,V=Math.floor(Ge/b.width),ne=Be,ue=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Xe),t.pixelStorei(i.UNPACK_SKIP_ROWS,V),t.texSubImage2D(i.TEXTURE_2D,0,Xe,V,ne,ue,Y,te,b.data)}N.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,he),t.pixelStorei(i.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Re)}}function Le(N,b,Y){let te=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(te=i.TEXTURE_3D);let le=lt(N,b),Se=b.source;t.bindTexture(te,N.__webglTexture,i.TEXTURE0+Y);let Ee=n.get(Se);if(Se.version!==Ee.__version||le===!0){if(t.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let ue=pt.getPrimaries(pt.workingColorSpace),Ie=b.colorSpace===zi?null:pt.getPrimaries(b.colorSpace),De=b.colorSpace===zi||ue===Ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,De)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let fe=x(b.image,!1,s.maxTextureSize);fe=Kt(b,fe);let Re=r.convert(b.format,b.colorSpace),Ue=r.convert(b.type),be=w(b.internalFormat,Re,Ue,b.normalized,b.colorSpace,b.isVideoTexture);Qe(te,b);let Ae,Ge=b.mipmaps,Be=b.isVideoTexture!==!0,Xe=Ee.__version===void 0||le===!0,V=Se.dataReady,ne=A(b,fe);if(b.isDepthTexture)be=C(b.format===ls,b.type),Xe&&(Be?t.texStorage2D(i.TEXTURE_2D,1,be,fe.width,fe.height):t.texImage2D(i.TEXTURE_2D,0,be,fe.width,fe.height,0,Re,Ue,null));else if(b.isDataTexture)if(Ge.length>0){Be&&Xe&&t.texStorage2D(i.TEXTURE_2D,ne,be,Ge[0].width,Ge[0].height);for(let ue=0,Ie=Ge.length;ue<Ie;ue++)Ae=Ge[ue],Be?V&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,Ae.width,Ae.height,Re,Ue,Ae.data):t.texImage2D(i.TEXTURE_2D,ue,be,Ae.width,Ae.height,0,Re,Ue,Ae.data);b.generateMipmaps=!1}else Be?(Xe&&t.texStorage2D(i.TEXTURE_2D,ne,be,fe.width,fe.height),V&&de(b,fe,Re,Ue)):t.texImage2D(i.TEXTURE_2D,0,be,fe.width,fe.height,0,Re,Ue,fe.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Be&&Xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ne,be,Ge[0].width,Ge[0].height,fe.depth);for(let ue=0,Ie=Ge.length;ue<Ie;ue++)if(Ae=Ge[ue],b.format!==Ht)if(Re!==null)if(Be){if(V)if(b.layerUpdates.size>0){let De=iu(Ae.width,Ae.height,b.format,b.type);for(let me of b.layerUpdates){let Ye=Ae.data.subarray(me*De/Ae.data.BYTES_PER_ELEMENT,(me+1)*De/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,me,Ae.width,Ae.height,1,Re,Ye)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,Ae.width,Ae.height,fe.depth,Re,Ae.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ue,be,Ae.width,Ae.height,fe.depth,0,Ae.data,0,0);else je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Be?V&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,Ae.width,Ae.height,fe.depth,Re,Ue,Ae.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ue,be,Ae.width,Ae.height,fe.depth,0,Re,Ue,Ae.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{Be&&Xe&&t.texStorage2D(i.TEXTURE_2D,ne,be,Ge[0].width,Ge[0].height);for(let ue=0,Ie=Ge.length;ue<Ie;ue++)Ae=Ge[ue],b.format!==Ht?Re!==null?Be?V&&t.compressedTexSubImage2D(i.TEXTURE_2D,ue,0,0,Ae.width,Ae.height,Re,Ae.data):t.compressedTexImage2D(i.TEXTURE_2D,ue,be,Ae.width,Ae.height,0,Ae.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Be?V&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,Ae.width,Ae.height,Re,Ue,Ae.data):t.texImage2D(i.TEXTURE_2D,ue,be,Ae.width,Ae.height,0,Re,Ue,Ae.data)}else if(b.isDataArrayTexture)if(Be){if(Xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ne,be,fe.width,fe.height,fe.depth),V)if(b.layerUpdates.size>0){let ue=iu(fe.width,fe.height,b.format,b.type);for(let Ie of b.layerUpdates){let De=fe.data.subarray(Ie*ue/fe.data.BYTES_PER_ELEMENT,(Ie+1)*ue/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ie,fe.width,fe.height,1,Re,Ue,De)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,Re,Ue,fe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,be,fe.width,fe.height,fe.depth,0,Re,Ue,fe.data);else if(b.isData3DTexture)Be?(Xe&&t.texStorage3D(i.TEXTURE_3D,ne,be,fe.width,fe.height,fe.depth),V&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,Re,Ue,fe.data)):t.texImage3D(i.TEXTURE_3D,0,be,fe.width,fe.height,fe.depth,0,Re,Ue,fe.data);else if(b.isFramebufferTexture){if(Xe)if(Be)t.texStorage2D(i.TEXTURE_2D,ne,be,fe.width,fe.height);else{let ue=fe.width,Ie=fe.height;for(let De=0;De<ne;De++)t.texImage2D(i.TEXTURE_2D,De,be,ue,Ie,0,Re,Ue,null),ue>>=1,Ie>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){let ue=i.canvas;if(ue.hasAttribute("layoutsubtree")||ue.setAttribute("layoutsubtree","true"),fe.parentNode!==ue){ue.appendChild(fe),p.add(b),ue.onpaint=Ie=>{let De=Ie.changedElements;for(let me of p)De.includes(me.image)&&(me.needsUpdate=!0)},ue.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,fe);else{let De=i.RGBA,me=i.RGBA,Ye=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,De,me,Ye,fe)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ge.length>0){if(Be&&Xe){let ue=gt(Ge[0]);t.texStorage2D(i.TEXTURE_2D,ne,be,ue.width,ue.height)}for(let ue=0,Ie=Ge.length;ue<Ie;ue++)Ae=Ge[ue],Be?V&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,Re,Ue,Ae):t.texImage2D(i.TEXTURE_2D,ue,be,Re,Ue,Ae);b.generateMipmaps=!1}else if(Be){if(Xe){let ue=gt(fe);t.texStorage2D(i.TEXTURE_2D,ne,be,ue.width,ue.height)}V&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Re,Ue,fe)}else t.texImage2D(i.TEXTURE_2D,0,be,Re,Ue,fe);m(b)&&S(te),Ee.__version=Se.version,b.onUpdate&&b.onUpdate(b)}N.__version=b.version}function $e(N,b,Y){if(b.image.length!==6)return;let te=lt(N,b),le=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+Y);let Se=n.get(le);if(le.version!==Se.__version||te===!0){t.activeTexture(i.TEXTURE0+Y);let Ee=pt.getPrimaries(pt.workingColorSpace),he=b.colorSpace===zi?null:pt.getPrimaries(b.colorSpace),fe=b.colorSpace===zi||Ee===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let Re=b.isCompressedTexture||b.image[0].isCompressedTexture,Ue=b.image[0]&&b.image[0].isDataTexture,be=[];for(let me=0;me<6;me++)!Re&&!Ue?be[me]=x(b.image[me],!0,s.maxCubemapSize):be[me]=Ue?b.image[me].image:b.image[me],be[me]=Kt(b,be[me]);let Ae=be[0],Ge=r.convert(b.format,b.colorSpace),Be=r.convert(b.type),Xe=w(b.internalFormat,Ge,Be,b.normalized,b.colorSpace),V=b.isVideoTexture!==!0,ne=Se.__version===void 0||te===!0,ue=le.dataReady,Ie=A(b,Ae);Qe(i.TEXTURE_CUBE_MAP,b);let De;if(Re){V&&ne&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ie,Xe,Ae.width,Ae.height);for(let me=0;me<6;me++){De=be[me].mipmaps;for(let Ye=0;Ye<De.length;Ye++){let We=De[Ye];b.format!==Ht?Ge!==null?V?ue&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ye,0,0,We.width,We.height,Ge,We.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ye,Xe,We.width,We.height,0,We.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ye,0,0,We.width,We.height,Ge,Be,We.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ye,Xe,We.width,We.height,0,Ge,Be,We.data)}}}else{if(De=b.mipmaps,V&&ne){De.length>0&&Ie++;let me=gt(be[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ie,Xe,me.width,me.height)}for(let me=0;me<6;me++)if(Ue){V?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,be[me].width,be[me].height,Ge,Be,be[me].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,Xe,be[me].width,be[me].height,0,Ge,Be,be[me].data);for(let Ye=0;Ye<De.length;Ye++){let Ct=De[Ye].image[me].image;V?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ye+1,0,0,Ct.width,Ct.height,Ge,Be,Ct.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ye+1,Xe,Ct.width,Ct.height,0,Ge,Be,Ct.data)}}else{V?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,Ge,Be,be[me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,Xe,Ge,Be,be[me]);for(let Ye=0;Ye<De.length;Ye++){let We=De[Ye];V?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ye+1,0,0,Ge,Be,We.image[me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ye+1,Xe,Ge,Be,We.image[me])}}}m(b)&&S(i.TEXTURE_CUBE_MAP),Se.__version=le.version,b.onUpdate&&b.onUpdate(b)}N.__version=b.version}function Fe(N,b,Y,te,le,Se){let Ee=r.convert(Y.format,Y.colorSpace),he=r.convert(Y.type),fe=w(Y.internalFormat,Ee,he,Y.normalized,Y.colorSpace),Re=n.get(b),Ue=n.get(Y);if(Ue.__renderTarget=b,!Re.__hasExternalTextures){let be=Math.max(1,b.width>>Se),Ae=Math.max(1,b.height>>Se);le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?t.texImage3D(le,Se,fe,be,Ae,b.depth,0,Ee,he,null):t.texImage2D(le,Se,fe,be,Ae,0,Ee,he,null)}t.bindFramebuffer(i.FRAMEBUFFER,N),Ot(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,le,Ue.__webglTexture,0,Pt(b)):(le===i.TEXTURE_2D||le>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,le,Ue.__webglTexture,Se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function tt(N,b,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,N),b.depthBuffer){let te=b.depthTexture,le=te&&te.isDepthTexture?te.type:null,Se=C(b.stencilBuffer,le),Ee=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ot(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pt(b),Se,b.width,b.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt(b),Se,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Se,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ee,i.RENDERBUFFER,N)}else{let te=b.textures;for(let le=0;le<te.length;le++){let Se=te[le],Ee=r.convert(Se.format,Se.colorSpace),he=r.convert(Se.type),fe=w(Se.internalFormat,Ee,he,Se.normalized,Se.colorSpace);Ot(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pt(b),fe,b.width,b.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt(b),fe,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,fe,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Nt(N,b,Y){let te=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,N),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let le=n.get(b.depthTexture);if(le.__renderTarget=b,(!le.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),te){if(le.__webglInit===void 0&&(le.__webglInit=!0,b.depthTexture.addEventListener("dispose",D)),le.__webglTexture===void 0){le.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,le.__webglTexture),Qe(i.TEXTURE_CUBE_MAP,b.depthTexture);let Re=r.convert(b.depthTexture.format),Ue=r.convert(b.depthTexture.type),be;b.depthTexture.format===ui?be=i.DEPTH_COMPONENT24:b.depthTexture.format===ls&&(be=i.DEPTH24_STENCIL8);for(let Ae=0;Ae<6;Ae++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,be,b.width,b.height,0,Re,Ue,null)}}else k(b.depthTexture,0);let Se=le.__webglTexture,Ee=Pt(b),he=te?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,fe=b.depthTexture.format===ls?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===ui)Ot(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,he,Se,0,Ee):i.framebufferTexture2D(i.FRAMEBUFFER,fe,he,Se,0);else if(b.depthTexture.format===ls)Ot(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,he,Se,0,Ee):i.framebufferTexture2D(i.FRAMEBUFFER,fe,he,Se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function nt(N){let b=n.get(N),Y=N.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==N.depthTexture){let te=N.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),te){let le=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,te.removeEventListener("dispose",le)};te.addEventListener("dispose",le),b.__depthDisposeCallback=le}b.__boundDepthTexture=te}if(N.depthTexture&&!b.__autoAllocateDepthBuffer)if(Y)for(let te=0;te<6;te++)Nt(b.__webglFramebuffer[te],N,te);else{let te=N.texture.mipmaps;te&&te.length>0?Nt(b.__webglFramebuffer[0],N,0):Nt(b.__webglFramebuffer,N,0)}else if(Y){b.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[te]),b.__webglDepthbuffer[te]===void 0)b.__webglDepthbuffer[te]=i.createRenderbuffer(),tt(b.__webglDepthbuffer[te],N,!1);else{let le=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=b.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,Se),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,Se)}}else{let te=N.texture.mipmaps;if(te&&te.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),tt(b.__webglDepthbuffer,N,!1);else{let le=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Se),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,Se)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(N,b,Y){let te=n.get(N);b!==void 0&&Fe(te.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&nt(N)}function St(N){let b=N.texture,Y=n.get(N),te=n.get(b);N.addEventListener("dispose",E);let le=N.textures,Se=N.isWebGLCubeRenderTarget===!0,Ee=le.length>1;if(Ee||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=b.version,o.memory.textures++),Se){Y.__webglFramebuffer=[];for(let he=0;he<6;he++)if(b.mipmaps&&b.mipmaps.length>0){Y.__webglFramebuffer[he]=[];for(let fe=0;fe<b.mipmaps.length;fe++)Y.__webglFramebuffer[he][fe]=i.createFramebuffer()}else Y.__webglFramebuffer[he]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){Y.__webglFramebuffer=[];for(let he=0;he<b.mipmaps.length;he++)Y.__webglFramebuffer[he]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(Ee)for(let he=0,fe=le.length;he<fe;he++){let Re=n.get(le[he]);Re.__webglTexture===void 0&&(Re.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&Ot(N)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let he=0;he<le.length;he++){let fe=le[he];Y.__webglColorRenderbuffer[he]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[he]);let Re=r.convert(fe.format,fe.colorSpace),Ue=r.convert(fe.type),be=w(fe.internalFormat,Re,Ue,fe.normalized,fe.colorSpace,N.isXRRenderTarget===!0),Ae=Pt(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae,be,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,Y.__webglColorRenderbuffer[he])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),tt(Y.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Se){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),Qe(i.TEXTURE_CUBE_MAP,b);for(let he=0;he<6;he++)if(b.mipmaps&&b.mipmaps.length>0)for(let fe=0;fe<b.mipmaps.length;fe++)Fe(Y.__webglFramebuffer[he][fe],N,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,fe);else Fe(Y.__webglFramebuffer[he],N,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);m(b)&&S(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ee){for(let he=0,fe=le.length;he<fe;he++){let Re=le[he],Ue=n.get(Re),be=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(be=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(be,Ue.__webglTexture),Qe(be,Re),Fe(Y.__webglFramebuffer,N,Re,i.COLOR_ATTACHMENT0+he,be,0),m(Re)&&S(be)}t.unbindTexture()}else{let he=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(he=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,te.__webglTexture),Qe(he,b),b.mipmaps&&b.mipmaps.length>0)for(let fe=0;fe<b.mipmaps.length;fe++)Fe(Y.__webglFramebuffer[fe],N,b,i.COLOR_ATTACHMENT0,he,fe);else Fe(Y.__webglFramebuffer,N,b,i.COLOR_ATTACHMENT0,he,0);m(b)&&S(he),t.unbindTexture()}N.depthBuffer&&nt(N)}function ct(N){let b=N.textures;for(let Y=0,te=b.length;Y<te;Y++){let le=b[Y];if(m(le)){let Se=y(N),Ee=n.get(le).__webglTexture;t.bindTexture(Se,Ee),S(Se),t.unbindTexture()}}}let It=[],Bt=[];function sn(N){if(N.samples>0){if(Ot(N)===!1){let b=N.textures,Y=N.width,te=N.height,le=i.COLOR_BUFFER_BIT,Se=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=n.get(N),he=b.length>1;if(he)for(let Re=0;Re<b.length;Re++)t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer);let fe=N.texture.mipmaps;fe&&fe.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Re=0;Re<b.length;Re++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(le|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(le|=i.STENCIL_BUFFER_BIT)),he){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[Re]);let Ue=n.get(b[Re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ue,0)}i.blitFramebuffer(0,0,Y,te,0,0,Y,te,le,i.NEAREST),c===!0&&(It.length=0,Bt.length=0,It.push(i.COLOR_ATTACHMENT0+Re),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&(It.push(Se),Bt.push(Se),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Bt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,It))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),he)for(let Re=0;Re<b.length;Re++){t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[Re]);let Ue=n.get(b[Re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,Ue,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&c){let b=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Pt(N){return Math.min(s.maxSamples,N.samples)}function Ot(N){let b=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function W(N){let b=o.render.frame;f.get(N)!==b&&(f.set(N,b),N.update())}function Kt(N,b){let Y=N.colorSpace,te=N.format,le=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||Y!==kn&&Y!==zi&&(pt.getTransfer(Y)===Mt?(te!==Ht||le!==Ln)&&je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Je("WebGLTextures: Unsupported texture color space:",Y)),b}function gt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=re,this.resetTextureUnits=j,this.getTextureUnits=H,this.setTextureUnits=$,this.setTexture2D=k,this.setTexture2DArray=O,this.setTexture3D=J,this.setTextureCube=ee,this.rebindTextures=ut,this.setupRenderTarget=St,this.updateRenderTargetMipmap=ct,this.updateMultisampleRenderTarget=sn,this.setupDepthRenderbuffer=nt,this.setupFrameBufferTexture=Fe,this.useMultisampledRTT=Ot,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function vv(i,e){function t(n,s=zi){let r,o=pt.getTransfer(s);if(n===Ln)return i.UNSIGNED_BYTE;if(n===Hl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Gl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Yh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Zh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Xh)return i.BYTE;if(n===qh)return i.SHORT;if(n===Rr)return i.UNSIGNED_SHORT;if(n===Vl)return i.INT;if(n===En)return i.UNSIGNED_INT;if(n===vn)return i.FLOAT;if(n===hn)return i.HALF_FLOAT;if(n===jh)return i.ALPHA;if(n===Jh)return i.RGB;if(n===Ht)return i.RGBA;if(n===ui)return i.DEPTH_COMPONENT;if(n===ls)return i.DEPTH_STENCIL;if(n===ki)return i.RED;if(n===Wl)return i.RED_INTEGER;if(n===Dn)return i.RG;if(n===Xl)return i.RG_INTEGER;if(n===ql)return i.RGBA_INTEGER;if(n===Wo||n===Xo||n===qo||n===Yo)if(o===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Wo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Wo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Yo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Yl||n===Zl||n===jl||n===Jl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Yl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Zl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===jl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Jl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Kl||n===$l||n===Ql||n===ec||n===tc||n===Zo||n===nc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Kl||n===$l)return o===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ql)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ec)return r.COMPRESSED_R11_EAC;if(n===tc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Zo)return r.COMPRESSED_RG11_EAC;if(n===nc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ic||n===sc||n===rc||n===oc||n===ac||n===lc||n===cc||n===hc||n===uc||n===dc||n===fc||n===pc||n===mc||n===gc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ic)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===sc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===rc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===oc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ac)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===lc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===cc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===hc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===uc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===dc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===pc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===mc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===gc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_c||n===xc||n===vc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===_c)return o===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yc||n===bc||n===jo||n===Sc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===yc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===bc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===jo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Sc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ir?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var yv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bv=`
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

}`,_u=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new wo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ln({vertexShader:yv,fragmentShader:bv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new wt(new si(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xu=class extends ti{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,f=null,p=null,d=null,u=null,_=null,M=typeof XRWebGLBinding<"u",x=new _u,m={},S=t.getContextAttributes(),y=null,w=null,C=[],A=[],D=new Ve,E=null,P=null,U=new en;U.viewport=new Ft;let B=new en;B.viewport=new Ft;let K=[U,B],j=new Bl,H=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let de=C[Q];return de===void 0&&(de=new _r,C[Q]=de),de.getTargetRaySpace()},this.getControllerGrip=function(Q){let de=C[Q];return de===void 0&&(de=new _r,C[Q]=de),de.getGripSpace()},this.getHand=function(Q){let de=C[Q];return de===void 0&&(de=new _r,C[Q]=de),de.getHandSpace()};function re(Q){let de=A.indexOf(Q.inputSource);if(de===-1)return;let Le=C[de];Le!==void 0&&(Le.update(Q.inputSource,Q.frame,l||o),Le.dispatchEvent({type:Q.type,data:Q.inputSource}))}function oe(){s.removeEventListener("select",re),s.removeEventListener("selectstart",re),s.removeEventListener("selectend",re),s.removeEventListener("squeeze",re),s.removeEventListener("squeezestart",re),s.removeEventListener("squeezeend",re),s.removeEventListener("end",oe),s.removeEventListener("inputsourceschange",k);for(let Q=0;Q<C.length;Q++){let de=A[Q];de!==null&&(A[Q]=null,C[Q].disconnect(de))}H=null,$=null,x.reset();for(let Q in m)delete m[Q];if(e.setRenderTarget(y),u=null,d=null,p=null,s=null,w=null,lt.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(D.width,D.height,!1),P!==null){let Q=P.camera;Q.fov=P.fov,Q.zoom=P.zoom,Q.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return p===null&&M&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",re),s.addEventListener("selectstart",re),s.addEventListener("selectend",re),s.addEventListener("squeeze",re),s.addEventListener("squeezestart",re),s.addEventListener("squeezeend",re),s.addEventListener("end",oe),s.addEventListener("inputsourceschange",k),S.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(D),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Le=null,$e=null,Fe=null;S.depth&&(Fe=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Le=S.stencil?ls:ui,$e=S.stencil?Ir:En);let tt={colorFormat:t.RGBA8,depthFormat:Fe,scaleFactor:r};p=this.getBinding(),d=p.createProjectionLayer(tt),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),w=new tn(d.textureWidth,d.textureHeight,{format:Ht,type:Ln,depthTexture:new Xn(d.textureWidth,d.textureHeight,$e,void 0,void 0,void 0,void 0,void 0,void 0,Le),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Le={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,Le),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),w=new tn(u.framebufferWidth,u.framebufferHeight,{format:Ht,type:Ln,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),lt.setContext(s),lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function k(Q){for(let de=0;de<Q.removed.length;de++){let Le=Q.removed[de],$e=A.indexOf(Le);$e>=0&&(A[$e]=null,C[$e].disconnect(Le))}for(let de=0;de<Q.added.length;de++){let Le=Q.added[de],$e=A.indexOf(Le);if($e===-1){for(let tt=0;tt<C.length;tt++)if(tt>=A.length){A.push(Le),$e=tt;break}else if(A[tt]===null){A[tt]=Le,$e=tt;break}if($e===-1)break}let Fe=C[$e];Fe&&Fe.connect(Le)}}let O=new F,J=new F;function ee(Q,de,Le){O.setFromMatrixPosition(de.matrixWorld),J.setFromMatrixPosition(Le.matrixWorld);let $e=O.distanceTo(J),Fe=de.projectionMatrix.elements,tt=Le.projectionMatrix.elements,Nt=Fe[14]/(Fe[10]-1),nt=Fe[14]/(Fe[10]+1),ut=(Fe[9]+1)/Fe[5],St=(Fe[9]-1)/Fe[5],ct=(Fe[8]-1)/Fe[0],It=(tt[8]+1)/tt[0],Bt=Nt*ct,sn=Nt*It,Pt=$e/(-ct+It),Ot=Pt*-ct;if(de.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(Ot),Q.translateZ(Pt),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Fe[10]===-1)Q.projectionMatrix.copy(de.projectionMatrix),Q.projectionMatrixInverse.copy(de.projectionMatrixInverse);else{let W=Nt+Pt,Kt=nt+Pt,gt=Bt-Ot,N=sn+($e-Ot),b=ut*nt/Kt*W,Y=St*nt/Kt*W;Q.projectionMatrix.makePerspective(gt,N,b,Y,W,Kt),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function ze(Q,de){de===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(de.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let de=Q.near,Le=Q.far;x.texture!==null&&(x.depthNear>0&&(de=x.depthNear),x.depthFar>0&&(Le=x.depthFar)),j.near=B.near=U.near=de,j.far=B.far=U.far=Le,(H!==j.near||$!==j.far)&&(s.updateRenderState({depthNear:j.near,depthFar:j.far}),H=j.near,$=j.far),j.layers.mask=Q.layers.mask|6,U.layers.mask=j.layers.mask&-5,B.layers.mask=j.layers.mask&-3;let $e=Q.parent,Fe=j.cameras;ze(j,$e);for(let tt=0;tt<Fe.length;tt++)ze(Fe[tt],$e);Fe.length===2?ee(j,U,B):j.projectionMatrix.copy(U.projectionMatrix),P===null&&Q.isPerspectiveCamera&&(P={camera:Q,fov:Q.fov,zoom:Q.zoom}),Ce(Q,j,$e)};function Ce(Q,de,Le){Le===null?Q.matrix.copy(de.matrixWorld):(Q.matrix.copy(Le.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(de.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(de.projectionMatrix),Q.projectionMatrixInverse.copy(de.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=ys*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(!(d===null&&u===null))return c},this.setFoveation=function(Q){c=Q,d!==null&&(d.fixedFoveation=Q),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(j)},this.getCameraTexture=function(Q){return m[Q]};let ht=null;function Qe(Q,de){if(f=de.getViewerPose(l||o),_=de,f!==null){let Le=f.views;u!==null&&(e.setRenderTargetFramebuffer(w,u.framebuffer),e.setRenderTarget(w));let $e=!1;Le.length!==j.cameras.length&&(j.cameras.length=0,$e=!0);for(let nt=0;nt<Le.length;nt++){let ut=Le[nt],St=null;if(u!==null)St=u.getViewport(ut);else{let It=p.getViewSubImage(d,ut);St=It.viewport,nt===0&&(e.setRenderTargetTextures(w,It.colorTexture,It.depthStencilTexture),e.setRenderTarget(w))}let ct=K[nt];ct===void 0&&(ct=new en,ct.layers.enable(nt),ct.viewport=new Ft,K[nt]=ct),ct.matrix.fromArray(ut.transform.matrix),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.projectionMatrix.fromArray(ut.projectionMatrix),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert(),ct.viewport.set(St.x,St.y,St.width,St.height),nt===0&&(j.matrix.copy(ct.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),$e===!0&&j.cameras.push(ct)}let Fe=s.enabledFeatures;if(Fe&&Fe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){p=n.getBinding();let nt=p.getDepthInformation(Le[0]);nt&&nt.isValid&&nt.texture&&x.init(nt,s.renderState)}if(Fe&&Fe.includes("camera-access")&&M){e.state.unbindTexture(),p=n.getBinding();for(let nt=0;nt<Le.length;nt++){let ut=Le[nt].camera;if(ut){let St=m[ut];St||(St=new wo,m[ut]=St);let ct=p.getCameraImage(ut);St.sourceTexture=ct}}}}for(let Le=0;Le<C.length;Le++){let $e=A[Le],Fe=C[Le];$e!==null&&Fe!==void 0&&Fe.update($e,de,l||o)}ht&&ht(Q,de),de.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:de}),_=null}let lt=new kf;lt.setAnimationLoop(Qe),this.setAnimationLoop=function(Q){ht=Q},this.dispose=function(){}}},Sv=new xt,Xf=new et;Xf.set(-1,0,0,0,1,0,0,0,1);function Mv(i,e){function t(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function n(x,m){m.color.getRGB(x.fogColor.value,eu(i)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function s(x,m,S,y,w){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(x,m):m.isMeshLambertMaterial?(r(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(x,m),p(x,m)):m.isMeshPhongMaterial?(r(x,m),f(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(x,m),d(x,m),m.isMeshPhysicalMaterial&&u(x,m,w)):m.isMeshMatcapMaterial?(r(x,m),_(x,m)):m.isMeshDepthMaterial?r(x,m):m.isMeshDistanceMaterial?(r(x,m),M(x,m)):m.isMeshNormalMaterial?r(x,m):m.isLineBasicMaterial?(o(x,m),m.isLineDashedMaterial&&a(x,m)):m.isPointsMaterial?c(x,m,S,y):m.isSpriteMaterial?l(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,t(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,t(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===cn&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,t(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===cn&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,t(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,t(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);let S=e.get(m),y=S.envMap,w=S.envMapRotation;y&&(x.envMap.value=y,x.envMapRotation.value.setFromMatrix4(Sv.makeRotationFromEuler(w)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Xf),x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,x.aoMapTransform))}function o(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,t(m.map,x.mapTransform))}function a(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function c(x,m,S,y){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*S,x.scale.value=y*.5,m.map&&(x.map.value=m.map,t(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function l(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,t(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function f(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function p(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function d(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function u(x,m,S){x.ior.value=m.ior,m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===cn&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.retroreflectivity>0&&(x.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=S.texture,x.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,x.specularIntensityMapTransform))}function _(x,m){m.matcap&&(x.matcap.value=m.matcap)}function M(x,m){let S=e.get(m).light;x.referencePosition.value.setFromMatrixPosition(S.matrixWorld),x.nearDistance.value=S.shadow.camera.near,x.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function wv(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,C){let A=C.program;n.uniformBlockBinding(w,A)}function l(w,C){let A=s[w.id];A===void 0&&(x(w),A=f(w),s[w.id]=A,w.addEventListener("dispose",S));let D=C.program;n.updateUBOMapping(w,D);let E=e.render.frame;r[w.id]!==E&&(d(w),r[w.id]=E)}function f(w){let C=p();w.__bindingPointIndex=C;let A=i.createBuffer(),D=w.__size,E=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,D,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,C,A),A}function p(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return Je("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){let C=s[w.id],A=w.uniforms,D=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let E=0,P=A.length;E<P;E++){let U=A[E];if(Array.isArray(U))for(let B=0,K=U.length;B<K;B++)u(U[B],E,B,D);else u(U,E,0,D)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(w,C,A,D){if(M(w,C,A,D)===!0){let E=w.__offset,P=w.value;if(Array.isArray(P)){let U=0;for(let B=0;B<P.length;B++){let K=P[B],j=m(K);_(K,w.__data,U),typeof K!="number"&&typeof K!="boolean"&&!K.isMatrix3&&!ArrayBuffer.isView(K)&&(U+=j.storage/Float32Array.BYTES_PER_ELEMENT)}}else _(P,w.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,w.__data)}}function _(w,C,A){typeof w=="number"||typeof w=="boolean"?C[0]=w:w.isMatrix3?(C[0]=w.elements[0],C[1]=w.elements[1],C[2]=w.elements[2],C[3]=0,C[4]=w.elements[3],C[5]=w.elements[4],C[6]=w.elements[5],C[7]=0,C[8]=w.elements[6],C[9]=w.elements[7],C[10]=w.elements[8],C[11]=0):ArrayBuffer.isView(w)?C.set(new w.constructor(w.buffer,w.byteOffset,C.length)):w.toArray(C,A)}function M(w,C,A,D){let E=w.value,P=C+"_"+A;if(D[P]===void 0)return typeof E=="number"||typeof E=="boolean"?D[P]=E:ArrayBuffer.isView(E)?D[P]=E.slice():D[P]=E.clone(),!0;{let U=D[P];if(typeof E=="number"||typeof E=="boolean"){if(U!==E)return D[P]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(U.equals(E)===!1)return U.copy(E),!0}}return!1}function x(w){let C=w.uniforms,A=0,D=16;for(let P=0,U=C.length;P<U;P++){let B=Array.isArray(C[P])?C[P]:[C[P]];for(let K=0,j=B.length;K<j;K++){let H=B[K],$=Array.isArray(H.value)?H.value:[H.value];for(let re=0,oe=$.length;re<oe;re++){let k=$[re],O=m(k),J=A%D,ee=J%O.boundary,ze=J+ee;A+=ee,ze!==0&&D-ze<O.storage&&(A+=D-ze),H.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=A,A+=O.storage}}}let E=A%D;return E>0&&(A+=D-E),w.__size=A,w.__cache={},this}function m(w){let C={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(C.boundary=4,C.storage=4):w.isVector2?(C.boundary=8,C.storage=8):w.isVector3||w.isColor?(C.boundary=16,C.storage=12):w.isVector4?(C.boundary=16,C.storage=16):w.isMatrix3?(C.boundary=48,C.storage=48):w.isMatrix4?(C.boundary=64,C.storage=64):w.isTexture?je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(C.boundary=16,C.storage=w.byteLength):je("WebGLRenderer: Unsupported uniform value type.",w),C}function S(w){let C=w.target;C.removeEventListener("dispose",S);let A=o.indexOf(C.__bindingPointIndex);o.splice(A,1),i.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function y(){for(let w in s)i.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:c,update:l,dispose:y}}var Ev=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),pi=null;function Tv(){return pi===null&&(pi=new Ss(Ev,16,16,Dn,hn),pi.name="DFG_LUT",pi.minFilter=Dt,pi.magFilter=Dt,pi.wrapS=on,pi.wrapT=on,pi.generateMipmaps=!1,pi.needsUpdate=!0),pi}var Cc=class{constructor(e={}){let{canvas:t=cf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:d=!1,outputBufferType:u=Ln}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=o;let M=u,x=new Set([ql,Xl,Wl]),m=new Set([Ln,En,Rr,Ir,Hl,Gl]),S=new Uint32Array(4),y=new Int32Array(4),w=new F,C=null,A=null,D=[],E=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let U=this,B=!1,K=null,j=null,H=null,$=null;this._outputColorSpace=kt;let re=0,oe=0,k=null,O=-1,J=null,ee=new Ft,ze=new Ft,Ce=null,ht=new He(0),Qe=0,lt=t.width,Q=t.height,de=1,Le=null,$e=null,Fe=new Ft(0,0,lt,Q),tt=new Ft(0,0,lt,Q),Nt=!1,nt=new yr,ut=!1,St=!1,ct=new xt,It=new F,Bt=new Ft,sn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pt=!1;function Ot(){return k===null?de:1}let W=n;function Kt(h,v){return t.getContext(h,v)}let gt,N,b,Y,te,le,Se,Ee,he,fe,Re,Ue,be,Ae,Ge,Be,Xe,V,ne,ue,Ie,De,me;try{let h={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",Ct,!1),t.addEventListener("webglcontextrestored",_t,!1),t.addEventListener("webglcontextcreationerror",Fn,!1),W===null){let v="webgl2";if(W=Kt(v,h),W===null)throw Kt(v)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ye()}catch(h){throw t.removeEventListener("webglcontextlost",Ct,!1),t.removeEventListener("webglcontextrestored",_t,!1),t.removeEventListener("webglcontextcreationerror",Fn,!1),Je("WebGLRenderer: "+h.message),h}function Ye(){gt=new D_(W),gt.init(),Ie=new vv(W,gt),N=new M_(W,gt,e,Ie),b=new _v(W,gt),N.reversedDepthBuffer&&d&&b.buffers.depth.setReversed(!0),j=W.createFramebuffer(),H=W.createFramebuffer(),$=W.createFramebuffer(),Y=new F_(W),te=new iv,le=new xv(W,gt,b,te,N,Ie,Y),Se=new L_(U),Ee=new Bm(W),De=new b_(W,Ee),he=new N_(W,Ee,Y,De),fe=new B_(W,he,Ee,De,Y),V=new O_(W,N,le),Ge=new w_(te),Re=new nv(U,Se,gt,N,De,Ge),Ue=new Mv(U,te),be=new rv,Ae=new uv(gt),Xe=new y_(U,Se,b,fe,_,c),Be=new gv(U,fe,N),me=new wv(W,Y,N,b),ne=new S_(W,gt,Y),ue=new U_(W,gt,Y),Y.programs=Re.programs,U.capabilities=N,U.extensions=gt,U.properties=te,U.renderLists=be,U.shadowMap=Be,U.state=b,U.info=Y}M!==Ln&&(P=new z_(M,t.width,t.height,a,s,r));let We=new xu(U,W);this.xr=We,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let h=gt.get("WEBGL_lose_context");h&&h.loseContext()},this.forceContextRestore=function(){let h=gt.get("WEBGL_lose_context");h&&h.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(h){h!==void 0&&(de=h,this.setSize(lt,Q,!1))},this.getSize=function(h){return h.set(lt,Q)},this.setSize=function(h,v,T=!0){if(We.isPresenting){je("WebGLRenderer: Can't change size while VR device is presenting.");return}lt=h,Q=v,t.width=Math.floor(h*de),t.height=Math.floor(v*de),T===!0&&(t.style.width=h+"px",t.style.height=v+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,h,v)},this.getDrawingBufferSize=function(h){return h.set(lt*de,Q*de).floor()},this.setDrawingBufferSize=function(h,v,T){lt=h,Q=v,de=T,t.width=Math.floor(h*T),t.height=Math.floor(v*T),this.setViewport(0,0,h,v)},this.setEffects=function(h){if(M===Ln){Je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(h){for(let v=0;v<h.length;v++)if(h[v].isOutputPass===!0){je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(h||[])},this.getCurrentViewport=function(h){return h.copy(ee)},this.getViewport=function(h){return h.copy(Fe)},this.setViewport=function(h,v,T,R){h.isVector4?Fe.set(h.x,h.y,h.z,h.w):Fe.set(h,v,T,R),b.viewport(ee.copy(Fe).multiplyScalar(de).round())},this.getScissor=function(h){return h.copy(tt)},this.setScissor=function(h,v,T,R){h.isVector4?tt.set(h.x,h.y,h.z,h.w):tt.set(h,v,T,R),b.scissor(ze.copy(tt).multiplyScalar(de).round())},this.getScissorTest=function(){return Nt},this.setScissorTest=function(h){b.setScissorTest(Nt=h)},this.setOpaqueSort=function(h){Le=h},this.setTransparentSort=function(h){$e=h},this.getClearColor=function(h){return h.copy(Xe.getClearColor())},this.setClearColor=function(){Xe.setClearColor(...arguments)},this.getClearAlpha=function(){return Xe.getClearAlpha()},this.setClearAlpha=function(){Xe.setClearAlpha(...arguments)},this.clear=function(h=!0,v=!0,T=!0){let R=0;if(h){let L=!1;if(k!==null){let I=k.texture.format;L=x.has(I)}if(L){let I=k.texture.type,X=m.has(I),z=Xe.getClearColor(),q=Xe.getClearAlpha(),Z=z.r,ce=z.g,ie=z.b;X?(S[0]=Z,S[1]=ce,S[2]=ie,S[3]=q,W.clearBufferuiv(W.COLOR,0,S)):(y[0]=Z,y[1]=ce,y[2]=ie,y[3]=q,W.clearBufferiv(W.COLOR,0,y))}else R|=W.COLOR_BUFFER_BIT}v&&(R|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),T&&(R|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R!==0&&W.clear(R)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(h){h.setRenderer(this),K=h},this.dispose=function(){t.removeEventListener("webglcontextlost",Ct,!1),t.removeEventListener("webglcontextrestored",_t,!1),t.removeEventListener("webglcontextcreationerror",Fn,!1),Xe.dispose(),be.dispose(),Ae.dispose(),te.dispose(),Se.dispose(),fe.dispose(),De.dispose(),me.dispose(),Re.dispose(),We.dispose(),We.removeEventListener("sessionstart",Sa),We.removeEventListener("sessionend",Ma),yi.stop()};function Ct(h){h.preventDefault(),fo("WebGLRenderer: Context Lost."),B=!0}function _t(){fo("WebGLRenderer: Context Restored."),B=!1;let h=Y.autoReset,v=Be.enabled,T=Be.autoUpdate,R=Be.needsUpdate,L=Be.type;Ye(),Y.autoReset=h,Be.enabled=v,Be.autoUpdate=T,Be.needsUpdate=R,Be.type=L}function Fn(h){Je("WebGLRenderer: A WebGL context could not be created. Reason: ",h.statusMessage)}function Gn(h){let v=h.target;v.removeEventListener("dispose",Gn),Jc(v)}function Jc(h){Kc(h),te.remove(h)}function Kc(h){let v=te.get(h).programs;v!==void 0&&(v.forEach(function(T){Re.releaseProgram(T)}),h.isShaderMaterial&&Re.releaseShaderCache(h))}this.renderBufferDirect=function(h,v,T,R,L,I){v===null&&(v=sn);let X=L.isMesh&&L.matrixWorld.determinantAffine()<0,z=Aa(h,v,T,R,L);b.setMaterial(R,X);let q=T.index,Z=1;if(R.wireframe===!0){if(q=he.getWireframeAttribute(T),q===void 0)return;Z=2}let ce=T.drawRange,ie=T.attributes.position,se=ce.start*Z,xe=(ce.start+ce.count)*Z;I!==null&&(se=Math.max(se,I.start*Z),xe=Math.min(xe,(I.start+I.count)*Z)),q!==null?(se=Math.max(se,0),xe=Math.min(xe,q.count)):ie!=null&&(se=Math.max(se,0),xe=Math.min(xe,ie.count));let ge=xe-se;if(ge<0||ge===1/0)return;De.setup(L,R,z,T,q);let _e,we=ne;if(q!==null&&(_e=Ee.get(q),we=ue,we.setIndex(_e)),L.isMesh)R.wireframe===!0?(b.setLineWidth(R.wireframeLinewidth*Ot()),we.setMode(W.LINES)):we.setMode(W.TRIANGLES);else if(L.isLine){let Ze=R.linewidth;Ze===void 0&&(Ze=1),b.setLineWidth(Ze*Ot()),L.isLineSegments?we.setMode(W.LINES):L.isLineLoop?we.setMode(W.LINE_LOOP):we.setMode(W.LINE_STRIP)}else L.isPoints?we.setMode(W.POINTS):L.isSprite&&we.setMode(W.TRIANGLES);if(L.isBatchedMesh)if(gt.get("WEBGL_multi_draw"))we.renderMultiDraw(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount);else{let Ze=L._multiDrawStarts,pe=L._multiDrawCounts,Ke=L._multiDrawCount,ye=q?Ee.get(q).bytesPerElement:1,Te=te.get(R).currentProgram.getUniforms();for(let Oe=0;Oe<Ke;Oe++)Te.setValue(W,"_gl_DrawID",Oe),we.render(Ze[Oe]/ye,pe[Oe])}else if(L.isInstancedMesh)we.renderInstances(se,ge,L.count);else if(T.isInstancedBufferGeometry){let Ze=T._maxInstanceCount!==void 0?T._maxInstanceCount:1/0,pe=Math.min(T.instanceCount,Ze);we.renderInstances(se,ge,pe)}else we.render(se,ge)};function ya(h,v,T,R){K!==null&&h.isNodeMaterial&&K.setObject(R,h),ut===!0&&Ge.setState(h,T,!1),h.transparent===!0&&h.side===wn&&h.forceSinglePass===!1?(h.side=cn,h.needsUpdate=!0,bi(h,v,R),h.side=os,h.needsUpdate=!0,bi(h,v,R),h.side=wn):bi(h,v,R)}this.compile=function(h,v,T=null){T===null&&(T=h),K!==null&&K.renderStart(h,v,T),A=Ae.get(T),A.init(v),E.push(A),T.traverseVisible(function(L){L.isLight&&L.layers.test(v.layers)&&(A.pushLight(L),L.castShadow&&A.pushShadow(L))}),h!==T&&h.traverseVisible(function(L){L.isLight&&L.layers.test(v.layers)&&(A.pushLight(L),L.castShadow&&A.pushShadow(L))}),A.setupLights(),K!==null&&K.updateLights(A.state.lightsArray),St=this.localClippingEnabled,ut=Ge.init(this.clippingPlanes,St),ut===!0&&Ge.setGlobalState(this.clippingPlanes,v),K!==null&&Be.render(A.state.shadowsArray,T,v);let R=new Set;return h.traverse(function(L){if(!(L.isMesh||L.isPoints||L.isLine||L.isSprite))return;let I=L.material;if(I)if(Array.isArray(I))for(let X=0;X<I.length;X++){let z=I[X];ya(z,T,v,L),R.add(z)}else ya(I,T,v,L),R.add(I)}),A=E.pop(),K!==null&&K.renderEnd(),R},this.compileAsync=function(h,v,T=null){let R=this.compile(h,v,T);return new Promise(L=>{function I(){if(R.forEach(function(X){let q=te.get(X).currentProgram;(q===void 0||q.isReady())&&R.delete(X)}),R.size===0){L(h);return}setTimeout(I,10)}gt.get("KHR_parallel_shader_compile")!==null?I():setTimeout(I,10)})};let Zr=null;function ba(h){Zr&&Zr(h)}function Sa(){yi.stop()}function Ma(){yi.start()}let yi=new kf;yi.setAnimationLoop(ba),typeof self<"u"&&yi.setContext(self),this.setAnimationLoop=function(h){Zr=h,We.setAnimationLoop(h),h===null?yi.stop():yi.start()},We.addEventListener("sessionstart",Sa),We.addEventListener("sessionend",Ma),this.render=function(h,v){if(v!==void 0&&v.isCamera!==!0){Je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;K!==null&&K.renderStart(h,v);let T=We.enabled===!0&&We.isPresenting===!0,R=P!==null&&(k===null||T)&&P.begin(U,k);if(h.matrixWorldAutoUpdate===!0&&h.updateMatrixWorld(),v.parent===null&&v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),We.enabled===!0&&We.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(We.cameraAutoUpdate===!0&&We.updateCamera(v),v=We.getCamera()),h.isScene===!0&&h.onBeforeRender(U,h,v,k),A=Ae.get(h,E.length),A.init(v),A.state.textureUnits=le.getTextureUnits(),E.push(A),ct.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse),nt.setFromProjectionMatrix(ct,ei,v.reversedDepth),St=this.localClippingEnabled,ut=Ge.init(this.clippingPlanes,St),C=be.get(h,D.length),C.init(),D.push(C),We.enabled===!0&&We.isPresenting===!0){let X=U.xr.getDepthSensingMesh();X!==null&&zs(X,v,-1/0,U.sortObjects)}zs(h,v,0,U.sortObjects),C.finish(),K!==null&&K.updateLights(A.state.lightsArray),U.sortObjects===!0&&C.sort(Le,$e),Pt=We.enabled===!1||We.isPresenting===!1||We.hasDepthSensing()===!1,Pt&&Xe.addToRenderList(C,h),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ut===!0&&Ge.beginShadows();let L=A.state.shadowsArray;if(Be.render(L,h,v),ut===!0&&Ge.endShadows(),(R&&P.hasRenderPass())===!1){let X=C.opaque,z=C.transmissive;if(A.setupLights(),v.isArrayCamera){let q=v.cameras;if(z.length>0)for(let Z=0,ce=q.length;Z<ce;Z++){let ie=q[Z];jr(X,z,h,ie)}Pt&&Xe.render(h);for(let Z=0,ce=q.length;Z<ce;Z++){let ie=q[Z];wa(C,h,ie,ie.viewport)}}else z.length>0&&jr(X,z,h,v),Pt&&Xe.render(h),wa(C,h,v)}k!==null&&oe===0&&(le.updateMultisampleRenderTarget(k),le.updateRenderTargetMipmap(k)),R&&P.end(U),h.isScene===!0&&h.onAfterRender(U,h,v),De.resetDefaultState(),O=-1,J=null,E.pop(),E.length>0?(A=E[E.length-1],le.setTextureUnits(A.state.textureUnits),ut===!0&&Ge.setGlobalState(U.clippingPlanes,A.state.camera)):A=null,D.pop(),D.length>0?C=D[D.length-1]:C=null,K!==null&&K.renderEnd()};function zs(h,v,T,R){if(h.visible===!1)return;if(h.layers.test(v.layers)){if(h.isGroup)T=h.renderOrder;else if(h.isLOD)h.autoUpdate===!0&&h.update(v);else if(h.isLightProbeGrid)A.pushLightProbeGrid(h);else if(h.isLight)A.pushLight(h),h.castShadow&&A.pushShadow(h);else if(h.isSprite){if(!h.frustumCulled||h.intersectsFrustum(nt)){R&&Bt.setFromMatrixPosition(h.matrixWorld).applyMatrix4(ct);let X=fe.update(h),z=h.material;z.visible&&C.push(h,X,z,T,Bt.z,null,v)}}else if((h.isMesh||h.isLine||h.isPoints)&&(!h.frustumCulled||h.intersectsFrustum(nt))){let X=fe.update(h),z=h.material;if(R&&(h.boundingSphere!==void 0?(h.boundingSphere===null&&h.computeBoundingSphere(),Bt.copy(h.boundingSphere.center)):(X.boundingSphere===null&&X.computeBoundingSphere(),Bt.copy(X.boundingSphere.center)),Bt.applyMatrix4(h.matrixWorld).applyMatrix4(ct)),Array.isArray(z)){let q=X.groups;for(let Z=0,ce=q.length;Z<ce;Z++){let ie=q[Z],se=z[ie.materialIndex];se&&se.visible&&C.push(h,X,se,T,Bt.z,ie,v)}}else z.visible&&C.push(h,X,z,T,Bt.z,null,v)}}let I=h.children;for(let X=0,z=I.length;X<z;X++)zs(I[X],v,T,R)}function wa(h,v,T,R){let{opaque:L,transmissive:I,transparent:X}=h;A.setupLightsView(T),ut===!0&&Ge.setGlobalState(U.clippingPlanes,T),R&&b.viewport(ee.copy(R)),L.length>0&&Vs(L,v,T),I.length>0&&Vs(I,v,T),X.length>0&&Vs(X,v,T),b.buffers.depth.setTest(!0),b.buffers.depth.setMask(!0),b.buffers.color.setMask(!0),b.setPolygonOffset(!1)}function jr(h,v,T,R){if((T.isScene===!0?T.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[R.id]===void 0){let se=gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[R.id]=new tn(1,1,{generateMipmaps:!0,type:se?hn:Ln,minFilter:Bi,samples:Math.max(4,N.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pt.workingColorSpace})}let I=A.state.transmissionRenderTarget[R.id],X=R.viewport||ee;I.setSize(X.z*U.transmissionResolutionScale,X.w*U.transmissionResolutionScale);let z=U.getRenderTarget(),q=U.getActiveCubeFace(),Z=U.getActiveMipmapLevel();U.setRenderTarget(I),U.getClearColor(ht),Qe=U.getClearAlpha(),Qe<1&&U.setClearColor(16777215,.5),U.clear(),Pt&&Xe.render(T);let ce=U.toneMapping;U.toneMapping=ri;let ie=R.viewport;if(R.viewport!==void 0&&(R.viewport=void 0),A.setupLightsView(R),ut===!0&&Ge.setGlobalState(U.clippingPlanes,R),Vs(h,T,R),le.updateMultisampleRenderTarget(I),le.updateRenderTargetMipmap(I),gt.has("WEBGL_multisampled_render_to_texture")===!1){let se=!1;for(let xe=0,ge=v.length;xe<ge;xe++){let _e=v[xe],{object:we,geometry:Ze,material:pe,group:Ke}=_e;if(pe.side===wn&&we.layers.test(R.layers)){let ye=pe.side;pe.side=cn,pe.needsUpdate=!0,Ea(we,T,R,Ze,pe,Ke),pe.side=ye,pe.needsUpdate=!0,se=!0}}se===!0&&(le.updateMultisampleRenderTarget(I),le.updateRenderTargetMipmap(I))}U.setRenderTarget(z,q,Z),U.setClearColor(ht,Qe),ie!==void 0&&(R.viewport=ie),U.toneMapping=ce}function Vs(h,v,T){let R=v.isScene===!0?v.overrideMaterial:null;for(let L=0,I=h.length;L<I;L++){let X=h[L],{object:z,geometry:q,group:Z}=X,ce=X.material;ce.allowOverride===!0&&R!==null&&(ce=R),z.layers.test(T.layers)&&Ea(z,v,T,q,ce,Z)}}function Ea(h,v,T,R,L,I){K!==null&&L.isNodeMaterial&&K.setObject(h,L),h.onBeforeRender(U,v,T,R,L,I),h.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,h.matrixWorld),h.normalMatrix.getNormalMatrix(h.modelViewMatrix),L.onBeforeRender(U,v,T,R,h,I),L.transparent===!0&&L.side===wn&&L.forceSinglePass===!1?(L.side=cn,L.needsUpdate=!0,U.renderBufferDirect(T,v,R,L,h,I),L.side=os,L.needsUpdate=!0,U.renderBufferDirect(T,v,R,L,h,I),L.side=wn):U.renderBufferDirect(T,v,R,L,h,I),h.onAfterRender(U,v,T,R,L,I)}function bi(h,v,T){v.isScene!==!0&&(v=sn);let R=te.get(h),L=A.state.lights,I=A.state.shadowsArray,X=L.state.version,z=Re.getParameters(h,L.state,I,v,T,A.state.lightProbeGridArray),q=Re.getProgramCacheKey(z),Z=R.programs;R.environment=h.isMeshStandardMaterial||h.isMeshLambertMaterial||h.isMeshPhongMaterial?v.environment:null,R.fog=v.fog;let ce=h.isMeshStandardMaterial||h.isMeshLambertMaterial&&!h.envMap||h.isMeshPhongMaterial&&!h.envMap;R.envMap=Se.get(h.envMap||R.environment,ce),R.envMapRotation=R.environment!==null&&h.envMap===null?v.environmentRotation:h.envMapRotation,Z===void 0&&(h.addEventListener("dispose",Gn),Z=new Map,R.programs=Z);let ie=Z.get(q);if(ie!==void 0){if(R.currentProgram===ie&&R.lightsStateVersion===X)return Ta(h,z),ie}else z.uniforms=Re.getUniforms(h),K!==null&&h.isNodeMaterial&&K.build(h,T,z),h.onBeforeCompile(z,U),ie=Re.acquireProgram(z,q),Z.set(q,ie),R.uniforms=z.uniforms;let se=R.uniforms;return(!h.isShaderMaterial&&!h.isRawShaderMaterial||h.clipping===!0)&&(se.clippingPlanes=Ge.uniform),Ta(h,z),R.needsLights=Rn(h),R.lightsStateVersion=X,R.needsLights&&(se.ambientLightColor.value=L.state.ambient,se.lightProbe.value=L.state.probe,se.sunLights.value=L.state.sun,se.sunLightShadows.value=L.state.sunShadow,se.directionalLights.value=L.state.directional,se.directionalLightShadows.value=L.state.directionalShadow,se.spotLights.value=L.state.spot,se.spotLightShadows.value=L.state.spotShadow,se.rectAreaLights.value=L.state.rectArea,se.ltc_1.value=L.state.rectAreaLTC1,se.ltc_2.value=L.state.rectAreaLTC2,se.pointLights.value=L.state.point,se.pointLightShadows.value=L.state.pointShadow,se.hemisphereLights.value=L.state.hemi,se.sunShadowMatrix.value=L.state.sunShadowMatrix,se.sunShadowCascade.value=L.state.sunShadowCascade,se.directionalShadowMatrix.value=L.state.directionalShadowMatrix,se.spotLightMatrix.value=L.state.spotLightMatrix,se.spotLightMap.value=L.state.spotLightMap,se.pointShadowMatrix.value=L.state.pointShadowMatrix),R.lightProbeGrid=A.state.lightProbeGridArray.length>0,R.currentProgram=ie,R.uniformsList=null,ie}function ds(h){if(h.uniformsList===null){let v=h.currentProgram.getUniforms();h.uniformsList=Dr.seqWithValue(v.seq,h.uniforms)}return h.uniformsList}function Ta(h,v){let T=te.get(h);T.outputColorSpace=v.outputColorSpace,T.batching=v.batching,T.batchingColor=v.batchingColor,T.instancing=v.instancing,T.instancingColor=v.instancingColor,T.instancingMorph=v.instancingMorph,T.skinning=v.skinning,T.morphTargets=v.morphTargets,T.morphNormals=v.morphNormals,T.morphColors=v.morphColors,T.morphTargetsCount=v.morphTargetsCount,T.numClippingPlanes=v.numClippingPlanes,T.numIntersection=v.numClipIntersection,T.vertexAlphas=v.vertexAlphas,T.vertexTangents=v.vertexTangents,T.toneMapping=v.toneMapping}function Hs(h,v){if(h.length===0)return null;if(h.length===1)return h[0].texture!==null?h[0]:null;w.setFromMatrixPosition(v.matrixWorld);for(let T=0,R=h.length;T<R;T++){let L=h[T];if(L.texture!==null&&L.boundingBox.containsPoint(w))return L}return null}function Aa(h,v,T,R,L){v.isScene!==!0&&(v=sn),le.resetTextureUnits();let I=v.fog,X=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?v.environment:null,z=k===null?U.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:pt.workingColorSpace,q=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap,Z=Se.get(R.envMap||X,q),ce=R.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,ie=!!T.attributes.tangent&&(!!R.normalMap||R.anisotropy>0),se=!!T.morphAttributes.position,xe=!!T.morphAttributes.normal,ge=!!T.morphAttributes.color,_e=ri;R.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(_e=U.toneMapping);let we=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,Ze=we!==void 0?we.length:0,pe=te.get(R),Ke=A.state.lights;if(ut===!0&&(St===!0||h!==J)){let st=h===J&&R.id===O;Ge.setState(R,h,st)}let ye=!1;R.version===pe.__version?(pe.needsLights&&pe.lightsStateVersion!==Ke.state.version||pe.outputColorSpace!==z||L.isBatchedMesh&&pe.batching===!1||!L.isBatchedMesh&&pe.batching===!0||L.isBatchedMesh&&pe.batchingColor===!0&&L._colorsTexture===null||L.isBatchedMesh&&pe.batchingColor===!1&&L._colorsTexture!==null||L.isInstancedMesh&&pe.instancing===!1||!L.isInstancedMesh&&pe.instancing===!0||L.isSkinnedMesh&&pe.skinning===!1||!L.isSkinnedMesh&&pe.skinning===!0||L.isInstancedMesh&&pe.instancingColor===!0&&L.instanceColor===null||L.isInstancedMesh&&pe.instancingColor===!1&&L.instanceColor!==null||L.isInstancedMesh&&pe.instancingMorph===!0&&L.morphTexture===null||L.isInstancedMesh&&pe.instancingMorph===!1&&L.morphTexture!==null||pe.envMap!==Z||R.fog===!0&&pe.fog!==I||pe.numClippingPlanes!==void 0&&(pe.numClippingPlanes!==Ge.numPlanes||pe.numIntersection!==Ge.numIntersection)||pe.vertexAlphas!==ce||pe.vertexTangents!==ie||pe.morphTargets!==se||pe.morphNormals!==xe||pe.morphColors!==ge||pe.toneMapping!==_e||pe.morphTargetsCount!==Ze||!!pe.lightProbeGrid!=A.state.lightProbeGridArray.length>0)&&(ye=!0):(ye=!0,pe.__version=R.version);let Te=pe.currentProgram;ye===!0&&(Te=bi(R,v,L),K&&R.isNodeMaterial&&K.onUpdateProgram(R,Te,pe));let Oe=!1,dt=!1,it=!1,Ne=Te.getUniforms(),qe=pe.uniforms;if(b.useProgram(Te.program)&&(Oe=!0,dt=!0,it=!0),R.id!==O&&(O=R.id,dt=!0),pe.needsLights){let st=Hs(A.state.lightProbeGridArray,L);pe.lightProbeGrid!==st&&(pe.lightProbeGrid=st,dt=!0)}if(Oe||J!==h){b.buffers.depth.getReversed()&&h.reversedDepth!==!0&&(h._reversedDepth=!0,h.updateProjectionMatrix()),Ne.setValue(W,"projectionMatrix",h.projectionMatrix),Ne.setValue(W,"viewMatrix",h.matrixWorldInverse);let mt=Ne.map.cameraPosition;mt!==void 0&&mt.setValue(W,It.setFromMatrixPosition(h.matrixWorld)),N.logarithmicDepthBuffer&&Ne.setValue(W,"logDepthBufFC",2/(Math.log(h.far+1)/Math.LN2)),(R.isMeshPhongMaterial||R.isMeshToonMaterial||R.isMeshLambertMaterial||R.isMeshBasicMaterial||R.isMeshStandardMaterial||R.isShaderMaterial)&&Ne.setValue(W,"isOrthographic",h.isOrthographicCamera===!0),J!==h&&(J=h,dt=!0,it=!0)}if(pe.needsLights&&(Ke.state.sunShadowMap.length>0&&Ne.setValue(W,"sunShadowMap",Ke.state.sunShadowMap,le),Ke.state.directionalShadowMap.length>0&&Ne.setValue(W,"directionalShadowMap",Ke.state.directionalShadowMap,le),Ke.state.spotShadowMap.length>0&&Ne.setValue(W,"spotShadowMap",Ke.state.spotShadowMap,le),Ke.state.pointShadowMap.length>0&&Ne.setValue(W,"pointShadowMap",Ke.state.pointShadowMap,le)),L.isSkinnedMesh){Ne.setOptional(W,L,"bindMatrix"),Ne.setOptional(W,L,"bindMatrixInverse");let st=L.skeleton;st&&(st.boneTexture===null&&st.computeBoneTexture(),Ne.setValue(W,"boneTexture",st.boneTexture,le))}L.isBatchedMesh&&(Ne.setOptional(W,L,"batchingTexture"),Ne.setValue(W,"batchingTexture",L._matricesTexture,le),Ne.setOptional(W,L,"batchingIdTexture"),Ne.setValue(W,"batchingIdTexture",L._indirectTexture,le),Ne.setOptional(W,L,"batchingColorTexture"),L._colorsTexture!==null&&Ne.setValue(W,"batchingColorTexture",L._colorsTexture,le));let Et=T.morphAttributes;if((Et.position!==void 0||Et.normal!==void 0||Et.color!==void 0)&&V.update(L,T,Te),(dt||pe.receiveShadow!==L.receiveShadow)&&(pe.receiveShadow=L.receiveShadow,Ne.setValue(W,"receiveShadow",L.receiveShadow)),(R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial)&&R.envMap===null&&v.environment!==null&&(qe.envMapIntensity.value=v.environmentIntensity),qe.dfgLUT!==void 0&&(qe.dfgLUT.value=Tv()),dt){if(Ne.setValue(W,"toneMappingExposure",U.toneMappingExposure),pe.needsLights&&$t(qe,it),I&&R.fog===!0&&Ue.refreshFogUniforms(qe,I),Ue.refreshMaterialUniforms(qe,R,de,Q,A.state.transmissionRenderTarget[h.id]),pe.needsLights&&pe.lightProbeGrid){let st=pe.lightProbeGrid;qe.probesSH.value=st.texture,qe.probesMin.value.copy(st.boundingBox.min),qe.probesMax.value.copy(st.boundingBox.max),qe.probesResolution.value.copy(st.resolution)}Dr.upload(W,ds(pe),qe,le)}if(R.isShaderMaterial&&R.uniformsNeedUpdate===!0&&(Dr.upload(W,ds(pe),qe,le),R.uniformsNeedUpdate=!1),R.isSpriteMaterial&&Ne.setValue(W,"center",L.center),Ne.setValue(W,"modelViewMatrix",L.modelViewMatrix),Ne.setValue(W,"normalMatrix",L.normalMatrix),Ne.setValue(W,"modelMatrix",L.matrixWorld),R.uniformsGroups!==void 0){let st=R.uniformsGroups;for(let mt=0,rn=st.length;mt<rn;mt++){let Si=st[mt];me.update(Si,Te),me.bind(Si,Te)}}return Te}function $t(h,v){h.ambientLightColor.needsUpdate=v,h.lightProbe.needsUpdate=v,h.sunLights.needsUpdate=v,h.sunLightShadows.needsUpdate=v,h.directionalLights.needsUpdate=v,h.directionalLightShadows.needsUpdate=v,h.pointLights.needsUpdate=v,h.pointLightShadows.needsUpdate=v,h.spotLights.needsUpdate=v,h.spotLightShadows.needsUpdate=v,h.rectAreaLights.needsUpdate=v,h.hemisphereLights.needsUpdate=v}function Rn(h){return h.isMeshLambertMaterial||h.isMeshToonMaterial||h.isMeshPhongMaterial||h.isMeshStandardMaterial||h.isShadowMaterial||h.isShaderMaterial&&h.lights===!0}this.getActiveCubeFace=function(){return re},this.getActiveMipmapLevel=function(){return oe},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(h,v,T){let R=te.get(h);R.__autoAllocateDepthBuffer=h.resolveDepthBuffer===!1,R.__autoAllocateDepthBuffer===!1&&(R.__useRenderToTexture=!1),te.get(h.texture).__webglTexture=v,te.get(h.depthTexture).__webglTexture=R.__autoAllocateDepthBuffer?void 0:T,R.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(h,v){let T=te.get(h);T.__webglFramebuffer=v,T.__useDefaultFramebuffer=v===void 0},this.setRenderTarget=function(h,v=0,T=0){k=h,re=v,oe=T;let R=null,L=!1,I=!1;if(h){let z=te.get(h);if(z.__useDefaultFramebuffer!==void 0){b.bindFramebuffer(W.FRAMEBUFFER,z.__webglFramebuffer),ee.copy(h.viewport),ze.copy(h.scissor),Ce=h.scissorTest,b.viewport(ee),b.scissor(ze),b.setScissorTest(Ce),O=-1;return}else if(z.__webglFramebuffer===void 0)le.setupRenderTarget(h);else if(z.__hasExternalTextures)le.rebindTextures(h,te.get(h.texture).__webglTexture,te.get(h.depthTexture).__webglTexture);else if(h.depthBuffer){let ce=h.depthTexture;if(z.__boundDepthTexture!==ce){if(ce!==null&&te.has(ce)&&(h.width!==ce.image.width||h.height!==ce.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");le.setupDepthRenderbuffer(h)}}let q=h.texture;(q.isData3DTexture||q.isDataArrayTexture||q.isCompressedArrayTexture)&&(I=!0);let Z=te.get(h).__webglFramebuffer;h.isWebGLCubeRenderTarget?(Array.isArray(Z[v])?R=Z[v][T]:R=Z[v],L=!0):h.samples>0&&le.useMultisampledRTT(h)===!1?R=te.get(h).__webglMultisampledFramebuffer:Array.isArray(Z)?R=Z[T]:R=Z,ee.copy(h.viewport),ze.copy(h.scissor),Ce=h.scissorTest}else ee.copy(Fe).multiplyScalar(de).floor(),ze.copy(tt).multiplyScalar(de).floor(),Ce=Nt;if(T!==0&&(R=j),b.bindFramebuffer(W.FRAMEBUFFER,R)&&b.drawBuffers(h,R),b.viewport(ee),b.scissor(ze),b.setScissorTest(Ce),L){let z=te.get(h.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+v,z.__webglTexture,T)}else if(I){let z=v;for(let q=0;q<h.textures.length;q++){let Z=te.get(h.textures[q]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+q,Z.__webglTexture,T,z)}}else if(h!==null&&T!==0){let z=te.get(h.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,z.__webglTexture,T)}O=-1};function g(h){let v=te.get(h);return(v.__readFormat!==h.format||v.__readType!==h.type)&&(v.__readFormat=h.format,v.__readType=h.type,v.__formatReadable=N.textureFormatReadable(h.format),v.__typeReadable=N.textureTypeReadable(h.type)),v}this.readRenderTargetPixels=function(h,v,T,R,L,I,X,z=0){if(!(h&&h.isWebGLRenderTarget)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let q=te.get(h).__webglFramebuffer;if(h.isWebGLCubeRenderTarget&&X!==void 0&&(q=q[X]),q){b.bindFramebuffer(W.FRAMEBUFFER,q);try{let Z=h.textures[z],ce=Z.format,ie=Z.type;h.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+z);let se=g(Z);if(se.__formatReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(se.__typeReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}v>=0&&v<=h.width-R&&T>=0&&T<=h.height-L&&W.readPixels(v,T,R,L,Ie.convert(ce),Ie.convert(ie),I)}finally{let Z=k!==null?te.get(k).__webglFramebuffer:null;b.bindFramebuffer(W.FRAMEBUFFER,Z)}}},this.readRenderTargetPixelsAsync=async function(h,v,T,R,L,I,X,z=0){if(!(h&&h.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let q=te.get(h).__webglFramebuffer;if(h.isWebGLCubeRenderTarget&&X!==void 0&&(q=q[X]),q)if(v>=0&&v<=h.width-R&&T>=0&&T<=h.height-L){b.bindFramebuffer(W.FRAMEBUFFER,q);let Z=h.textures[z],ce=Z.format,ie=Z.type;h.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+z);let se=g(Z);if(se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xe=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,xe),W.bufferData(W.PIXEL_PACK_BUFFER,I.byteLength,W.STREAM_READ),W.readPixels(v,T,R,L,Ie.convert(ce),Ie.convert(ie),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null);let ge=k!==null?te.get(k).__webglFramebuffer:null;b.bindFramebuffer(W.FRAMEBUFFER,ge);let _e=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await uf(W,_e,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,xe),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,I),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(xe),W.deleteSync(_e),I}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(h,v=null,T=0){let R=Math.pow(2,-T),L=Math.floor(h.image.width*R),I=Math.floor(h.image.height*R),X=v!==null?v.x:0,z=v!==null?v.y:0;le.setTexture2D(h,0),W.copyTexSubImage2D(W.TEXTURE_2D,T,0,0,X,z,L,I),b.unbindTexture()},this.copyTextureToTexture=function(h,v,T=null,R=null,L=0,I=0){let X,z,q,Z,ce,ie,se,xe,ge,_e=h.isCompressedTexture?h.mipmaps[I]:h.image;if(T!==null)X=T.max.x-T.min.x,z=T.max.y-T.min.y,q=T.isBox3?T.max.z-T.min.z:1,Z=T.min.x,ce=T.min.y,ie=T.isBox3?T.min.z:0;else{let qe=Math.pow(2,-L);X=Math.floor(_e.width*qe),z=Math.floor(_e.height*qe),h.isDataArrayTexture?q=_e.depth:h.isData3DTexture?q=Math.floor(_e.depth*qe):q=1,Z=0,ce=0,ie=0}R!==null?(se=R.x,xe=R.y,ge=R.z):(se=0,xe=0,ge=0);let we=Ie.convert(v.format),Ze=Ie.convert(v.type),pe;v.isData3DTexture?(le.setTexture3D(v,0),pe=W.TEXTURE_3D):v.isDataArrayTexture||v.isCompressedArrayTexture?(le.setTexture2DArray(v,0),pe=W.TEXTURE_2D_ARRAY):(le.setTexture2D(v,0),pe=W.TEXTURE_2D),b.activeTexture(W.TEXTURE0),b.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,v.flipY),b.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),b.pixelStorei(W.UNPACK_ALIGNMENT,v.unpackAlignment);let Ke=b.getParameter(W.UNPACK_ROW_LENGTH),ye=b.getParameter(W.UNPACK_IMAGE_HEIGHT),Te=b.getParameter(W.UNPACK_SKIP_PIXELS),Oe=b.getParameter(W.UNPACK_SKIP_ROWS),dt=b.getParameter(W.UNPACK_SKIP_IMAGES);b.pixelStorei(W.UNPACK_ROW_LENGTH,_e.width),b.pixelStorei(W.UNPACK_IMAGE_HEIGHT,_e.height),b.pixelStorei(W.UNPACK_SKIP_PIXELS,Z),b.pixelStorei(W.UNPACK_SKIP_ROWS,ce),b.pixelStorei(W.UNPACK_SKIP_IMAGES,ie);let it=h.isDataArrayTexture||h.isData3DTexture,Ne=v.isDataArrayTexture||v.isData3DTexture;if(h.isDepthTexture){let qe=te.get(h),Et=te.get(v),st=te.get(qe.__renderTarget),mt=te.get(Et.__renderTarget);b.bindFramebuffer(W.READ_FRAMEBUFFER,st.__webglFramebuffer),b.bindFramebuffer(W.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let rn=0;rn<q;rn++)it&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,te.get(h).__webglTexture,L,ie+rn),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,te.get(v).__webglTexture,I,ge+rn)),W.blitFramebuffer(Z,ce,X,z,se,xe,X,z,W.DEPTH_BUFFER_BIT,W.NEAREST);b.bindFramebuffer(W.READ_FRAMEBUFFER,null),b.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(L!==0||h.isRenderTargetTexture||te.has(h)){let qe=te.get(h),Et=te.get(v);b.bindFramebuffer(W.READ_FRAMEBUFFER,H),b.bindFramebuffer(W.DRAW_FRAMEBUFFER,$);for(let st=0;st<q;st++)it?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,qe.__webglTexture,L,ie+st):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,qe.__webglTexture,L),Ne?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Et.__webglTexture,I,ge+st):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Et.__webglTexture,I),L!==0?W.blitFramebuffer(Z,ce,X,z,se,xe,X,z,W.COLOR_BUFFER_BIT,W.NEAREST):Ne?W.copyTexSubImage3D(pe,I,se,xe,ge+st,Z,ce,X,z):W.copyTexSubImage2D(pe,I,se,xe,Z,ce,X,z);b.bindFramebuffer(W.READ_FRAMEBUFFER,null),b.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Ne?h.isDataTexture||h.isData3DTexture?W.texSubImage3D(pe,I,se,xe,ge,X,z,q,we,Ze,_e.data):v.isCompressedArrayTexture?W.compressedTexSubImage3D(pe,I,se,xe,ge,X,z,q,we,_e.data):W.texSubImage3D(pe,I,se,xe,ge,X,z,q,we,Ze,_e):h.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,I,se,xe,X,z,we,Ze,_e.data):h.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,I,se,xe,_e.width,_e.height,we,_e.data):W.texSubImage2D(W.TEXTURE_2D,I,se,xe,X,z,we,Ze,_e);b.pixelStorei(W.UNPACK_ROW_LENGTH,Ke),b.pixelStorei(W.UNPACK_IMAGE_HEIGHT,ye),b.pixelStorei(W.UNPACK_SKIP_PIXELS,Te),b.pixelStorei(W.UNPACK_SKIP_ROWS,Oe),b.pixelStorei(W.UNPACK_SKIP_IMAGES,dt),I===0&&v.generateMipmaps&&W.generateMipmap(pe),b.unbindTexture()},this.initRenderTarget=function(h){te.get(h).__webglFramebuffer===void 0&&le.setupRenderTarget(h)},this.initTexture=function(h){h.isCubeTexture?le.setTextureCube(h,0):h.isData3DTexture?le.setTexture3D(h,0):h.isDataArrayTexture||h.isCompressedArrayTexture?le.setTexture2DArray(h,0):le.setTexture2D(h,0),b.unbindTexture()},this.resetState=function(){re=0,oe=0,k=null,b.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}};var qf={type:"change"},yu={type:"start"},Zf={type:"end"},Pc=new Ui,Yf=new mn,Av=Math.cos(70*Nn.DEG2RAD),Zt=new F,Un=2*Math.PI,At={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},vu=1e-6,Or=class extends ko{constructor(e,t=null){super(e,t),this.state=At.NONE,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:xn.ROTATE,MIDDLE:xn.DOLLY,RIGHT:xn.PAN},this.touches={ONE:Pn.ROTATE,TWO:Pn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new gn,this._lastTargetPosition=new F,this._quat=new gn().setFromUnitVectors(e.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new wr,this._sphericalDelta=new wr,this._scale=1,this._panOffset=new F,this._rotateStart=new Ve,this._rotateEnd=new Ve,this._rotateDelta=new Ve,this._panStart=new Ve,this._panEnd=new Ve,this._panDelta=new Ve,this._dollyStart=new Ve,this._dollyEnd=new Ve,this._dollyDelta=new Ve,this._dollyDirection=new F,this._mouse=new Ve,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Rv.bind(this),this._onPointerDown=Cv.bind(this),this._onPointerUp=Iv.bind(this),this._onContextMenu=Ov.bind(this),this._onMouseWheel=Dv.bind(this),this._onKeyDown=Nv.bind(this),this._onTouchStart=Uv.bind(this),this._onTouchMove=Fv.bind(this),this._onMouseDown=Pv.bind(this),this._onMouseMove=Lv.bind(this),this._interceptControlDown=Bv.bind(this),this._interceptControlUp=kv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=At.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents();let e=this.domElement.getRootNode();e.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),e.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(qf),this.update(),this.state=At.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Zt.copy(t).sub(this.target),Zt.applyQuaternion(this._quat),this._spherical.setFromVector3(Zt),this.autoRotate&&this.state===At.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Un:n>Math.PI&&(n-=Un),s<-Math.PI?s+=Un:s>Math.PI&&(s-=Un),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Zt.setFromSpherical(this._spherical),Zt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Zt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Zt.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new F(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new F(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=Zt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Pc.origin.copy(this.object.position),Pc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Pc.direction))<Av?this.object.lookAt(this.target):(Yf.setFromNormalAndCoplanarPoint(this.object.up,this.target),Pc.intersectPlane(Yf,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>vu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>vu||this._lastTargetPosition.distanceToSquared(this.target)>vu?(this.dispatchEvent(qf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Un/60*this.autoRotateSpeed*e:Un/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Zt.setFromMatrixColumn(t,0),Zt.multiplyScalar(-e),this._panOffset.add(Zt)}_panUp(e,t){this.screenSpacePanning===!0?Zt.setFromMatrixColumn(t,1):(Zt.setFromMatrixColumn(t,0),Zt.crossVectors(this.object.up,Zt)),Zt.multiplyScalar(e),this._panOffset.add(Zt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Zt.copy(s).sub(this.target);let r=Zt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Un*this._rotateDelta.x/t.clientHeight),this._rotateUp(Un*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Un*this._rotateDelta.x/t.clientHeight),this._rotateUp(Un*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Ve,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Cv(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Rv(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Iv(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Zf),this.state=At.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Pv(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case xn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=At.DOLLY;break;case xn.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=At.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=At.ROTATE}break;case xn.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=At.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=At.PAN}break;default:this.state=At.NONE}this.state!==At.NONE&&this.dispatchEvent(yu)}function Lv(i){switch(this.state){case At.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case At.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case At.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Dv(i){this.enabled===!1||this.enableZoom===!1||this.state!==At.NONE||(i.preventDefault(),this.dispatchEvent(yu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Zf))}function Nv(i){this.enabled!==!1&&this._handleKeyDown(i)}function Uv(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Pn.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=At.TOUCH_ROTATE;break;case Pn.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=At.TOUCH_PAN;break;default:this.state=At.NONE}break;case 2:switch(this.touches.TWO){case Pn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=At.TOUCH_DOLLY_PAN;break;case Pn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=At.TOUCH_DOLLY_ROTATE;break;default:this.state=At.NONE}break;default:this.state=At.NONE}this.state!==At.NONE&&this.dispatchEvent(yu)}function Fv(i){switch(this._trackPointer(i),this.state){case At.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case At.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case At.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case At.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=At.NONE}}function Ov(i){this.enabled!==!1&&i.preventDefault()}function Bv(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function kv(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Lc=class extends Ni{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new es;e.deleteAttribute("uv");let t=new Vn({side:cn}),n=new Vn,s=new Es(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new wt(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new vo(e,n,6),a=new Rt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new wt(e,Br(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new wt(e,Br(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let f=new wt(e,Br(17));f.position.set(14.904,12.198,-1.832),f.scale.set(.15,4.265,6.331),this.add(f);let p=new wt(e,Br(43));p.position.set(-.462,8.89,14.52),p.scale.set(4.38,5.441,.088),this.add(p);let d=new wt(e,Br(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let u=new wt(e,Br(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Br(i){return new ws({color:0,emissive:16777215,emissiveIntensity:i})}var qn=Uint8Array,kr=Uint16Array,zv=Int32Array,jf=new qn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Jf=new qn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Vv=new qn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Kf=function(i,e){for(var t=new kr(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var s=new zv(t[30]),n=1;n<30;++n)for(var r=t[n];r<t[n+1];++r)s[r]=r-t[n]<<5|n;return{b:t,r:s}},$f=Kf(jf,2),Qf=$f.b,Hv=$f.r;Qf[28]=258,Hv[258]=28;var ep=Kf(Jf,0),Gv=ep.b,DM=ep.r,Mu=new kr(32768);for(yt=0;yt<32768;++yt)Vi=(yt&43690)>>1|(yt&21845)<<1,Vi=(Vi&52428)>>2|(Vi&13107)<<2,Vi=(Vi&61680)>>4|(Vi&3855)<<4,Mu[yt]=((Vi&65280)>>8|(Vi&255)<<8)>>1;var Vi,yt,Qo=(function(i,e,t){for(var n=i.length,s=0,r=new kr(e);s<n;++s)i[s]&&++r[i[s]-1];var o=new kr(e);for(s=1;s<e;++s)o[s]=o[s-1]+r[s-1]<<1;var a;if(t){a=new kr(1<<e);var c=15-e;for(s=0;s<n;++s)if(i[s])for(var l=s<<4|i[s],f=e-i[s],p=o[i[s]-1]++<<f,d=p|(1<<f)-1;p<=d;++p)a[Mu[p]>>c]=l}else for(a=new kr(n),s=0;s<n;++s)i[s]&&(a[s]=Mu[o[i[s]-1]++]>>15-i[s]);return a}),ea=new qn(288);for(yt=0;yt<144;++yt)ea[yt]=8;var yt;for(yt=144;yt<256;++yt)ea[yt]=9;var yt;for(yt=256;yt<280;++yt)ea[yt]=7;var yt;for(yt=280;yt<288;++yt)ea[yt]=8;var yt,tp=new qn(32);for(yt=0;yt<32;++yt)tp[yt]=5;var yt;var Wv=Qo(ea,9,1);var Xv=Qo(tp,5,1),bu=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},oi=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},Su=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},qv=function(i){return(i+7)/8|0},Yv=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new qn(i.subarray(e,t))};var Zv=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],ai=function(i,e,t){var n=new Error(e||Zv[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,ai),!t)throw n;return n},jv=function(i,e,t,n){var s=i.length,r=n?n.length:0;if(!s||e.f&&!e.l)return t||new qn(0);var o=!t,a=o||e.i!=2,c=e.i;o&&(t=new qn(s*3));var l=function(Fe){var tt=t.length;if(Fe>tt){var Nt=new qn(Math.max(tt*2,Fe));Nt.set(t),t=Nt}},f=e.f||0,p=e.p||0,d=e.b||0,u=e.l,_=e.d,M=e.m,x=e.n,m=s*8;do{if(!u){f=oi(i,p,1);var S=oi(i,p+1,3);if(p+=3,S)if(S==1)u=Wv,_=Xv,M=9,x=5;else if(S==2){var A=oi(i,p,31)+257,D=oi(i,p+10,15)+4,E=A+oi(i,p+5,31)+1;p+=14;for(var P=new qn(E),U=new qn(19),B=0;B<D;++B)U[Vv[B]]=oi(i,p+B*3,7);p+=D*3;for(var K=bu(U),j=(1<<K)-1,H=Qo(U,K,1),B=0;B<E;){var $=H[oi(i,p,j)];p+=$&15;var y=$>>4;if(y<16)P[B++]=y;else{var re=0,oe=0;for(y==16?(oe=3+oi(i,p,3),p+=2,re=P[B-1]):y==17?(oe=3+oi(i,p,7),p+=3):y==18&&(oe=11+oi(i,p,127),p+=7);oe--;)P[B++]=re}}var k=P.subarray(0,A),O=P.subarray(A);M=bu(k),x=bu(O),u=Qo(k,M,1),_=Qo(O,x,1)}else ai(1);else{var y=qv(p)+4,w=i[y-4]|i[y-3]<<8,C=y+w;if(C>s){c&&ai(0);break}a&&l(d+w),t.set(i.subarray(y,C),d),e.b=d+=w,e.p=p=C*8,e.f=f;continue}if(p>m){c&&ai(0);break}}a&&l(d+131072);for(var J=(1<<M)-1,ee=(1<<x)-1,ze=p;;ze=p){var re=u[Su(i,p)&J],Ce=re>>4;if(p+=re&15,p>m){c&&ai(0);break}if(re||ai(2),Ce<256)t[d++]=Ce;else if(Ce==256){ze=p,u=null;break}else{var ht=Ce-254;if(Ce>264){var B=Ce-257,Qe=jf[B];ht=oi(i,p,(1<<Qe)-1)+Qf[B],p+=Qe}var lt=_[Su(i,p)&ee],Q=lt>>4;lt||ai(3),p+=lt&15;var O=Gv[Q];if(Q>3){var Qe=Jf[Q];O+=Su(i,p)&(1<<Qe)-1,p+=Qe}if(p>m){c&&ai(0);break}a&&l(d+131072);var de=d+ht;if(d<O){var Le=r-O,$e=Math.min(O,de);for(Le+d<0&&ai(3);d<$e;++d)t[d]=n[Le+d]}for(;d<de;++d)t[d]=t[d-O]}}e.l=u,e.p=ze,e.b=d,e.f=f,u&&(f=1,e.m=M,e.d=_,e.n=x)}while(!f);return d!=t.length&&o?Yv(t,0,d):t.subarray(0,d)};var Jv=new qn(0);var Kv=function(i,e){return((i[0]&15)!=8||i[0]>>4>7||(i[0]<<8|i[1])%31)&&ai(6,"invalid zlib data"),(i[1]>>5&1)==+!e&&ai(6,"invalid zlib data: "+(i[1]&32?"need":"unexpected")+" dictionary"),(i[1]>>3&4)+2};function zr(i,e){return jv(i.subarray(Kv(i,e&&e.dictionary),-4),{i:2},e&&e.out,e&&e.dictionary)}var $v=typeof TextDecoder<"u"&&new TextDecoder,Qv=0;try{$v.decode(Jv,{stream:!0}),Qv=1}catch{}var Dc=class extends Io{constructor(e){super(e),this.type=hn,this.outputFormat=Ht,this.part=0}parse(e){let P=Math.pow(2.7182818,2.2),U=null;function B(g,h){let v=0;for(let R=0;R<65536;++R)(R==0||g[R>>3]&1<<(R&7))&&(h[v++]=R);let T=v-1;for(;v<65536;)h[v++]=0;return T}function K(g){for(let h=0;h<16384;h++)g[h]={},g[h].len=0,g[h].lit=0,g[h].p=null}let j={l:0,c:0,lc:0};function H(g,h,v,T,R){for(;v<g;)h=h<<8|Ae(T,R),v+=8;v-=g,j.l=h>>v&(1<<g)-1,j.c=h,j.lc=v}let $=new Array(59);function re(g){for(let v=0;v<=58;++v)$[v]=0;for(let v=0;v<65537;++v)$[g[v]]+=1;let h=0;for(let v=58;v>0;--v){let T=h+$[v]>>1;$[v]=h,h=T}for(let v=0;v<65537;++v){let T=g[v];T>0&&(g[v]=T|$[T]++<<6)}}function oe(g,h,v,T,R,L){let I=h,X=0,z=0;for(;T<=R;T++){if(I.value-h.value>v)return!1;H(6,X,z,g,I);let q=j.l;if(X=j.c,z=j.lc,L[T]=q,q==63){if(I.value-h.value>v)throw new Error("THREE.EXRLoader: Something wrong with hufUnpackEncTable");H(8,X,z,g,I);let Z=j.l+6;if(X=j.c,z=j.lc,T+Z>R+1)throw new Error("THREE.EXRLoader: Something wrong with hufUnpackEncTable");for(;Z--;)L[T++]=0;T--}else if(q>=59){let Z=q-59+2;if(T+Z>R+1)throw new Error("THREE.EXRLoader: Something wrong with hufUnpackEncTable");for(;Z--;)L[T++]=0;T--}}re(L)}function k(g){return g&63}function O(g){return g>>6}function J(g,h,v,T){for(;h<=v;h++){let R=O(g[h]),L=k(g[h]);if(R>>L)throw new Error("THREE.EXRLoader: Invalid table entry");if(L>14){let I=T[R>>L-14];if(I.len)throw new Error("THREE.EXRLoader: Invalid table entry");if(I.lit++,I.p){let X=I.p;I.p=new Array(I.lit);for(let z=0;z<I.lit-1;++z)I.p[z]=X[z]}else I.p=new Array(1);I.p[I.lit-1]=h}else if(L){let I=0;for(let X=1<<14-L;X>0;X--){let z=T[(R<<14-L)+I];if(z.len||z.p)throw new Error("THREE.EXRLoader: Invalid table entry");z.len=L,z.lit=h,I++}}}return!0}let ee={c:0,lc:0};function ze(g,h,v,T){g=g<<8|Ae(v,T),h+=8,ee.c=g,ee.lc=h}let Ce={c:0,lc:0};function ht(g,h,v,T,R,L,I,X,z){if(g==h){T<8&&(ze(v,T,R,L),v=ee.c,T=ee.lc),T-=8;let q=v>>T;if(q=new Uint8Array([q])[0],X.value+q>z)return!1;let Z=I[X.value-1];for(;q-- >0;)I[X.value++]=Z}else if(X.value<z)I[X.value++]=g;else return!1;Ce.c=v,Ce.lc=T}function Qe(g){return g&65535}function lt(g){let h=Qe(g);return h>32767?h-65536:h}let Q={a:0,b:0};function de(g,h){let v=lt(g),R=lt(h),L=v+(R&1)+(R>>1),I=L,X=L-R;Q.a=I,Q.b=X}function Le(g,h){let v=Qe(g),T=Qe(h),R=v-(T>>1)&65535,L=T+R-32768&65535;Q.a=L,Q.b=R}function $e(g,h,v,T,R,L,I){let X=I<16384,z=v>R?R:v,q=1,Z,ce;for(;q<=z;)q<<=1;for(q>>=1,Z=q,q>>=1;q>=1;){ce=0;let ie=ce+L*(R-Z),se=L*q,xe=L*Z,ge=T*q,_e=T*Z,we,Ze,pe,Ke;for(;ce<=ie;ce+=xe){let ye=ce,Te=ce+T*(v-Z);for(;ye<=Te;ye+=_e){let Oe=ye+ge,dt=ye+se,it=dt+ge;X?(de(g[ye+h],g[dt+h]),we=Q.a,pe=Q.b,de(g[Oe+h],g[it+h]),Ze=Q.a,Ke=Q.b,de(we,Ze),g[ye+h]=Q.a,g[Oe+h]=Q.b,de(pe,Ke),g[dt+h]=Q.a,g[it+h]=Q.b):(Le(g[ye+h],g[dt+h]),we=Q.a,pe=Q.b,Le(g[Oe+h],g[it+h]),Ze=Q.a,Ke=Q.b,Le(we,Ze),g[ye+h]=Q.a,g[Oe+h]=Q.b,Le(pe,Ke),g[dt+h]=Q.a,g[it+h]=Q.b)}if(v&q){let Oe=ye+se;X?de(g[ye+h],g[Oe+h]):Le(g[ye+h],g[Oe+h]),we=Q.a,g[Oe+h]=Q.b,g[ye+h]=we}}if(R&q){let ye=ce,Te=ce+T*(v-Z);for(;ye<=Te;ye+=_e){let Oe=ye+ge;X?de(g[ye+h],g[Oe+h]):Le(g[ye+h],g[Oe+h]),we=Q.a,g[Oe+h]=Q.b,g[ye+h]=we}}Z=q,q>>=1}return ce}function Fe(g,h,v,T,R,L,I,X,z){let q=0,Z=0,ce=I,ie=Math.trunc(T.value+(R+7)/8);for(;T.value<ie;)for(ze(q,Z,v,T),q=ee.c,Z=ee.lc;Z>=14;){let xe=q>>Z-14&16383,ge=h[xe];if(ge.len)Z-=ge.len,ht(ge.lit,L,q,Z,v,T,X,z,ce),q=Ce.c,Z=Ce.lc;else{if(!ge.p)throw new Error("THREE.EXRLoader: hufDecode issues");let _e;for(_e=0;_e<ge.lit;_e++){let we=k(g[ge.p[_e]]);for(;Z<we&&T.value<ie;)ze(q,Z,v,T),q=ee.c,Z=ee.lc;if(Z>=we&&O(g[ge.p[_e]])==(q>>Z-we&(1<<we)-1)){Z-=we,ht(ge.p[_e],L,q,Z,v,T,X,z,ce),q=Ce.c,Z=Ce.lc;break}}if(_e==ge.lit)throw new Error("THREE.EXRLoader: hufDecode issues")}}let se=8-R&7;for(q>>=se,Z-=se;Z>0;){let xe=h[q<<14-Z&16383];if(xe.len)Z-=xe.len,ht(xe.lit,L,q,Z,v,T,X,z,ce),q=Ce.c,Z=Ce.lc;else throw new Error("THREE.EXRLoader: hufDecode issues")}return!0}function tt(g,h,v,T,R,L){let I={value:0},X=v.value,z=be(h,v),q=be(h,v);v.value+=4;let Z=be(h,v);if(v.value+=4,z<0||z>=65537||q<0||q>=65537)throw new Error("THREE.EXRLoader: Something wrong with HUF_ENCSIZE");let ce=new Array(65537),ie=new Array(16384);K(ie);let se=T-(v.value-X);if(oe(g,v,se,z,q,ce),Z>8*(T-(v.value-X)))throw new Error("THREE.EXRLoader: Something wrong with hufUncompress");J(ce,z,q,ie),Fe(ce,ie,g,v,Z,q,L,R,I)}function Nt(g,h,v){for(let T=0;T<v;++T)h[T]=g[h[T]]}function nt(g){for(let h=1;h<g.length;h++){let v=g[h-1]+g[h]-128;g[h]=v}}function ut(g,h){let v=0,T=Math.floor((g.length+1)/2),R=0,L=g.length-1;for(;!(R>L||(h[R++]=g[v++],R>L));)h[R++]=g[T++]}function St(g){let h=g.byteLength,v=new Array,T=0,R=new DataView(g);for(;h>0;){let L=R.getInt8(T++);if(L<0){let I=-L;h-=I+1;for(let X=0;X<I;X++)v.push(R.getUint8(T++))}else{let I=L;h-=2;let X=R.getUint8(T++);for(let z=0;z<I+1;z++)v.push(X)}}return v}function ct(g,h,v,T,R,L){let I=new DataView(L.buffer),X=v[g.idx[0]].width,z=v[g.idx[0]].height,q=3,Z=Math.floor(X/8),ce=Math.ceil(X/8),ie=Math.ceil(z/8),se=X-(ce-1)*8,xe=z-(ie-1)*8,ge={value:0},_e=new Array(q),we=new Array(q),Ze=new Array(q),pe=new Array(q),Ke=new Array(q);for(let Te=0;Te<q;++Te)Ke[Te]=h[g.idx[Te]],_e[Te]=Te<1?0:_e[Te-1]+ce*ie,we[Te]=new Float32Array(64),Ze[Te]=new Uint16Array(64),pe[Te]=new Uint16Array(ce*64);for(let Te=0;Te<ie;++Te){let Oe=8;Te==ie-1&&(Oe=xe);let dt=8;for(let Ne=0;Ne<ce;++Ne){Ne==ce-1&&(dt=se);for(let qe=0;qe<q;++qe)Ze[qe].fill(0),Ze[qe][0]=R[_e[qe]++],Bt(ge,T,Ze[qe]),sn(Ze[qe],we[qe]),Pt(we[qe]);q==3&&Ot(we);for(let qe=0;qe<q;++qe)W(we[qe],pe[qe],Ne*64)}let it=0;for(let Ne=0;Ne<q;++Ne){let qe=v[g.idx[Ne]].type;for(let Et=8*Te;Et<8*Te+Oe;++Et){it=Ke[Ne][Et];for(let st=0;st<Z;++st){let mt=st*64+(Et&7)*8;I.setUint16(it+0*qe,pe[Ne][mt+0],!0),I.setUint16(it+2*qe,pe[Ne][mt+1],!0),I.setUint16(it+4*qe,pe[Ne][mt+2],!0),I.setUint16(it+6*qe,pe[Ne][mt+3],!0),I.setUint16(it+8*qe,pe[Ne][mt+4],!0),I.setUint16(it+10*qe,pe[Ne][mt+5],!0),I.setUint16(it+12*qe,pe[Ne][mt+6],!0),I.setUint16(it+14*qe,pe[Ne][mt+7],!0),it+=16*qe}}if(Z!=ce)for(let Et=8*Te;Et<8*Te+Oe;++Et){let st=Ke[Ne][Et]+8*Z*2*qe,mt=Z*64+(Et&7)*8;for(let rn=0;rn<dt;++rn)I.setUint16(st+rn*2*qe,pe[Ne][mt+rn],!0)}}}let ye=new Uint16Array(X);I=new DataView(L.buffer);for(let Te=0;Te<q;++Te){v[g.idx[Te]].decoded=!0;let Oe=v[g.idx[Te]].type;if(v[Te].type==2)for(let dt=0;dt<z;++dt){let it=Ke[Te][dt];for(let Ne=0;Ne<X;++Ne)ye[Ne]=I.getUint16(it+Ne*2*Oe,!0);for(let Ne=0;Ne<X;++Ne)I.setFloat32(it+Ne*2*Oe,ne(ye[Ne]),!0)}}}function It(g,h,v,T,R,L){let I=new DataView(L.buffer),X=v[g],z=X.width,q=X.height,Z=Math.ceil(z/8),ce=Math.ceil(q/8),ie=Math.floor(z/8),se=z-(Z-1)*8,xe=q-(ce-1)*8,ge={value:0},_e=0,we=new Float32Array(64),Ze=new Uint16Array(64),pe=new Uint16Array(Z*64);for(let Ke=0;Ke<ce;++Ke){let ye=8;Ke==ce-1&&(ye=xe);for(let Te=0;Te<Z;++Te)Ze.fill(0),Ze[0]=R[_e++],Bt(ge,T,Ze),sn(Ze,we),Pt(we),W(we,pe,Te*64);for(let Te=8*Ke;Te<8*Ke+ye;++Te){let Oe=h[g][Te];for(let dt=0;dt<ie;++dt){let it=dt*64+(Te&7)*8;for(let Ne=0;Ne<8;++Ne)I.setUint16(Oe+Ne*2*X.type,pe[it+Ne],!0);Oe+=16*X.type}if(Z!=ie){let dt=ie*64+(Te&7)*8;for(let it=0;it<se;++it)I.setUint16(Oe+it*2*X.type,pe[dt+it],!0)}}}X.decoded=!0}function Bt(g,h,v){let T,R=1;for(;R<64;)T=h[g.value],T==65280?R=64:T>>8==255?R+=T&255:(v[R]=T,R++),g.value++}function sn(g,h){h[0]=ne(g[0]),h[1]=ne(g[1]),h[2]=ne(g[5]),h[3]=ne(g[6]),h[4]=ne(g[14]),h[5]=ne(g[15]),h[6]=ne(g[27]),h[7]=ne(g[28]),h[8]=ne(g[2]),h[9]=ne(g[4]),h[10]=ne(g[7]),h[11]=ne(g[13]),h[12]=ne(g[16]),h[13]=ne(g[26]),h[14]=ne(g[29]),h[15]=ne(g[42]),h[16]=ne(g[3]),h[17]=ne(g[8]),h[18]=ne(g[12]),h[19]=ne(g[17]),h[20]=ne(g[25]),h[21]=ne(g[30]),h[22]=ne(g[41]),h[23]=ne(g[43]),h[24]=ne(g[9]),h[25]=ne(g[11]),h[26]=ne(g[18]),h[27]=ne(g[24]),h[28]=ne(g[31]),h[29]=ne(g[40]),h[30]=ne(g[44]),h[31]=ne(g[53]),h[32]=ne(g[10]),h[33]=ne(g[19]),h[34]=ne(g[23]),h[35]=ne(g[32]),h[36]=ne(g[39]),h[37]=ne(g[45]),h[38]=ne(g[52]),h[39]=ne(g[54]),h[40]=ne(g[20]),h[41]=ne(g[22]),h[42]=ne(g[33]),h[43]=ne(g[38]),h[44]=ne(g[46]),h[45]=ne(g[51]),h[46]=ne(g[55]),h[47]=ne(g[60]),h[48]=ne(g[21]),h[49]=ne(g[34]),h[50]=ne(g[37]),h[51]=ne(g[47]),h[52]=ne(g[50]),h[53]=ne(g[56]),h[54]=ne(g[59]),h[55]=ne(g[61]),h[56]=ne(g[35]),h[57]=ne(g[36]),h[58]=ne(g[48]),h[59]=ne(g[49]),h[60]=ne(g[57]),h[61]=ne(g[58]),h[62]=ne(g[62]),h[63]=ne(g[63])}function Pt(g){let h=.5*Math.cos(.7853975),v=.5*Math.cos(3.14159/16),T=.5*Math.cos(3.14159/8),R=.5*Math.cos(3*3.14159/16),L=.5*Math.cos(5*3.14159/16),I=.5*Math.cos(3*3.14159/8),X=.5*Math.cos(7*3.14159/16),z=new Array(4),q=new Array(4),Z=new Array(4),ce=new Array(4);for(let ie=0;ie<8;++ie){let se=ie*8;z[0]=T*g[se+2],z[1]=I*g[se+2],z[2]=T*g[se+6],z[3]=I*g[se+6],q[0]=v*g[se+1]+R*g[se+3]+L*g[se+5]+X*g[se+7],q[1]=R*g[se+1]-X*g[se+3]-v*g[se+5]-L*g[se+7],q[2]=L*g[se+1]-v*g[se+3]+X*g[se+5]+R*g[se+7],q[3]=X*g[se+1]-L*g[se+3]+R*g[se+5]-v*g[se+7],Z[0]=h*(g[se+0]+g[se+4]),Z[3]=h*(g[se+0]-g[se+4]),Z[1]=z[0]+z[3],Z[2]=z[1]-z[2],ce[0]=Z[0]+Z[1],ce[1]=Z[3]+Z[2],ce[2]=Z[3]-Z[2],ce[3]=Z[0]-Z[1],g[se+0]=ce[0]+q[0],g[se+1]=ce[1]+q[1],g[se+2]=ce[2]+q[2],g[se+3]=ce[3]+q[3],g[se+4]=ce[3]-q[3],g[se+5]=ce[2]-q[2],g[se+6]=ce[1]-q[1],g[se+7]=ce[0]-q[0]}for(let ie=0;ie<8;++ie)z[0]=T*g[16+ie],z[1]=I*g[16+ie],z[2]=T*g[48+ie],z[3]=I*g[48+ie],q[0]=v*g[8+ie]+R*g[24+ie]+L*g[40+ie]+X*g[56+ie],q[1]=R*g[8+ie]-X*g[24+ie]-v*g[40+ie]-L*g[56+ie],q[2]=L*g[8+ie]-v*g[24+ie]+X*g[40+ie]+R*g[56+ie],q[3]=X*g[8+ie]-L*g[24+ie]+R*g[40+ie]-v*g[56+ie],Z[0]=h*(g[ie]+g[32+ie]),Z[3]=h*(g[ie]-g[32+ie]),Z[1]=z[0]+z[3],Z[2]=z[1]-z[2],ce[0]=Z[0]+Z[1],ce[1]=Z[3]+Z[2],ce[2]=Z[3]-Z[2],ce[3]=Z[0]-Z[1],g[0+ie]=ce[0]+q[0],g[8+ie]=ce[1]+q[1],g[16+ie]=ce[2]+q[2],g[24+ie]=ce[3]+q[3],g[32+ie]=ce[3]-q[3],g[40+ie]=ce[2]-q[2],g[48+ie]=ce[1]-q[1],g[56+ie]=ce[0]-q[0]}function Ot(g){for(let h=0;h<64;++h){let v=g[0][h],T=g[1][h],R=g[2][h];g[0][h]=v+1.5747*R,g[1][h]=v-.1873*T-.4682*R,g[2][h]=v+1.8556*T}}function W(g,h,v){for(let T=0;T<64;++T)h[v+T]=ni.toHalfFloat(Kt(g[T]))}function Kt(g){return g<=1?Math.sign(g)*Math.pow(Math.abs(g),2.2):Math.sign(g)*Math.pow(P,Math.abs(g)-1)}function gt(g){return new DataView(g.array.buffer,g.offset.value,g.size)}function N(g){let h=g.viewer.buffer.slice(g.offset.value,g.offset.value+g.size),v=new Uint8Array(St(h)),T=new Uint8Array(v.length);return nt(v),ut(v,T),new DataView(T.buffer)}function b(g){let h=g.array.slice(g.offset.value,g.offset.value+g.size),v=zr(h),T=new Uint8Array(v.length);return nt(v),ut(v,T),new DataView(T.buffer)}function Y(g){let h=g.viewer,v={value:g.offset.value},T=new Uint16Array(g.columns*g.lines*(g.inputChannels.length*g.type)),R=new Uint8Array(8192),L=0,I=new Array(g.inputChannels.length);for(let xe=0,ge=g.inputChannels.length;xe<ge;xe++)I[xe]={},I[xe].start=L,I[xe].end=I[xe].start,I[xe].nx=g.columns,I[xe].ny=g.lines,I[xe].size=g.type,L+=I[xe].nx*I[xe].ny*I[xe].size;let X=ue(h,v),z=ue(h,v);if(z>=8192)throw new Error("THREE.EXRLoader: Something is wrong with PIZ_COMPRESSION BITMAP_SIZE");if(X<=z)for(let xe=0;xe<z-X+1;xe++)R[xe+X]=Ge(h,v);let q=new Uint16Array(65536),Z=B(R,q),ce=be(h,v);tt(g.array,h,v,ce,T,L);for(let xe=0;xe<g.inputChannels.length;++xe){let ge=I[xe];for(let _e=0;_e<I[xe].size;++_e)$e(T,ge.start+_e,ge.nx,ge.size,ge.ny,ge.nx*ge.size,Z)}Nt(q,T,L);let ie=0,se=new Uint8Array(T.buffer.byteLength);for(let xe=0;xe<g.lines;xe++)for(let ge=0;ge<g.inputChannels.length;ge++){let _e=I[ge],we=_e.nx*_e.size,Ze=new Uint8Array(T.buffer,_e.end*2,we*2);se.set(Ze,ie),ie+=we*2,_e.end+=we}return new DataView(se.buffer)}function te(g){let h=g.array.slice(g.offset.value,g.offset.value+g.size),v=zr(h),T=g.inputChannels.length*g.lines*g.columns*g.totalBytes,R=new ArrayBuffer(T),L=new DataView(R),I=0,X=0,z=new Array(4);for(let q=0;q<g.lines;q++)for(let Z=0;Z<g.inputChannels.length;Z++){let ce=0;switch(g.inputChannels[Z].pixelType){case 1:z[0]=I,z[1]=z[0]+g.columns,I=z[1]+g.columns;for(let se=0;se<g.columns;++se){let xe=v[z[0]++]<<8|v[z[1]++];ce+=xe,L.setUint16(X,ce,!0),X+=2}break;case 2:z[0]=I,z[1]=z[0]+g.columns,z[2]=z[1]+g.columns,I=z[2]+g.columns;for(let se=0;se<g.columns;++se){let xe=v[z[0]++]<<24|v[z[1]++]<<16|v[z[2]++]<<8;ce+=xe,L.setUint32(X,ce,!0),X+=4}break}}return L}function le(g){let h=g.array,v=g.offset.value,T=g.columns,R=g.lines,L=g.inputChannels,I=g.totalBytes,X=$t.compression==="B44A_COMPRESSION",z=new Uint8Array(R*T*I),q=new Uint16Array(16),Z=0;for(let ce=0;ce<L.length;ce++){let ie=L[ce],se=ie.pixelType*2,xe=Math.ceil(T/ie.xSampling),ge=Math.ceil(R/ie.ySampling),_e=ie.xSampling===1&&ie.ySampling===1;if(ie.pixelType!==1){for(let pe=0;pe<ge;pe++)if(_e){let Ke=pe*T*I+Z*T;for(let ye=0;ye<xe*se;ye++)z[Ke+ye]=h[v++]}else v+=xe*se;Z+=se;continue}let we=Math.ceil(xe/4),Ze=Math.ceil(ge/4);for(let pe=0;pe<Ze;pe++)for(let Ke=0;Ke<we;Ke++){if(X&&h[v+2]>=52){let ye=h[v]<<8|h[v+1],Te=ye&32768?ye&32767:~ye&65535;q.fill(Te),v+=3}else{let ye=h[v]<<8|h[v+1],Te=h[v+2]>>2,Oe=32<<Te,dt=ye+((h[v+2]<<4|h[v+3]>>4)&63)*(1<<Te)-Oe&65535,it=dt+((h[v+3]<<2|h[v+4]>>6)&63)*(1<<Te)-Oe&65535,Ne=it+(h[v+4]&63)*(1<<Te)-Oe&65535,qe=ye+(h[v+5]>>2&63)*(1<<Te)-Oe&65535,Et=dt+((h[v+5]<<4|h[v+6]>>4)&63)*(1<<Te)-Oe&65535,st=it+((h[v+6]<<2|h[v+7]>>6)&63)*(1<<Te)-Oe&65535,mt=Ne+(h[v+7]&63)*(1<<Te)-Oe&65535,rn=qe+(h[v+8]>>2&63)*(1<<Te)-Oe&65535,Si=Et+((h[v+8]<<4|h[v+9]>>4)&63)*(1<<Te)-Oe&65535,Jr=st+((h[v+9]<<2|h[v+10]>>6)&63)*(1<<Te)-Oe&65535,ci=mt+(h[v+10]&63)*(1<<Te)-Oe&65535,fs=rn+(h[v+11]>>2&63)*(1<<Te)-Oe&65535,Ca=Si+((h[v+11]<<4|h[v+12]>>4)&63)*(1<<Te)-Oe&65535,Ra=Jr+((h[v+12]<<2|h[v+13]>>6)&63)*(1<<Te)-Oe&65535,Ia=ci+(h[v+13]&63)*(1<<Te)-Oe&65535,Kr=[ye,qe,rn,fs,dt,Et,Si,Ca,it,st,Jr,Ra,Ne,mt,ci,Ia];for(let Gs=0;Gs<16;Gs++)q[Gs]=Kr[Gs]&32768?Kr[Gs]&32767:~Kr[Gs]&65535;v+=14}if(ie.pLinear){if(U===null){U=new Uint16Array(65536);for(let ye=0;ye<65536;ye++)if((ye&31744)===31744||ye>32768)U[ye]=0;else{let Te=ne(ye);U[ye]=Te<=0?0:ni.toHalfFloat(8*Math.log(Te))}}for(let ye=0;ye<16;ye++)q[ye]=U[q[ye]]}for(let ye=0;ye<4;ye++){let Te=pe*4+ye;if(!(Te>=ge))for(let Oe=0;Oe<4;Oe++){let dt=Ke*4+Oe;if(dt>=xe)continue;let it=q[ye*4+Oe];for(let Ne=0;Ne<ie.ySampling;Ne++){let qe=Te*ie.ySampling+Ne;if(!(qe>=R))for(let Et=0;Et<ie.xSampling;Et++){let st=dt*ie.xSampling+Et;if(st>=T)continue;let mt=qe*T*I+Z*T+st*2;z[mt]=it&255,z[mt+1]=it>>8&255}}}}}Z+=2}return new DataView(z.buffer)}function Se(g){let h=g.viewer,v={value:g.offset.value},T=new Uint8Array(g.columns*g.lines*(g.inputChannels.length*g.type*2)),R={version:Be(h,v),unknownUncompressedSize:Be(h,v),unknownCompressedSize:Be(h,v),acCompressedSize:Be(h,v),dcCompressedSize:Be(h,v),rleCompressedSize:Be(h,v),rleUncompressedSize:Be(h,v),rleRawSize:Be(h,v),totalAcUncompressedCount:Be(h,v),totalDcUncompressedCount:Be(h,v),acCompression:Be(h,v)};if(R.version<2)throw new Error("THREE.EXRLoader: "+$t.compression+" version "+R.version+" is unsupported");let L=new Array,I=ue(h,v)-2;for(;I>0;){let ge=Ee(h.buffer,v),_e=Ge(h,v),we=_e>>2&3,Ze=(_e>>4)-1,pe=new Int8Array([Ze])[0],Ke=Ge(h,v);L.push({name:ge,index:pe,type:Ke,compression:we}),I-=ge.length+3}let X=$t.channels,z=new Array(g.inputChannels.length);for(let ge=0;ge<g.inputChannels.length;++ge){let _e=z[ge]={},we=X[ge];_e.name=we.name,_e.compression=0,_e.decoded=!1,_e.type=we.pixelType,_e.pLinear=we.pLinear,_e.width=g.columns,_e.height=g.lines}let q={idx:new Array(3)};for(let ge=0;ge<g.inputChannels.length;++ge){let _e=z[ge],we=_e.name.lastIndexOf("."),Ze=we>=0?_e.name.substring(we+1):_e.name;for(let pe=0;pe<L.length;++pe){let Ke=L[pe];Ze===Ke.name&&_e.type===Ke.type&&(_e.compression=Ke.compression,Ke.index>=0&&(q.idx[Ke.index]=ge),_e.offset=ge)}}let Z,ce,ie;if(R.acCompressedSize>0)switch(R.acCompression){case 0:Z=new Uint16Array(R.totalAcUncompressedCount),tt(g.array,h,v,R.acCompressedSize,Z,R.totalAcUncompressedCount);break;case 1:let ge=g.array.slice(v.value,v.value+R.totalAcUncompressedCount),_e=zr(ge);Z=new Uint16Array(_e.buffer),v.value+=R.totalAcUncompressedCount;break}if(R.dcCompressedSize>0){let ge={array:g.array,offset:v,size:R.dcCompressedSize};ce=new Uint16Array(b(ge).buffer),v.value+=R.dcCompressedSize}if(R.rleRawSize>0){let ge=g.array.slice(v.value,v.value+R.rleCompressedSize),_e=zr(ge);ie=St(_e.buffer),v.value+=R.rleCompressedSize}let se=0,xe=new Array(z.length);for(let ge=0;ge<xe.length;++ge)xe[ge]=new Array;for(let ge=0;ge<g.lines;++ge)for(let _e=0;_e<z.length;++_e)xe[_e].push(se),se+=z[_e].width*g.type*2;q.idx[0]!==void 0&&z[q.idx[0]]&&ct(q,xe,z,Z,ce,T);for(let ge=0;ge<z.length;++ge){let _e=z[ge];if(!_e.decoded)switch(_e.compression){case 2:let we=0,Ze=0;for(let pe=0;pe<g.lines;++pe){let Ke=xe[ge][we];for(let ye=0;ye<_e.width;++ye){for(let Te=0;Te<2*_e.type;++Te)T[Ke++]=ie[Ze+Te*_e.width*_e.height];Ze++}we++}break;case 1:It(ge,xe,z,Z,ce,T);break;default:throw new Error("THREE.EXRLoader: unsupported channel compression")}}return new DataView(T.buffer)}function Ee(g,h){let v=new Uint8Array(g),T=0;for(;v[h.value+T]!=0;)T+=1;let R=new TextDecoder().decode(v.slice(h.value,h.value+T));return h.value=h.value+T+1,R}function he(g,h,v){let T=new TextDecoder().decode(new Uint8Array(g).slice(h.value,h.value+v));return h.value=h.value+v,T}function fe(g,h){let v=Ue(g,h),T=be(g,h);return[v,T]}function Re(g,h){let v=be(g,h),T=be(g,h);return[v,T]}function Ue(g,h){let v=g.getInt32(h.value,!0);return h.value=h.value+4,v}function be(g,h){let v=g.getUint32(h.value,!0);return h.value=h.value+4,v}function Ae(g,h){let v=g[h.value];return h.value=h.value+1,v}function Ge(g,h){let v=g.getUint8(h.value);return h.value=h.value+1,v}let Be=function(g,h){let v=Number(g.getBigInt64(h.value,!0));return h.value+=8,v};function Xe(g,h){let v=g.getFloat32(h.value,!0);return h.value+=4,v}function V(g,h){return ni.toHalfFloat(Xe(g,h))}function ne(g){let h=(g&31744)>>10,v=g&1023;return(g>>15?-1:1)*(h?h===31?v?NaN:1/0:Math.pow(2,h-15)*(1+v/1024):6103515625e-14*(v/1024))}function ue(g,h){let v=g.getUint16(h.value,!0);return h.value+=2,v}function Ie(g,h){return ne(ue(g,h))}function De(g,h,v,T){let R=v.value,L=[];for(;v.value<R+T-1;){let I=Ee(h,v),X=Ue(g,v),z=Ge(g,v);v.value+=3;let q=Ue(g,v),Z=Ue(g,v);L.push({name:I,pixelType:X,pLinear:z,xSampling:q,ySampling:Z})}return v.value+=1,L}function me(g,h){let v=Xe(g,h),T=Xe(g,h),R=Xe(g,h),L=Xe(g,h),I=Xe(g,h),X=Xe(g,h),z=Xe(g,h),q=Xe(g,h);return{redX:v,redY:T,greenX:R,greenY:L,blueX:I,blueY:X,whiteX:z,whiteY:q}}function Ye(g,h){let v=["NO_COMPRESSION","RLE_COMPRESSION","ZIPS_COMPRESSION","ZIP_COMPRESSION","PIZ_COMPRESSION","PXR24_COMPRESSION","B44_COMPRESSION","B44A_COMPRESSION","DWAA_COMPRESSION","DWAB_COMPRESSION"],T=Ge(g,h);return v[T]}function We(g,h){let v=Ue(g,h),T=Ue(g,h),R=Ue(g,h),L=Ue(g,h);return{xMin:v,yMin:T,xMax:R,yMax:L}}function Ct(g,h){let v=["INCREASING_Y","DECREASING_Y","RANDOM_Y"],T=Ge(g,h);return v[T]}function _t(g,h){let v=["ENVMAP_LATLONG","ENVMAP_CUBE"],T=Ge(g,h);return v[T]}function Fn(g,h){let v=["ONE_LEVEL","MIPMAP_LEVELS","RIPMAP_LEVELS"],T=["ROUND_DOWN","ROUND_UP"],R=be(g,h),L=be(g,h),I=Ge(g,h);return{xSize:R,ySize:L,levelMode:v[I&15],roundingMode:T[I>>4]}}function Gn(g,h){let v=Xe(g,h),T=Xe(g,h);return[v,T]}function Jc(g,h){let v=Xe(g,h),T=Xe(g,h),R=Xe(g,h);return[v,T,R]}function Kc(g,h,v,T,R){if(T==="string"||T==="stringvector"||T==="iccProfile")return he(h,v,R);if(T==="chlist")return De(g,h,v,R);if(T==="chromaticities")return me(g,v);if(T==="compression")return Ye(g,v);if(T==="box2i")return We(g,v);if(T==="envmap")return _t(g,v);if(T==="tiledesc")return Fn(g,v);if(T==="lineOrder")return Ct(g,v);if(T==="float")return Xe(g,v);if(T==="v2f")return Gn(g,v);if(T==="v3f")return Jc(g,v);if(T==="int")return Ue(g,v);if(T==="rational")return fe(g,v);if(T==="timecode")return Re(g,v);if(T==="preview"||T==="deepImageState"||T==="idmanifest")return v.value+=R,"skipped";v.value+=R}function ya(g,h){let v=Math.log2(g);return h=="ROUND_DOWN"?Math.floor(v):Math.ceil(v)}function Zr(g,h,v){let T=0;switch(g.levelMode){case"ONE_LEVEL":T=1;break;case"MIPMAP_LEVELS":T=ya(Math.max(h,v),g.roundingMode)+1;break;case"RIPMAP_LEVELS":throw new Error("THREE.EXRLoader: RIPMAP_LEVELS tiles currently unsupported.")}return T}function ba(g,h,v,T){let R=new Array(g);for(let L=0;L<g;L++){let I=1<<L,X=h/I|0;T=="ROUND_UP"&&X*I<h&&(X+=1);let z=Math.max(X,1);R[L]=(z+v-1)/v|0}return R}function Sa(){let g=this,h=g.offset,v={value:0};for(let T=0;T<g.tileCount;T++){let R=Ue(g.viewer,h),L=Ue(g.viewer,h);h.value+=8,g.size=be(g.viewer,h);let I=R*g.blockWidth,X=L*g.blockHeight;g.columns=I+g.blockWidth>g.width?g.width-I:g.blockWidth,g.lines=X+g.blockHeight>g.height?g.height-X:g.blockHeight;let z=g.columns*g.totalBytes,Z=g.size<g.lines*z?g.uncompress(g):gt(g);h.value+=g.size;for(let ce=0;ce<g.lines;ce++){let ie=ce*g.columns*g.totalBytes;for(let se=0;se<g.inputChannels.length;se++){let xe=$t.channels[se].name,ge=g.channelByteOffsets[xe]*g.columns,_e=g.decodeChannels[xe];if(_e===void 0)continue;v.value=ie+ge;let we=(g.height-(1+X+ce))*g.outLineWidth;for(let Ze=0;Ze<g.columns;Ze++){let pe=we+(Ze+I)*g.outputChannels+_e;g.byteArray[pe]=g.getter(Z,v)}}}}}function Ma(){let g=this,h=g.offset,v={value:0};for(let T=0;T<g.height/g.blockHeight;T++){let R=Ue(g.viewer,h)-$t.dataWindow.yMin;g.size=be(g.viewer,h),g.lines=R+g.blockHeight>g.height?g.height-R:g.blockHeight;let L=g.columns*g.totalBytes,X=g.size<g.lines*L?g.uncompress(g):gt(g);h.value+=g.size;for(let z=0;z<g.lines;z++){let q=R+z,Z=z*L,ce=(g.height-1-q)*g.outLineWidth;for(let ie=0;ie<g.inputChannels.length;ie++){let se=$t.channels[ie].name,xe=g.channelByteOffsets[se]*g.columns,ge=g.decodeChannels[se];if(ge!==void 0){v.value=Z+xe;for(let _e=0;_e<g.columns;_e++){let we=ce+_e*g.outputChannels+ge;g.byteArray[we]=g.getter(X,v)}}}}}}function yi(){let g=this,h=g.chunkOffsets,v={value:0};for(let T=0;T<h.length;T++){let R={value:h[T]};R.value+=4;let L=Ue(g.viewer,R)-$t.dataWindow.yMin;g.size=be(g.viewer,R),g.lines=L+g.blockHeight>g.height?g.height-L:g.blockHeight;let I=g.columns*g.totalBytes,X=g.size<g.lines*I,z=g.offset;g.offset=R;let q=X?g.uncompress(g):gt(g);g.offset=z;for(let Z=0;Z<g.lines;Z++){let ce=L+Z,ie=Z*I,se=(g.height-1-ce)*g.outLineWidth;for(let xe=0;xe<g.inputChannels.length;xe++){let ge=$t.channels[xe].name,_e=g.channelByteOffsets[ge]*g.columns,we=g.decodeChannels[ge];if(we!==void 0){v.value=ie+_e;for(let Ze=0;Ze<g.columns;Ze++){let pe=se+Ze*g.outputChannels+we;g.byteArray[pe]=g.getter(q,v)}}}}}}function zs(g,h,v,T){if(v===0)return null;let R=g.slice(h,h+v);switch(T){case"NO_COMPRESSION":return new DataView(R.buffer,R.byteOffset,R.byteLength);case"RLE_COMPRESSION":{let L=new Uint8Array(St(R.buffer.slice(R.byteOffset,R.byteOffset+R.byteLength))),I=new Uint8Array(L.length);return nt(L),ut(L,I),new DataView(I.buffer)}case"ZIPS_COMPRESSION":{let L=zr(R),I=new Uint8Array(L.length);return nt(L),ut(L,I),new DataView(I.buffer)}default:throw new Error("THREE.EXRLoader: "+T+" is unsupported for deep data")}}function wa(){let g=this,h=g.chunkOffsets,v=g.width,T=g.height,R=g.deepChannels,L=$t.compression,I=g.multiPart,X=g.decodeChannels,z=g.outputChannels,q=g.byteArray instanceof Uint16Array,Z=-1;for(let ce=0;ce<R.length;ce++)if(R[ce].name==="A"){Z=ce;break}for(let ce=0;ce<h.length;ce++){let ie={value:h[ce]};I&&(ie.value+=4);let se=Ue(g.viewer,ie)-$t.dataWindow.yMin,xe=Be(g.viewer,ie),ge=Be(g.viewer,ie);Be(g.viewer,ie);let _e=zs(g.array,ie.value,xe,L);if(ie.value+=xe,_e===null)continue;let we=new Uint32Array(v);for(let Oe=0;Oe<v;Oe++)we[Oe]=_e.getUint32(Oe*4,!0);let Ze=we[v-1];if(Ze===0){ie.value+=ge;continue}let pe=zs(g.array,ie.value,ge,L),Ke=[],ye=0;for(let Oe=0;Oe<R.length;Oe++)Ke.push(ye),ye+=Ze*R[Oe].bytesPerSample;let Te=(T-1-se)*g.outLineWidth;for(let Oe=0;Oe<v;Oe++){let dt=Oe===0?0:we[Oe-1],Ne=we[Oe]-dt;if(Ne===0)continue;let qe=new Float32Array(z),Et=0;for(let mt=0;mt<Ne;mt++){let rn=dt+mt,Si=1-Et;if(Si<=0)break;let Jr=1;if(Z>=0){let ci=R[Z].bytesPerSample,fs=Ke[Z]+rn*ci;Jr=ci===2?ne(pe.getUint16(fs,!0)):pe.getFloat32(fs,!0)}for(let ci=0;ci<R.length;ci++){let fs=R[ci],Ca=X[fs.name];if(Ca===void 0)continue;let Ra=fs.bytesPerSample,Ia=Ke[ci]+rn*Ra,Kr=Ra===2?ne(pe.getUint16(Ia,!0)):pe.getFloat32(Ia,!0);qe[Ca]+=Kr*Si}Et+=Jr*Si}X.A!==void 0&&(qe[X.A]=Et);let st=Te+Oe*z;for(let mt=0;mt<z;mt++)g.byteArray[st+mt]=q?ni.toHalfFloat(qe[mt]):qe[mt]}}}function jr(g,h,v){let T={},R=!1;for(;;){let L=Ee(h,v);if(L==="")break;R=!0;let I=Ee(h,v),X=be(g,v),z=Kc(g,h,v,I,X);z===void 0?console.warn(`THREE.EXRLoader: Skipped unknown header attribute type '${I}'.`):T[L]=z}return R?T:null}function Vs(g,h,v){if(g.getUint32(0,!0)!=20000630)throw new Error("THREE.EXRLoader: Provided file doesn't appear to be in OpenEXR format.");let T=g.getUint8(4),R=g.getUint8(5),L={singleTile:!!(R&2),longName:!!(R&4),deepFormat:!!(R&8),multiPart:!!(R&16)};v.value=8;let I=[];if(L.multiPart){for(;;){let X=jr(g,h,v);if(X===null)break;X.version=T,X.spec=L,I.push(X)}if(I.length===0)throw new Error("THREE.EXRLoader: No valid part headers found.")}else{let X=jr(g,h,v);X.version=T,X.spec=L,I.push(X)}return I}function Ea(g,h,v,T,R,L){let I={size:0,viewer:h,array:v,offset:T,width:g.dataWindow.xMax-g.dataWindow.xMin+1,height:g.dataWindow.yMax-g.dataWindow.yMin+1,inputChannels:g.channels,channelByteOffsets:{},shouldExpand:!1,yCbCr:!1,totalBytes:null,columns:null,lines:null,type:null,uncompress:null,getter:null,format:null,colorSpace:kn};switch(g.compression){case"NO_COMPRESSION":I.blockHeight=1,I.uncompress=gt;break;case"RLE_COMPRESSION":I.blockHeight=1,I.uncompress=N;break;case"ZIPS_COMPRESSION":I.blockHeight=1,I.uncompress=b;break;case"ZIP_COMPRESSION":I.blockHeight=16,I.uncompress=b;break;case"PIZ_COMPRESSION":I.blockHeight=32,I.uncompress=Y;break;case"PXR24_COMPRESSION":I.blockHeight=16,I.uncompress=te;break;case"B44_COMPRESSION":case"B44A_COMPRESSION":I.blockHeight=32,I.uncompress=le;break;case"DWAA_COMPRESSION":I.blockHeight=32,I.uncompress=Se;break;case"DWAB_COMPRESSION":I.blockHeight=256,I.uncompress=Se;break;default:throw new Error("THREE.EXRLoader: "+g.compression+" is unsupported")}let X={};for(let ie of g.channels)switch(ie.name){case"BY":case"RY":case"Y":case"R":case"G":case"B":case"A":X[ie.name]=!0,I.type=ie.pixelType}let z=!1,q=!1;if(X.Y&&X.RY&&X.BY)I.outputChannels=4,I.yCbCr=!0;else if(X.R&&X.G&&X.B)I.outputChannels=4;else if(X.Y)I.outputChannels=1;else throw new Error("THREE.EXRLoader: file contains unsupported data channels.");switch(I.outputChannels){case 4:L==Ht?(z=!X.A,I.format=Ht,I.colorSpace=kn,I.outputChannels=4,I.decodeChannels={R:0,G:1,B:2,A:3}):L==Dn?(I.format=Dn,I.colorSpace=kn,I.outputChannels=2,I.decodeChannels={R:0,G:1}):L==ki?(I.format=ki,I.colorSpace=kn,I.outputChannels=1,I.decodeChannels={R:0}):q=!0;break;case 1:L==Ht?(z=!0,I.format=Ht,I.colorSpace=kn,I.outputChannels=4,I.shouldExpand=!0,I.decodeChannels={Y:0}):L==Dn?(I.format=Dn,I.colorSpace=kn,I.outputChannels=2,I.shouldExpand=!0,I.decodeChannels={Y:0}):L==ki?(I.format=ki,I.colorSpace=kn,I.outputChannels=1,I.decodeChannels={Y:0}):q=!0;break;default:q=!0}if(q)throw new Error("THREE.EXRLoader: invalid output format for specified file.");if(I.yCbCr&&(I.format=Ht,I.outputChannels=4,I.decodeChannels={Y:0,RY:1,BY:2},z=!0),I.type==1)switch(R){case vn:I.getter=Ie;break;case hn:I.getter=ue;break}else if(I.type==2)switch(R){case vn:I.getter=Xe;break;case hn:I.getter=V}else throw new Error("THREE.EXRLoader: unsupported pixelType "+I.type+" for "+g.compression+".");I.columns=I.width;let Z=I.width*I.height*I.outputChannels;switch(R){case vn:I.byteArray=new Float32Array(Z),z&&I.byteArray.fill(1,0,Z);break;case hn:I.byteArray=new Uint16Array(Z),z&&I.byteArray.fill(15360,0,Z);break;default:console.error("THREE.EXRLoader: unsupported type: ",R);break}let ce=0;for(let ie of g.channels)I.decodeChannels[ie.name]!==void 0&&(I.channelByteOffsets[ie.name]=ce),ce+=ie.pixelType*2;if(I.totalBytes=ce,I.outLineWidth=I.width*I.outputChannels,g.spec.deepFormat){I.deepChannels=[];let ie=0;for(let se of g.channels){let xe=se.pixelType===0?4:se.pixelType*2;I.deepChannels.push({name:se.name,pixelType:se.pixelType,bytesPerSample:xe}),ie+=xe}I.deepBytesPerSample=ie,I.chunkOffsets=g._chunkOffsets,I.multiPart=g.spec.multiPart,I.decode=wa.bind(I)}else if(g.spec.singleTile){I.blockHeight=g.tiles.ySize,I.blockWidth=g.tiles.xSize;let ie=Zr(g.tiles,I.width,I.height),se=ba(ie,I.width,g.tiles.xSize,g.tiles.roundingMode),xe=ba(ie,I.height,g.tiles.ySize,g.tiles.roundingMode);I.tileCount=se[0]*xe[0];for(let ge=0;ge<ie;ge++)for(let _e=0;_e<xe[ge];_e++)for(let we=0;we<se[ge];we++)Be(h,T);I.decode=Sa.bind(I)}else if(g.spec.multiPart)I.blockWidth=I.width,I.chunkOffsets=g._chunkOffsets,I.decode=yi.bind(I);else{I.blockWidth=I.width;let ie=Math.ceil(I.height/I.blockHeight);for(let se=0;se<ie;se++)Be(h,T);I.decode=Ma.bind(I)}return I}let bi={value:0},ds=new DataView(e),Ta=new Uint8Array(e),Hs=Vs(ds,e,bi),Aa=Math.max(0,Math.min(this.part,Hs.length-1)),$t=Hs[Aa];if($t.spec.multiPart||$t.spec.deepFormat)for(let g=0;g<Hs.length;g++){let h=Hs[g].chunkCount;if(g===Aa){$t._chunkOffsets=[];for(let v=0;v<h;v++)$t._chunkOffsets.push(Be(ds,bi))}else for(let v=0;v<h;v++)Be(ds,bi)}let Rn=Ea($t,ds,Ta,bi,this.type,this.outputFormat);if(Rn.decode(),Rn.shouldExpand){let g=Rn.byteArray;if(this.outputFormat==Ht)for(let h=0;h<g.length;h+=4)g[h+2]=g[h+1]=g[h];else if(this.outputFormat==Dn)for(let h=0;h<g.length;h+=2)g[h+1]=g[h]}if(Rn.yCbCr){let g=Rn.byteArray,h=Rn.width*Rn.height;if(this.type===hn)for(let v=0;v<h;v++){let T=v*4,R=ne(g[T]),L=ne(g[T+1]),I=ne(g[T+2]),X=(1+L)*R,z=(1+I)*R,q=(R-X*.2126-z*.0722)/.7152;g[T]=ni.toHalfFloat(Math.max(0,X)),g[T+1]=ni.toHalfFloat(Math.max(0,q)),g[T+2]=ni.toHalfFloat(Math.max(0,z))}else for(let v=0;v<h;v++){let T=v*4,R=g[T],L=g[T+1],I=g[T+2],X=(1+L)*R,z=(1+I)*R;g[T]=Math.max(0,X),g[T+1]=Math.max(0,(R-X*.2126-z*.0722)/.7152),g[T+2]=Math.max(0,z)}}return{header:$t,width:Rn.width,height:Rn.height,data:Rn.byteArray,format:Rn.format,colorSpace:Rn.colorSpace,type:this.type,minFilter:Dt,magFilter:Dt,generateMipmaps:!1,flipY:!1}}setDataType(e){return this.type=e,this}setOutputFormat(e){return this.outputFormat=e,this}setPart(e){return this.part=e,this}};var wu=new WeakMap,ey=new Uo,Nc=class extends In{constructor(e){super(e),this.libraryPath="",this.libraryPending=null,this.libraryBinary=null,this.libraryConfig={},this.url="",this.workerLimit=4,this.workerPool=[],this.workerNextTaskID=1,this.workerSourceURL="",this.workerConfig={},this.subdivisionLevel=3,this.materials=[],this.warnings=[]}setLibraryPath(e){return this.libraryPath=e,this}setWorkerLimit(e){return this.workerLimit=e,this}setSubdivisionLevel(e){return this.subdivisionLevel=e,this}load(e,t,n,s){let r=new Fi(this.manager);r.setPath(this.path),r.setResponseType("arraybuffer"),r.setRequestHeader(this.requestHeader),this.url=e,r.load(e,o=>{if(wu.has(o))return wu.get(o).promise.then(t).catch(s);this.decodeObjects(o,e).then(a=>{a.userData.warnings=this.warnings,t(a)}).catch(a=>s(a))},n,s)}debug(){console.log("Task load: ",this.workerPool.map(e=>e._taskLoad))}decodeObjects(e,t){let n,s,r=e.byteLength,o=this._getWorker(r).then(a=>(n=a,s=this.workerNextTaskID++,new Promise((c,l)=>{n._callbacks[s]={resolve:c,reject:l},n.postMessage({type:"decode",id:s,buffer:e,subdivisionLevel:this.subdivisionLevel},[e])}))).then(a=>this._createGeometry(a.data)).catch(a=>{throw a});return o.catch(()=>!0).then(()=>{n&&s&&this._releaseTask(n,s)}),wu.set(e,{url:t,promise:o}),o}parse(e,t,n){this.parseAsync(e).then(t).catch(n)}parseAsync(e){return this.decodeObjects(e,"").then(t=>(t.userData.warnings=this.warnings,t))}_compareMaterials(e){let t={};t.name=e.name,t.color={},t.color.r=e.color.r,t.color.g=e.color.g,t.color.b=e.color.b,t.type=e.type,t.vertexColors=e.vertexColors;let n=JSON.stringify(t);for(let s=0;s<this.materials.length;s++){let r=this.materials[s],o={};if(o.name=r.name,o.color={},o.color.r=r.color.r,o.color.g=r.color.g,o.color.b=r.color.b,o.type=r.type,o.vertexColors=r.vertexColors,JSON.stringify(o)===n)return r}return this.materials.push(e),e}_createMaterial(e,t){if(e===void 0)return new Vn({color:new He(1,1,1),metalness:.8,name:In.DEFAULT_MATERIAL_NAME,side:wn});let n=new To({color:new He(e.diffuseColor.r/255,e.diffuseColor.g/255,e.diffuseColor.b/255),emissive:new He(e.emissionColor.r/255,e.emissionColor.g/255,e.emissionColor.b/255),flatShading:e.disableLighting,ior:e.indexOfRefraction,name:e.name,reflectivity:e.reflectivity,opacity:1-e.transparency,side:wn,specularColor:new He(e.specularColor.r/255,e.specularColor.g/255,e.specularColor.b/255),transparent:e.transparency>0});if(n.userData.id=e.id,e.pbrSupported){let r=e.pbr;n.anisotropy=r.anisotropic,n.anisotropyRotation=r.anisotropicRotation,n.color=new He(r.baseColor.r,r.baseColor.g,r.baseColor.b),n.clearcoat=r.clearcoat,n.clearcoatRoughness=r.clearcoatRoughness,n.metalness=r.metallic,n.roughness=r.roughness,n.sheen=r.sheen,n.specularIntensity=r.specular,n.thickness=r.subsurface,n.opacity=r.opacity,n.transparent=r.opacity<1}let s=new Po(this.manager);for(let r=0;r<e.textures.length;r++){let o=e.textures[r];if(o.image!==null){let a=s.load(o.image);switch(o.type){case"Bump":n.bumpMap=a;break;case"Diffuse":n.map=a;break;case"Emap":n.envMap=a;break;case"Opacity":n.transmissionMap=a;break;case"Transparency":n.alphaMap=a,n.transparent=!0;break;case"PBR_Alpha":n.alphaMap=a,n.transparent=!0;break;case"PBR_AmbientOcclusion":n.aoMap=a;break;case"PBR_Anisotropic":n.anisotropyMap=a;break;case"PBR_BaseColor":n.map=a;break;case"PBR_Clearcoat":n.clearcoatMap=a;break;case"PBR_ClearcoatBump":n.clearcoatNormalMap=a;break;case"PBR_ClearcoatRoughness":n.clearcoatRoughnessMap=a;break;case"PBR_Displacement":n.displacementMap=a;break;case"PBR_Emission":n.emissiveMap=a;break;case"PBR_Metallic":n.metalnessMap=a;break;case"PBR_Roughness":n.roughnessMap=a;break;case"PBR_Sheen":n.sheenColorMap=a;break;case"PBR_Specular":n.specularColorMap=a;break;case"PBR_Subsurface":n.thicknessMap=a;break;default:this.warnings.push({message:`THREE.3DMLoader: No conversion exists for 3dm ${o.type}.`,type:"no conversion"});break}a.wrapS=o.wrapU===0?vs:on,a.wrapT=o.wrapV===0?vs:on,o.repeat&&a.repeat.set(o.repeat[0],o.repeat[1])}}return t&&new Dc().load(t.image,function(r){r.mapping=Cr,n.envMap=r}),n}_createGeometry(e){let t=new Rt,n=[],s=[],r=[];t.userData.layers=e.layers,t.userData.views=e.views,t.userData.namedViews=e.namedViews,t.userData.groups=e.groups,t.userData.strings=e.strings,t.userData.settings=e.settings,t.userData.settings.renderSettings=e.renderSettings,t.userData.objectType="File3dm",t.name=this.url;let o=e.objects,a=e.materials;for(let c=0;c<o.length;c++){let l=o[c],f=l.attributes;switch(l.objectType){case"InstanceDefinition":s.push(l);break;case"InstanceReference":r.push(l);break;default:let p=null;switch(f.materialSource.name){case"ObjectMaterialSource_MaterialFromLayer":f.layerIndex>=0&&(p=e.layers[f.layerIndex].renderMaterialIndex);break;case"ObjectMaterialSource_MaterialFromObject":f.materialIndex>=0&&(p=f.materialIndex);break}let d=null;if(p>=0){let M=a[p];d=this._createMaterial(M,e.renderEnvironment)}let u=this._createObject(l,d);if(u===void 0)continue;let _=e.layers[f.layerIndex];u.visible=_?e.layers[f.layerIndex].visible:!0,f.isInstanceDefinitionObject?n.push(u):t.add(u);break}}for(let c=0;c<s.length;c++){let l=s[c];o=[];for(let f=0;f<l.attributes.objectIds.length;f++){let p=l.attributes.objectIds[f];for(let d=0;d<n.length;d++){let u=n[d].userData.attributes.id;p===u&&o.push(n[d])}}for(let f=0;f<r.length;f++){let p=r[f];if(p.geometry.parentIdefId===l.attributes.id){let d=new Rt,u=p.geometry.xform.array,_=new xt;_.set(...u),d.applyMatrix4(_);for(let M=0;M<o.length;M++)d.add(o[M].clone(!0));t.add(d)}}}return t.name="",t}_geometryFromData(e){if(e&&e.format==="buffers"){let t=new Xt;return e.position&&e.position.length&&t.setAttribute("position",new Ut(e.position,3)),e.normal&&e.normal.length&&t.setAttribute("normal",new Ut(e.normal,3)),e.uv&&e.uv.length&&t.setAttribute("uv",new Ut(e.uv,2)),e.color&&e.color.length&&t.setAttribute("color",new Ut(e.color,3)),e.index&&e.index.length&&t.setIndex(new Ut(e.index,1)),t}return ey.parse(e)}_createObject(e,t){let n=e.attributes,s,r,o,a;switch(e.objectType){case"Point":case"PointSet":s=this._geometryFromData(e.geometry),s.hasAttribute("color")?r=new Ms({vertexColors:!0,sizeAttenuation:!1,size:2}):(o=n.drawColor,a=new He(o.r/255,o.g/255,o.b/255),r=new Ms({color:a,sizeAttenuation:!1,size:2})),r=this._compareMaterials(r);let c=new bo(s,r);return c.userData.attributes=n,c.userData.objectType=e.objectType,n.name&&(c.name=n.name),c;case"Mesh":case"Extrusion":case"SubD":case"Brep":if(e.geometry===null)return;s=this._geometryFromData(e.geometry),t===null&&(t=this._createMaterial()),s.hasAttribute("color")&&(t.vertexColors=!0),t=this._compareMaterials(t);let l=new wt(s,t);return l.castShadow=n.castsShadows,l.receiveShadow=n.receivesShadows,l.userData.attributes=n,l.userData.objectType=e.objectType,n.name&&(l.name=n.name),l;case"Curve":s=this._geometryFromData(e.geometry),o=n.drawColor,a=new He(o.r/255,o.g/255,o.b/255),r=new Qi({color:a}),r=this._compareMaterials(r);let f=new br(s,r);return f.userData.attributes=n,f.userData.objectType=e.objectType,n.name&&(f.name=n.name),f;case"TextDot":s=e.geometry;let p=document.createElement("canvas").getContext("2d"),d=`${s.fontHeight}px ${s.fontFace}`;p.font=d;let u=p.measureText(s.text).width+10,_=s.fontHeight+10,M=window.devicePixelRatio;p.canvas.width=u*M,p.canvas.height=_*M,p.canvas.style.width=u+"px",p.canvas.style.height=_+"px",p.setTransform(M,0,0,M,0,0),p.font=d,p.textBaseline="middle",p.textAlign="center",a=n.drawColor,p.fillStyle=`rgba(${a.r},${a.g},${a.b},${a.a})`,p.fillRect(0,0,u,_),p.fillStyle="white",p.fillText(s.text,u/2,_/2);let x=new Mo(p.canvas);x.minFilter=Dt,x.generateMipmaps=!1,x.wrapS=on,x.wrapT=on,r=new xr({map:x,depthTest:!1});let m=new xo(r);return m.position.set(s.point[0],s.point[1],s.point[2]),m.scale.set(u/10,_/10,1),m.userData.attributes=n,m.userData.objectType=e.objectType,n.name&&(m.name=n.name),m;case"Light":s=e.geometry;let S;switch(s.lightStyle.name){case"LightStyle_WorldPoint":S=new Es,S.castShadow=n.castsShadows,S.position.set(s.location[0],s.location[1],s.location[2]),S.shadow.normalBias=.1;break;case"LightStyle_WorldSpot":S=new Do,S.castShadow=n.castsShadows,S.position.set(s.location[0],s.location[1],s.location[2]),S.target.position.set(s.direction[0],s.direction[1],s.direction[2]),S.angle=s.spotAngleRadians,S.shadow.normalBias=.1;break;case"LightStyle_WorldRectangular":S=new No;let y=Math.abs(s.width[2]),w=Math.abs(s.length[0]);S.position.set(s.location[0]-w/2,s.location[1],s.location[2]-y/2),S.height=w,S.width=y,S.lookAt(s.direction[0],s.direction[1],s.direction[2]);break;case"LightStyle_WorldDirectional":S=new rs,S.castShadow=n.castsShadows,S.position.set(s.location[0],s.location[1],s.location[2]),S.target.position.set(s.direction[0],s.direction[1],s.direction[2]),S.shadow.normalBias=.1;break;case"LightStyle_WorldLinear":break;default:break}return S&&(S.intensity=s.intensity,o=s.diffuse,a=new He(o.r/255,o.g/255,o.b/255),S.color=a,S.userData.attributes=n,S.userData.objectType=e.objectType),S}}_initLibrary(){if(!this.libraryPending){let e=new Fi(this.manager);e.setPath(this.libraryPath);let t=new Promise((r,o)=>{e.load("rhino3dm.js",r,void 0,o)}),n=new Fi(this.manager);n.setPath(this.libraryPath),n.setResponseType("arraybuffer");let s=new Promise((r,o)=>{n.load("rhino3dm.wasm",r,void 0,o)});this.libraryPending=Promise.all([t,s]).then(([r,o])=>{this.libraryConfig.wasmBinary=o;let a=ty.toString(),c=["/* rhino3dm.js */",r,"/* worker */",a.substring(a.indexOf("{")+1,a.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([c]))})}return this.libraryPending}_getWorker(e){return this._initLibrary().then(()=>{if(this.workerPool.length<this.workerLimit){let n=new Worker(this.workerSourceURL);n._callbacks={},n._taskCosts={},n._taskLoad=0,n.postMessage({type:"init",libraryConfig:this.libraryConfig}),n.onmessage=s=>{let r=s.data;switch(r.type){case"warning":this.warnings.push(r.data),console.warn(r.data);break;case"decode":n._callbacks[r.id].resolve(r);break;case"error":n._callbacks[r.id].reject(r);break;default:console.error('THREE.Rhino3dmLoader: Unexpected message, "'+r.type+'"')}},this.workerPool.push(n)}else this.workerPool.sort(function(n,s){return n._taskLoad>s._taskLoad?-1:1});let t=this.workerPool[this.workerPool.length-1];return t._taskLoad+=e,t})}_releaseTask(e,t){e._taskLoad-=e._taskCosts[t],delete e._callbacks[t],delete e._taskCosts[t]}dispose(){for(let e=0;e<this.workerPool.length;++e)this.workerPool[e].terminate();this.workerPool.length=0}};function ty(){let i,e,t,n;onmessage=function(u){let _=u.data;switch(_.type){case"init":e=_.libraryConfig;let M=e.wasmBinary,x;i=new Promise(function(y){x={wasmBinary:M,onRuntimeInitialized:y},rhino3dm(x)}).then(()=>{t=x});break;case"decode":n=_.id;let m=_.buffer,S=_.subdivisionLevel;i.then(()=>{try{let y=o(t,m,S);self.postMessage({type:"decode",id:_.id,data:y},r(y))}catch(y){self.postMessage({type:"error",id:_.id,error:{message:y.message,stack:y.stack}})}});break}};function s(u){if(typeof u.toThreejsBuffers=="function"){let _=u.toThreejsBuffers(!1),M={format:"buffers",position:_.position};return _.normal&&(M.normal=_.normal),_.index&&(M.index=_.index),_.uv&&(M.uv=_.uv),_.color&&(M.color=_.color),M}return u.toThreejsJSON()}function r(u){let _=new Set;if(u&&u.objects)for(let M of u.objects){let x=M.geometry;if(x&&x.format==="buffers")for(let m of["position","normal","uv","color","index"])x[m]&&x[m].buffer&&_.add(x[m].buffer)}return Array.from(_)}function o(u,_,M){let x=new Uint8Array(_),m=u.File3dm.fromByteArray(x),S=[],y=[],w=[],C=[],A=[],D=[],E=[],P=m.objects(),U=P.count;for(let O=0;O<U;O++){let J=P.get(O),ee=l(J,m,M);J.delete(),ee&&S.push(ee)}for(let O=0;O<m.instanceDefinitions().count;O++){let J=m.instanceDefinitions().get(O),ee=p(J);ee.objectIds=J.getObjectIds(),S.push({geometry:null,attributes:ee,objectType:"InstanceDefinition"})}let B=[u.TextureType.Diffuse,u.TextureType.Bump,u.TextureType.Transparency,u.TextureType.Opacity,u.TextureType.Emap],K=[u.TextureType.PBR_BaseColor,u.TextureType.PBR_Subsurface,u.TextureType.PBR_SubsurfaceScattering,u.TextureType.PBR_SubsurfaceScatteringRadius,u.TextureType.PBR_Metallic,u.TextureType.PBR_Specular,u.TextureType.PBR_SpecularTint,u.TextureType.PBR_Roughness,u.TextureType.PBR_Anisotropic,u.TextureType.PBR_Anisotropic_Rotation,u.TextureType.PBR_Sheen,u.TextureType.PBR_SheenTint,u.TextureType.PBR_Clearcoat,u.TextureType.PBR_ClearcoatBump,u.TextureType.PBR_ClearcoatRoughness,u.TextureType.PBR_OpacityIor,u.TextureType.PBR_OpacityRoughness,u.TextureType.PBR_Emission,u.TextureType.PBR_AmbientOcclusion,u.TextureType.PBR_Displacement];for(let O=0;O<m.materials().count;O++){let J=m.materials().get(O),ee=p(J),ze=[];ze.push(...a(J,B,m)),ee.pbrSupported=J.physicallyBased().supported,ee.pbrSupported&&(ze.push(...a(J,K,m)),ee.pbr=p(J.physicallyBased())),ee.textures=ze,y.push(ee),J.delete()}for(let O=0;O<m.layers().count;O++){let J=m.layers().get(O),ee=p(J);w.push(ee),J.delete()}for(let O=0;O<m.views().count;O++){let J=m.views().get(O),ee=f(J);C.push(ee),J.delete()}for(let O=0;O<m.namedViews().count;O++){let J=m.namedViews().get(O),ee=f(J);A.push(ee),J.delete()}for(let O=0;O<m.groups().count;O++){let J=m.groups().get(O),ee=p(J);D.push(ee),J.delete()}let j=p(m.settings()),H=m.strings().count;for(let O=0;O<H;O++)E.push(m.strings().get(O));let $=m.settings().renderSettings().renderEnvironments.reflectionId,re=m.renderContent(),oe=null;for(let O=0;O<re.count;O++){let J=re.get(O);switch(J.kind){case"environment":if(J.id!==$)break;let Ce=J.findChild("texture").fileName;for(let ht=0;ht<m.embeddedFiles().count;ht++){let Qe=m.embeddedFiles().get(ht).fileName;Ce===Qe&&(oe={type:"renderEnvironment",image:"data:image/png;base64,"+m.getEmbeddedFileAsBase64(Ce),name:Ce})}break}}let k={ambientLight:m.settings().renderSettings().ambientLight,backgroundColorTop:m.settings().renderSettings().backgroundColorTop,backgroundColorBottom:m.settings().renderSettings().backgroundColorBottom,useHiddenLights:m.settings().renderSettings().useHiddenLights,depthCue:m.settings().renderSettings().depthCue,flatShade:m.settings().renderSettings().flatShade,renderBackFaces:m.settings().renderSettings().renderBackFaces,renderPoints:m.settings().renderSettings().renderPoints,renderCurves:m.settings().renderSettings().renderCurves,renderIsoParams:m.settings().renderSettings().renderIsoParams,renderMeshEdges:m.settings().renderSettings().renderMeshEdges,renderAnnotations:m.settings().renderSettings().renderAnnotations,useViewportSize:m.settings().renderSettings().useViewportSize,scaleBackgroundToFit:m.settings().renderSettings().scaleBackgroundToFit,transparentBackground:m.settings().renderSettings().transparentBackground,imageDpi:m.settings().renderSettings().imageDpi,shadowMapLevel:m.settings().renderSettings().shadowMapLevel,namedView:m.settings().renderSettings().namedView,snapShot:m.settings().renderSettings().snapShot,specificViewport:m.settings().renderSettings().specificViewport,groundPlane:p(m.settings().renderSettings().groundPlane),safeFrame:p(m.settings().renderSettings().safeFrame),dithering:p(m.settings().renderSettings().dithering),skylight:p(m.settings().renderSettings().skylight),linearWorkflow:p(m.settings().renderSettings().linearWorkflow),renderChannels:p(m.settings().renderSettings().renderChannels),sun:p(m.settings().renderSettings().sun),renderEnvironments:p(m.settings().renderSettings().renderEnvironments),postEffects:p(m.settings().renderSettings().postEffects)};return m.delete(),{objects:S,materials:y,layers:w,views:C,namedViews:A,groups:D,strings:E,settings:j,renderSettings:k,renderEnvironment:oe}}function a(u,_,M){let x=[];for(let m=0;m<_.length;m++){let S=u.getTexture(_[m]);if(S){let y=_[m].constructor.name;y=y.substring(12,y.length);let w=c(S,y,M);x.push(w),S.delete()}}return x}function c(u,_,M){let x={type:_},m=M.getEmbeddedFileAsBase64(u.fileName);x.wrapU=u.wrapU,x.wrapV=u.wrapV,x.wrapW=u.wrapW;let S=u.uvwTransform.toFloatArray(!0);return x.repeat=[S[0],S[5]],m?x.image="data:image/png;base64,"+m:(self.postMessage({type:"warning",id:n,data:{message:`THREE.3DMLoader: Image for ${_} texture not embedded in file.`,type:"missing resource"}}),x.image=null),x}function l(u,_,M){let x=u.geometry(),m=u.attributes(),S=x.objectType,y,w,C,A,D;switch(S){case t.ObjectType.Curve:let E=d(x,100);C={},w={},A={},C.itemSize=3,C.type="Float32Array",C.array=[];for(let j=0;j<E.length;j++)C.array.push(E[j][0]),C.array.push(E[j][1]),C.array.push(E[j][2]);w.position=C,A.attributes=w,y={data:A};break;case t.ObjectType.Point:let P=x.location;C={};let U={};w={},A={},C.itemSize=3,C.type="Float32Array",C.array=[P[0],P[1],P[2]];let B=m.drawColor(_);U.itemSize=3,U.type="Float32Array",U.array=[B.r/255,B.g/255,B.b/255],w.position=C,w.color=U,A.attributes=w,y={data:A};break;case t.ObjectType.PointSet:case t.ObjectType.Mesh:y=s(x);break;case t.ObjectType.Brep:let K=x.faces();D=new t.Mesh;for(let j=0;j<K.count;j++){let H=K.get(j),$=H.getMesh(t.MeshType.Any);$&&(D.append($),$.delete()),H.delete()}D.faces().count>0&&(D.compact(),y=s(D),K.delete()),D.delete();break;case t.ObjectType.Extrusion:D=x.getMesh(t.MeshType.Any),D&&(y=s(D),D.delete());break;case t.ObjectType.TextDot:y=p(x);break;case t.ObjectType.Light:y=p(x),y.lightStyle.name==="LightStyle_WorldLinear"&&self.postMessage({type:"warning",id:n,data:{message:`THREE.3DMLoader: No conversion exists for ${S.constructor.name} ${y.lightStyle.name}`,type:"no conversion",guid:m.id}});break;case t.ObjectType.InstanceReference:y=p(x),y.xform=p(x.xform),y.xform.array=x.xform.toFloatArray(!0);break;case t.ObjectType.SubD:x.subdivide(M),D=t.Mesh.createFromSubDControlNet(x,!1),D&&(y=s(D),D.delete());break;default:self.postMessage({type:"warning",id:n,data:{message:`THREE.3DMLoader: Conversion not implemented for ${S.constructor.name}`,type:"not implemented",guid:m.id}});break}if(y)return w=p(m),w.geometry=p(x),m.groupCount>0&&(w.groupIds=m.getGroupList()),m.userStringCount>0&&(w.userStrings=m.getUserStrings()),x.userStringCount>0&&(w.geometry.userStrings=x.getUserStrings()),m.decals().count>0&&self.postMessage({type:"warning",id:n,data:{message:"THREE.3DMLoader: No conversion exists for the decals associated with this object.",type:"no conversion",guid:m.id}}),w.drawColor=m.drawColor(_),S=S.constructor.name,S=S.substring(11,S.length),{geometry:y,attributes:w,objectType:S};self.postMessage({type:"warning",id:n,data:{message:`THREE.3DMLoader: ${S.constructor.name} has no associated mesh geometry.`,type:"missing mesh",guid:m.id}})}function f(u){let _=u.getViewport();return!_||!_.isValidCamera||!_.isValidFrustum?{name:u.name}:{name:u.name,id:_.id,parallel:_.isParallelProjection,location:_.cameraLocation,direction:_.cameraDirection,up:_.cameraUp,target:_.targetPoint,frustum:_.getFrustum()}}function p(u){let _={};for(let M in u){let x=u[M];typeof x!="function"&&(typeof x=="object"&&x!==null&&x.hasOwnProperty("constructor")?_[M]={name:x.constructor.name,value:x.value}:typeof x=="object"&&x!==null?_[M]=p(x):_[M]=x)}return _}function d(u,_){let M=_,x=[],m=[];if(u instanceof t.LineCurve)return[u.pointAtStart,u.pointAtEnd];if(u instanceof t.PolylineCurve){M=u.pointCount;for(let w=0;w<M;w++)x.push(u.point(w));return x}if(u instanceof t.PolyCurve){let w=u.segmentCount;for(let C=0;C<w;C++){let A=u.segmentCurve(C),D=d(A,M);x=x.concat(D),A.delete()}return x}if(u instanceof t.ArcCurve&&(M=Math.floor(u.angleDegrees/5),M=M<2?2:M),u instanceof t.NurbsCurve&&u.degree===1){let w=u.tryGetPolyline();for(let C=0;C<w.count;C++)x.push(w.get(C));return w.delete(),x}let S=u.domain,y=M-1;for(let w=0;w<M;w++){let C=S[0]+w/y*(S[1]-S[0]);if(C===S[0]||C===S[1]){m.push(C);continue}let A=u.tangentAt(C),D=u.tangentAt(m.slice(-1)[0]),E=A[0]*A[0]+A[1]*A[1]+A[2]*A[2],P=D[0]*D[0]+D[1]*D[1]+D[2]*D[2],U=Math.sqrt(E*P),B;if(U===0)B=Math.PI/2;else{let K=(A.x*D.x+A.y*D.y+A.z*D.z)/U;B=Math.acos(Math.max(-1,Math.min(1,K)))}B<.1||m.push(C)}return x=m.map(w=>u.pointAt(w)),x}}function np(i,e){let t=new DataView(i),n=e>=50?12:8;function s(u,_){if(u+n>_)return null;let M=t.getUint32(u,!0),x=u+n,m=0;if(!(M&2147483648)){if(n===12&&t.getUint32(u+8,!0)!==0)return null;m=t.getUint32(u+4,!0)}return x+m<=_?{type:M,start:x,end:x+m}:null}function r(u,_,M){for(;_<M;){let x=s(_,M);if(!x||x.type===4294967295)break;if(x.type===u)return x;_=x.end}}let o=r(268435477,32,t.byteLength),a=o&&r(536903988,o.start,o.end);if(!a||a.end-a.start<25)return null;let c=t.getUint8(a.start);if(c<18||c>=32)return null;let l=s(a.start+25,a.end);if(!l||l.type!==1073774592||l.end+16>a.end)return null;let f=new Uint8Array(i,l.end,16),p=Array.from(f,u=>u.toString(16).padStart(2,"0")),d=(...u)=>u.map(_=>p[_]).join("");return[d(3,2,1,0),d(5,4),d(7,6),d(8,9),d(10,11,12,13,14,15)].join("-")}function Eu(i){let e=l=>Array.isArray(l)&&l.length===3&&l.every(f=>Number.isFinite(f)&&Math.abs(f)<1e30);if(!i||!e(i.location)||!e(i.direction)||!e(i.up))return!1;let[t,n,s]=i.direction,[r,o,a]=i.up;if(Math.hypot(n*a-s*o,s*r-t*a,t*o-n*r)<1e-10)return!1;let c=i.frustum;return c&&["left","right","top","bottom","near","far"].every(l=>Number.isFinite(c[l]))&&c.right>c.left&&c.top>c.bottom&&c.near>0&&c.far>c.near}var Uc=class{constructor(){this.size=new Ve,this.target=new tn(1,1,{minFilter:zt,magFilter:zt,depthTexture:new Xn(1,1,En)}),this.material=new ln({depthTest:!1,depthWrite:!1,uniforms:{normals:{value:this.target.texture},depths:{value:this.target.depthTexture},texel:{value:new Ve},radius:{value:1},supersampled:{value:!1},nearFar:{value:new Ve},parallel:{value:!1}},vertexShader:`varying vec2 vUv;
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
        }`}),this.scene=new Ni,this.quad=new wt(new si(2,2),this.material),this.quad.frustumCulled=!1,this.scene.add(this.quad),this.camera=new Oi}render(e,t,n,s){e.getDrawingBufferSize(this.size);let{x:r,y:o}=this.size,a=e.getPixelRatio(),c=e.capabilities.maxTextureSize,l=a<1.5&&4*r*o<=8388608&&2*Math.max(r,o)<=c?2:1;this.target.setSize(l*r,l*o);let f=this.material.uniforms;f.texel.value.set(1/(l*r),1/(l*o)),f.radius.value=.5*s*a*l,f.supersampled.value=l===2,f.nearFar.value.set(n.near,n.far),f.parallel.value=n.isOrthographicCamera===!0;let p=e.getRenderTarget();e.setRenderTarget(this.target);try{e.render(t,n)}finally{e.setRenderTarget(p)}e.render(this.scene,this.camera)}dispose(){this.target.dispose(),this.quad.geometry.dispose(),this.material.dispose()}};var un=i=>document.getElementById(i),ny=16*1024*1024,iy=256*1024;function sy(i){return new Promise((e,t)=>{i.toBlob(n=>{if(!n){t(new Error("PNG encoding failed"));return}let s=new FileReader;s.onerror=()=>t(s.error),s.onload=()=>e(s.result.slice(s.result.indexOf(",")+1)),s.readAsDataURL(n)},"image/png")})}function ip(i,e,t,n){let s=window.chrome?.webview;if(!s&&!null)return;let r=un("snippetDialog"),o=un("snippetFormat"),a=un("snippetScale"),c=un("saveSnippet"),l=un("snippetStatus");null;let f=i.getContext(),p=Math.min(8192,f.getParameter(f.MAX_RENDERBUFFER_SIZE),i.capabilities.maxTextureSize),d=null;function u(S){let y=i.getPixelRatio()*S;return[Math.floor(e.clientWidth*y),Math.floor(e.clientHeight*y)]}function _(){for(let S of a.options){let[y,w]=u(Number(S.value));S.textContent=S.value+"\xD7  \xB7  "+y+" \xD7 "+w+" px",S.disabled=y<1||w<1||y>p||w>p||y*w>ny}if(a.selectedOptions[0]?.disabled){let S=Array.from(a.options).filter(y=>!y.disabled);a.value=S.at(-1)?.value||""}un("jpegSettings").hidden=o.value!=="jpg",un("jpegValue").value=un("jpegQuality").value+"%",c.disabled=!!d||!a.value||!t.loaded,a.value||(l.textContent=Me("snippetTooLarge"))}function M(S){let[y,w]=u(S),C=i.getPixelRatio(),A=document.createElement("canvas");A.width=y,A.height=w;let D=A.getContext("2d",{alpha:!1}),E=getComputedStyle(e),P=D.createLinearGradient(0,0,0,w);P.addColorStop(0,E.getPropertyValue("--viewport-top").trim()),P.addColorStop(1,E.getPropertyValue("--viewport-base").trim()),D.fillStyle=E.backgroundImage==="none"?E.backgroundColor:P,D.fillRect(0,0,y,w);try{if(S!==1&&i.setPixelRatio(C*S),f.drawingBufferWidth!==y||f.drawingBufferHeight!==w||f.isContextLost())throw new Error(Me("snippetTooLarge"));n(),D.drawImage(i.domElement,0,0)}finally{S!==1&&i.setPixelRatio(C),n()}return A}window.__readSnippetChunk=(S,y)=>d?.id===S?d.data.slice(y,y+iy):null;function x(S){d=null,l.textContent=S,o.disabled=a.disabled=un("jpegQuality").disabled=!1,_()}s?.addEventListener("message",S=>{S.data?.type==="snippetResult"&&d&&S.data.id===d.id&&x(S.data.error?Me("snippetFailed",S.data.error):Me("snippetSuccess",S.data.filename))}),un("openSnippet").onclick=()=>{!t.loaded||r.open||(un("snippetDestination").textContent=Me("snippetDestination",t.filename),d||(l.textContent=""),_(),r.showModal())},un("closeSnippet").onclick=()=>r.close(),o.onchange=a.onchange=_,un("jpegQuality").oninput=_;let m=new ResizeObserver(()=>{r.open&&!d&&_()});m.observe(e),window.addEventListener("beforeunload",()=>m.disconnect(),{once:!0}),un("snippetForm").onsubmit=async S=>{if(S.preventDefault(),_(),c.disabled)return;let y=crypto.randomUUID();d={id:y,data:""},c.disabled=o.disabled=a.disabled=un("jpegQuality").disabled=!0,l.textContent=Me("snippetBusy");try{let w=M(Number(a.value));try{if(null){await null.download(w,o.value,un("jpegQuality").valueAsNumber),x(""),r.close();return}d.data=await sy(w)}finally{w.width=w.height=1}s.postMessage({type:"saveSnippet",id:y,format:o.value,quality:un("jpegQuality").valueAsNumber,chars:d.data.length})}catch(w){x(Me("snippetFailed",w.message))}}}function rp(i){let e=new Set,t=new Set,n=new He;for(let s of i){let r=s.originalMaterial;for(let a of Array.isArray(r)?r:[r])if(!e.has(a)){e.add(a),a.color?.convertSRGBToLinear(),a.emissive?.convertSRGBToLinear(),a.specularColor?.convertSRGBToLinear();for(let c of[a.map,a.emissiveMap,a.sheenColorMap,a.specularColorMap])c&&(c.colorSpace=kt);s.object.isMesh||(a.toneMapped=!1)}let o=s.object.geometry.getAttribute("color");if(!(!o||t.has(o))){t.add(o);for(let a=0;a<o.count;a++)n.fromBufferAttribute(o,a).convertSRGBToLinear(),o.setXYZ(a,n.r,n.g,n.b);o.needsUpdate=!0}}}function sp(i){let e=i.color;return e?new He().setRGB(e.r/255,e.g/255,e.b/255,kt):new He(12106426)}function op(i,e,t){if(!i.object.isMesh){if(!["color","arctic","pen"].includes(t))return e;let o=e.clone();return o.color.copy(t==="color"?i.autoColor:new He(5464426)),t==="pen"&&o.color.set(0),o.vertexColors=!1,o}let n=e.name===In.DEFAULT_MATERIAL_NAME&&!e.userData.id,s=n&&!e.vertexColors?sp(i):e.color;if(t==="original"){if(!n)return e;let o=e.clone();return o.color.copy(s),o.metalness=.04,o.roughness=.65,o}if(t==="flat")return new $i({color:s,map:e.map,vertexColors:e.vertexColors,toneMapped:!1,side:e.side,opacity:e.opacity,transparent:e.transparent,alphaMap:e.alphaMap,alphaTest:e.alphaTest,depthWrite:e.depthWrite});let r=wn;switch(t){case"shaded":return new ws({color:sp(i),side:r});case"pen":return new Co({side:r});case"ghosted":return new Ao({color:12965083,opacity:.32,transparent:!0,depthWrite:!1,shininess:24,side:r});case"arctic":return new Vn({color:15921903,roughness:1,side:r});case"wire":return new $i({color:3557716,wireframe:!0,side:r});case"color":return new Vn({color:i.autoColor,roughness:.48,side:r});default:return new Vn({color:13161179,metalness:.08,roughness:.42,side:r})}}var ry=512*1024*1024,ap=384*1024,Ls=null;function Vr(i,e){Ls===i&&(Ls=null,clearTimeout(i.timer),i.signal?.removeEventListener("abort",i.abort),e?i.reject(e):i.resolve(i.buffer.buffer))}function lp(i){clearTimeout(i.timer),i.timer=setTimeout(()=>{i.send({type:"cancelModelTransfer",transferId:i.id}),Vr(i,new Error(Me("timeout")))},2e4),i.send({type:"modelChunkRequest",modelToken:i.token,transferId:i.id,offset:i.received})}function cp(i,{signal:e,progress:t=()=>{},send:n=s=>window.chrome.webview.postMessage(s)}={}){return Ls&&Ls.abort(),new Promise((s,r)=>{let o=Number(i.bytes);if(!Number.isSafeInteger(o)||o<=0||o>ry||!i.modelToken){r(new Error(Me("badTransfer")));return}if(e?.aborted){r(new DOMException("Transfer cancelled","AbortError"));return}let a={id:i.modelToken+":"+crypto.randomUUID(),token:i.modelToken,received:0,total:o,buffer:new Uint8Array(o),resolve:s,reject:r,send:n,signal:e,progress:t,timer:null,abort:null};a.abort=()=>{Ls===a&&(a.send({type:"cancelModelTransfer",transferId:a.id}),Vr(a,new DOMException("Transfer cancelled","AbortError")))},Ls=a,e?.addEventListener("abort",a.abort,{once:!0});try{lp(a)}catch(c){Vr(a,c)}})}function hp(i){let e=Ls;if(!(!e||i?.transferId!==e.id)){if(i.type==="modelTransferError"){Vr(e,new Error(i.message||Me("hostFailed")));return}if(i.type==="modelChunk")try{if(i.offset!==e.received||i.total!==e.total)throw new Error(Me("transferOrder"));if(typeof i.base64!="string"||i.base64.length>ap*4/3+4)throw new Error(Me("badChunk"));let t=atob(i.base64);if(!t.length||t.length>ap||e.received+t.length>e.total)throw new Error(Me("badLength"));let n=e.received;for(let s=0;s<t.length;s++)e.buffer[n+s]=t.charCodeAt(s);if(e.received+=t.length,!!i.done!=(e.received===e.total))throw new Error(Me("incomplete"));e.progress(e.received,e.total),i.done?Vr(e):lp(e)}catch(t){e.send({type:"cancelModelTransfer",transferId:e.id}),Vr(e,t)}}}var ke=(i,e="none",t="currentColor")=>'<path d="'+i+'" fill="'+e+'" stroke="'+t+'"/>',Jt=(i,e,t,n)=>'<circle cx="'+i+'" cy="'+e+'" r="'+t+'" fill="'+n+'"/>',bt="url(#steel)",cs="url(#yellow)",Gt="url(#blue)",Tu="url(#orange)",Hi=(i=bt,e=bt,t=bt)=>ke("M2 6.8 12 2l10 4.8-10 5z",i)+ke("M2 6.8v10.4l10 5V11.8z",e)+ke("M22 6.8v10.4l-10 5V11.8z",t),Au=(i,e="#ffffff75")=>ke("M9 15 2 22l-1-1 7-7z",bt)+Jt(14.5,9.5,7.3,e)+i,up=i=>ke("M9 16C9 13 5 12 5 8a7 7 0 0 1 14 0c0 4-4 5-4 8Z",i)+ke("M9 17h6v3l-2 2h-2l-2-2zm0 2h6",bt),oy=ke("M5 2h10l4 4v16H5z",bt)+ke("M15 2v5h4M8 11h8m-8 4h8m-8 4h5"),ay=ke("M1 15 10 4l13 5-9 11Z",bt)+ke("m4 11 13 5M7 8l13 5M5 17 14 6M10 18l9-11"),ly=ke("M4 2v18l5-5 4 7 3-2-4-7h7Z",bt),ta=i=>Jt(12,12,10,i)+ke("M5 10Q6 5 11 5","none","#ffffffbb"),cy={pointer:ly,properties:oy,pan:ke("M8 20C6 16 1 12 2 10Q3 8 7 12L5 5Q5 2 8 4l2 6-1-7Q10 0 12 2l1 8V3q2-3 3 0v8l2-6q2-2 3 0l-1 9-3 6v2H9Z",bt),orbit:ke("M2 12a10 4 0 1 0 20 0 10 4 0 1 0-20 0M12 2a4 10 0 1 0 0 20 4 10 0 1 0 0-20")+ke("M5 12 1 9v6Z",Gt)+Jt(12,12,1.7,Tu),zoomIn:Au(ke("M10 9.5h9M14.5 5v9")),zoomOut:Au(ke("M10 9.5h9")),zoomSelected:Au(Jt(14.5,9.5,4,cs)),fit:Jt(12,12,6,bt)+ke("M2 8V2h6L2 8m14-6h6v6Zm6 14v6h-6Zm-14 6H2v-6z","currentColor"),four:ke("M2 3h20v18H2z",bt)+ke("M12 3h10v9H12Z",Gt)+ke("M12 3v18M2 12h20"),single:ke("M2 3h20v18H2z",bt)+ke("M2 3h20v4H2z",Gt),iso:Hi(Gt,"#74c0fc","#339af0"),top:Hi(Gt),front:Hi(bt,Gt),right:Hi(bt,bt,Gt),left:Hi(bt,bt,"#ced4da")+ke("M1 6 6 2v3h6v2H6v3Z",Gt),back:Hi()+ke("M22 5 17 1v3h-6v2h6v3Z",Gt),bottom:Hi()+ke("M2 17l10-5 10 5-10 5Z",Gt),projection:ke("M2 7 22 2v20L2 17Z",bt)+ke("M2 7h10v10H2Z",Gt)+ke("M12 7 22 2M12 17l10 5"),layers:ke("m2 11 12 4 8-4v6l-8 5-11-5z",Gt)+ke("m2 7 12 4 8-4v6l-8 5-11-5z",bt)+ke("M2 2 22 7l-8 6L3 9z","#ff6b6b"),objects:Jt(8,14,7,Gt)+ke("M12 4h10v10H12Z",cs)+ke("M17 10l6 12H11z","#b197fc"),views:ke("M2 5h20v15H2z",bt)+ke("M5 8h14v9H5z",Gt)+ke("M5 17l6-6 4 4 2-2 2 4Z","#94d82d")+Jt(16,10,1.5,cs),sun:Jt(12,12,6,Tu)+ke("M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2","none","#f59f00"),snippet:ke("M1 7h5l2-4h8l2 4h5v13H1Z",bt)+Jt(12,13,5,"#495057")+Jt(12,13,3,Gt)+ke("M3 5h3v2H3z",cs),immersive:ke("M9 3H2v7M2 3l8 8M15 3h7v7m0-7-8 8M2 14v7h7m-7 0 8-8m12 1v7h-7m7 0-8-8"),panels:ke("M1 3h22v18H1z",bt)+ke("M15 3h8v18h-8Z",Gt)+ke("M17 7h4m-4 4h4m-4 4h4"),theme:Jt(12,12,10,bt)+ke("M12 2a10 10 0 0 1 0 20Z","#495057"),grid:ay,section:Hi()+ke("M1 13 11 7l12 5-10 6Z","#8ce99acc")+ke("M2 8v9l10 5 10-5v-6"),showAll:up(cs),hide:up("#91a7bc")+ke("M2 22 22 2","none","#fa5252"),isolate:Jt(12,12,9,"none")+Jt(12,12,5,cs)+ke("M12 1v4m0 14v4M1 12h4m14 0h4"),restore:ke("M5 9a8 8 0 1 1 0 7l-2 1a10 10 0 1 0 0-9L1 6v7l7-2z",Gt),locked:ke("M6 10V7a6 6 0 1 1 12 0v3h-3V7a3 3 0 1 0-6 0v3Z",bt)+ke("M4 10h16v12H4Z",cs)+ke("M12 15v3"),unlocked:ke("M9 11V7a6 6 0 0 1 12 0v1h-3V7a3 3 0 0 0-6 0v4Z",bt)+ke("M2 11h14v11H2Z",cs),onlyOn:ke("M2 3h20l-8 10v7l-4 2v-9z",Gt),expand:ke("M3 3h18v18H3z",bt)+ke("M6 12h12M12 6v12"),collapse:ke("M3 3h18v18H3z",bt)+ke("M6 12h12"),clear:ke("M5 3 12 10 19 3 21 5 14 12 21 19 19 21 12 14 5 21 3 19 10 12 3 5Z",bt),wire:Hi("none","none","none")+ke("M2 17l10-5V2m0 10 10 5"),shaded:ta(bt),original:ta(Tu),flat:ta("#ffd8a8"),ghosted:Jt(9,14,8,"#74c0fc70")+Jt(15,10,8,"#d0ebff88"),pen:ke("m3 21 1-9 7-5 6 6-5 7Z",bt)+ke("m11 7 6-6 6 6-6 6z","#495057")+ke("m3 21 6-6")+Jt(10,14,1.5,"#343a40"),concept:ke("m2 10 10-6 10 6v10H2Z","#ffe8cc")+ke("M2 10h20L12 4Z",Gt)+ke("M6 20v-7h5v7M15 14h4v3h-4Z",bt),arctic:ta("#f1f3f5")+ke("M12 5v14M6 9l12 6M6 15l12-6","none","#74c0fc"),clay:ta("#e3bfa6"),color:Jt(12,8,6,"#ff6b6b")+Jt(7,15,6,"#a9e34b")+Jt(17,15,6,Gt)};function dp(){let e=Object.entries({steel:["#ffffff","#9ba6b1"],blue:["#d0ebff","#4dabf7"],yellow:["#fff9db","#ffcb19"],orange:["#fff4e6","#ff811c"]}).map(([n,[s,r]])=>'<radialGradient id="'+n+'" cx="28%" cy="22%" r="76%"><stop stop-color="'+s+'"/><stop offset="1" stop-color="'+r+'"/></radialGradient>').join(""),t=Object.entries(cy).map(([n,s])=>'<symbol id="icon-'+n+'" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round">'+s+"</symbol>").join("");document.body.insertAdjacentHTML("beforeend",'<svg width="0" height="0" aria-hidden="true" style="position:absolute"><defs>'+e+t+"</defs></svg>")}function Ds(i){let e="http://www.w3.org/2000/svg",t=document.createElementNS(e,"svg");t.setAttribute("aria-hidden","true"),t.setAttribute("class","icon");let n=document.createElementNS(e,"use");return n.setAttribute("href","#icon-"+i),t.append(n),t}var fp=i=>i.trim().replace(/^_/,"").replace(/\s+/g,"").toLowerCase();function pp({commands:i,input:e,list:t,history:n}){let s=qi==="zh-CN",r=i.map(_=>({command:_,keys:[_.name,..._.aliases||[],_.label].filter(Boolean).map(fp)})),o=[],a=-1,c,l=_=>{n.textContent=_};e.setAttribute("role","combobox"),e.setAttribute("aria-autocomplete","list"),e.setAttribute("aria-controls",t.id),e.autocomplete="off",e.spellcheck=!1,t.setAttribute("role","listbox"),t.setAttribute("aria-label",s?"\u53EF\u7528\u547D\u4EE4":"Available commands"),n.setAttribute("aria-live","polite");function f(){a=-1,o=[],t.hidden=!0,t.replaceChildren(),e.setAttribute("aria-expanded","false"),e.removeAttribute("aria-activedescendant")}function p(_){a=(_+o.length)%o.length;for(let x of t.children){let m=x===t.children[a];x.classList.toggle("active",m),x.setAttribute("aria-selected",m)}let M=t.children[a];e.setAttribute("aria-activedescendant",M.id),M.scrollIntoView({block:"nearest"})}function d(_){f(),e.value="",c=_,l(_.label&&_.name.toLowerCase()!==_.label.toLowerCase()?_.name+" \xB7 "+_.label:_.name),_.run()}function u(_=!1){f();let M=fp(e.value);if(!M&&!_)return;let x=[],m=[];for(let{command:S,keys:y}of r)y.includes(M)?x.push(S):y.some(w=>w.startsWith(M))&&m.push(S);o=x.concat(m),o.length&&(o.forEach((S,y)=>{let w=document.createElement("button");w.type="button",w.tabIndex=-1,w.id=t.id+"-"+y,w.dataset.command=S.name,w.setAttribute("role","option");let C=document.createElement("span"),A=document.createElement("small");C.textContent=S.name,A.textContent=S.label||"",w.append(C,A),w.addEventListener("click",()=>d(S)),t.append(w)}),t.hidden=!1,e.setAttribute("aria-expanded","true"),p(0))}return f(),t.addEventListener("mousedown",_=>_.preventDefault()),document.addEventListener("pointerdown",_=>{document.activeElement===e&&_.target!==e&&!t.contains(_.target)&&e.blur()}),e.addEventListener("blur",f),e.addEventListener("focus",()=>u()),e.addEventListener("input",()=>u()),e.addEventListener("keydown",_=>{if(_.isComposing||_.keyCode===229||_.altKey||_.ctrlKey||_.metaKey)return;let M=_.key;M==="Tab"&&(_.shiftKey||a<0||e.value===o[a].name)||["ArrowDown","ArrowUp","Enter","Escape","Tab"].includes(M)&&(_.preventDefault(),_.stopPropagation(),M==="Escape"?(e.value="",e.blur()):M==="Enter"?a>=0?d(o[a]):e.value.trim()&&(l((s?"\u672A\u77E5\u547D\u4EE4\uFF1A":"Unknown command: ")+e.value.trim()),e.select()):M==="Tab"?(e.value=o[a].name,u()):M==="ArrowUp"&&!e.value&&c&&t.hidden?(e.value=c.name,u()):t.hidden?u(!0):p(a+(M==="ArrowDown"?1:-1)))}),l}var vt=i=>document.getElementById(i),na={wire:"wire",shaded:"shaded",original:"rendered",ghosted:"ghosted",pen:"pen",concept:"concept",arctic:"arctic",flat:"materialColors",clay:"clay",color:"objectColors"},Fc=["iso","top","front","right","left","back","bottom"],mp={standard:"pan orbit zoomIn zoomOut fit zoomSelected | four views | hide showAll isolate section | layers properties sun",setView:"iso top front right left back bottom | projection views | fit zoomSelected",display:Object.keys(na).join(" ")+" | grid section",select:"pointer clear objects properties | zoomSelected isolate hide showAll",layout:"four single | top iso front right | fit projection views",visibility:"hide showAll isolate restore | section grid layers objects",render:"original concept arctic pen | sun views | snippet immersive"},hy={layers:"layers",objects:"objects",properties:"properties",views:"namedViews",sun:"sun"},Oc=i=>i[0].toUpperCase()+i.slice(1);function gp({state:i,chooseView:e,applyMode:t,panel:n,setTool:s,zoom:r,fit:o,zoomSelected:a,hide:c,clear:l,projection:f,layout:p}){dp();for(let k of document.querySelectorAll("[data-icon]"))k.prepend(Ds(k.dataset.icon)),k.title&&k.matches("button")&&k.setAttribute("aria-label",k.title);let d={pointer:()=>s("pointer"),pan:()=>s("pan"),orbit:()=>s("orbit"),zoomIn:()=>r(1.35),zoomOut:()=>r(1/1.35),fit:o,zoomSelected:a,hide:c,clear:l,projection:f,four:()=>p(!0),single:()=>p(!1)},u={showAll:"showAll",isolate:"isolate",section:"sectionToggle",restore:"resetVisibility",grid:"grid",snippet:"openSnippet",immersive:"enterImmersive"},_=[],M=new Map;function x(k,O,J,ee,ze=[]){let Ce={name:O,label:Me(J),run:ee,aliases:ze};_.push(Ce),M.set(k,Ce)}let m={four:"fourView",single:"singleView",projection:"projectionTip",restore:"restoreTip",snippet:"saveImage",showAll:"showAllTip",section:"sectionTip",grid:"gridTip",isolate:"isolateTip",fit:"fitTip"},S={four:"4View",single:"MaxViewport",orbit:"RotateView",fit:"ZoomExtents",showAll:"Show",restore:"RestoreVisibility",clear:"SelNone",snippet:"ViewCaptureToFile",section:"ClippingPlane",immersive:"FullScreen",pointer:"Select"},y={fit:["ZE"],zoomSelected:["ZS"],four:["4Viewports"],clear:["SelNone"],snippet:["SaveImage"],showAll:["ShowAll"]};for(let[k,O]of Object.entries(u))d[k]=()=>vt(O).click();for(let[k,O]of Object.entries(d))x(k,S[k]||Oc(k),m[k]||k,()=>{if(["hide","zoomSelected","isolate"].includes(k)&&!i.selected)return C(Me("selectFirst"));O()},y[k]);for(let[k,O]of Object.entries(hy))x(k,k==="views"?"NamedView":Oc(k),O,()=>n(k),k==="views"?["NamedViews"]:[]);for(let k of Fc)x(k,k==="iso"?"Perspective":Oc(k),k==="iso"?"perspective":k,()=>e(k),k==="iso"?["Iso"]:[]);for(let[k,O]of Object.entries(na))x(k,k==="wire"?"Wireframe":Oc(O),O,()=>t(k));let w=vt("commandInput"),C=pp({commands:_,input:w,list:vt("commandList"),history:vt("commandHistory")});vt("commandDrop").onclick=()=>{w.focus(),w.dispatchEvent(new KeyboardEvent("keydown",{key:"ArrowDown"}))};function A(k,O=!1){let J=document.createElement("button"),ee=M.get(k);return J.dataset.tool=k,J.title=ee.label,J.setAttribute("aria-label",ee.label),J.append(Ds(k)),O&&J.append(ee.label),Fc.includes(k)&&(J.dataset.view=k),k in na&&(J.dataset.mode=k),J.onclick=()=>{C(ee.name.toLowerCase()===ee.label.toLowerCase()?ee.name:ee.name+" \xB7 "+ee.label),ee.run(),$()},J}function D(k,O){k.replaceChildren();for(let J of O.split(" "))if(J==="|")k.append(document.createElement("hr"));else{let ee=A(J);J==="fit"&&k===vt("tools")&&(ee.id="fit"),k.append(ee)}}function E(k){for(let O of vt("toolPages").children)O.setAttribute("aria-pressed",O.dataset.page===k);vt("toolSelector").value=k,U.replaceChildren(),D(vt("tools"),mp[k]),vt("tools").scrollLeft=0,K(),$()}for(let k of Object.keys(mp)){let O=document.createElement("button");O.dataset.page=k,O.textContent=Me(k),O.onclick=()=>E(k),vt("toolPages").append(O),vt("toolSelector").add(new Option(Me(k),k))}vt("toolSelector").onchange=k=>E(k.target.value);let P=vt("moreTools"),U=vt("extraTools");function B(){U.hidden=!0,P.setAttribute("aria-expanded","false")}function K(){B();let k=vt("tools");if(k.append(...U.children),P.hidden=!0,!(k.scrollWidth<=k.clientWidth))for(P.hidden=!1;k.lastElementChild&&k.scrollWidth>k.clientWidth;)U.prepend(k.lastElementChild)}new ResizeObserver(K).observe(vt("tools")),P.onclick=()=>{U.hidden=!U.hidden,P.setAttribute("aria-expanded",String(!U.hidden))},U.onclick=B,document.addEventListener("pointerdown",k=>{!U.contains(k.target)&&!P.contains(k.target)&&B()}),document.addEventListener("keydown",k=>{k.key==="Escape"&&!U.hidden&&(B(),P.focus(),k.preventDefault(),k.stopImmediatePropagation())}),D(vt("palette"),"pointer pan orbit fit | top iso front right left back bottom projection | wire shaded original ghosted concept pen arctic clay flat color | grid section");let j=document.createElement("details"),H=document.createElement("summary");H.textContent=Me("setView"),j.append(H,...Fc.map(k=>A(k,!0))),vt("menuViews").append(j);for(let k of Object.keys(na))vt("menuModes").append(A(k,!0));function $(){let k={four:i.four,single:!i.four,section:i.section,grid:i.grid,isolate:i.isolated,projection:i.ortho,pan:i.tool==="pan",orbit:i.tool==="orbit",pointer:i.tool==="pointer"};for(let O of document.querySelectorAll("[data-tool]")){let J=O.dataset.tool,ee=J in na?J===i.mode:Fc.includes(J)?J===i.view:k[J];ee!==void 0&&O.setAttribute("aria-pressed",!!ee),["isolate","zoomSelected","hide","clear"].includes(J)&&(O.disabled=!i.selected),J==="snippet"&&(O.disabled=vt("openSnippet").disabled)}vt("fourView").setAttribute("aria-pressed",!!i.four),vt("singleView").setAttribute("aria-pressed",!i.four),vt("modeIcon").querySelector("use").setAttribute("href","#icon-"+i.mode);for(let O of["sectionToggle","grid","isolate"])vt(O).setAttribute("aria-pressed",vt(O).classList.contains("active"))}E("standard");let re=vt("splitter"),oe=k=>{let O=Math.min(Math.max(210,k),Math.floor(innerWidth*.5));vt("sidebar").style.setProperty("--dock-width",O+"px"),re.setAttribute("aria-valuenow",O)};return re.onpointerdown=k=>re.setPointerCapture(k.pointerId),re.onpointermove=k=>{re.hasPointerCapture(k.pointerId)&&oe(innerWidth-k.clientX)},re.onkeydown=k=>{["ArrowLeft","ArrowRight"].includes(k.key)&&(oe(vt("sidebar").offsetWidth+(k.key==="ArrowLeft"?10:-10)),k.preventDefault())},re.ondblclick=()=>vt("sidebar").style.removeProperty("--dock-width"),{sync:$,log:C}}function Bc(){let i=vt("sunDial"),e=i.getContext("2d"),t=getComputedStyle(i).color,n=vt("azimuth").valueAsNumber*Math.PI/180;e.setTransform(2,0,0,2,188,188),e.clearRect(-94,-94,188,188),e.strokeStyle=t,e.fillStyle=t,e.font="12px Segoe UI",e.textAlign="center",e.textBaseline="middle";for(let[s,r,o]of[["N",0,-84],["S",0,84],["E",84,0],["W",-84,0]])e.fillText(s,r,o);e.save();for(let s=0;s<72;s++)e.globalAlpha=s%9===0?.9:.42,e.beginPath(),e.moveTo(0,-72),e.lineTo(0,s%9===0?-61:-68),e.stroke(),e.rotate(Math.PI/36);e.restore(),e.beginPath(),e.arc(0,0,58,0,Math.PI*2),e.strokeStyle="#8995a5",e.stroke(),e.save(),e.rotate(n),e.strokeStyle="#e78a15",e.lineWidth=2,e.beginPath(),e.moveTo(0,0),e.lineTo(0,-58),e.stroke(),e.fillStyle="#ffcf37",e.beginPath(),e.arc(0,-58,8,0,2*Math.PI),e.fill(),e.stroke(),e.restore(),e.beginPath(),e.arc(0,0,3,0,Math.PI*2),e.fill()}var uy=[["top",[0,0,1],"X","Y"],["front",[0,-1,0],"X","Z"],["right",[1,0,0],"Y","Z"]],_p={X:"#a53129",Y:"#216d41",Z:"#205f9a"};function dy(i,e,t,n){let s=Object.keys(_p).find(r=>r!==e&&r!==t);i.save(),i.scale(n,n),i.translate(20,i.canvas.height/n-19),i.font='bold 11px "Segoe UI", sans-serif',i.textAlign="center",i.textBaseline="middle";for(let[r,o,a]of[[e,1,0],[t,0,-1],[s,0,0]]){i.strokeStyle=i.fillStyle=_p[r],i.lineWidth=2,i.beginPath(),i.moveTo(0,0),i.lineTo(o*19,a*19),i.stroke();let c=o*26-(r===s?6:0),l=a*26+(r===s?6:0);i.lineWidth=2.5,i.strokeStyle="#e9edeb",i.strokeText(r,c,l),i.fillText(r,c,l)}i.restore()}function xp({container:i,renderer:e,drawCamera:t,invalidate:n,bounds:s,maximize:r}){let o=[],a=!1;function c([u,_,M,x]){let m=document.createElement("section");m.className="aux-view "+u;let S=document.createElement("canvas");S.setAttribute("aria-label",Me(u));let y=document.createElement("button");y.type="button",y.className="aux-title",y.textContent=Me(u),y.title=qi==="zh-CN"?"\u53CC\u51FB\u6700\u5927\u5316\u89C6\u56FE":"Double-click to maximize viewport",y.ondblclick=()=>r(u,C,A.target),y.onclick=E=>{E.detail||r(u,C,A.target)},m.append(S,y),i.append(m);let w=new F(..._),C=new di(-1,1,1,-1,.001,200);C.up.set(0,x==="Y"?1:0,x==="Z"?1:0),C.position.copy(w).multiplyScalar(20);let A=new Or(C,S);A.enableRotate=!1,A.mouseButtons.LEFT=A.mouseButtons.RIGHT=xn.PAN,A.touches.ONE=Pn.PAN,A.zoomToCursor=!0,A.minZoom=.02,A.maxZoom=2e3;let D={section:m,canvas:S,ctx:S.getContext("2d"),camera:C,controls:A,direction:w,horizontal:M,vertical:x,dirty:!0,fit:!0,width:10,height:10};return A.addEventListener("change",()=>{D.dirty||(D.dirty=!0,n())}),D}function l(u){if(!(a||!!o.length===u)){if(u)for(let _ of uy)o.push(c(_));else{for(let _ of o)_.controls.dispose(),_.canvas.width=_.canvas.height=0,_.section.remove();o.length=0}n()}}function f(){if(o.length){for(let u of o)u.dirty=!0;n()}}function p(){for(let u of o)u.fit=!0;f()}function d(){let u=e.domElement;if(!o.length||!u.width||!u.height)return;let _=u.width/u.height,M;for(let x of o){let{section:m,canvas:S,camera:y,controls:w,horizontal:C,vertical:A,ctx:D}=x;if(!(!x.dirty&&S.width===u.width&&S.height===u.height)&&!(!m.clientWidth||!m.clientHeight)){if(x.fit&&(M??=s(),!M.isEmpty())){let E=M.getSize(new F);x.width=E[C.toLowerCase()],x.height=E[A.toLowerCase()],M.getCenter(w.target),y.position.copy(w.target).addScaledVector(x.direction,10+E.length()),y.far=Math.max(200,20+3*E.length()),y.zoom=1,w.update(),x.fit=!1}y.top=Math.max(.01,x.height/2,x.width/(2*_))*1.09,y.bottom=-y.top,y.right=y.top*_,y.left=-y.right,y.updateProjectionMatrix(),t(y),S.width!==u.width&&(S.width=u.width),S.height!==u.height&&(S.height=u.height),D.globalCompositeOperation="copy",D.drawImage(u,0,0),D.globalCompositeOperation="source-over",dy(D,C,A,e.getPixelRatio()),x.dirty=!1}}}return{setEnabled:l,dirty:f,fit:p,render:d,dispose(){l(!1),a=!0}}}var kc=class{constructor(){this.size=new Ve,this.target=new tn(1,1,{colorSpace:kt,depthTexture:new Xn(1,1,En)}),this.material=new ln({depthTest:!1,depthWrite:!1,uniforms:{colors:{value:this.target.texture},depths:{value:this.target.depthTexture},texel:{value:new Ve},radius:{value:1},projection:{value:new Ve},supersample:{value:!1}},vertexShader:`varying vec2 vUv;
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
        }`}),this.quad=new wt(new si(2,2),this.material),this.quad.frustumCulled=!1,this.camera=new Oi}render(e,t,n,s=1){let{x:r,y:o}=e.getDrawingBufferSize(this.size),a=e.getPixelRatio(),c=a<1.5&&r*o<=2097152&&2*Math.max(r,o)<=e.capabilities.maxTextureSize?2:1;this.target.setSize(r*c,o*c);let l=this.material.uniforms;l.texel.value.set(1/(c*r),1/(c*o)),l.radius.value=Math.max(1,Math.round(.68*s*a*c)),l.supersample.value=c===2;let f=2/(c*o*Math.abs(n.projectionMatrix.elements[5])),p=n.far-n.near;n.isOrthographicCamera?l.projection.value.set(f/p,0):l.projection.value.set(f*n.far/p,f);let d=e.getRenderTarget();e.setRenderTarget(this.target);try{e.render(t,n)}finally{e.setRenderTarget(d)}e.render(this.quad,this.camera)}dispose(){this.target.dispose(),this.quad.geometry.dispose(),this.material.dispose()}};function vp(i){let e=[],t={x:[],y:[],z:[]},n=["x","y","z"];for(let l of i){let f=l.object,p=f.geometry;p.boundingBox||p.computeBoundingBox();let d=p.boundingBox.clone().applyMatrix4(f.matrixWorld);if(d.isEmpty()||!Number.isFinite(d.min.lengthSq()+d.max.lengthSq()))continue;let u=d.getCenter(new F),_=d.getSize(new F).multiplyScalar(.5);if(e.push({object:f,center:u,half:_}),!!f.isMesh){for(let M of n)if(_[M]<1e-10){let x=_.x*_.y+_.x*_.z+_.y*_.z;x>0&&t[M].push({record:l,area:x,box:d,center:u,z:u[M]});break}}}for(let l of n){let f=t[l].sort((p,d)=>p.z-d.z);for(let p=0;p<f.length;){let d=p+1,u=f[p];for(;d<f.length&&f[d].z-f[p].z<=8e-6;)f[d].area>u.area&&(u=f[d]),d++;for(;p<d;p++){let _=f[p];if(_===u||!n.every(x=>x===l||u.box.min[x]<=_.box.min[x]&&u.box.max[x]>=_.box.max[x]))continue;let M=Math.sign(_.z-u.z);_.record.sheet={axis:l,side:M,level:u.z,id:[l,M,u.z].join("/")}}}}let s=new F,r=new F,o=new F,a=new F,c=new F;return l=>{if(!e.length)return;l.getWorldDirection(s);let f=l.isPerspectiveCamera,p=l.matrixWorld.elements,d=l.projectionMatrix.elements;for(let S=0;S<3;S++){let y=n[S];c[y]=Math.abs(s[y]),a[y]=s[y]+p[S]*d[8]/d[0]+p[S+4]*d[9]/d[5],o[y]=Math.abs(p[S]/d[0])+Math.abs(p[S+4]/d[5])}let u=1/0,_=0;for(let{object:S,center:y,half:w}of e){if(!S.visible)continue;r.subVectors(y,l.position);let C=s.dot(r),A=c.dot(w);if(C+A<=0)continue;let D=C-A;if(f){for(let E=0;E<3;E++){let P=n[E],U=Math.abs(r[P])-w[P];if(U<=0)continue;let B=o[P]+Math.sign(r[P])*a[P];if(B>0)D=Math.max(D,U/B);else{D=1/0;break}}if(D>C+A+1e-6)continue}u=Math.min(u,D),_=Math.max(_,C+A)}if(!Number.isFinite(u)||!_)return;let M=Math.max(.01,_-u),x=f?Math.max(1e-6,Math.min(1e-4,_*1e-5),u*.9):Math.max(0,u-.03*M),m=_+Math.max(.04,M*(f?.2:.03));!(m>x)||l.near===x&&l.far===m||(l.near=x,l.far=m,l.updateProjectionMatrix())}}var Vu,ae=i=>document.getElementById(i),Xr=i=>window.chrome?.webview?.postMessage(i),G={four:!1,tool:"pointer",classic:!1,records:[],layers:[],selected:null,mode:"original",tab:"layers",isolated:!1,section:!1,sectionAxis:"X",scale:1,unit:"",loading:!1,loaded:!1,warnings:[],filename:"",bytes:0,disposed:!1,grid:!0,penWeight:1,savedViewIndex:-1,ortho:!1,view:"iso"},ua=[],da,fa,vi,An,Lu=new F(0,0,1);function Fs(){vi?.dirty(),Xi()}function Hr(i){i&&!G.loaded||(G.four=i,ae("panes").classList.toggle("four",i),vi.setEnabled(i),i&&!["iso","saved"].includes(G.view)&&Gr("iso"),An?.sync(),Wr())}var gi,Ns=new F(-8,-10,16),ft,dn,ve,at,nn,jn,Us,hs,Zn,Yn,Du,Nu,Cu=!1,Gi=0,Uu=null,ia=null,Vc,Cn=ae("viewport"),qr=new Fo;qr.params.Line.threshold=.035;qr.params.Points.threshold=.05;var Wc=new Ve,aa=new mn(new F(1,0,0),0),Fu=new Set;function sa(i,e,t){let n=ae("loading");n.title=i,ae("loadingDetail").textContent=i+" \xB7 "+e,n.classList.toggle("transferring",t!==void 0),t!==void 0&&n.style.setProperty("--received",100*t+"%")}function Ou(i){return typeof i=="string"?i:i?.error?.message||i?.message||Me("parseError")}function Ep(i){document.body.classList.toggle("immersive",i),vi?.dirty(),at&&ca(),Zn&&(Zn.visible=!i&&G.grid),Yn&&(Yn.visible=!i&&us(G.selected.object)),ae(i?"exitImmersive":"enterImmersive").focus(),Wr()}function la(i){i&&!G.loaded||(window.chrome?.webview?Xr({type:i?"enterImmersive":"exitImmersive"}):i?document.documentElement.requestFullscreen().catch(console.warn):document.fullscreenElement&&document.exitFullscreen().catch(console.warn))}function Xc(i){document.body.classList.contains("immersive")&&la(!1),ae("enterImmersive").disabled=!0,ae("openSnippet").disabled=!0,ae("loading").hidden=!0,ae("error").hidden=!1,ae("errorDetail").textContent=Ou(i),G.loading=!1,G.loaded=!1,ae("status").textContent=Me("previewFailed"),Xr({type:"error",message:Ou(i)})}function Bu(i,e=[]){let t=new Map;for(let s of e){let r=typeof s=="string"?s:[s?.type,s?.message].filter(Boolean).join(" \u2014 ");r&&t.set(r,(t.get(r)||0)+1)}let n=ae("decoderMessages");n.replaceChildren();for(let[s,r]of t){let o=document.createElement("li");o.textContent=r===1?s:s+" (\xD7"+bn(r)+")",n.append(o)}ae("decoderDetails").open=!1,ae("decoderDetails").hidden=t.size===0,G.warnings=[...new Set(i.filter(Boolean))],ae("warnings").hidden=G.warnings.length===0&&t.size===0,ae("warningText").textContent=G.warnings.join("  \xB7  ")}function Hu(i=ve){Vu?.(i),G.mode==="pen"?(da??=new Uc,da.render(ft,dn,i,G.penWeight)):G.mode==="concept"?(fa??=new kc,fa.render(ft,dn,i)):ft.render(dn,i)}function Xi(){Cu||G.disposed||!ft||(Cu=!0,requestAnimationFrame(()=>{Cu=!1,!G.disposed&&(at.update(),G.four&&G.loaded&&!document.body.classList.contains("immersive")&&vi.render(),Hu(),yy())}))}function Tp(){let i=Math.max(1,Cn.clientWidth)/Math.max(1,Cn.clientHeight),e=G.ortho?new di(-6*i,6*i,6,-6,.01,2e4):new en(38,i,.01,2e4);return e.up.set(0,0,1),e}function fy(){Rt.DEFAULT_UP.set(0,0,1),ft=new Cc({antialias:!0,alpha:!0,powerPreference:"high-performance"}),ft.setPixelRatio(Math.min(window.devicePixelRatio,2)),null,ft.outputColorSpace=kt,ft.toneMapping=Ar,ft.toneMappingExposure=1,ft.shadowMap.enabled=!0,ft.shadowMap.type=Ts,ft.localClippingEnabled=!0,Cn.insertBefore(ft.domElement,Cn.firstChild),ft.domElement.tabIndex=-1,dn=new Ni,ve=Tp(),ve.position.set(13,-17,12),_y(ft.domElement),Ip();let i=new Nr(ft),e=new Lc;dn.environment=i.fromScene(e,.04).texture,e.dispose(),i.dispose(),dn.environmentIntensity=.28,dn.add(new Lo(16777215,11515066,.66)),gi=new rs(16777215,1.6),gi.position.copy(Ns),gi.castShadow=!0,gi.shadow.mapSize.set(2048,2048),Object.assign(gi.shadow.camera,{left:-10,right:10,top:10,bottom:-10,near:.1,far:80}),gi.shadow.normalBias=.025,gi.shadow.bias=-2e-4,dn.add(gi);let t=new rs(16777215,.33);t.position.set(10,6,8),dn.add(t),jn=new Pi,dn.add(jn),hs=new wt(new si(2e3,2e3),new Eo({opacity:.16})),hs.receiveShadow=!0,dn.add(hs),Zn=new Oo(20,20,7899287,6452357),Zn.rotation.x=Math.PI/2,Zn.material.transparent=!0,Zn.material.opacity=.19,Zn.material.depthWrite=!1,dn.add(Zn),vi=xp({container:ae("panes"),renderer:ft,drawCamera:Hu,invalidate:Xi,bounds:Wi,maximize(s,r,o){Hr(!1),jc(!0,r.up),ve.copy(r),at.target.copy(o),G.view=s,at.update(),xa(),Wr()}}),Nu=new ResizeObserver(Wr),Nu.observe(Cn),ft.domElement.addEventListener("webglcontextlost",s=>{s.preventDefault(),Xc(Me("contextLost"))});let n=null;ft.domElement.addEventListener("pointerdown",s=>{n={x:s.clientX,y:s.clientY,button:s.button}}),ft.domElement.addEventListener("pointerup",s=>{if(document.body.classList.contains("immersive")||!n||n.button!==0||Math.hypot(s.clientX-n.x,s.clientY-n.y)>5||G.tool!=="pointer")return;let r=ku(s);Yr(r?G.records.find(o=>o.object===r.object):null)}),ft.domElement.addEventListener("pointermove",py),ft.domElement.addEventListener("pointerleave",()=>ae("coords").textContent=""),ft.domElement.addEventListener("dblclick",s=>{let r=ku(s);r&&ga(new Wt().setFromObject(r.object))}),Wr()}var Ru=new mn,zc=new F;function py(i){if(!G.loaded||document.body.classList.contains("immersive"))return;let e=ft.domElement.getBoundingClientRect();Wc.set(2*(i.clientX-e.left)/e.width-1,1-2*(i.clientY-e.top)/e.height),qr.setFromCamera(Wc,ve);let t=["front","back"].includes(G.view)?"y":["right","left"].includes(G.view)?"x":"z";Ru.normal.set(0,0,0)[t]=1,Ru.constant=-jn.position[t];let n=qr.ray.intersectPlane(Ru,zc);n&&zc.sub(jn.position).divideScalar(G.scale),ae("coords").textContent=n?["x","y","z"].map(s=>s+" "+bn(Math.abs(zc[s])<1e-7?0:zc[s])).join("    "):""}function Wr(){if(!ft)return;let i=Math.max(1,Cn.clientWidth),e=Math.max(1,Cn.clientHeight);if(ft.setSize(i,e),ve.view?.enabled&&(ve.view.fullWidth=ve.view.width=i/e),ve.isPerspectiveCamera)ve.aspect=i/e;else{let t=ve.top-ve.bottom;ve.left=-t*i/e/2,ve.right=-ve.left}ve.updateProjectionMatrix(),Xi()}function us(i){for(let e=i;e;e=e.parent)if(!e.visible)return!1;return!0}function Wi(i=!0){let e=new Wt,t=new Wt;for(let n of G.records)i&&!us(n.object)||(n.object.geometry.boundingBox||n.object.geometry.computeBoundingBox(),n.object.geometry.boundingBox&&e.union(t.copy(n.object.geometry.boundingBox).applyMatrix4(n.object.matrixWorld)));return e}function ga(i,e){if(!i||i.isEmpty())return;ve.clearViewOffset();let t=i.getCenter(new F),n=i.getSize(new F),s=Math.max(n.length()/2,.01),r={iso:[1,-1.3,.9],front:[0,-1,1e-4],right:[1,0,1e-4],top:[0,-1e-4,1],left:[-1,0,0],back:[0,1,0],bottom:[0,1e-4,-1]},o=e?new F(...r[e]).normalize():ve.position.clone().sub(at.target).normalize(),a=Math.max(1,Cn.clientWidth)/Math.max(1,Cn.clientHeight),c=new F().crossVectors(ve.up,o).normalize(),l=new F().crossVectors(o,c),f=new F,p=Math.tan(Nn.degToRad((ve.fov||38)/2)),d=.01,u=.01;for(let _ of[i.min.x,i.max.x])for(let M of[i.min.y,i.max.y])for(let x of[i.min.z,i.max.z]){f.set(_,M,x).sub(t);let m=Math.max(Math.abs(f.dot(l)),Math.abs(f.dot(c))/a);u=Math.max(u,m),d=Math.max(d,f.dot(o)+m/p)}ve.isPerspectiveCamera?(d*=1.09,ve.position.copy(t).addScaledVector(o,d),ve.near=Math.max(1e-5,d/2e3),ve.far=Math.max(200,d*100)):(ve.zoom=1,ve.top=u*1.09,ve.bottom=-ve.top,ve.right=ve.top*a,ve.left=-ve.right,ve.position.copy(t).addScaledVector(o,s*4+10),ve.near=1e-5,ve.far=Math.max(200,s*100)),at.target.copy(t),ve.lookAt(t),ve.updateProjectionMatrix(),at.update(),Xi()}function _a(i){nn&&(nn.updateWorldMatrix(!0,!0),ga(Wi(),i))}function ku(i){if(!G.loaded||!ft)return null;let e=ft.domElement.getBoundingClientRect();return Wc.set((i.clientX-e.left)/e.width*2-1,-(i.clientY-e.top)/e.height*2+1),qr.setFromCamera(Wc,ve),qr.intersectObjects(G.records.filter(t=>!Hc(t)&&us(t.object)).map(t=>t.object),!1).find(t=>!G.section||aa.distanceToPoint(t.point)>=0)||null}function Hc(i){if(i.locked)return!0;for(let e=G.layers[i.layerIndex],t=0;e&&t++<=G.layers.length;e=Bs.get(e.parentLayerId))if(e.locked)return!0;return!1}function Gu(i){let e=G.layers[i],t=new Set;for(;e&&!t.has(e.id);){if(!e.on)return!1;t.add(e.id),e=Bs.get(e.parentLayerId)}return!0}function Ap(){let i=ae("liveBounds");if(!i)return;let e=Wi();i.textContent=Me("bounds",e.isEmpty()?Me("noVisible"):Wu(e.getSize(new F).divideScalar(G.scale)))}function Os(){let i=new Map;for(let e of G.records)i.has(e.layerIndex)||i.set(e.layerIndex,Gu(e.layerIndex)),e.object.visible=e.on&&i.get(e.layerIndex)&&(!G.isolated||e===G.selected);Ap(),An?.sync(),Yn&&G.selected&&(Yn.visible=!document.body.classList.contains("immersive")&&us(G.selected.object)),Tn(),Fs()}function my(){G.layers.forEach(i=>i.on=i.initial),G.records.forEach(i=>i.on=i.initial),G.isolated=!1,ae("isolate").classList.remove("active"),Os()}function yp(){G.layers.forEach(i=>i.on=!0),G.records.forEach(i=>i.on=!0),G.isolated=!1,ae("isolate").classList.remove("active"),Os(),_a(),vi.fit()}function Yr(i){if(G.selected=i,Yn&&(dn.remove(Yn),Yn.geometry.dispose(),Yn.material.dispose(),Yn=null),ae("selection").hidden=!i,ae("isolate").disabled=!i,i){let e=new Wt().setFromObject(i.object);Yn=new Bo(e,16776960),dn.add(Yn),Yn.visible=us(i.object);let t=e.getSize(new F).divideScalar(G.scale);ae("selection").textContent=Me("selection",i.name,i.type,Wu(t))}if(An?.sync(),ks(),vi?.dirty(),G.isolated){i||(G.isolated=!1,ae("isolate").classList.remove("active")),Os();return}Tn(),Xi()}function pa(i){return Array.isArray(i)?i:[i]}function gy(i){let e=new Map;i.map((n,s)=>{let r=n.object.userData.attributes?.id||`${n.type}:${n.name}:${s}`,o=e.get(r)||0;return e.set(r,o+1),{record:n,key:`${r}:${o}`}}).sort((n,s)=>n.key<s.key?-1:n.key>s.key?1:0).forEach(({record:n},s)=>{let r=(.57+s*.618033988749895)%1,o=[.53,.61,.47][Math.floor(s/12)%3];n.autoColor=new He().setHSL(r,.62,o,kt)})}function ra(i){i!=="concept"&&(fa?.dispose(),fa=null),i!=="pen"&&(da?.dispose(),da=null),G.mode=i,ae("panes").dataset.mode=i,ae("displayMode").value=i,Cn.dataset.mode=i,ae("penOptions").hidden=i!=="pen",ae("unlitSun").hidden=!["pen","flat","wire"].includes(i);let e=i==="original"||i==="concept",t=e?"original":i;ft.toneMapping=e?Vo:Ar,ft.toneMappingExposure=e?1.45:1,dn.environmentIntensity=e?.48:.28,hs.visible=!["flat","ghosted","pen"].includes(i);for(let n of G.records){if(!n.modes[t]){let s=pa(n.originalMaterial).map(r=>{let o=op(n,r,t);if(n.sheet&&!o.transparent&&!o.wireframe){o===r&&(o=r.clone());let{axis:a,side:c,level:l}=n.sheet;o.polygonOffset=!0,o.onBeforeRender=(f,p,d)=>{let u=c&&c*(d.position[a]-l)<0?1:-1;o.polygonOffsetFactor=u*.025,o.polygonOffsetUnits=u*32}}return o!==r&&Fu.add(o),o});n.modes[t]=Array.isArray(n.originalMaterial)?s:s[0]}n.object.material=n.modes[t],n.object.receiveShadow=n.object.isMesh&&(i==="arctic"||e&&n.object.userData.attributes?.receivesShadows!==!1),pa(n.object.material).forEach(s=>{s.clippingPlanes=G.section?[aa]:[]})}An?.sync(),ks(),Tn(),Fs()}function qc(){let i=ae("sectionAxis").value;aa.normal.set(i==="X"?1:0,i==="Y"?1:0,i==="Z"?1:0);let e=Wi(!1);if(!e.isEmpty()){let t=e.min[i.toLowerCase()],n=e.max[i.toLowerCase()],s=(Number(ae("sectionSlider").value)+100)/200;aa.constant=-(t+(n-t)*s)}for(let t of G.records)pa(t.object.material).forEach(n=>{n&&(n.clippingPlanes=G.section?[aa]:[],n.needsUpdate=!0)});ae("sectionPanel").hidden=!G.section,ae("sectionToggle").classList.toggle("active",G.section),An?.sync(),Fs()}function bp(){G.section=!G.section,qc()}function Cp(i){if(G.ortho===i)return;let e=at.target.clone(),t=ve.position.clone().sub(e),n=Nn.degToRad(ve.fov||38)/2,s=G.ortho?(ve.top-ve.bottom)/(2*ve.zoom):t.length()*Math.tan(n),{near:r,far:o}=ve;jc(i,ve.up),ve.near=r,ve.far=o,i?(ve.top=s,ve.bottom=-s,ve.right=s*Cn.clientWidth/Math.max(1,Cn.clientHeight),ve.left=-ve.right):t.setLength(s/Math.tan(Nn.degToRad(ve.fov)/2)),ve.position.copy(e).add(t),ve.updateProjectionMatrix(),at.target.copy(e),at.update()}function _y(i){let e=null;i.addEventListener("pointerdown",t=>{if(!at.enableRotate||!t.isPrimary||t.pointerType==="touch")return;let n=t.button===2&&t.ctrlKey&&t.shiftKey,s=t.button===2?at.mouseButtons.RIGHT:t.button===0?at.mouseButtons.LEFT:null;if(!n&&(s!==xn.ROTATE||t.shiftKey||t.ctrlKey||t.metaKey))return;t.stopImmediatePropagation(),i.focus({preventScroll:!0}),i.setPointerCapture(t.pointerId);let r=ve.position.clone().sub(at.target),o=n&&ku(t)?.point||at.target.clone(),a=r.length();if(!a)return;let c=new F(1,0,0).applyQuaternion(ve.quaternion),l=Math.hypot(r.x,r.y)<a*1e-5?Math.atan2(c.y,c.x):Math.atan2(r.x,-r.y);e={id:t.pointerId,camera:ve,x:t.clientX,y:t.clientY,pivot:o,azimuth:l,elevation:Math.atan2(r.z,Math.hypot(r.x,r.y)),distance:a,start:ve.position.clone().sub(o),inverse:ve.quaternion.clone().invert(),speed:Math.PI/Math.max(1,i.clientHeight)},Rp()},!0),i.addEventListener("pointermove",t=>{t.pointerType==="touch"&&t.isPrimary&&at.touches.ONE===Pn.ROTATE&&ve.up.copy(Lu);let n=e;if(!n||n.id!==t.pointerId||ve!==n.camera||!at.enableRotate)return;let s=n.azimuth-(t.clientX-n.x)*n.speed,r=Math.PI/2-1e-4,o=Nn.clamp(n.elevation+(t.clientY-n.y)*n.speed,-r,r),a=new gn().setFromEuler(new zn(Math.PI/2-o,0,s,"ZXY"));ve.up.copy(Lu),ve.position.copy(n.start).applyQuaternion(n.inverse).applyQuaternion(a).add(n.pivot),at.target.set(0,0,-n.distance).applyQuaternion(a).add(ve.position),at.update(),Xi()},!0),i.addEventListener("wheel",t=>{e&&e.camera===ve&&(t.preventDefault(),t.stopImmediatePropagation())},{capture:!0,passive:!1});for(let t of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(t,n=>{e?.id===n.pointerId&&(e=null)},!0)}function Rp(){G.view==="saved"&&(ve.near=Math.min(ve.near,Math.max(1e-5,at.target.distanceTo(ve.position)/5e3)),ve.updateProjectionMatrix())}function Ip(){at=new Or(ve,ft.domElement),at.zoomToCursor=!0,at.minDistance=.02,at.maxDistance=1e4,at.addEventListener("change",Xi),at.addEventListener("start",Rp)}function jc(i,e){at.dispose(),G.ortho=i,ve=Tp(),Ip(),ve.up.copy(e).normalize()}function Yc(i){let e=ua[i],t=e.frustum,n=G.scale,s=new F(...e.direction).normalize();jc(e.parallel,new F(...e.up)),ve.position.fromArray(e.location).multiplyScalar(n).add(jn.position);let r=new F;e.target?.every(l=>Number.isFinite(l)&&Math.abs(l)<1e30)&&r.fromArray(e.target).multiplyScalar(n).add(jn.position);let o=r.sub(ve.position).dot(s);at.target.copy(ve.position).addScaledVector(s,o>0?o:n*(t.near+t.far)/2);let a=Cn.clientWidth/Math.max(1,Cn.clientHeight),c=Math.max(t.top-t.bottom,(t.right-t.left)/a);ve.near=n*t.near,ve.far=n*t.far,e.parallel?(ve.top=c*n/2,ve.bottom=-ve.top,ve.right=ve.top*a,ve.left=-ve.right):ve.fov=Nn.radToDeg(2*Math.atan(c/(2*t.near))),ve.setViewOffset(a,1,(t.right+t.left)/(2*c),-(t.top+t.bottom)/(2*c),a,1),at.maxDistance=Math.max(at.maxDistance,at.target.distanceTo(ve.position)*2),at.update(),G.savedViewIndex=i,G.view="saved",xa()}function xy(i){let e=(nn.userData.views||[]).filter(Eu),t=(nn.userData.namedViews||[]).filter(Eu);ua=e.concat(t);let n=ae("savedViews");n.replaceChildren(),G.savedViewIndex=-1;for(let[r,o,a]of[[t,e.length,"namedViews"],[e,0,"viewports"]]){if(!r.length)continue;let c=document.createElement("h3");c.textContent=Me(a),n.append(c),r.forEach((l,f)=>{let p=document.createElement("button");p.dataset.savedView=o+f,p.title=p.textContent=l.name||Me("savedViews"),p.prepend(Ds("views")),p.onclick=()=>{Yc(o+f),An.log(p.title)},n.append(p)})}if(!ua.length)return n.textContent=Me("noViews"),!1;let s=e.findIndex(r=>r.id===i);return Yc(s<0?0:s),!0}function xa(){let i=G.view==="saved",e=i?ua[G.savedViewIndex].name||Me("savedViews"):Me(G.view==="iso"?G.ortho?"parallel":"perspective":G.view);ae("viewTitle").textContent=e,An&&ks();for(let t of ae("savedViews").querySelectorAll("button"))t.setAttribute("aria-pressed",i&&Number(t.dataset.savedView)===G.savedViewIndex);for(let t of document.querySelectorAll("[data-view]"))t.classList.toggle("active",t.dataset.view===G.view),t.setAttribute("aria-pressed",t.dataset.view===G.view);for(let t of document.querySelectorAll("[data-projection]"))t.setAttribute("aria-pressed",t.dataset.projection==="parallel"===G.ortho);document.querySelector('.view-tabs [data-view="iso"]').textContent=G.view==="iso"?e:Me("perspective"),ca(),An?.sync(),Xi()}function ca(){let i=G.view==="saved"||G.view==="iso";at.enableRotate=i;let t=document.body.classList.contains("immersive")?"orbit":G.tool;at.mouseButtons.LEFT=t==="pan"||!i?xn.PAN:t==="orbit"||G.classic?xn.ROTATE:null,at.mouseButtons.RIGHT=i&&!G.classic?xn.ROTATE:xn.PAN,at.touches.ONE=i&&t!=="pan"?Pn.ROTATE:Pn.PAN,ft.domElement.style.cursor=t==="pan"?"grab":t==="orbit"?"move":"default",ae("mouseStyle").textContent=G.classic?Me("classic"):"Rhino"}function Gr(i){G.four&&i!=="iso"&&Hr(!1),!["iso"].includes(i)&&G.tool==="orbit"&&(G.tool="pointer"),(G.view==="saved"||!ve.up.equals(Lu))&&jc(i!=="iso",new F(0,0,1)),G.view=i,Cp(i!=="iso"),_a(i),xa()}function Iu(){Cp(!G.ortho),(!G.ortho||G.view==="saved")&&(G.view="iso"),xa()}var vy=[["X",new F(1,0,0),"#a53129"],["Y",new F(0,1,0),"#216d41"],["Z",new F(0,0,1),"#205f9a"]],Sp=new gn,Pu=new F;function yy(){let i=ae("axes").getContext("2d");i.setTransform(2,0,0,2,0,0),i.clearRect(0,0,72,72),Sp.copy(ve.quaternion).invert(),i.font="bold 11px Segoe UI",i.textAlign="center",i.textBaseline="middle";for(let[e,t,n]of vy){Pu.copy(t).applyQuaternion(Sp);let s=Pu.x,r=-Pu.y;i.beginPath(),i.moveTo(34,36),i.lineTo(34+22*s,36+22*r),i.lineWidth=2,i.strokeStyle=n,i.stroke(),i.lineWidth=2.5,i.strokeStyle="#e9edeb",i.strokeText(e,34+29*s,36+29*r),i.fillStyle=n,i.fillText(e,34+29*s,36+29*r)}}function Wu(i){return`${bn(i.x)} \xD7 ${bn(i.y)} \xD7 ${bn(i.z)}${G.unit?" "+G.unit:Me("modelUnits")}`}function bn(i){return i.toLocaleString(qi,{maximumFractionDigits:Math.abs(i)<1?3:2})}function by(i){let e=i?.modelUnitSystem,t={1:"\u03BCm",2:"mm",3:"cm",4:"m",5:"km",8:"in",9:"ft",10:"mi"};if(typeof e=="number")return t[e]||"";if(e&&typeof e.value=="number")return t[e.value]||"";let n=String(e?.name||e||"");return Object.entries({Millimeters:"mm",Centimeters:"cm",Kilometers:"km",Meters:"m",Inches:"in",Feet:"ft",Microns:"\u03BCm"}).find(([s])=>n.includes(s))?.[1]||""}var Bs=new Map,va=new Set,xi=new Set,ma=null;function ks(){let i=ae("propertiesPanel"),e=G.selected;i.replaceChildren();let t=(r,o)=>{let a=document.createElement("div"),c=document.createElement("span"),l=document.createElement("span");c.textContent=Me(r),l.textContent=o,a.append(c,l),i.append(a)},n=e?G.layers[e.layerIndex]:ma,s=ae("currentLayer");if(s.textContent=n?.name||"",s.title=s.textContent,n?.color&&s.style.setProperty("--swatch","rgb("+[n.color.r,n.color.g,n.color.b].join(",")+")"),e){t("nameHeading",e.name),t("typeHeading",e.type),t("layer",n?.name||"\u2014"),e.color&&t("colorHeading",[e.color.r,e.color.g,e.color.b].join(", "));let r=new Wt().setFromObject(e.object);t("objectBounds",Wu(r.getSize(new F).divideScalar(G.scale)))}else{let r=document.createElement("p");r.textContent=Me("noSelection"),i.append(r)}t("views",ae("viewTitle").textContent),t("projectionLabel",Me(G.ortho?"parallel":"perspective")),t("displayMode",ae("displayMode").selectedOptions[0].textContent)}function zu(i,e){let t=Bs.get(i.parentLayerId);for(let n=0;t&&n<G.layers.length;n++,t=Bs.get(t.parentLayerId))if(e(t))return!0;return!1}var ha=21,_i=ae("tree").parentElement,li=[],Mp=-1,wp=-1,Zc=new Map;function Tn(){ae("countHeading").textContent=Me(G.tab==="layers"?"countHeading":"typeHeading");let i=ae("search").value.trim().toLocaleLowerCase(),e=G.tab==="layers"?G.layers:G.records,t=G.tab==="layers",n=ae("onlyOn").getAttribute("aria-pressed")==="true";ae("nameHeading").textContent=Me(t?"layer":"object");for(let s of["expandTree","collapseTree"])ae(s).hidden=!t,ae(s).disabled=!G.layers.some(r=>va.has(r.id))||!!i;ae("treeSelected").textContent=Me("layerSelected",+!!(t?ma:G.selected)),li=e.filter(s=>i&&!s.name.toLocaleLowerCase().includes(i)||n&&!(t?Gu(s.index):us(s.object))?!1:!t||!!i||!xi.size||!zu(s,r=>xi.has(r.id))),ae("tree").style.height=li.length?li.length*ha+"px":"",ae("treeNote").textContent=Me(G.tab==="layers"?"layerCount":"objectCount",bn(li.length)),Gc(!0)}function Gc(i=!1){let e=ae("tree"),t=Math.min(li.length,Math.floor(_i.scrollTop/ha)),n=Math.max(0,t-6),s=Math.min(li.length,t+Math.ceil(_i.clientHeight/ha)+6);if(!i&&n===Mp&&s===wp)return;Mp=n,wp=s;let r=e.contains(document.activeElement)?document.activeElement:null,o=r?.closest("[data-index]")?.dataset.index,a=document.createElement("div");a.className="tree-window",a.style.top=n*ha+"px",e.replaceChildren(a);for(let c=n;c<s;c++){let l=li[c],f=document.createElement("div");f.className="tree-row",f.setAttribute("role","treeitem"),f.dataset.index=c,f.setAttribute("aria-setsize",li.length),f.setAttribute("aria-posinset",c+1);let p=G.tab==="layers",d=p?Gu(l.index):us(l.object);f.classList.toggle("off",!d),f.classList.toggle("selected",p?l===ma:l===G.selected);let u=document.createElement("input");u.type="checkbox",u.checked=l.on,u.setAttribute("aria-label",Me(p?"showLayer":"showObject")+l.name);let _=document.createElement("label");_.className="lamp",_.append(u,Ds("showAll")),_.title=l.on&&!d&&!G.isolated?Me("disabledLayer"):Me("onHeading");let M=document.createElement("button");M.className="lock",M.title=Me("lock"),M.setAttribute("aria-label",M.title+" "+l.name);let x=p?zu(l,A=>A.locked):Hc({layerIndex:l.layerIndex});M.disabled=x,M.append(Ds(x||l.locked?"locked":"unlocked")),M.setAttribute("aria-pressed",!!l.locked||x),M.onclick=()=>{l.locked=!l.locked,G.selected&&Hc(G.selected)?Yr(null):Tn()},u.addEventListener("change",()=>{l.on=u.checked,Os()});let m=document.createElement("span");m.className="swatch";let S=l.color;m.style.background=G.mode==="color"&&G.tab==="objects"&&l.autoColor?"#"+l.autoColor.getHexString():S?`rgb(${S.r},${S.g},${S.b})`:"#8e9bad";let y=document.createElement("button");y.className="tree-name",y.textContent=l.name,y.title=l.name,y.addEventListener("click",()=>{if(G.tab==="objects")Hc(l)?An.log(Me("lock")):Yr(l);else{ma=l;let A=new Wt;for(let D of G.records){let E=G.layers[D.layerIndex];E&&(E===l||zu(E,P=>P===l))&&us(D.object)&&A.union(new Wt().setFromObject(D.object))}ks(),Tn(),ga(A)}});let w=document.createElement("div");if(w.className="name-cell",G.tab==="layers"){let A=0,D=l.parentLayerId,E=new Set;for(;D&&A<8&&!E.has(D);){E.add(D);let P=Bs.get(D);if(!P)break;A++,D=P.parentLayerId}if(w.style.paddingLeft=A*10+"px",va.has(l.id)&&!ae("search").value.trim()){let P=document.createElement("button");P.textContent=xi.has(l.id)?"\u25B8":"\u25BE",P.className="twist",P.setAttribute("aria-expanded",!xi.has(l.id)),P.setAttribute("aria-label",l.name),P.onclick=()=>{xi.has(l.id)?xi.delete(l.id):xi.add(l.id),Tn()},w.append(P)}}let C=document.createElement("span");C.className="tree-count",C.textContent=G.tab==="layers"?String(Zc.get(l.index)||0):l.type,w.append(y),f.append(w,_,M,m,C),a.append(f),String(c)===o&&(r.tagName==="INPUT"?u:y).focus({preventScroll:!0})}if(!li.length){let c=document.createElement("p");c.className="tree-empty",c.textContent=G.loaded?Me("noMatches"):Me("treeWaiting"),e.append(c)}}function Pp(){Vu=null,ae("metadata").textContent=Me("waiting"),ae("enterImmersive").disabled=!0,ae("openSnippet").disabled=!0,document.body.classList.contains("immersive")&&la(!1),Yr(null),G.isolated=!1;let i=new Set,e=new Set(Fu),t=new Set;nn&&nn.traverse(n=>{n.geometry&&i.add(n.geometry),n.material&&pa(n.material).forEach(s=>e.add(s))}),G.records.forEach(n=>pa(n.originalMaterial).forEach(s=>e.add(s)));for(let n of e){for(let s of Object.values(n||{}))s?.isTexture&&t.add(s);n?.dispose()}t.forEach(n=>n.dispose()),i.forEach(n=>n.dispose()),Fu.clear(),nn&&jn.remove(nn),nn=null,G.records=[],G.layers=[],G.selected=null,G.loaded=!1,Bs.clear(),xi.clear(),va.clear(),ma=null,ae("savedViews").replaceChildren(),ae("coords").textContent="",ae("units").textContent="",ae("search").value="",ae("onlyOn").setAttribute("aria-pressed","false"),ks(),Zc.clear(),_i.scrollTop=0,Tn(),Bu([]),jn.position.set(0,0,0),jn.scale.setScalar(1),Us?.dispose(),Us?.workerSourceURL&&URL.revokeObjectURL(Us.workerSourceURL),Us=null}async function Sy(i,e){Us=new Nc(new Sr).setLibraryPath("./rhino/").setWorkerLimit(1).setSubdivisionLevel(2),Us.manager.setURLModifier(s=>{let r=new URL(s,location.href);return["data:","blob:"].includes(r.protocol)||r.origin===location.origin?s:"data:,"});let t=Us;t.manager.onLoad=()=>{e===Gi&&!G.disposed&&Fs()};let n=await new Promise((s,r)=>t.parse(i,s,r));if(e!==Gi||G.disposed){t.dispose();return}return n}async function oa(i){let e=++Gi;ia?.abort(),ia=new AbortController,clearTimeout(Vc),Pp(),Uu=i,G.filename=i.filename||Me("fallbackName"),G.bytes=i.bytes||0,G.loading=!0,ae("loading").hidden=!1,ae("error").hidden=!0,ae("warnings").hidden=!0,document.title=G.filename,ae("status").textContent=Me("reading"),sa(Me("readFile"),Me("localOnly")),Vc=setTimeout(()=>{e===Gi&&G.loading&&sa(Me("stillLoading"),Me("largeModels"))},25e3);let t="model";try{let n;if(i.transport==="host-chunks")n=await cp(i,{signal:ia.signal,progress:(S,y)=>sa(Me("readHost"),Me("transferProgress",bn(S/1048576),bn(y/1048576)),S/y)});else{let S=await fetch(i.url,{signal:ia.signal,cache:"no-store"});if(!S.ok)throw new Error(Me("readFailed",S.status));n=null?.nativeModel?await null.readModel(S):await S.arrayBuffer()}if(e!==Gi)return;let s=new TextDecoder().decode(new Uint8Array(n,0,Math.min(32,n.byteLength))),r=null;if(!r&&!s.startsWith("3D Geometry File Format"))throw new Error(Me("badHeader"));let o=Number(s.slice(24).trim()),a=r?null:np(n,o),c=o>=50?String(o/10):String(o||"");G.bytes=n.byteLength,sa(Me("parseMeshes"),Me("parseProgress",bn(n.byteLength/1048576))),t="decoder";let l=r?await null.decode(n):await Sy(n,e);if(e!==Gi||G.disposed)return;nn=l,jn.add(nn),G.unit=by(nn.userData.settings),G.layers=(nn.userData.layers||[]).map((S,y)=>({...S,index:y,name:S.name||Me("layerName",y+1),on:S.visible!==!1,initial:S.visible!==!1}));for(let S of G.layers)S.id&&Bs.set(S.id,S),S.parentLayerId&&va.add(S.parentLayerId);ae("units").textContent=G.unit||Me("modelUnits"),nn.traverse(S=>{if(S.isLight){S.visible=!1;return}if(!S.geometry||!(S.isMesh||S.isLine||S.isPoints||S.isSprite))return;let y=S.userData.attributes||{},w=y.mode?.value??y.mode,C=y.visible!==!1&&w!==1&&w!=="ObjectMode_Hidden",A=S.userData.objectType||(S.isMesh?"Mesh":S.isLine?"Curve":"Point"),D={object:S,name:S.name||`${A} ${G.records.length+1}`,type:A,layerIndex:y.layerIndex??0,initial:C,on:C,color:y.drawColor,originalMaterial:S.material,modes:{}};S.castShadow=S.isMesh&&y.castsShadows!==!1,S.receiveShadow=!1,G.records.push(D),Zc.set(D.layerIndex,(Zc.get(D.layerIndex)||0)+1)}),r?null.prepareColors(G.records):(rp(G.records),gy(G.records));let f=nn.userData.warnings||[],p=f.some(S=>S?.type==="missing mesh")?[Me("meshWarning")]:[];if(!G.records.length)throw Bu(p,f),new Error(Me("noGeometry"));nn.updateWorldMatrix(!0,!0),Os();let d=Wi();d.isEmpty()&&(d=Wi(!1),p.push(Me("allHidden")));let u=d.getSize(new F),_=d.getCenter(new F);G.scale=8/Math.max(u.x,u.y,u.z,1e-6),jn.scale.setScalar(G.scale),jn.position.copy(_).multiplyScalar(-G.scale),nn.updateWorldMatrix(!0,!0);let M=Wi(!1);hs.position.z=M.min.z-.015,Zn.position.z=hs.position.z+.005;let x=0;G.records.forEach(S=>{S.object.isMesh&&(x+=(S.object.geometry.index?.count||S.object.geometry.attributes.position?.count||0)/3)}),x>15e5&&p.push(Me("denseMesh"));let m=r?"GLB":"3DM "+c;ae("metadata").replaceChildren();for(let S of[Me("summary",bn(G.records.length),bn(G.layers.length)),Me("triangles",bn(Math.round(x))),null,`${bn(G.bytes/1048576)} MiB \xB7 ${m}`]){let y=document.createElement("div");S===null?y.id="liveBounds":y.textContent=S,ae("metadata").append(y)}if(Ap(),ae("enterImmersive").disabled=!1,ae("openSnippet").disabled=!null&&!window.chrome?.webview,G.loaded=!0,G.loading=!1,Vu=vp(G.records),ra(G.mode),qc(),xy(a)){if(r)Yc(nn.userData.views.length);else if(null?.startView){let S=ua.findIndex(y=>y.name===null.startView);S>=0&&(Yc(S),_a())}}else Gr("iso"),Wi().isEmpty()&&ga(Wi(!1),"iso");ae("loading").hidden=!0,ae("status").textContent=Me("status",bn(G.records.length),bn(Math.round(x))),An.log(G.filename+"  \xB7  "+m+"  \xB7  "+bn(G.bytes/1048576)+" MiB"),ks(),vi.fit(),Bu(p,f),Tn(),Xr({type:"modelLoaded",count:G.records.length})}catch(n){e===Gi&&n.name!=="AbortError"&&(/failed to fetch/i.test(Ou(n))?Xc(t==="decoder"?Me("decoderFailed"):Me("transferFailed")):Xc(n))}finally{e===Gi&&clearTimeout(Vc)}}function My(){ip(ft,Cn,G,Hu);let i=ae("penWeight");try{let y=Number(localStorage.getItem("Rhino3DQL.penWeight"));y>=Number(i.min)&&y<=Number(i.max)&&(i.value=y)}catch{}function e(){G.penWeight=i.valueAsNumber,ae("penValue").value=G.penWeight.toFixed(2)+" px",Fs()}e(),i.oninput=e,i.onchange=()=>{try{localStorage.setItem("Rhino3DQL.penWeight",i.value)}catch{}};function t(y=!1){let w=ae("azimuth"),C=ae("altitude");if(y)gi.position.copy(Ns),w.value=Math.round((Nn.radToDeg(Math.atan2(Ns.x,Ns.y))+360)%360),C.value=Math.round(Nn.radToDeg(Math.asin(Ns.z/Ns.length())));else{let A=Nn.degToRad(w.valueAsNumber),D=Nn.degToRad(C.valueAsNumber);gi.position.set(Math.sin(A)*Math.cos(D),Math.cos(A)*Math.cos(D),Math.sin(D)).multiplyScalar(Ns.length())}ae("azimuthValue").value=w.value+"\xB0",ae("altitudeValue").value=C.value+"\xB0",Bc(),Fs()}ae("azimuth").oninput=ae("altitude").oninput=()=>t();let n=ae("sunDial");function s(y){let w=n.getBoundingClientRect(),C=y.clientX-w.x-w.width/2,A=y.clientY-w.y-w.height/2;Math.hypot(C,A)<3||(ae("azimuth").value=(Math.atan2(C,-A)*180/Math.PI+360)%360,t())}n.onpointerdown=y=>{n.setPointerCapture(y.pointerId),s(y)},n.onpointermove=y=>{n.hasPointerCapture(y.pointerId)&&s(y)},ae("resetSun").onclick=()=>t(!0),t(!0),ae("displayMode").onchange=y=>ra(y.target.value);for(let y of document.querySelectorAll("[data-view]"))y.onclick=()=>Gr(y.dataset.view);let r=ae("viewMenu"),o=r.querySelector("summary");o.title=Me("viewTitleTip"),o.oncontextmenu=y=>{y.preventDefault(),r.open=!0},o.ondblclick=y=>{y.preventDefault(),r.open=!1,Hr(!G.four)},ae("fourView").onclick=()=>Hr(!0),ae("singleView").onclick=()=>Hr(!1);for(let y of r.querySelectorAll("[data-projection]"))y.onclick=()=>{y.dataset.projection==="parallel"!==G.ortho&&Iu()};let a="layers";function c(y){a=y,ae("dockTitle").textContent=ae(y+"Tab").title,ae("propertiesPanel").hidden=y!=="properties",y==="properties"&&ks(),y==="sun"&&Bc();let w=y==="layers"||y==="objects";ae("treePanel").hidden=!w,ae("viewsPanel").hidden=y!=="views",ae("sunPanel").hidden=y!=="sun";for(let C of document.querySelectorAll("[data-panel]")){let A=C.dataset.panel===y;C.classList.toggle("active",A),C.setAttribute("aria-pressed",A)}w&&y!==G.tab&&(G.tab=y,_i.scrollTop=0,Tn())}document.querySelectorAll("[data-panel]").forEach(y=>y.onclick=()=>c(y.dataset.panel));function l(){c(G.tab),p.matches&&f(!1)}document.addEventListener("pointerdown",y=>{r.contains(y.target)||(r.open=!1),a==="views"&&!ae("sidebar").contains(y.target)&&!ae("toggleSidebar").contains(y.target)&&l()}),xa(),ae("resetVisibility").onclick=my,ae("showAll").onclick=yp,ae("allOn").onclick=yp,ae("onlyOn").onclick=()=>{let y=ae("onlyOn");y.setAttribute("aria-pressed",y.getAttribute("aria-pressed")!=="true"),_i.scrollTop=0,Tn()},ae("collapseTree").onclick=()=>{for(let y of va)xi.add(y);Tn()},ae("expandTree").onclick=()=>{xi.clear(),Tn()},ae("unlockAll").onclick=()=>{for(let y of G.layers)y.locked=!1;for(let y of G.records)y.locked=!1;Tn()},ae("sectionToggle").onclick=bp,ae("sectionAxis").onchange=qc,ae("sectionSlider").oninput=qc,ae("search").oninput=()=>{_i.scrollTop=0,Tn()},_i.addEventListener("scroll",()=>Gc(),{passive:!0}),Du=new ResizeObserver(()=>Gc()),Du.observe(_i),ae("tree").addEventListener("keydown",y=>{let w=y.target.closest("[data-index]");if(!w)return;let C=Number(w.dataset.index),A={ArrowUp:C-1,ArrowDown:C+1,Home:0,End:li.length-1}[y.key];A===void 0||A<0||A>=li.length||(y.preventDefault(),_i.scrollTop=Math.max(0,A*ha-_i.clientHeight/2),Gc(),ae("tree").querySelector('[data-index="'+A+'"] '+(y.target.tagName==="INPUT"?"input":"button"))?.focus({preventScroll:!0}))}),ae("enterImmersive").onclick=()=>la(!0),ae("exitImmersive").onclick=()=>la(!1),document.addEventListener("fullscreenchange",()=>Ep(!!document.fullscreenElement));function f(y){document.body.classList.toggle("sidebar-hidden",!y),ae("toggleSidebar").setAttribute("aria-expanded",y),Wr()}let p=matchMedia("(max-width:620px)");f(!p.matches),p.addEventListener("change",()=>f(!p.matches)),ae("toggleSidebar").onclick=()=>f(document.body.classList.contains("sidebar-hidden"));function d(y){document.body.classList.toggle("light",y),Bc(),ae("theme").lastElementChild.textContent=y?Me("dark"):Me("light")}let u;try{u=localStorage.getItem("Rhino3DQL.theme")}catch{}let _=matchMedia("(prefers-color-scheme: light)");d(u?u==="light":_.matches),_.addEventListener("change",()=>{u||d(_.matches)}),ae("theme").onclick=()=>{let y=!document.body.classList.contains("light");u=y?"light":"dark",d(y);try{localStorage.setItem("Rhino3DQL.theme",u)}catch{}},ae("grid").onclick=()=>{G.grid=!G.grid,Zn.visible=G.grid,ae("grid").classList.toggle("active",G.grid),An.sync(),Fs()},ae("isolate").onclick=()=>{G.selected&&(G.isolated=!G.isolated,ae("isolate").classList.toggle("active",G.isolated),Os(),An.sync())};function M(y){f(!0),c(y)}function x(y){y==="orbit"&&!["iso","saved"].includes(G.view)&&Gr("iso"),G.tool=y,ca(),An.sync()}function m(y){if(ve.isOrthographicCamera)ve.zoom=Nn.clamp(ve.zoom*y,.01,2e3);else{let w=ve.position.clone().sub(at.target);ve.position.copy(at.target).add(w.divideScalar(y))}ve.updateProjectionMatrix(),at.update(),Xi()}function S(){_a(),vi.fit()}An=gp({state:G,chooseView:Gr,applyMode:ra,panel:M,setTool:x,zoom:m,fit:S,layout:Hr,zoomSelected:()=>ga(new Wt().setFromObject(G.selected.object)),clear:()=>Yr(null),projection:Iu,hide:()=>{G.selected.on=!1,Yr(null),Os()}}),ae("closeDock").onclick=()=>f(!1);try{G.classic=localStorage.getItem("Rhino3DQL.mouse")==="classic"}catch{}ae("mouseStyle").onclick=()=>{G.classic=!G.classic,ca();try{localStorage.setItem("Rhino3DQL.mouse",G.classic?"classic":"rhino")}catch{}An.log(G.classic?Me("navigation"):Me("mouseTip"))},c("layers"),ca(),ae("closeWarnings").onclick=()=>ae("warnings").hidden=!0,ae("retry").onclick=()=>{Uu&&oa(Uu)},document.addEventListener("keydown",y=>{if(ae("snippetDialog").open)return;if(y.ctrlKey&&y.shiftKey&&y.key.toLowerCase()==="s"){y.preventDefault(),ae("openSnippet").click();return}if(document.body.classList.contains("immersive")){y.key==="Escape"&&(y.preventDefault(),la(!1));return}if(y.key==="Escape"&&G.tool!=="pointer"&&!y.target.closest?.("input,select")){x("pointer"),y.preventDefault();return}if(r.open&&y.key==="Escape"){r.open=!1,r.querySelector("summary").focus(),y.preventDefault();return}if(a==="views"&&y.key==="Escape"){l(),ae(p.matches?"toggleSidebar":G.tab+"Tab").focus(),y.preventDefault();return}if(y.key===" "&&y.target.closest?.("button,summary"))return;if(y.target.closest?.("input,textarea,select,[contenteditable=true]")){y.key==="Escape"&&(y.target.blur(),y.preventDefault());return}if(!(y.ctrlKey||y.altKey||y.metaKey||y.repeat))switch(y.key.toLowerCase()){case" ":case"escape":y.preventDefault(),Xr({type:"close"});break;case"f11":y.preventDefault(),Xr({type:"fullscreen"});break;case"f":S();break;case"f3":y.preventDefault(),M("properties");break;case"f7":y.preventDefault(),ae("grid").click();break;case"/":y.preventDefault(),ae("commandInput").focus();break;case"s":bp();break;case"o":Iu();break;case"t":ae("toggleSidebar").click();break;case"w":ra(G.mode==="wire"?"original":"wire");break;case"c":ra(G.mode==="color"?"original":"color");break;case"i":ae("isolate").click();break;case"1":case"2":case"3":case"4":Gr(["iso","front","right","top"][Number(y.key)-1]);break}}),window.addEventListener("beforeunload",Lp)}function Lp(){G.disposed||(G.disposed=!0,Gi++,ia?.abort(),clearTimeout(Vc),Pp(),vi?.dispose(),fa?.dispose(),da?.dispose(),Du?.disconnect(),at?.dispose(),Nu?.disconnect(),dn?.environment?.dispose(),hs?.geometry.dispose(),hs?.material.dispose(),Zn?.geometry.dispose(),Zn?.material.dispose(),ft?.dispose())}try{if(Yu(),fy(),My(),Tn(),null)ae("enterImmersive").hidden=!document.fullscreenEnabled,oa(null.message);else if(window.chrome?.webview)window.chrome.webview.addEventListener("message",i=>{i.data?.type==="load"?oa(i.data):i.data?.type==="immersiveChanged"?Ep(i.data.active):hp(i.data)}),Xr({type:"ready"});else{let i=new URLSearchParams(location.search).get("model");i?oa({url:i,filename:decodeURIComponent(i.split("/").pop()),bytes:0}):sa(Me("waitForHost"),Me("openInExplorer"))}window.__rhinoViewer={state:G,loadModel:oa,dispose:Lp,fitAll:_a,get scene(){return dn},get camera(){return ve}}}catch(i){Xc(Me("graphicsError",i.message))}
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
