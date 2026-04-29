@echo off
REM BuildProof - Quick Start Script
REM Run this file to start the BuildProof application

echo ========================================
echo   BuildProof - Starting Server
echo ========================================
echo.

REM Add Node.js to PATH
set PATH=%PATH%;C:\Program Files\nodejs

REM Navigate to project directory
cd /d C:\Users\aoawu\Downloads\BuildProof_Minimax_Handoff\buildproof

echo Installing dependencies...
call npm install

echo.
echo Starting development server...
echo.
echo Open http://localhost:3000 in your browser
echo Press Ctrl+C to stop the server
echo.

REM Start the dev server
npm run dev
