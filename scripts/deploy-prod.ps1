# Local production smoke test (mimics Render deployment)
$root = Split-Path $PSScriptRoot -Parent
Set-Location $root

Write-Host "Building frontend..." -ForegroundColor Cyan
npm run build
if ($LASTEXITCODE -ne 0) { exit 1 }

$env:SERVE_STATIC = "true"
$env:STATIC_DIR = Join-Path $root "dist"
$env:JWT_SECRET = if ($env:JWT_SECRET) { $env:JWT_SECRET } else { "local-prod-test-secret" }
$env:PORT = if ($env:PORT) { $env:PORT } else { "8080" }

Write-Host ""
Write-Host "Starting production server on http://localhost:$($env:PORT)" -ForegroundColor Green
Write-Host "Health check: http://localhost:$($env:PORT)/health" -ForegroundColor Green
Write-Host ""

Set-Location (Join-Path $root "backend")
python -m uvicorn main:app --host 0.0.0.0 --port $env:PORT