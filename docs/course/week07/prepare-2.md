---
title: "Learning Activity 2: Polishing and Building the App"
sidebar_label: "Activity 2"
---

*Week 07 · Middle of Week · Learning Activity 2*

**Project link:** Milestone 7 needs a custom name, version, and icon, a clean analyzer, and a release APK that installs. This activity walks you through each one so your final submission works on a real phone.

Set the app name and version, clean up warnings, and build a release APK.

## Learning objectives

By the end of this activity you can:

- ✓ Set the Android app label in the manifest.
- ✓ Set the version in `pubspec.yaml`.
- ✓ Give the app its own icon.
- ✓ Run `flutter analyze` and fix the warnings it reports.
- ✓ Build with `flutter build apk --release` and find the APK.
- ✓ Install the APK on an emulator or phone and test it like a user.
- ✓ Write a README that explains how to run the app.

## Concept: the three settings users see

| What users see | Where it is set | Example |
| --- | --- | --- |
| Name under the icon and in the app switcher | `android:label` in `android/app/src/main/AndroidManifest.xml` | `StudyTrack` |
| Version name that shows in Settings > Apps and in `flutter --version` output for the build | `version:` in `pubspec.yaml` | `1.0.0+1` (name `1.0.0`, build number `1`) |
| App icon on the home screen | `android/app/src/main/res/mipmap-*/ic_launcher.png` | Your icon |

The version format is `name+build`, for example `1.0.0+1`. The `name` is what users see; the `build` number must go up for each upload to the Play Store.

## Concept: `flutter analyze`

`flutter analyze` checks all your Dart files without running the app. It finds:

- **errors** that stop the build,
- **warnings** that may be real bugs (for example an unused variable, a missing `await`),
- **info** hints about style.

Run it before every submission. Aim for `No issues found!`. Fix the errors first, then the warnings. Common fixes:

| Message | Fix |
| --- | --- |
| `The value of the local variable 'x' isn't used` | Remove the variable, or use it. |
| `Prefer const with constant constructors` | Add `const` where the tool suggests it. |
| `The import '...' is unnecessary` | Remove the import. |
| `This function has a return type of 'Future<void>' but doesn't end with a return statement` | This appears for async mismatch; check your `async` and `await` markers. |
| `The argument type 'X' can't be assigned to the parameter type 'Y'` | A real type error; read the two types and fix the value. |

## Concept: a custom icon

Two ways to set an icon:

1. **Simple (no package).** Replace `ic_launcher.png` in each `android/app/src/main/res/mipmap-*/` folder with your square image (for example 1024×1024 for `xxxhdpi`, 48×48 for `mdpi`). Keep the same file names.
2. **With a package (recommended for clean sizes).** Add `flutter_launcher_icons`:

```plaintext
flutter pub add --dev flutter_launcher_icons
```

Then add this to `pubspec.yaml`:

```yaml title="pubspec.yaml (icon config)"
flutter_launcher_icons:
  android: true
  ios: false
  image_path: "assets/icon.png"
```

Put a 1024×1024 PNG at `assets/icon.png` and run:

```plaintext
dart run flutter_launcher_icons
```

Then stop and rerun the app. The home screen shows your icon.

## Concept: building a release APK

```plaintext
flutter analyze
flutter build apk --release
adb install build/app/outputs/flutter-apk/app-release.apk
```

| Command | What it does |
| --- | --- |
| `flutter clean` | Removes old build output. Run it if the build behaves strangely. |
| `flutter build apk --release` | Compiles an optimized release APK. The first release build also downloads Gradle dependencies and can take several minutes. |
| `adb install <path>` | Installs the APK on the connected emulator or phone. If the app is already installed with a different signing key, add `-r` or uninstall the old app first. |

The release APK is smaller and faster than a debug build. For this course, the debug signing key is enough. For the Play Store you would create a signing key; that is outside this course.

:::tip Test the release app like a user

A debug app and a release app behave differently. Test the release APK with the emulator network on, then off. Open every screen, add a task, close the app from the recents screen, and open it again. Confirm that saved data is still there and that no debug banners or red screens appear.

:::

## Concept: the README

A README is the front page of your project. It lets a grader or a classmate run your app without asking you questions. Include:

1. **App name and one-paragraph description** of the problem it solves.
2. **Features** grouped by screen.
3. **Screenshots** (2 to 4) with short captions.
4. **How to run**: Flutter version, `flutter pub get`, `flutter run`, and how to install the release APK.
5. **Known issues** or "What I would do next."
6. **AI use statement**: what AI helped with and what you wrote yourself.

## Steps

1. Open your `studytrack` project (or the practice project `storage_demo` if you are only practicing).
2. Open `android/app/src/main/AndroidManifest.xml` and set `android:label="StudyTrack"`. Add the internet permission if it is missing.
3. Open `pubspec.yaml` and set `version: 1.0.0+1`.
4. Add an icon: use the simple replace method or `flutter_launcher_icons`. Stop the app fully and rerun so the icon updates.
5. Run `flutter analyze` and fix every error and warning. Run it again until it is clean.
6. Run `flutter build apk --release`. Wait for the build to finish and note the APK path.
7. Start the emulator and install the APK with `adb install`. If the app is already installed, uninstall the old one first.
8. Open the release app. Test every feature: subjects, tasks, focus, resources, settings.
9. Close the app from recents and open it again. Confirm your saved data is still there.
10. Write your `README.md` using the template in the project page.

## Expected output

- The phone's home screen shows your app icon and the label **StudyTrack**.
- Settings > Apps shows the app with version `1.0.0`.
- `flutter analyze` prints `No issues found!`.
- `flutter build apk --release` ends with `✓ Built build/app/outputs/flutter-apk/app-release.apk`.
- `adb install` prints `Success`.
- The release app runs every feature without the DEBUG banner.

## Checkpoints

Check each item before you continue:

- ✓ The app label and version are set and visible on the device.
- ✓ Your icon replaces the default Flutter icon.
- ✓ `flutter analyze` is clean.
- ✓ The release APK builds and installs.
- ✓ You tested every screen in the release build, including a restart with saved data.

## Common problems and fixes

| Symptom | Cause | Fix |
| --- | --- | --- |
| `INSTALL_FAILED_UPDATE_INCOMPATIBLE` | The old debug app was signed with another key. | `adb uninstall com.example.studytrack`, then install the release APK again. |
| The label does not change | The app was not reinstalled, or you edited the debug manifest only. | Edit `android/app/src/main/AndroidManifest.xml` and rerun. |
| Icon still shows the Flutter logo | The app was not fully reinstalled, or the icon files were not generated. | Run `flutter_clean`? No: run `flutter clean`, then `flutter build apk --release` and install again. |
| `Execution failed for task ':app:lintVitalRelease'` | A release lint check failed. | Read the task output, fix the named issue, or add the suggested lint rule. |
| Network works in debug but not in release | Missing internet permission. | Add `<uses-permission android:name="android.permission.INTERNET"/>` to the main manifest. |
| App crashes on open in release only | A debug-only assumption, for example an `assert` that changed behavior. | Read `adb logcat` or run with `flutter run --release` to see the output. |

## Practice

Do at least three of these:

1. Change the `seedColor` of your theme so the whole app uses your color.
2. Add a splash of polish: an empty-state illustration on each list, or a `Hero` animation on the subject icon.
3. Add a **Reset app data** button in settings that calls `prefs.clear()` and resets the screens.
4. Write the **What I would do next** section of your README with two real ideas.

## Key takeaways

- Set the name in the manifest, the version in `pubspec.yaml`, and the icon in the mipmap folders (or with `flutter_launcher_icons`).
- Run `flutter analyze` and fix every error and warning before you build.
- `flutter build apk --release` makes the installable app; test it like a real user.
- A release build needs the internet permission in the main manifest.
- A README with screenshots and run steps makes your project easy to grade and share.

Next: [Quiz: Local Storage and Publishing →](/docs/course/week07/check-understanding)
