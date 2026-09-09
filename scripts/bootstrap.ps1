$ErrorActionPreference = "Stop"

Write-Host "=== SolidBit bootstrap ===" -ForegroundColor Cyan

npm install
if ($LASTEXITCODE -ne 0) { throw "npm install failed." }

if (-not (Test-Path package-lock.json)) { throw "npm install did not create package-lock.json." }

npm run validate
if ($LASTEXITCODE -ne 0) { throw "Local validation failed." }

Write-Host "`nSOLIDBIT BOOTSTRAP: PASS" -ForegroundColor Green
Write-Host "The repository is ready for a controlled release."
