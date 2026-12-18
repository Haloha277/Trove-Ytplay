# YTPlay

Standalone YTPlay music player copied from [Trove](https://github.com/Haloha277/Trove). The original Trove repository is not modified.

## Web development

```bash
npm install
npm run dev
```

## Android APK

This project uses Capacitor 7.

```bash
npm install
npm run build
npx cap add android
npx cap sync android
cd android
./gradlew assembleDebug
```

The APK is generated at `android/app/build/outputs/apk/debug/app-debug.apk`.

A GitHub Actions workflow builds the APK automatically after relevant pushes to `main`, or manually through **Actions → Build YTPlay Android APK → Run workflow**. Download the generated `YTPlay-Android-APK` artifact from the workflow run.

**Package ID:** `com.haloha277.ytplay`

The Android app is a Capacitor WebView wrapper around the standalone web player. Internet access is required for music search, YouTube playback, and online lyrics services.
