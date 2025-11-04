# Quick Build Instructions

## Option 1: Automated Build (Windows)

Simply run:
```bash
build-apk.bat
```

This script will:
1. Install EAS CLI if needed
2. Check and prompt for login if needed
3. Build your APK

## Option 2: Manual Build

### Step 1: Login to Expo
```bash
eas login
```
Enter your Expo account email and password when prompted.

### Step 2: Build APK
```bash
eas build --platform android --profile preview
```

### Step 3: Download APK
After the build completes (10-20 minutes), you'll get a download link in the terminal. You can also find it in your Expo dashboard at https://expo.dev/accounts/[your-username]/projects/todo-app/builds

## Option 3: Local Build (Requires Android Studio)

If you have Android Studio installed:

```bash
# Navigate to android folder
cd android

# Build APK
.\gradlew assembleRelease

# APK will be in: android/app/build/outputs/apk/release/app-release.apk
```

## Troubleshooting

### "Not logged in" error
Run `eas login` and enter your credentials.

### "No Expo account" error
Create a free account at https://expo.dev/signup

### Build taking too long
EAS builds typically take 10-20 minutes. This is normal for cloud builds.

### Need help?
Check the full BUILD_GUIDE.md for detailed instructions.

