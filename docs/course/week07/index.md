---
title: "Week 07: Local Storage and Publishing"
sidebar_label: "Overview"
---

*MOB 210 · Week 07*

Last week the app read data from the internet. This week it remembers data on the device. You save small values and lists with `shared_preferences`, polish the app's name, version, and icon, fix analyzer issues, and build a release APK. You also finish **StudyTrack** for the final submission.

## Project milestone

**Milestone 7: StudyTrack Final Release** ([full brief](/docs/course/week07/project))

This is the capstone: the complete StudyTrack app. Subjects, tasks, and settings survive an app restart. The app has a Settings screen with a saved switch, a custom name, version, and icon, a clean `flutter analyze` result, and a release APK that installs and runs on an Android phone. You also write a README with screenshots and run steps. You submit the whole app and a final reflection.

## What you will learn

- ✓ Add a package with `flutter pub add shared_preferences`.
- ✓ Save and read values with `setString`, `getString`, `setBool`, and `getBool`.
- ✓ Save a list by encoding it to JSON, and load it with `jsonDecode`.
- ✓ Set the app name, version, and icon.
- ✓ Run `flutter analyze` and fix warnings.
- ✓ Build a release APK with `flutter build apk --release` and install it with `adb install`.
- ✓ Write a README that lets someone else run your app.

## Concept map for the week

| Concept | Meaning in one sentence | Where you practice it |
| --- | --- | --- |
| `shared_preferences` | A key-value store on the device for small values. | [Activity 1](/docs/course/week07/prepare-1) |
| Key-value storage | Each saved value has a key name such as `student_name`. | [Activity 1](/docs/course/week07/prepare-1) |
| JSON in storage | A list is saved as one JSON string with `jsonEncode` and read back with `jsonDecode`. | [Activity 1](/docs/course/week07/prepare-1) |
| App label and version | `android:label` and `version:` set the name and version users see. | [Activity 2](/docs/course/week07/prepare-2) |
| `flutter analyze` | The static checker that reports errors and warnings. | [Activity 2](/docs/course/week07/prepare-2) |
| Release APK | The installable, optimized build of the app. | [Activity 2](/docs/course/week07/prepare-2) |

## Weekly path

Work through the pages in this order. Each page takes about the time shown.

| Step | Page | Time | What you finish |
| --- | --- | --- | --- |
| 1 | [Activity 1: Saving Data Locally](/docs/course/week07/prepare-1) | 60 min | Saved values that survive an app restart |
| 2 | [Activity 2: Polishing and Building the App](/docs/course/week07/prepare-2) | 60 min | A clean analyzer and a release APK |
| 3 | [Quiz: Local Storage and Publishing](/docs/course/week07/check-understanding) | 15 min | 8 questions checked with explained answers |
| 4 | [Code-along: Settings Screen](/docs/course/week07/code-along) | 60 min | A complete app with saved switches |
| 5 | [Project: StudyTrack Final Release](/docs/course/week07/project) | 3 to 5 hours | Milestone 7 (capstone) submitted |
| 6 | [Reflection](/docs/course/week07/ponder) | 20 min | Final journal entry for Week 07 |

## Getting Started

- MOB 210: [AI Policy](/docs/student/ai-policy)
- Setup: [Tools (Week 01 setup guide)](/docs/course/week01/setup)
- Project: continue in `studytrack` from Week 06. Keep your zip copy of Milestone 6.

## Middle of Week

W07 Learning Activities: Local Storage and Publishing

- W07 Learning Activity 1: [Saving Data Locally](/docs/course/week07/prepare-1)
- W07 Learning Activity 2: [Polishing and Building the App](/docs/course/week07/prepare-2)

- W07 Quiz: [Local Storage and Publishing](/docs/course/week07/check-understanding)
- W07 Code-along Activity: [Settings Screen](/docs/course/week07/code-along)

## End of Week

- W07 Project: [StudyTrack Final Release (Capstone)](/docs/course/week07/project)
- W07 [Reflection](/docs/course/week07/ponder)

## Final submission checklist

By the end of the week you have:

- ✓ Saved subjects, tasks, and settings on the device with `shared_preferences`.
- ✓ A Settings screen with at least one switch that keeps its value.
- ✓ A custom app name, version, and icon.
- ✓ `flutter analyze` with no errors.
- ✓ A release APK that installs on a phone and runs.
- ✓ A README with a description, feature list, screenshots, and run steps.
- ✓ A zip of the project folder and a link or file list in your submission.
