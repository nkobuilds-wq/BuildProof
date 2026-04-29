# BuildProof - Quick Start Script
# Run this file to start the BuildProof application

$ErrorActionPreference = "Stop"

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  BuildProof - Starting Server" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Add Node.js to PATH if not already there
$env:PATH = $env:PATH + ";C:\Program Files\nodejs"

# Navigate to project directory
Set-Location "C:\Users\aoawu\Downloads\BuildProof_Minimax_Handoff\buildproof"

Write-Host "Installing dependencies..." -ForegroundColor Yellow
npm install

Write-Host ""
Write-Host "Starting development server..." -ForegroundColor Yellow
Write-Host ""
Write-Host "Open http://localhost:3000 in your browser" -ForegroundColor Green
Write-Host "Press Ctrl+C to stop the server" -ForegroundColor Gray
Write-Host ""

# Start the dev server
npm run dev
