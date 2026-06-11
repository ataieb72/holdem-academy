# Hold'em Academy — session bootstrap
$root = Split-Path $PSScriptRoot -Parent
Set-Location $root

Write-Host ""
Write-Host "  Hold'em Academy — Session Bootstrap" -ForegroundColor Cyan
Write-Host "  ==================================" -ForegroundColor Cyan
Write-Host ""

if (Test-Path .git) {
    Write-Host "Recent commits:" -ForegroundColor Yellow
    git log --oneline -5 2>$null
    Write-Host ""
}

Write-Host "Backlog status:" -ForegroundColor Yellow
if (Test-Path docs/backlog/README.md) {
    Get-Content docs/backlog/README.md -Head 25
} else {
    Write-Host "  (no backlog yet — run /onboard)"
}
Write-Host ""

Write-Host "Build check:" -ForegroundColor Yellow
npm run build 2>&1 | Select-Object -Last 3
Write-Host ""
Write-Host "Ready. Read docs/backlog/README.md and docs/prd.md first." -ForegroundColor Green
Write-Host ""