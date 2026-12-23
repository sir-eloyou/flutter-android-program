---
title: "W01 Setup: Tools"
sidebar_label: "Setup: Tools"
---

*Week 01 · Getting Started*

Complete this setup before Learning Activity 1. Plan for 45 to 90 minutes. Do not skip steps: later weeks assume this is done.

## What you need

- A computer (Windows, macOS, or Linux) with at least 8 GB of RAM and 10 GB of free disk space.
- A stable internet connection for downloads. The first Android build also downloads Gradle files.
- An Android emulator, or a real Android phone with USB debugging turned on in Developer Options.
- A Google account (needed only to open the Play Store; not needed for this course).

## What you install and why

| Tool | What it does | Where it comes from |
| --- | --- | --- |
| Flutter SDK | Gives you the `flutter` command, the widget library, and Dart. | https://docs.flutter.dev/get-started/install |
| Android Studio | Gives you the Android SDK, the device manager, and the emulator. | https://developer.android.com/studio |
| Android SDK | The platform files that let Flutter build an Android app. | Installed with Android Studio |
| Emulator image | A virtual Android phone, for example Pixel 7 with Android 14. | Device Manager in Android Studio |
| Editor | Where you write Dart code. VS Code is light; Android Studio works too. | https://code.visualstudio.com |
| Flutter and Dart extensions | Add highlighting, completion, and run buttons to the editor. | Extensions marketplace |
| Git (recommended) | Saves snapshots of your project. | https://git-scm.com |

## Steps

1. **Install Flutter.** Follow the official guide for your operating system. Add the `flutter/bin` folder to your PATH. On macOS or Linux you can run `echo $PATH` to check. On Windows, open a new terminal after you change PATH.
2. **Install Android Studio.** Open it once so the setup wizard installs the Android SDK and the command-line tools. Accept the license agreements.
3. **Install the Flutter and Dart extensions** in your editor.
4. **Create an emulator.** Open Android Studio > More Actions > Virtual Device Manager > Create Device. Choose a phone such as Pixel 7, then a recent system image. If the image is missing, download it. Finish the wizard.
5. **Run the doctor.** Open a terminal and run `flutter doctor`. You want a green check for Flutter and for Android toolchain. A red X on Chrome, Xcode, or Linux desktop tools is safe to ignore in this course.
6. **Accept Android licenses.** Run `flutter doctor --android-licenses` and type `y` to accept each license.
7. **Create a test project.** Run `flutter create hello_android`, then `cd hello_android`, then `flutter run`. Choose the emulator if Flutter asks. The first build can take 3 to 10 minutes while Gradle downloads.
8. **Try hot reload.** With the app running, change a string in `lib/main.dart`, save, and press `r` in the terminal. The emulator updates in about a second.

## Check your setup

Run these commands in a terminal:

```plaintext
flutter --version
flutter doctor -v
flutter devices
flutter emulators
```

Expected result:

- `flutter --version` prints a Flutter version, for example 3.x, and a Dart version.
- `flutter doctor -v` shows `[✓] Flutter` and `[✓] Android toolchain`.
- `flutter devices` lists your emulator (or phone) when it is running.
- `flutter emulators` lists the emulator you created.

:::tip Green is good

Do not start the activities until `flutter doctor` shows a green check for Flutter and for the Android toolchain. Fix red Xs one at a time and run the command again after each fix.

:::

## Common problems and fixes

| Problem | Likely cause | Fix |
| --- | --- | --- |
| `flutter: command not found` | PATH is missing `flutter/bin`. | Add it, open a new terminal, run `flutter --version`. |
| `Android license status unknown` | Licenses not accepted. | Run `flutter doctor --android-licenses`. |
| `cmdline-tools component is missing` | Android Studio did not install command-line tools. | In SDK Manager > SDK Tools, check "Android SDK Command-line Tools", apply, then run `flutter doctor`. |
| Emulator will not start | Virtualization is off, or the image is damaged. | Enable virtualization in BIOS or Windows features, or recreate the device with a different image. |
| Build hangs on the first run | Gradle is downloading dependencies. | Wait up to 10 minutes; keep the terminal open; check the network. |
| `No devices found` | No emulator running and no phone connected. | Start the emulator in Device Manager, or connect the phone with USB debugging. |

## How to use the terminal in this course

Most steps run inside your project folder (`studytrack` from Week 01 onward). Keep a terminal open in the project folder while the app runs, because hot reload keys (`r`, `R`, `q`) are typed there.

| Key | Action | When to use it |
| --- | --- | --- |
| `r` | Hot reload | After a UI change. State is kept. |
| `R` | Hot restart | After you change fields, `initState`, or `main()`. State resets. |
| `q` | Quit | To stop the app and close the build. |

:::info Stuck?

Read the Flutter install error carefully, search the exact message, and ask a classmate or your instructor. Then write the fix in your journal so other students can use it too.

:::

## Before you move on

- ✓ `flutter doctor` is green for Flutter and Android toolchain.
- ✓ The emulator starts and shows the Android home screen.
- ✓ `hello_android` runs and reacts to hot reload.
- ✓ You know where your project folder is and how to run `flutter run`.

Next: [Learning Activity 1: Your First Flutter App →](/docs/course/week01/prepare-1)
