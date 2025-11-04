# Todo App - Advanced Todo List with Theme Switcher

A modern, feature-rich todo application built with React Native (Expo), featuring real-time synchronization with Convex, theme switching, and a beautiful UI.

## Features

- ✅ **Full CRUD Operations** - Create, Read, Update, and Delete todos with real-time synchronization via Convex
- 🎨 **Theme Switcher** - Light and dark themes with smooth transitions and persistent preferences
- 🔍 **Search & Filter** - Search todos and filter by All, Active, or Completed
- 📱 **Responsive Design** - Beautiful UI that works on all screen sizes
- ♿ **Accessibility** - Full screen reader support and proper contrast ratios
- 🎯 **Drag & Sort** - Reorder todos by dragging (backend ready)
- ⚡ **Real-time Updates** - Live synchronization across all devices using Convex
- 🖼️ **Beautiful Backgrounds** - Dynamic background images for light and dark modes

## Screenshots

*Add screenshots of your app here*

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **Expo CLI** (`npm install -g expo-cli`)
- **Convex CLI** (`npm install -g convex`)
- **Android Studio** (for Android development)
- **Xcode** (for iOS development, macOS only)

## Setup Instructions

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd todo-app
```

### 2. Install Dependencies

```bash
npm install
```

**Note:** If you encounter peer dependency conflicts, use:

```bash
npm install --legacy-peer-deps
```

### 3. Environment Variables Configuration

Create a `.env.local` file in the root directory:

```env
EXPO_PUBLIC_CONVEX_URL=your-convex-deployment-url-here
```

**Important:** Replace `your-convex-deployment-url-here` with your actual Convex deployment URL (obtained during Convex setup).

### 4. Convex Setup Steps

#### Step 1: Install Convex CLI Globally

```bash
npm install -g convex
```

#### Step 2: Initialize Convex in Your Project

```bash
npx convex dev
```

This command will:
- Create a `convex/` folder if it doesn't exist
- Create `convex.json` configuration file
- Open your browser to create or link a Convex project
- Generate `.env.local` with your `CONVEX_URL` (you'll need to rename it to `EXPO_PUBLIC_CONVEX_URL`)

#### Step 3: Configure Environment Variable

After Convex initialization, you'll get a `CONVEX_URL`. Update your `.env.local`:

```env
EXPO_PUBLIC_CONVEX_URL=https://your-deployment.convex.cloud
```

#### Step 4: Deploy Convex Functions

The Convex functions are already configured in `convex/todos.ts`. When you run `npx convex dev`, the functions will be automatically deployed to your project.

#### Step 5: Seed Initial Data (Optional)

To populate your database with sample todos, run:

```bash
npx convex run seed:seedTodos
```

### 5. Start Development Server

```bash
npm start
```

Or for specific platforms:

```bash
npm run android  # Android
npm run ios       # iOS (macOS only)
npm run web       # Web browser
```

## Build Commands

### Android APK Build

#### Development Build

```bash
# Install EAS CLI
npm install -g eas-cli

# Login to Expo
eas login

# Configure build
eas build:configure

# Build Android APK
eas build --platform android --profile preview
```

#### Production Build

```bash
# Build production APK
eas build --platform android --profile production
```

#### Alternative: Local Build with Expo

```bash
# Prebuild (generate native folders)
npx expo prebuild

# Build APK locally (requires Android Studio)
cd android
./gradlew assembleRelease

# APK will be in: android/app/build/outputs/apk/release/app-release.apk
```

### iOS Build (macOS only)

```bash
# Build iOS app
eas build --platform ios
```

### Build for Web

```bash
npx expo export:web
```

## Project Structure

```
todo-app/
├── app/                    # Expo Router pages
│   ├── (tabs)/            # Tab navigation
│   │   └── index.tsx     # Main todo screen
│   ├── _layout.tsx       # Root layout
│   └── +not-found.tsx    # 404 page
├── components/            # Reusable components
│   ├── Checkbox.tsx
│   ├── EmptyState.tsx
│   ├── ErrorBanner.tsx
│   ├── LoadingIndicator.tsx
│   ├── SearchBar.tsx
│   ├── ThemeToggle.tsx
│   ├── TodoInput.tsx
│   └── TodoItem.tsx
├── convex/                # Convex backend
│   ├── schema.ts         # Database schema
│   ├── todos.ts          # Query/mutation functions
│   ├── seed.ts           # Data seeding
│   └── _generated/       # Auto-generated files
├── contexts/             # React contexts
│   └── ThemeContext.tsx  # Theme and todo state
├── hooks/                 # Custom hooks
│   ├── useTheme.ts
│   └── useTodos.ts
├── lib/                   # Utilities
│   └── convex.ts         # Convex client setup
├── styles/                # Styling
│   ├── theme.ts          # Theme definitions
│   └── styled.d.ts      # TypeScript definitions
├── types/                 # TypeScript types
│   └── todo.ts
└── utils/                 # Helper functions
    └── storage.ts        # AsyncStorage utilities
```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `EXPO_PUBLIC_CONVEX_URL` | Your Convex deployment URL | Yes |

## Convex Configuration

The app uses Convex for real-time backend synchronization. Key files:

- **`convex/schema.ts`** - Defines the database schema for todos
- **`convex/todos.ts`** - Contains query and mutation functions:
  - `list` - Fetch all todos
  - `add` - Create a new todo
  - `toggle` - Toggle todo completion status
  - `update` - Update todo details
  - `remove` - Delete a todo
  - `reorder` - Reorder todos
  - `clearCompleted` - Remove all completed todos

## Development

### Running Convex Development Server

```bash
npm run convex
# or
npx convex dev
```

This starts the Convex development server and watches for changes.

### Clearing Metro Bundler Cache

If you encounter issues, clear the cache:

```bash
npx expo start --clear
```

## Troubleshooting

### Common Issues

1. **Peer Dependency Conflicts**
   ```bash
   npm install --legacy-peer-deps
   ```

2. **Convex URL Not Found**
   - Ensure `.env.local` exists and contains `EXPO_PUBLIC_CONVEX_URL`
   - Restart the development server after adding environment variables

3. **Metro Bundler Errors**
   ```bash
   npx expo start --clear
   ```

4. **Build Errors**
   - Ensure all dependencies are installed: `npm install`
   - Clear cache: `npx expo start --clear`
   - Check that `convex.json` exists and is properly configured

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- Built with [Expo](https://expo.dev/)
- Backend powered by [Convex](https://www.convex.dev/)
- Icons from [Lucide](https://lucide.dev/)
- UI inspiration from modern design systems

## Building the APK

See [BUILD_GUIDE.md](./BUILD_GUIDE.md) for detailed instructions on building the Android APK.

### Quick Build Commands

```bash
# Install EAS CLI
npm install -g eas-cli

# Login
eas login

# Build APK (using npm script)
npm run build:android

# Or build directly
eas build --platform android --profile preview

# Build production AAB
npm run build:android:prod
```

## Submission Checklist

Before submitting, ensure you have:

- [ ] **APK File** - Built and tested on a real device
- [ ] **Demo Video** - 1-3 minute video showing all features
- [ ] **Google Drive** - Shared folder with APK and video (public link)
- [ ] **GitHub Repository** - Complete source code, public repository
- [ ] **README.md** - Complete with all sections
- [ ] **Environment Template** - `env.template` or `.env.example` file included
- [ ] **Convex Setup** - Instructions clear and tested
- [ ] **Build Commands** - All commands documented and tested

## Contact

For questions or support, please open an issue in the repository.

