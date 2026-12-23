[CmdletBinding()]
param([Parameter(Mandatory)][string]$Space)
$ErrorActionPreference = 'Stop'
$target = Get-Item -LiteralPath $Space
if (!$target.PSIsContainer) { throw "Expected an existing space folder" }
$library = Join-Path $target.FullName 'Library'
$source = Join-Path $PSScriptRoot '../extensions/StudyMath'
foreach ($item in 'StudyMath','StudyMath.md') {
    if (Test-Path -LiteralPath (Join-Path $library $item)) {
        throw "StudyMath already exists. Back it up and move it outside Library first."
    }
}
[void][IO.Directory]::CreateDirectory($library)
# Publish the entry point only after its assets are in place.
Copy-Item -LiteralPath (Join-Path $source 'StudyMath') -Destination $library -Recurse
Copy-Item -LiteralPath (Join-Path $PSScriptRoot '../LICENSE') -Destination (Join-Path $library 'StudyMath/LICENSE')
Copy-Item -LiteralPath (Join-Path $PSScriptRoot '../THIRD_PARTY_NOTICES.md') -Destination (Join-Path $library 'StudyMath/NOTICES.txt')
Copy-Item -LiteralPath (Join-Path $source 'StudyMath.md') -Destination $library
Write-Output "Installed StudyMath in $library. Reload SilverBullet."
