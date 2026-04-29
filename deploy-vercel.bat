@echo off
title BuildProof - Deploy to Vercel
color 0A

echo ================================================
echo   BuildProof - Vercel Deployment Script
echo ================================================
echo.

cd /d "%~dp0"

echo [1/3] Checking Node.js...
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo ERROR: Node.js not found. Please install Node.js first.
    echo Download from: https://nodejs.org
    pause
    exit /b 1
)
echo    Node.js found!

echo.
echo [2/3] Installing dependencies...
call npm install --silent
if %errorlevel% neq 0 (
    echo ERROR: Failed to install dependencies.
    pause
    exit /b 1
)
echo    Dependencies installed!

echo.
echo [3/3] Deploying to Vercel...
echo.
echo    First time? Run: npx vercel login
echo.

call npx vercel --prod --yes

if %errorlevel% equ 0 (
    echo.
    echo ================================================
    echo   Deployment Successful!
    echo ================================================
    echo.
    echo Your app is now live on Vercel!
    echo.
) else (
    echo.
    echo ================================================
    echo   Deployment Failed
    echo ================================================
    echo.
    echo Tips:
    echo   - Make sure you're logged in: vercel login
    echo   - Check your Vercel account at vercel.com
    echo.
)

pause
