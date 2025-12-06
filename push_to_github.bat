@echo off
echo ==========================================
echo   English Learning App - GitHub Uploader
echo ==========================================

REM Check if git is installed
where git >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Git is not found in your PATH.
    echo Please install Git or run this script from 'Git Bash' or a terminal where Git is enabled.
    pause
    exit /b
)

echo.
echo 1. Initializing Repository...
if not exist .git (
    git init
    echo [OK] Initialized.
) else (
    echo [INFO] .git already exists.
)

echo.
echo 2. Adding files...
git add .
echo [OK] Files added.

echo.
echo 3. Committing changes...
git commit -m "Initial commit of English Learning App"
echo [OK] Committed.

echo.
echo 4. Renaming branch to main...
git branch -M main

echo.
echo 5. Adding remote origin...
REM Remove existing origin if it exists to avoid error
git remote remove origin 2>nul
git remote add origin https://github.com/caprinak/english-learning-app.git
echo [OK] Remote added.

echo.
echo 6. Pushing to GitHub...
echo [INFO] You may be asked to sign in to GitHub...
git push -u origin main

if %errorlevel% neq 0 (
    echo.
    echo [ERROR] Push failed. 
    echo Check your internet connection or GitHub permissions.
) else (
    echo.
    echo [SUCCESS] Code uploaded successfully!
)

pause
