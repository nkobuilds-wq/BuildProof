# BuildProof - Vercel Deployment Script
# Run this to deploy to Vercel

param(
    [switch]$SkipInstall,
    [switch]$Help
)

if ($Help) {
    Write-Host ""
    Write-Host "BuildProof Deployment Script" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "Usage:" -ForegroundColor Yellow
    Write-Host "  .\deploy.ps1          - Full deployment"
    Write-Host "  .\deploy.ps1 -SkipInstall - Skip npm install"
    Write-Host "  .\deploy.ps1 -Help     - Show this help"
    Write-Host ""
    Write-Host "First time setup:" -ForegroundColor Yellow
    Write-Host "  1. Run: vercel login"
    Write-Host "  2. Authenticate in browser"
    Write-Host "  3. Run this script"
    Write-Host ""
    exit 0
}

$ErrorActionPreference = "Continue"

Write-Host ""
Write-Host "================================================" -ForegroundColor Cyan
Write-Host "  BuildProof - Vercel Deployment Script" -ForegroundColor Cyan
Write-Host "================================================" -ForegroundColor Cyan
Write-Host ""

# Set PATH to include Node.js
$env:PATH = "C:\Program Files\nodejs;$env:PATH"
Set-Location $PSScriptRoot

# Step 1: Check Node.js
Write-Host "[1/4] Checking Node.js..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version
    Write-Host "    Found: Node.js $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "    ERROR: Node.js not found!" -ForegroundColor Red
    Write-Host "    Please install Node.js from https://nodejs.org" -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit 1
}

# Step 2: Install dependencies
if (-not $SkipInstall) {
    Write-Host ""
    Write-Host "[2/4] Installing dependencies..." -ForegroundColor Yellow
    & npm install --silent 2>&1 | Out-Null
    if ($LASTEXITCODE -eq 0) {
        Write-Host "    Dependencies installed!" -ForegroundColor Green
    } else {
        Write-Host "    WARNING: npm install had issues, continuing anyway..." -ForegroundColor Yellow
    }
} else {
    Write-Host ""
    Write-Host "[2/4] Skipping npm install (use without -SkipInstall to install)" -ForegroundColor Gray
}

# Step 3: Check Vercel CLI
Write-Host ""
Write-Host "[3/4] Checking Vercel CLI..." -ForegroundColor Yellow
try {
    $vercelVersion = & vercel --version 2>$null
    Write-Host "    Found: $vercelVersion" -ForegroundColor Green
} catch {
    Write-Host "    Installing Vercel CLI..." -ForegroundColor Yellow
    & npm install -g vercel 2>&1 | Out-Null
}

# Step 4: Deploy
Write-Host ""
Write-Host "[4/4] Deploying to Vercel..." -ForegroundColor Yellow
Write-Host ""
Write-Host "    If this is your first time, please run: npx vercel login" -ForegroundColor Cyan
Write-Host ""

& npx vercel --prod --yes

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "================================================" -ForegroundColor Green
    Write-Host "  Deployment Successful!" -ForegroundColor Green
    Write-Host "================================================" -ForegroundColor Green
    Write-Host ""
    Write-Host "Your BuildProof app is now live!" -ForegroundColor Cyan
    Write-Host "Check your Vercel dashboard: https://vercel.com/dashboard" -ForegroundColor Gray
    Write-Host ""
} else {
    Write-Host ""
    Write-Host "================================================" -ForegroundColor Red
    Write-Host "  Deployment Failed" -ForegroundColor Red
    Write-Host "================================================" -ForegroundColor Red
    Write-Host ""
    Write-Host "Troubleshooting:" -ForegroundColor Yellow
    Write-Host "  1. Run 'vercel login' to authenticate"
    Write-Host "  2. Check your internet connection"
    Write-Host "  3. Check Vercel status at vercel.com"
    Write-Host ""
}

Write-Host "Press Enter to exit..." -ForegroundColor Gray
Read-Host
