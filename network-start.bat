@echo off
echo ========================================
echo BuildProof - Network Server
echo ========================================
echo.
echo Starting server on ALL network interfaces...
echo.
echo To access from ANY device on your network:
echo   1. Find your computer IP address
echo   2. Open browser on that device
echo   3. Go to: http://YOUR_IP:3000
echo.
echo Example: http://172.27.31.29:3000
echo.
echo ========================================
echo.

cd /d "%~dp0"
Set Path=%Path%;C:\Program Files\nodejs
npm run dev -- -H 0.0.0.0
