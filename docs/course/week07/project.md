---
title: "Project: StudyTrack Final Release (Milestone 7)"
sidebar_label: "Project"
---

*Week 07 · End of Week · Milestone 7 of 7 · Capstone*

## Project brief

This is the final milestone of the course. StudyTrack must now work as one complete Android app that a student can use every day.

Across the course you built seven features: a shell, a dashboard, a focus tracker, multiple screens, a task manager, study resources from an API, and local saving. In this milestone you bring them together, save data on the device, polish the app, build a release APK, and write a README.

There is no new screen to invent unless you want one (a Settings screen is expected, and Week 07's code-along shows the pattern). The work is to make every part work together, persist, and ship.

## Final app requirements

| # | Requirement | Acceptance criteria |
| --- | --- | --- |
| 1 | One app, reachable from one home screen. | The home screen opens Subjects, Focus, Resources, and Settings, either through buttons, an app bar, or a bottom navigation bar. |
| 2 | Subjects and tasks are saved on the device. | Add a subject and a task, close the app fully from recents, and open it again: both are still there with the same done state and priority. |
| 3 | Focus points and goal are saved. | Set a goal and add points, restart the app: the goal and points are still there. |
| 4 | A Settings screen with saved settings. | At least one switch (for example Dark mode or Daily reminders) keeps its value after a restart. |
| 5 | Resources loads from the API with loading, error, and retry. | The Resources screen still works from Milestone 6, including the offline error state and Retry. |
| 6 | The app remembers the student name. | The dashboard greeting uses the name saved in Settings, or a default when no name is saved yet. |
| 7 | A custom app name, version, and icon. | The label is **StudyTrack**, the version is `1.0.0+1` or higher, and the icon is not the default Flutter icon. |
| 8 | Clean analyzer. | `flutter analyze` shows `No issues found!` or only harmless info messages you can explain. |
| 9 | A release APK. | `flutter build apk --release` succeeds; the APK installs on an Android phone or emulator and runs. |
| 10 | The release build is tested as a user. | Every screen opens, add/edit/delete works, the API works with internet on and shows the error state with internet off, and a restart keeps the saved data. |
| 11 | A README. | `README.md` includes the description, features, 3 to 4 screenshots, how to run, release install steps, known issues, and an AI use statement. |
| 12 | Submission is complete. | The file list, APK, screenshots, README, and final reflection are all submitted in the order given below. |

## Suggested plan

Plan on 3 to 5 hours. Work in small steps, and zip the project after each one.

1. **Keep a copy.** Zip `studytrack` from Milestone 6.
2. **Add `shared_preferences`.** Run `flutter pub add shared_preferences`.
3. **Extend the models.** Add `toJson`/`fromJson` to `Subject` and `Task`. If `Subject` holds tasks, include them as a list of maps.
4. **Create a storage service.** `lib/services/storage_service.dart` with functions for: `saveSubjects`, `loadSubjects`, `saveFocus`, `loadFocus`, `saveSettings`, `loadSettings`, and a `clearAll`. Keep every key name in this file.
5. **Save subjects and tasks.** In the Subjects screen, load in `initState`, save after add and delete. In the task screen, save after add, toggle, and delete. Use JSON strings for the lists.
6. **Save focus and settings.** Save `_points` and `_goal` after each change; load them in `initState`. Add a Settings screen (use the code-along) and connect Dark mode and reminders.
7. **Connect the screens.** Use a `BottomNavigationBar` or a home screen with cards/buttons to reach Subjects, Focus, Resources, and Settings. Pick one navigation style and make it consistent.
8. **Use the saved name.** Load the student name on the dashboard and show it in the greeting. If empty, show **Student**.
9. **Set the identity.** Label `StudyTrack`, version `1.0.0+1`, icon, and the internet permission in the main manifest.
10. **Clean up.** Run `flutter analyze` and fix everything. Check every screen for overflow in portrait and landscape.
11. **Build and test the release.** `flutter build apk --release`, install it, and run the full acceptance test list on the next page.
12. **Write the README and take screenshots** with the release build.
13. **Submit.** Collect the files, APK, screenshots, README, and reflection into one submission.

### Storage service sketch

```kotlin title="lib/services/storage_service.dart"
import 'dart:convert';
import 'package:shared_preferences/shared_preferences.dart';
import '../models/subject.dart';

const _subjectsKey = 'subjects_json';
const _focusPointsKey = 'focus_points';
const _focusGoalKey = 'focus_goal';
const _studentNameKey = 'student_name';
const _darkModeKey = 'dark_mode';
const _remindersKey = 'reminders';

Future<void> saveSubjects(List<Subject> subjects) async {
  final prefs = await SharedPreferences.getInstance();
  final encoded = jsonEncode(subjects.map((s) => s.toJson()).toList());
  await prefs.setString(_subjectsKey, encoded);
}

Future<List<Subject>> loadSubjects() async {
  final prefs = await SharedPreferences.getInstance();
  final raw = prefs.getString(_subjectsKey);
  if (raw == null || raw.isEmpty) return [];
  final list = jsonDecode(raw) as List<dynamic>;
  return list
      .map((item) => Subject.fromJson(item as Map<String, dynamic>))
      .toList();
}
```

### Model sketch with tasks

```kotlin title="lib/models/subject.dart"
import 'task.dart';

class Subject {
  Subject({required this.name, List<Task>? tasks}) : tasks = tasks ?? [];

  factory Subject.fromJson(Map<String, dynamic> json) {
    final rawTasks = json['tasks'] as List<dynamic>? ?? [];
    return Subject(
      name: json['name'] as String? ?? 'Untitled',
      tasks: rawTasks
          .map((t) => Task.fromJson(t as Map<String, dynamic>))
          .toList(),
    );
  }

  final String name;
  final List<Task> tasks;

  Map<String, dynamic> toJson() {
    return {
      'name': name,
      'tasks': tasks.map((t) => t.toJson()).toList(),
    };
  }
}
```

### README template

```markdown title="README.md"
# StudyTrack

StudyTrack is a study planner for students. It tracks subjects, tasks,
focus points, and study resources on one Android phone.

## Features
- Dashboard with a greeting and focus summary
- Focus Tracker: add or remove focus points toward a session goal
- Subjects and tasks: add, validate, complete, delete, and keep data on the device
- Study Resources: load posts from a public API with loading, error, and retry states
- Settings: saved dark mode and daily reminders switches

## Screenshots
| Dashboard | Subjects | Tasks | Resources |
| --- | --- | --- | --- |
| (image) | (image) | (image) | (image) |

## How to run
1. Install Flutter 3.x and the Android SDK.
2. Run `flutter pub get`.
3. Start an emulator and run `flutter run`.

## Install the release APK
1. Run `flutter build apk --release`.
2. Run `adb install build/app/outputs/flutter-apk/app-release.apk`.
3. Open **StudyTrack** on the phone.

## Known issues and next steps
- (list anything that does not work, and two ideas you would add next)

## AI use statement
- AI helped with: (for example, explaining FutureBuilder and reviewing error messages)
- I wrote: (the app design, every screen, and all submitted code; I tested each feature myself)
```

## Acceptance test sheet

Run this list on the release APK and mark each result. Submit it with your project.

| # | Test | Expected result | Pass? |
| --- | --- | --- | --- |
| 1 | Open the app | Home screen loads with no error | |
| 2 | Add a subject `Writing` | It appears in the list at once | |
| 3 | Open `Writing` and add a task | Task appears, open count goes up | |
| 4 | Mark the task done | Strike-through and count update | |
| 5 | Close the app from recents and reopen | Subject and task are still there, done state kept | |
| 6 | Open Focus, set goal 20, add points, restart | Goal and points are kept | |
| 7 | Open Settings, toggle a switch, restart | The switch keeps its value | |
| 8 | Save a student name in Settings, go to the dashboard | Greeting shows the saved name | |
| 9 | Open Resources with internet | List loads after a spinner | |
| 10 | Turn internet off, open Resources or tap Refresh | Error message with Retry, no crash | |
| 11 | Turn internet on, tap Retry | List loads | |
| 12 | Tap a resource | Detail screen shows title, body, tags, likes | |
| 13 | Rotate a screen | No overflow stripes | |
| 14 | Check the home screen icon and app label | Custom icon and **StudyTrack** | |

## Rubric

| Criterion | Weight | Excellent | Needs work |
| --- | --- | --- | --- |
| All features work together and are easy to reach | 25% | Dashboard or navigation reaches every feature; everything from Weeks 05 and 06 still works. | A feature is missing or hard to reach. |
| Data persists across restarts | 25% | Subjects, tasks, focus, and settings all survive a full restart with correct fields. | Some data resets, or only one type is saved. |
| Identity, polish, and release APK | 20% | Custom name, version, icon, clean analyzer, release APK installs and runs. | Default icon or label, analyzer errors, or no APK. |
| Testing and edge cases | 15% | Acceptance test sheet is complete and pass results are honest; empty, invalid, and offline cases hold. | Untested or failing cases not reported. |
| README and submission completeness | 15% | README has all sections, screenshots are current, and the submission follows the list. | Missing README sections, old screenshots, or missing files. |

## Submission

Submit in this order:

1. **Source files:** your `lib/` folder (or a link to a public repository), and `pubspec.yaml`.
2. **Release APK:** `app-release.apk` from `build/app/outputs/flutter-apk/`.
3. **README:** `README.md` with screenshots and run steps.
4. **Screenshots:** at least four current screenshots from the release build: home or dashboard, subjects with tasks, focus tracker, and resources (one of them can be the error state).
5. **Acceptance test sheet:** the table above with Pass/Notes filled in.
6. **Reflection:** the Week 07 reflection from the next page.

:::note Before you submit

Run `flutter analyze` and test the release APK on the emulator or phone. Fix every error, then take your screenshots from the release app. Re-check the acceptance test sheet one last time.

:::

## Self-review checklist

- ✓ Everything opens from the home screen.
- ✓ Subjects and tasks survive a full restart, including done state and priority.
- ✓ Focus points and goal survive a restart.
- ✓ Settings switches survive a restart, and the saved name shows on the dashboard.
- ✓ Resources loads with loading, error, retry, and offline handling.
- ✓ Custom name, version, and icon; internet permission in the main manifest.
- ✓ `flutter analyze` is clean, and the release APK installs and runs.
- ✓ README, screenshots, acceptance test sheet, and reflection are ready.

## Where this goes next

You finished StudyTrack. You can build Android apps with Flutter. Next steps: learn a state management package, try Firebase, add tests, or publish an app on the Play Store with a proper signing key.

Next: [Week 07 Reflection →](/docs/course/week07/ponder)
