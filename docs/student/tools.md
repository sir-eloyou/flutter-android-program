---
title: "Software Development | Tools"
sidebar_label: "Tools"
---

:::tip First time here?

Follow the [Week 01 setup guide](/docs/course/week01/setup) and finish with a green `flutter doctor`.

:::

## Install these first

| Tool | What it does | Where to get it |
| --- | --- | --- |
| **Flutter SDK** | The framework, the Dart compiler, and the `flutter` command-line tool. `flutter doctor` checks your setup. | [Install guide](https://docs.flutter.dev/get-started/install) |
| **Android Studio** | The Android SDK, the emulator, and the device manager. | [Download](https://developer.android.com/studio) |
| **VS Code** | A light editor. Add the Flutter and Dart extensions. | [Download](https://code.visualstudio.com) |
| **Android Emulator** | A virtual Android phone for testing. Create one in Android Studio's Device Manager. | [Emulator guide](https://developer.android.com/studio/run/emulator) |

## Helpful tools

| Tool | What it does | Where to get it |
| --- | --- | --- |
| **Git and GitHub** | Save snapshots of your project and share it. | [Git](https://git-scm.com) · [GitHub](https://github.com) |
| **DartPad** | Try Dart and Flutter in the browser. No setup needed. | [Open DartPad](https://dartpad.dev) |
| **adb** | Install APKs and read logs on a device. It comes with the Android SDK. | Set up with Android Studio |
| **Flutter DevTools** | Inspect widgets, the Navigator stack, and performance. | Run `flutter pub global run devtools` |

## Packages the course uses

| Package | Used in | Add it with |
| --- | --- | --- |
| `http` | Week 06: API requests | `flutter pub add http` |
| `shared_preferences` | Week 07: local storage | `flutter pub add shared_preferences` |
| `flutter_launcher_icons` | Week 07: app icon (optional) | `flutter pub add --dev flutter_launcher_icons` |

## Setup check

```plaintext
flutter --version
flutter doctor -v
flutter devices
flutter emulators
```

You are ready for Week 01 when `flutter doctor` shows a green check for **Flutter** and for the **Android toolchain**, and your emulator starts.

## Commands you will use every week

```plaintext
flutter create studytrack
cd studytrack
flutter run
flutter analyze
flutter build apk --release
adb install build/app/outputs/flutter-apk/app-release.apk
```
