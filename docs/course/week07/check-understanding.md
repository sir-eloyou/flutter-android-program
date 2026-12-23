---
title: "Quiz: Local Storage and Publishing"
sidebar_label: "Quiz"
---

*Week 07 · Middle of Week · Quiz*

This quiz checks the concepts you learned in Activities 1 and 2. Answer each question in your notes first. Then open the answer to check yourself. Each question has one best answer.

## What this quiz covers

- `shared_preferences`, keys, and defaults.
- Saving lists as JSON.
- Loading data in `initState`.
- App label, version, and icon.
- `flutter analyze`, the release APK, and the README.

## Questions

### Question 1

What is `shared_preferences` best for?

- **A.** Storing large images and videos.
- **B.** Storing small key-value data such as settings and a short list on the device.
- **C.** Sending network requests.
- **D.** Managing navigation.

<details>
<summary>Show answer</summary>

**B.** It is a small key-value store for settings, names, flags, and small lists. Large or relational data needs a database such as `sqflite`.

</details>

### Question 2

What happens if you delete a key from `prefs` that never existed?

- **A.** The app crashes.
- **B.** Nothing happens; `remove` is safe on a missing key.
- **C.** Flutter creates the key.
- **D.** The app uninstalls itself.

<details>
<summary>Show answer</summary>

**B.** Removing a missing key does nothing. Reading a missing key returns `null`, which is why you use `??` for a default.

</details>

### Question 3

How do you store a `List<Task>` with `shared_preferences`?

- **A.** `prefs.setList('tasks', tasks)` directly.
- **B.** Encode each task with `toJson`, encode the list with `jsonEncode`, and save the string with `setString`.
- **C.** Save each task in `pubspec.yaml`.
- **D.** You cannot store a list at all.

<details>
<summary>Show answer</summary>

**B.** Convert to JSON text with `jsonEncode`, save the text with `setString`, and read it back with `jsonDecode` and `fromJson`.

</details>

### Question 4

Where should a screen load saved values?

- **A.** In `build()`
- **B.** In `initState()`, using an async method, then `setState` after `if (!mounted) return;`
- **C.** In `dispose()`
- **D.** In `AndroidManifest.xml`

<details>
<summary>Show answer</summary>

**B.** `initState` runs once when the screen opens. Since loading is async, call an async method and guard `setState` with `mounted`.

</details>

### Question 5

Which file holds the app name that users see under the home screen icon?

- **A.** `pubspec.yaml`
- **B.** `android/app/src/main/AndroidManifest.xml`, in `android:label`
- **C.** `lib/main.dart`
- **D.** `README.md`

<details>
<summary>Show answer</summary>

**B.** The `android:label` attribute in the main manifest sets the name on Android.

</details>

### Question 6

Which line in `pubspec.yaml` sets the version users see?

- **A.** `name: studytrack`
- **B.** `version: 1.0.0+1`
- **C.** `sdk: ">=3.0.0 <4.0.0"`
- **D.** `http: ^1.2.0`

<details>
<summary>Show answer</summary>

**B.** The format is `name+build`, for example `1.0.0+1`.

</details>

### Question 7

Which command builds the installable release APK for Android?

- **A.** `flutter run`
- **B.** `flutter analyze`
- **C.** `flutter build apk --release`
- **D.** `flutter pub get`

<details>
<summary>Show answer</summary>

**C.** It builds the optimized APK at `build/app/outputs/flutter-apk/app-release.apk`.

</details>

### Question 8

Why should you test the release APK, not only the debug app?

- **A.** The release build behaves differently, for example it needs the internet permission in the main manifest and can show issues debug hides.
- **B.** Only the release build has a UI.
- **C.** The debug app cannot be installed.
- **D.** The release build never needs testing.

<details>
<summary>Show answer</summary>

**A.** Release builds are optimized and use the release manifest. Testing the actual APK catches problems debug builds hide, such as missing permissions.

</details>

## Score guide

| Score | Next step |
| --- | --- |
| 8 of 8 | Start the code-along. |
| 6 to 7 | Re-read the missed concept in Activity 1 or 2, then start the code-along. |
| 5 or fewer | Repeat the storage demo in Activity 1 and the build steps in Activity 2 before the code-along. |

:::note Review tip

If you miss a question, reopen the matching learning activity and try the code again before you start the code-along.

:::

Next: [Code-along: Settings Screen →](/docs/course/week07/code-along)
