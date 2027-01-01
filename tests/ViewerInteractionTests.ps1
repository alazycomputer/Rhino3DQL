param(
    [Parameter(Mandatory=$true)][string]$Model,
    [Parameter(Mandatory=$true)][string]$Package,
    [switch]$ExpectDecoderDetails,
    [switch]$SkipImmersive
)
# Run with Windows PowerShell -STA against a model with more than 1,200 previewable objects.
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName PresentationFramework,WindowsBase,System.Web.Extensions,System.IO.Compression.FileSystem
$root = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$qa = Join-Path $root ('dist\qa-' + $PID)
[IO.Directory]::CreateDirectory($qa) | Out-Null
$plugin = (Resolve-Path -LiteralPath $Package).Path
[IO.Compression.ZipFile]::ExtractToDirectory($plugin,$qa)
$env:WEBVIEW2_USER_DATA_FOLDER = Join-Path $qa 'browser-data'
$env:WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS = '--enable-unsafe-swiftshader'
[void][Reflection.Assembly]::LoadFrom((Join-Path $root 'lib\QuickLook.Common.dll'))
foreach($dll in @('Microsoft.Web.WebView2.Core.dll','Microsoft.Web.WebView2.Wpf.dll','QuickLook.Plugin.Rhino3DQL.dll')) {
    $assembly = [Reflection.Assembly]::LoadFrom((Join-Path $qa $dll))
}
$flags = [Reflection.BindingFlags]'Instance,NonPublic'
$static = [Reflection.BindingFlags]'Static,NonPublic'
$type = $assembly.GetType('QuickLook.Plugin.Rhino3DQL.RhinoPreview',$true)
$lang = $assembly.GetType('QuickLook.Plugin.Rhino3DQL.PreviewLanguage',$true)
# Direct the test instance's settings into the disposable package extraction.
$lang.GetField('Folder',$static).SetValue($null,$qa)
$lang.GetField('SettingsFile',$static).SetValue($null,(Join-Path $qa 'language.txt'))
$setLanguage = $lang.GetMethod('SetPreference',$static)
[void]$setLanguage.Invoke($null,@('en'))
function Pump {
    $frame = New-Object Windows.Threading.DispatcherFrame
    $frameTimer = New-Object Windows.Threading.DispatcherTimer
    $frameTimer.Interval = [TimeSpan]::FromMilliseconds(80)
    $frameTimer.Add_Tick({ $frameTimer.Stop(); $frame.Continue = $false })
    $frameTimer.Start()
    [Windows.Threading.Dispatcher]::PushFrame($frame)
}
function Evaluate([string]$expression) {
    $op = $web.CoreWebView2.ExecuteScriptAsync($expression)
    while (-not $op.IsCompleted) { Pump }
    $op.GetAwaiter().GetResult()
}
function WaitForModel {
    $deadline = [DateTime]::UtcNow.AddSeconds(150)
    while ([DateTime]::UtcNow -lt $deadline) {
        Pump
        $script:web = $type.GetField('web',$flags).GetValue($preview)
        if ($web -and $web.CoreWebView2) {
            $count = Evaluate "window.__rhinoViewer?.state.loaded ? __rhinoViewer.state.records.length : 0"
            if ([int]$count -gt 0) { return [int]$count }
        }
    }
    throw 'Timed out waiting for geometry in the packaged viewer'
}
$path = (Resolve-Path -LiteralPath $Model).Path
$preview = [Activator]::CreateInstance($type,@($path.PSObject.BaseObject))
$window = New-Object Windows.Window
$window.Width=1120; $window.Height=760; $window.Left=-2000; $window.Top=0; $window.ShowInTaskbar=$false; $window.ShowActivated=$false
$window.Content=$preview
try {
    $window.Show()
    $objectCount = WaitForModel
    if ($objectCount -le 1200) { throw 'Use a model with more than 1,200 objects' }
    function Check([string]$expression) {
        $result = Evaluate $expression
        if ($result -ne 'true') { throw "Check failed ($result): $expression" }
    }
    function WaitFor([string]$expression) {
        $until = [DateTime]::UtcNow.AddSeconds(10)
        do {
            Pump
            if ((Evaluate $expression) -eq 'true') { return }
        } while ([DateTime]::UtcNow -lt $until)
        throw "Timed out: $expression"
    }
    [void](Evaluate "window.el=id=>document.getElementById(id);window.s=__rhinoViewer.state;window.list=el('tree').parentElement;el('showAll').click();window.fullBounds=el('liveBounds').textContent")
    $expectedVersion = $assembly.GetName().Version.ToString(3)
    Check "el('pluginVersion').textContent==='Rhino3DQL v$expectedVersion' && !el('pluginUpdate').hidden && !el('autoUpdates').parentElement.hidden"
    [void](Evaluate "window.command=name=>{const c=el('commandInput');c.focus();c.value=name;c.dispatchEvent(new Event('input'));c.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true}));};command('4View')")
    WaitFor "s.four && document.querySelectorAll('.aux-view canvas').length===3 && Array.from(document.querySelectorAll('.aux-view canvas')).every(c=>c.width===el('viewport').firstElementChild.width)"
    Check "s.modes.top==='wire' && s.modes.front==='shaded' && s.modes.right==='shaded' && el('displayMode').options.length===13"
    [void](Evaluate "command('Concept')")
    Check "s.mode==='concept' && el('panes').dataset.mode==='concept' && el('penOptions').hidden"
    [void](Evaluate "document.querySelector('.aux-view.front .aux-title').dispatchEvent(new MouseEvent('dblclick'));")
    Check "!s.four && s.view==='front' && __rhinoViewer.camera.isOrthographicCamera && !document.querySelector('.aux-view')"
    [void](Evaluate "window.frontEye=__rhinoViewer.camera.position.clone();command('4View');document.querySelector('.aux-view.top .aux-title').click();")
    Check "s.four && s.activeViewport==='top' && s.view==='top' && s.mode==='wire' && s.modes.iso==='concept'"
    [void](Evaluate "document.querySelector('.aux-view.front .aux-title').click();command('MaxViewport');")
    Check "!s.four && s.activeViewport==='front' && frontEye.distanceTo(__rhinoViewer.camera.position)<1e-5"
    [void](Evaluate "command('TwoPointPerspective');")
    Check "s.twoPoint && !s.ortho && Math.abs(__rhinoViewer.camera.getWorldDirection(frontEye.clone()).z)<1e-6"
    [void](Evaluate "command('UndoView');")
    Check "s.view==='front' && !s.twoPoint && s.ortho && s.canRedoView"
    [void](Evaluate "command('RedoView');")
    Check "s.twoPoint && s.canUndoView"
    [void](Evaluate "command('Z');")
    Check "s.tool==='zoomWindow' && !!document.querySelector('.zoom-overlay')"
    [void](Evaluate "command('ZT');")
    Check "s.tool==='zoomTarget' && document.querySelectorAll('.zoom-overlay').length===1"
    [void](Evaluate "document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}))")
    Check "s.tool==='pointer' && !document.querySelector('.zoom-overlay') && s.loaded"
    Write-Host "PASS active view, preserved camera, two-point projection, view history, zoom tools and cancellation."
    [void](Evaluate "command('Perspective');command('_ZE');command('Rendered');el('commandInput').blur();el('objectsTab').click()")
    Check "s.mode==='original' && !s.ortho && el('commandList').hidden"
    [void](Evaluate "el('tree').querySelector('.lock').click();el('tree').querySelector('.tree-name').click()")
    Check "s.records[0].locked && !s.selected"
    [void](Evaluate "el('unlockAll').click();el('tree').querySelector('.tree-name').click();el('propertiesTab').click()")
    Check "s.selected===s.records[0] && !el('propertiesPanel').hidden && el('propertiesPanel').textContent.includes(s.selected.name)"
    Write-Host "PASS 4View, Concept, maximize, command aliases, selection locks and properties."
    [void](Evaluate "el('objectsTab').click();el('tree').querySelectorAll('.tree-name')[1].dispatchEvent(new MouseEvent('click',{bubbles:true,shiftKey:true}));el('propertiesTab').click()")
    Check "s.selection.size===2 && el('propertiesPanel').textContent.includes('Selected objects') && !!el('copyProperties')"
    [void](Evaluate "el('isolate').click()")
    Check "s.isolated && s.records.filter(r=>r.object.visible).length===2"
    [void](Evaluate "el('isolate').click();command('SelAll')")
    Check "s.selection.size===s.records.length"
    [void](Evaluate "command('Invert');command('Distance')")
    Check "!s.selected && !s.selection.size && s.tool==='distance' && !document.querySelector('.measure-layer').hidden"
    [void](Evaluate "document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));el('sectionToggle').click();el('sectionAdd').click();")
    Check "s.tool==='pointer' && s.section && el('sectionList').options.length===2"
    [void](Evaluate "el('sectionBox').click();el('sectionMore').click();el('sectionScope').click()")
    Check "el('sectionList').options.length===6 && el('sectionScope').checked"
    [void](Evaluate "el('sectionReset').click();el('sectionToggle').click();el('displaySettingsTab').click();command('Technical')")
    Check "!s.section && s.mode==='technical' && !el('penOptions').hidden && !el('displayPanel').hidden"
    [void](Evaluate "el('syncModes').click()")
    Check "Object.values(s.modes).every(mode=>mode==='technical')"
    [void](Evaluate "el('resetDisplay').click();command('Rendered');el('commandInput').blur()")
    Check "s.mode==='original' && s.modes.top==='wire' && !s.selection.size"
    Write-Host "PASS multi-select, multi-isolate, select all, invert, measurement, section box, display sync and reset."
    [void](Evaluate "el('objectsTab').click();list.scrollTop=list.scrollHeight")
    WaitFor "!!el('tree').querySelector('[data-index=' + CSS.escape(String(s.records.length-1)) + ']')"
    Check "el('tree').querySelectorAll('.tree-row').length < 100"
    [void](Evaluate "el('tree').lastElementChild.lastElementChild.querySelector('button').click();el('isolate').click();")
    Check "s.isolated && s.selected === s.records.at(-1) && s.records.filter(r=>r.object.visible).length === 1"
    [void](Evaluate "el('tree').lastElementChild.lastElementChild.previousElementSibling.querySelector('button').click()")
    Check "s.selected === s.records.at(-2) && s.selected.object.visible && el('liveBounds').textContent === 'Visible bounds: ' + el('selection').textContent.split(' · Bounds ').at(-1)"
    [void](Evaluate "el('tree').lastElementChild.lastElementChild.previousElementSibling.querySelector('input').click()")
    Check "el('liveBounds').textContent.includes('No visible geometry')"
    [void](Evaluate "el('showAll').click()")
    Check "el('liveBounds').textContent === fullBounds"
    [void](Evaluate "el('search').value=s.records.at(-1).name;el('search').dispatchEvent(new Event('input'))")
    Check "list.scrollTop === 0 && el('tree').querySelector('.tree-name').textContent.toLowerCase().includes(el('search').value.toLowerCase())"
    [void](Evaluate "el('search').value='';el('search').dispatchEvent(new Event('input'))")
    if ($ExpectDecoderDetails) {
        Check "!el('decoderDetails').hidden && el('decoderMessages').children.length > 0"
        Write-Host (Evaluate "el('decoderMessages').textContent.slice(0,400)")
    }
    if ($SkipImmersive) {
        Write-Host "PASS $($objectCount) objects, bounded row count, last-row isolation and live dimensions. Skipped monitor takeover."
        return
    }
    [void](Evaluate "window.savedCamera=__rhinoViewer.camera;window.savedSelected=s.selected;el('enterImmersive').click()")
    WaitFor "document.body.classList.contains('immersive')"
    $full = $type.GetField('immersiveWindow',$flags).GetValue($preview)
    if ($full.WindowStyle -ne 'None' -or $full.ResizeMode -ne 'NoResize') { throw 'Native window frame is visible' }
    Check "innerWidth === screen.width && innerHeight === screen.height"
    Check "Array.from(document.querySelectorAll('button,input,select,summary,canvas')).filter(e=>e.getClientRects().length).every(e=>e===el('exitImmersive')||e===el('viewport').firstElementChild) && el('exitImmersive').getClientRects().length === 1"
    [void](Evaluate "el('exitImmersive').click()")
    WaitFor "!document.body.classList.contains('immersive') && el('enterImmersive').getClientRects().length === 1"
    Check "savedCamera === __rhinoViewer.camera && savedSelected === s.selected && s.loaded"
    if ($type.GetField('immersiveWindow',$flags).GetValue($preview) -or !$preview.Children.Contains($web)) { throw 'Preview did not return to its owner' }
    [void](Evaluate "el('enterImmersive').click()")
    WaitFor "document.body.classList.contains('immersive')"
    [void](Evaluate "document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}))")
    WaitFor "!document.body.classList.contains('immersive') && savedCamera === __rhinoViewer.camera"
    Write-Host "PASS $($objectCount) objects, bounded row count, last-row isolation, live dimensions, monitor-sized immersive view and preserved preview."
} finally { $preview.Dispose(); $window.Close() }
