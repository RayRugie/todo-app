# Quick Build Guide

## Ready to Build!

Your project is configured and ready for building. Follow these steps:

### Step 1: Login to Expo (Required)

Open your terminal and run:

```bash
eas login
```

Enter your Expo account credentials:
- If you don't have an account, create one at: https://expo.dev/signup
- It's free and takes 30 seconds

### Step 2: Build the APK

Once logged in, run:

```bash
eas build --platform android --profile preview
```

**Or use the automated script:**

On Windows:
```bash
.\build-apk.bat
```

### What Happens Next?

1. **Build Time**: 10-20 minutes (cloud build)
2. **You'll get**: A download link in the terminal
3. **APK Location**: Also available in Expo dashboard at https://expo.dev

### Build Status

You can check your build status at:
- Terminal output (real-time)
- Expo Dashboard: https://expo.dev/accounts/[your-username]/projects/todo-app/builds

### Quick Commands

```bash
# Check login status
eas whoami

# Start build
eas build --platform android --profile preview

# Check build status
eas build:list
```

### Troubleshooting

**"Not logged in" error:**
- Run `eas login` again

**"No project found" error:**
- Run `eas build:configure` first (already done, but you can run it again)

**Build fails:**
- Check that all dependencies are installed: `npm install`
- Ensure `.env.local` has `EXPO_PUBLIC_CONVEX_URL` set (optional for build)

---

**Your project is ready! Just login and build! 🚀**

