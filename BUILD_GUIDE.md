# Build Guide for Todo App

This guide will help you build the Android APK for the Todo App.

## Prerequisites

1. **Node.js** (v18 or higher)
2. **Expo CLI** (`npm install -g expo-cli`)
3. **EAS CLI** (`npm install -g eas-cli`)
4. **Expo Account** (create one at [expo.dev](https://expo.dev))

## Method 1: Using EAS Build (Recommended)

EAS Build is the easiest way to build APKs without setting up Android Studio.

### Step 1: Install EAS CLI

```bash
npm install -g eas-cli
```

### Step 2: Login to Expo

```bash
eas login
```

### Step 3: Configure Build

```bash
eas build:configure
```

This will create an `eas.json` file in your project root.

### Step 4: Build Android APK

For a preview build (APK):

```bash
eas build --platform android --profile preview
```

For a production build (AAB):

```bash
eas build --platform android --profile production
```

### Step 5: Download APK

After the build completes, EAS will provide a download link. You can also download it from the Expo dashboard.

## Method 2: Local Build (Requires Android Studio)

### Step 1: Install Android Studio

Download and install [Android Studio](https://developer.android.com/studio).

### Step 2: Install Android SDK

1. Open Android Studio
2. Go to Tools → SDK Manager
3. Install Android SDK Platform 33 or higher
4. Install Android SDK Build-Tools

### Step 3: Set Environment Variables

Add to your system PATH:

**Windows:**
```bash
ANDROID_HOME=C:\Users\YourUsername\AppData\Local\Android\Sdk
PATH=%PATH%;%ANDROID_HOME%\platform-tools;%ANDROID_HOME%\tools
```

**macOS/Linux:**
```bash
export ANDROID_HOME=$HOME/Library/Android/sdk
export PATH=$PATH:$ANDROID_HOME/platform-tools:$ANDROID_HOME/tools
```

### Step 4: Prebuild Native Code

```bash
npx expo prebuild
```

This generates the `android/` and `ios/` folders.

### Step 5: Build APK

```bash
cd android
./gradlew assembleRelease
```

**Windows:**
```bash
cd android
gradlew.bat assembleRelease
```

### Step 6: Find Your APK

The APK will be located at:
```
android/app/build/outputs/apk/release/app-release.apk
```

## Method 3: Using Expo Go (Development Only)

For quick testing, you can use Expo Go:

```bash
npm start
```

Then scan the QR code with the Expo Go app on your Android device.

**Note:** Expo Go doesn't support all native modules. For production builds, use Method 1 or 2.

## Troubleshooting

### Build Fails with "SDK not found"

1. Ensure Android Studio is installed
2. Set `ANDROID_HOME` environment variable
3. Restart your terminal/command prompt

### Build Fails with "License not accepted"

```bash
yes | sdkmanager --licenses
```

### EAS Build Timeout

- Free tier has limited build time
- Consider upgrading to a paid plan or use local builds

### APK Too Large

1. Enable ProGuard (already configured in `app.json`)
2. Remove unused dependencies
3. Use Android App Bundle (AAB) instead of APK

## Signing Your APK (Production)

For production releases, you need to sign your APK:

1. Generate a keystore:
```bash
keytool -genkeypair -v -storetype PKCS12 -keystore my-release-key.keystore -alias my-key-alias -keyalg RSA -keysize 2048 -validity 10000
```

2. Configure in `app.json`:
```json
{
  "expo": {
    "android": {
      "package": "com.yourcompany.todoapp"
    }
  }
}
```

3. EAS Build handles signing automatically if you configure it in `eas.json`.

## Video Recording Guide

To create a demo video:

1. **Screen Recording Tools:**
   - **Android**: Built-in screen recorder or AZ Screen Recorder
   - **iOS**: Built-in screen recording (Control Center)
   - **Desktop**: OBS Studio, QuickTime (macOS), or Windows Game Bar

2. **What to Record:**
   - App launch
   - Creating todos
   - Toggling completion
   - Theme switching (light/dark)
   - Search functionality
   - Filtering (All/Active/Completed)
   - Deleting todos
   - Real-time sync (if testing on multiple devices)

3. **Video Specifications:**
   - Duration: 1-3 minutes
   - Resolution: 1080p or higher
   - Format: MP4
   - Show key features clearly

4. **Upload to Google Drive:**
   - Create a folder in Google Drive
   - Upload APK and video
   - Set sharing permissions to "Anyone with the link"
   - Copy the shareable link

## Submission Checklist

- [ ] APK built and tested
- [ ] Video recorded and uploaded
- [ ] GitHub repository is public
- [ ] README.md is complete
- [ ] `.env.example` file included
- [ ] All dependencies listed in `package.json`
- [ ] Build commands documented
- [ ] Convex setup instructions included
- [ ] Google Drive link shared with APK and video

