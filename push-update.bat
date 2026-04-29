@echo off
echo ====================================
echo  BuildProof - Push to GitHub
echo ====================================
echo.

cd /d "%USERPROFILE%\Documents\buildproof"

echo [1/4] Adding all files...
git add .

echo [2/4] Committing...
git commit -m "Add PWA service worker"

echo [3/4] Pushing to GitHub...
git push -u origin master

echo.
echo ====================================
echo  DONE!
echo ====================================
pause
