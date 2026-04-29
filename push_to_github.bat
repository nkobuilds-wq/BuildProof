@echo off
echo ====================================
echo  BuildProof - GitHub Push Script
echo ====================================
echo.

cd /d "%USERPROFILE%\Documents\buildproof"

echo [1/5] Initializing Git repository...
git init

echo [2/5] Adding all files...
git add .

echo [3/5] Committing files...
git commit -m "Initial commit - BuildProof app"

echo [4/5] Setting up remote origin...
git remote add origin https://github.com/nkobuilds-wq/BuildProof.git

echo [5/5] Pushing to GitHub...
git push -u origin main

echo.
echo ====================================
echo  DONE! Check your GitHub repo.
echo ====================================
pause
