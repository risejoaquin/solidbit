param(
  [Parameter(Mandatory = $true)]
  [ValidateNotNullOrEmpty()]
  [string]$Message,

  [string]$Branch = "main",
  [string]$Remote = "origin",
  [string]$ProductionUrl = "https://solidbit-production-c78f72d2.up.railway.app",
  [switch]$SkipProductionVerification
)

$ErrorActionPreference = "Stop"

function Run-Step {
  param([string]$Name, [scriptblock]$Action)
  Write-Host "`n=== $Name ===" -ForegroundColor Cyan
  & $Action
  if ($LASTEXITCODE -ne 0) { throw "$Name failed with exit code $LASTEXITCODE" }
}

if (-not (Get-Command git -ErrorAction SilentlyContinue)) { throw "git is not installed or not available in PATH." }
if (-not (Get-Command npm -ErrorAction SilentlyContinue)) { throw "npm is not installed or not available in PATH." }
if (-not (Test-Path .git)) { throw "Run this script from the root of the SolidBit Git repository." }
if (-not (Test-Path package-lock.json)) { throw "package-lock.json is missing. Run npm install once after changing dependencies, review the lockfile, then release." }

$currentBranch = (git branch --show-current).Trim()
if ($currentBranch -ne $Branch) {
  throw "Current branch is '$currentBranch'. Expected '$Branch'. Switch branches explicitly before releasing."
}

$remoteUrl = (git remote get-url $Remote).Trim()
if (-not $remoteUrl) { throw "Remote '$Remote' is not configured." }
if ($remoteUrl -notmatch 'risejoaquin[/:]solidbit(\.git)?$') {
  throw "Remote '$Remote' points to '$remoteUrl', not the expected risejoaquin/solidbit repository."
}

$status = git status --porcelain
if (-not $status) {
  Write-Host "No changes to release." -ForegroundColor Yellow
  exit 0
}

$changedFiles = $status | ForEach-Object {
  $path = $_.Substring(3).Trim()
  if ($path -match ' -> ') { $path = ($path -split ' -> ')[-1] }
  $path
}

$forbiddenPatterns = @(
  '^\.env$',
  '^\.env\.(local|production|development|staging)$',
  '(^|/)(id_rsa|id_ed25519)$',
  '\.(pem|p12|pfx)$'
)
foreach ($file in $changedFiles) {
  foreach ($pattern in $forbiddenPatterns) {
    if ($file -match $pattern) {
      throw "Refusing release because '$file' looks like a secret-bearing file."
    }
  }
}

Write-Host "Changes included in this release:" -ForegroundColor Yellow
$status | ForEach-Object { Write-Host "  $_" }

Run-Step "Typecheck + build + local smoke" { npm run validate }
Run-Step "Git whitespace check" { git diff --check }

Run-Step "Stage coherent release" { git add -A }
Run-Step "Staged diff check" { git diff --cached --check }

$staged = git diff --cached --name-only
if (-not $staged) { throw "Nothing was staged after validation." }

Run-Step "Commit" { git commit -m $Message }
$commitSha = (git rev-parse HEAD).Trim()
Write-Host "Created commit $commitSha" -ForegroundColor Green

Run-Step "Push $Remote/$Branch" { git push $Remote $Branch }

if (-not $SkipProductionVerification) {
  Write-Host "`nRailway deploy is triggered by the GitHub push. Waiting for production to serve the exact commit..." -ForegroundColor Cyan
  Run-Step "Verified Railway deployment" {
    node scripts/production-smoke.mjs --url $ProductionUrl --commit $commitSha
  }
}

Write-Host "`nSOLIDBIT RELEASE: PASS" -ForegroundColor Green
Write-Host "Commit: $commitSha"
Write-Host "Production: $ProductionUrl"
