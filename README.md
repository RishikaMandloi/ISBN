# ISBN App - React Native + Electron

Multi-platform app built with **React Native** (Expo) for Mobile & **Electron** for Desktop.

## 🚀 Features

- **📱 Mobile**: iOS & Android support via Expo
- **🖥️ Desktop**: Windows support via Electron
- **📚 ISBN Management**: Secure password-protected ISBN database
- **📋 Entries Form**: Comprehensive data entry forms
- **💾 Local Storage**: Data persists across sessions

## 📋 Prerequisites

- **Node.js** (v16+) and **npm**
- **Expo CLI**: `npm install -g expo-cli`

## 🛠️ Installation

```bash
npm install
```

## ▶️ Running the App

### Mobile Development
```bash
npm start          # Start Expo dev server
npm run android    # Run on Android emulator
npm run ios        # Run on iOS simulator
npm run web        # Run on web browser
```

### Desktop (Windows)
```bash
npm run electron-dev    # Start Expo + Electron
npm run electron        # Electron only (requires built assets)
```

## 🔐 Security

- **ISBN App** requires password: `isbn2026`
- Modify in `src/screens/ISBNScreen.jsx` line 7

## 📦 Building

### Web
```bash
npm run build
```

### Windows Installer
```bash
npm run package:win
```

## 📁 Structure

```
src/
├── screens/
│   ├── ISBNScreen.jsx
│   └── EntriesScreen.jsx
├── storage.js
App.jsx
electron/
├── main.js
└── preload.js
```

## 📝 Notes

- Uses AsyncStorage for data persistence
- Single codebase for all platforms
- Data stored locally on device
