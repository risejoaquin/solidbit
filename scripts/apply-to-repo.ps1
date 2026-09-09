param(
  [Parameter(Mandatory = $true)]
  [ValidateNotNullOrEmpty()]
  [string]$TargetRepo
)

$ErrorActionPreference = "Stop"
$sourceRoot = (Resolve-Path (Join-Path $PSScriptRoot "..")).Path
$target = (Resolve-Path $TargetRepo).Path

if (-not (Test-Path (Join-Path $target ".git"))) {
  throw "TargetRepo must be a clean Git clone containing .git."
}

Push-Location $target
try {
  $remoteUrl = (git remote get-url origin).Trim()
  if ($remoteUrl -notmatch 'risejoaquin[/:]solidbit(\.git)?$') {
    throw "Target repository remote is '$remoteUrl', not risejoaquin/solidbit."
  }

  $status = git status --porcelain
  if ($status) {
    throw "Target repository is not clean. Commit/stash/remove existing changes before applying the landing baseline."
  }

  $branch = (git branch --show-current).Trim()
  if ($branch -ne 'main') {
    throw "Target repository must be on main. Current branch: '$branch'."
  }

  Write-Host "Removing the tracked ecommerce baseline from the clean clone..." -ForegroundColor Cyan
  git rm -r .
  if ($LASTEXITCODE -ne 0) { throw "git rm failed." }

  Write-Host "Copying SolidBit landing Pilot 02 baseline..." -ForegroundColor Cyan
  Get-ChildItem -LiteralPath $sourceRoot -Force | ForEach-Object {
    if ($_.Name -ne '.git') {
      Copy-Item -LiteralPath $_.FullName -Destination $target -Recurse -Force
    }
  }

  Write-Host "`nBaseline applied. Git now shows the exact replacement set:" -ForegroundColor Green
  git status --short
  Write-Host "`nNext: npm install, then .\scripts\bootstrap.ps1, then .\scripts\release.ps1 -Message \"...\""
}
finally {
  Pop-Location
}
