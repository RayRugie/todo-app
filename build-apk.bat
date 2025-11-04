@echo off
echo ========================================
echo Todo App - APK Build Script
echo ========================================
echo.

echo Step 1: Checking EAS CLI installation...
eas --version >nul 2>&1
if %errorlevel% neq 0 (
    echo EAS CLI not found. Installing...
    npm install -g eas-cli
)

echo.
echo Step 2: Checking login status...
eas whoami >nul 2>&1
if %errorlevel% neq 0 (
    echo Not logged in to Expo. Please log in:
    echo.
    eas login
    if %errorlevel% neq 0 (
        echo Login failed. Please try again.
        pause
        exit /b 1
    )
)

echo.
echo Step 3: Building Android APK...
echo This may take 10-20 minutes. Please wait...
echo.
eas build --platform android --profile preview

echo.
echo Build complete! Check the output above for the download link.
pause

