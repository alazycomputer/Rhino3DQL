param(
    [Parameter(Mandatory=$true)][string]$Model,
    [Parameter(Mandatory=$true)][string]$Package
)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName PresentationFramework,WindowsBase,System.Web.Extensions,System.IO.Compression.FileSystem
$root = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$qa = Join-Path $root ('dist\snippet-test-' + [Guid]::NewGuid().ToString('N'))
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
    $deadline=[DateTime]::UtcNow.AddSeconds(120)
    while ([DateTime]::UtcNow -lt $deadline) {
        Pump
        $script:web=$type.GetField('web',$flags).GetValue($preview)
        if($web -and $web.CoreWebView2 -and (Evaluate 'window.__rhinoViewer?.state.loaded && __rhinoViewer.state.records.length>0') -eq 'true') { return }
    }
    throw 'Model did not load'
}
$path = Join-Path $qa 'Village.测试.3dm'
Copy-Item -LiteralPath $Model -Destination $path
$preview = [Activator]::CreateInstance($type,@($path.PSObject.BaseObject))
$window = New-Object Windows.Window
$window.Width=1120; $window.Height=760; $window.Left=-2000; $window.Top=0; $window.ShowInTaskbar=$false; $window.ShowActivated=$false
$window.Content=$preview
try {
    $window.Show()
    WaitForModel
    [void](Evaluate "window.el=id=>document.getElementById(id);window.s=__rhinoViewer.state;window.cam=__rhinoViewer.camera;window.pos=cam.position.clone();window.set=(id,value)=>{el(id).value=value;el(id).dispatchEvent(new Event('change'))}")
    Add-Type -AssemblyName System.Drawing
    function Export([string]$format,[string]$scale,[int]$quality) {
        [void](Evaluate "if(!el('snippetDialog').open)el('openSnippet').click();set('snippetFormat','$format');set('snippetScale','$scale');el('jpegQuality').value=$quality;el('saveSnippet').click()")
        $end = [DateTime]::UtcNow.AddSeconds(90)
        do {
            Pump
            $message = (Evaluate "el('snippetStatus').textContent") | ConvertFrom-Json
            if ($message -like 'Saved *') { break }
            if ($message -notlike 'Saving*' -or [DateTime]::UtcNow -gt $end) { throw "Export failed: $message" }
        } while ($true)
        $name = $message.Substring(6)
        if ($name -notmatch ('^Village\.测试_Snippet_\d{8}_\d{6}_\d{3}\.'+$format+'$')) { throw "Unexpected filename $name" }
        $file = Join-Path $qa $name
        $img = [Drawing.Image]::FromFile($file)
        try {
            $expected=[Drawing.Imaging.ImageFormat]::Png
            if($format -eq 'jpg'){$expected=[Drawing.Imaging.ImageFormat]::Jpeg}
            if($format -eq 'tiff'){$expected=[Drawing.Imaging.ImageFormat]::Tiff}
            if($img.RawFormat.Guid -ne $expected.Guid){throw 'Wrong file encoding'}
            $size=(Evaluate "Array.from([el('viewport').firstElementChild.width,el('viewport').firstElementChild.height],n=>Math.floor(n*$scale))") | ConvertFrom-Json
            if($size[0] -ne $img.Width -or $size[1] -ne $img.Height){throw "Incorrect output dimensions $($img.Width) x $($img.Height)"}
            Write-Host "PASS $name $($img.Width) x $($img.Height)"
        } finally {$img.Dispose()}
        if ((Evaluate "cam===__rhinoViewer.camera && pos.distanceTo(cam.position)<.00001") -ne 'true'){throw 'Export moved the camera'}
        return $file
    }
    $png=Export 'png' '1' 92
    $tiff=Export 'tiff' '1' 92
    $jpegLow=Export 'jpg' '2' 20
    $jpegHigh=Export 'jpg' '2' 95
    if ((Get-Item -LiteralPath $jpegHigh).Length -le (Get-Item -LiteralPath $jpegLow).Length){throw 'JPEG quality did not change encoding'}
    [void](Evaluate "el('closeSnippet').click();set('displayMode','pen')")
    $captures = @{}
    foreach ($mode in @('technical','wire','artistic','xray','arctic')) {
        [void](Evaluate "set('displayMode','$mode')")
        $file=Export 'png' '1' 92
        $hash=(Get-FileHash -LiteralPath $file).Hash
        if ($captures.ContainsKey($hash)) { throw "Identical frames in $mode and $($captures[$hash])" }
        $captures[$hash]=$mode
    }
    Write-Host "PASS distinct Technical, Wireframe, Artistic, X-Ray and Arctic images."
    [void](Evaluate "set('displayMode','pen')")
    $pen=Export 'png' '2' 92
    $small=Export 'png' '0.5' 92
    $large=Export 'png' '3' 92
    # Simulate a model folder becoming unavailable after preview opens.
    $modelField = $type.GetField('path',$flags)
    try {
        $modelField.SetValue($preview,(Join-Path $qa 'unavailable\village.3dm'))
        [void](Evaluate "el('saveSnippet').click()")
        $deadline=[DateTime]::UtcNow.AddSeconds(45)
        do {
            Pump
            $saving=Evaluate "el('saveSnippet').disabled"
            if ([DateTime]::UtcNow -gt $deadline){throw 'Save failure was not reported'}
        } while($saving -eq 'true')
        if ((Evaluate "el('snippetStatus').textContent.startsWith('Couldn')") -ne 'true'){throw 'Missing save error'}
    } finally { $modelField.SetValue($preview,$path) }
    $retry=Export 'png' '0.5' 92
    [void](Evaluate "el('closeSnippet').click()")
    if ((Evaluate "s.mode==='pen' && !el('snippetDialog').open") -ne 'true'){throw 'Preview did not resume'}
    $modelHash = (Get-FileHash -LiteralPath $Model).Hash
    if((Get-FileHash -LiteralPath $path).Hash -ne $modelHash){throw 'Export changed the source model'}
    if((Get-ChildItem -LiteralPath $qa -Filter '*.tmp').Count){throw 'Partial output remained'}
    Write-Host "Exports verified in $qa"
} finally {$preview.Dispose();$window.Close()}
