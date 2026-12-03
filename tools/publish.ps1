# Puts your latest changes on the live website.
# Stamps a new version on scripts and styles so phones load the fresh copy, then commits and pushes.
param([string]$Message = "Update website")
Set-Location (Split-Path $PSScriptRoot -Parent)
$v = Get-Date -Format "yyyyMMddHHmm"
$f = Join-Path (Get-Location) "index.html"
$t = [IO.File]::ReadAllText($f)
$t = [regex]::Replace($t, '(src|href)="((?:js|content|css)/[\w.-]+\.(?:js|css))(\?v=\d+)?"', '$1="$2?v=' + $v + '"')
[IO.File]::WriteAllText($f, $t, (New-Object Text.UTF8Encoding $false))
git add -A
git commit -m $Message
git push
Write-Host "`nDone. The live site updates in about a minute:  https://ravi2257.github.io/student-christmas-2026/"