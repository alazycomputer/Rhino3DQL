param([Parameter(Mandatory=$true)][string]$Setup)
$ErrorActionPreference = 'Stop'
$setupPath = (Resolve-Path -LiteralPath $Setup).Path
$assembly = [Reflection.Assembly]::LoadFrom($setupPath)
$entry = $assembly.GetType('Rhino3DQL.Setup.Program', $true).GetMethod('RunInstall', [Reflection.BindingFlags]'Static,NonPublic')
$version = $assembly.GetName().Version.ToString(3)
$fixtures = Join-Path ([IO.Path]::GetTempPath()) ('Rhino3DQL-setup-test-' + [guid]::NewGuid())
$current = 'QuickLook.Plugin.Rhino3DQL'
$original = 'QuickLook.Plugin.Rhino3dmViewer'
function Check($condition, $message) { if (!$condition) { throw $message } }
function Fixture($case) {
    $folder = Join-Path (Join-Path $fixtures $case) 'QuickLook.Plugin'
    [IO.Directory]::CreateDirectory($folder) | Out-Null
    [IO.File]::WriteAllText((Join-Path $folder 'unrelated.txt'), 'keep')
    return $folder
}
function AddViewer($root,$id,$number) {
    $folder = Join-Path $root $id
    [IO.Directory]::CreateDirectory($folder) | Out-Null
    [IO.File]::WriteAllText((Join-Path $folder 'QuickLook.Plugin.Metadata.config'), "<Metadata><Namespace>$id</Namespace><Version>$number</Version></Metadata>")
    [IO.File]::WriteAllText((Join-Path $folder 'previous.txt'), $number)
}
function Install($root, [bool]$approve=$true, [bool]$closed=$true) {
    $script:prompts = @()
    $script:success = $false
    $ask = [Func[string,bool]]{param($message) $script:prompts += $message; return $approve }
    $exitQuickLook = [Func[bool]]{ return $closed }
    $finish = [Action[string]]{param($message) $script:success=$true }
    $entry.Invoke($null,@($root.PSObject.BaseObject,$ask.PSObject.BaseObject,$exitQuickLook.PSObject.BaseObject,$finish.PSObject.BaseObject))
}
function AssertInstalled($root) {
    $xml = [xml][IO.File]::ReadAllText((Join-Path $root "$current\QuickLook.Plugin.Metadata.config"))
    Check ($xml.Metadata.Version -eq $version -and $xml.Metadata.Namespace -eq $current) 'Incorrect installed metadata'
    Check (Test-Path -LiteralPath (Join-Path $root "$current\Assets\rhino\rhino3dm.wasm")) 'Incomplete package'
    Check (!(Test-Path -LiteralPath (Join-Path $root $original))) 'The original viewer is still active'
    Check (!(Test-Path -LiteralPath (Join-Path $root "$current\previous.txt"))) 'Obsolete files survived replacement'
    Check ([IO.File]::ReadAllText((Join-Path $root 'unrelated.txt')) -eq 'keep') 'An unrelated file changed'
}
foreach ($case in 'clean','older','same','original','both') {
    $root = Fixture $case
    $old = @{}
    if ($case -in 'older','both') { $old[$current]='0.1.0' }
    if ($case -eq 'same') { $old[$current]=$version }
    if ($case -in 'original','both') { $old[$original]='1.0.2' }
    foreach ($id in $old.Keys) { AddViewer $root $id $old[$id] }
    Install $root $false
    Check (!$script:success -and $script:prompts.Count -eq 1) "Cancellation failed ($case)"
    foreach ($id in $old.Keys) {
        Check ($script:prompts[0].Contains($old[$id])) 'Confirmation omitted an installed version'
        Check (Test-Path (Join-Path $root "$id\previous.txt")) 'Cancellation changed an installed plugin'
    }
    $history = Join-Path (Split-Path $root) 'Rhino3DQL setup backups'
    Check (!(Test-Path $history)) 'Cancellation created install data'
    Install $root $true $false
    Check (!$script:success -and !(Test-Path $history)) 'Cancelling at the exit prompt changed the installation'
    Install $root
    Check $script:success "Installation failed ($case)"
    AssertInstalled $root
    $backup = (Get-ChildItem -LiteralPath $history -Directory).FullName
    foreach ($id in $old.Keys) {
        Check ([IO.File]::ReadAllText((Join-Path $backup "$id\previous.txt")) -eq $old[$id]) 'Incomplete backup'
    }
    Write-Host "PASS $case (cancel, confirm, install, backup)"
}
$root = Fixture 'locked'
AddViewer $root $current '0.1.0'
AddViewer $root $original '1.0.2'
# Lock a directory handle so Windows rejects the second move after the first succeeds.
Add-Type -TypeDefinition @'
using System;
using System.Runtime.InteropServices;
using Microsoft.Win32.SafeHandles;
public static class DirectoryLock {
    [DllImport("kernel32.dll", CharSet=CharSet.Unicode, SetLastError=true)]
    public static extern SafeFileHandle CreateFile(string path, uint access, uint share, IntPtr security, uint mode, uint flags, IntPtr template);
}
'@
$handle = [DirectoryLock]::CreateFile((Join-Path $root $original),0,3,[IntPtr]::Zero,3,0x02000000,[IntPtr]::Zero)
try {
    Check (!$handle.IsInvalid) 'Could not lock test directory'
    $failed = $false
    try { Install $root } catch { $failed = $true }
    Check ($failed -and !$script:success) 'Locked installation reported success'
    foreach ($id in $current,$original) { Check (Test-Path (Join-Path $root "$id\previous.txt")) 'Rollback lost an old viewer' }
} finally { $handle.Dispose() }
Install $root
AssertInstalled $root
Write-Host 'PASS locked directory, rollback, retry'

$root = Fixture 'interrupted'
AddViewer $root $current '0.1.0'
$pending = Join-Path (Split-Path $root) 'Rhino3DQL setup backups\pending'
[IO.Directory]::CreateDirectory($pending) | Out-Null
[IO.Directory]::Move((Join-Path $root $current),(Join-Path $pending $current))
[IO.File]::WriteAllText((Join-Path $pending 'activating'),$current)
AddViewer $root $current $version
Install $root
Check ($script:prompts.Count -eq 2 -and $script:prompts[1].Contains('0.1.0')) 'Interrupted setup was not recovered before confirmation'
AssertInstalled $root
Write-Host 'PASS interrupted installation recovery'
