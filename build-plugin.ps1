param([switch]$RebuildWeb)
$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot
if ($RebuildWeb) {
    npm ci
    if ($LASTEXITCODE -ne 0) { throw 'npm ci failed' }
    npm run build:web
    if ($LASTEXITCODE -ne 0) { throw 'Web build failed' }
}
dotnet build .\QuickLook.Plugin.Rhino3dmViewer.csproj -c Release
if ($LASTEXITCODE -ne 0) { throw 'Plugin build failed' }
$output = Join-Path $PSScriptRoot 'bin\Release\net48'
$stage = Join-Path $PSScriptRoot 'dist\Rhino3DQL'
if (Test-Path $stage) {
    $resolved = (Resolve-Path -LiteralPath $stage).Path
    if ($resolved -ne [IO.Path]::Combine($PSScriptRoot, 'dist', 'Rhino3DQL') -or
        ((Get-Item -LiteralPath $stage).Attributes -band [IO.FileAttributes]::ReparsePoint)) { throw 'Unexpected staging path' }
    Remove-Item -LiteralPath $resolved -Recurse -Force
}
New-Item -ItemType Directory -Path $stage -Force | Out-Null
foreach ($name in @('QuickLook.Plugin.Rhino3DQL.dll','Microsoft.Web.WebView2.Core.dll','Microsoft.Web.WebView2.Wpf.dll','QuickLook.Plugin.Metadata.config','Assets','runtimes','LICENSES','LICENSE')) {
    Copy-Item -LiteralPath (Join-Path $output $name) -Destination $stage -Recurse
}
$metadata = ([xml](Get-Content -LiteralPath (Join-Path $stage 'QuickLook.Plugin.Metadata.config') -Raw)).Metadata
$version = $metadata.Version
$assembly = [Reflection.AssemblyName]::GetAssemblyName((Join-Path $stage 'QuickLook.Plugin.Rhino3DQL.dll'))
$viewerVersion = (Get-Content -LiteralPath (Join-Path $PSScriptRoot 'package.json') -Raw | ConvertFrom-Json).version
if ($assembly.Name -cne $metadata.Namespace -or $assembly.Version.ToString(3) -ne $version -or $viewerVersion -ne $version) {
    throw 'The plugin assembly, metadata and viewer versions must match.'
}
$zip = Join-Path $PSScriptRoot ('dist\QuickLook.Plugin.Rhino3DQL_v' + $version + '.zip')
Compress-Archive -Path "$stage\*" -DestinationPath $zip -Force
Add-Type -AssemblyName System.IO.Compression.FileSystem
$archive = [IO.Compression.ZipFile]::OpenRead($zip)
try {
    $files = @($archive.Entries | Where-Object { $_.Length -gt 0 } | ForEach-Object { $_.FullName.Replace('\','/') })
    foreach ($name in @('QuickLook.Plugin.Metadata.config', 'QuickLook.Plugin.Rhino3DQL.dll', 'Assets/viewer.html',
            'Assets/viewer.bundle.js', 'Assets/viewer.css', 'Assets/rhino/rhino3dm.js', 'Assets/rhino/rhino3dm.wasm')) {
        if ($files -cnotcontains $name) { throw "Missing package entry $name" }
    }
    if ($files -match '(^|/)QuickLook\.Common\.dll$|\.(exe|3dm|pdb)$') { throw 'Unexpected files in plugin package.' }
} finally {
    $archive.Dispose()
}
$plugin = [IO.Path]::ChangeExtension($zip, '.qlplugin')
Move-Item -LiteralPath $zip -Destination $plugin -Force
Write-Host "Created $plugin"
