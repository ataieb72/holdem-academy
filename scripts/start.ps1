# Start Hold'em Academy — frontend + backend
$root = Split-Path $PSScriptRoot -Parent

Write-Host "Starting Hold'em Academy..." -ForegroundColor Cyan

$backendJob = Start-Job -ScriptBlock {
    Set-Location $using:root
    Set-Location backend
    python -m uvicorn main:app --reload --port 8000
}

Set-Location $root
npm run dev

Stop-Job $backendJob -ErrorAction SilentlyContinue
Remove-Job $backendJob -ErrorAction SilentlyContinue