---
title: "Module 07: Local Storage and Publishing"
sidebar_label: "Module 07: Local Storage and Publishing"
---

*MOB 210 · Full Instructional Module · Week 07*

**Lesson title:** Local Storage and Publishing: Saving Data and Shipping the App

**Project link:** This module prepares you for [Milestone 7: StudyTrack Final Release](/docs/course/week07/project). Practice with [Activity 1](/docs/course/week07/prepare-1), [Activity 2](/docs/course/week07/prepare-2), [Quiz](/docs/course/week07/check-understanding), and the [Settings Screen code-along](/docs/course/week07/code-along).

## Learning objectives

By the end of this module you can:

- ✓ Explain what key-value storage is and when to use `shared_preferences`.
- ✓ Save and read `String` and `bool` values with `setString`, `getString`, `setBool`, and `getBool`, with default values.
- ✓ Save a list of objects as one JSON string with `jsonEncode` and load it with `jsonDecode`.
- ✓ Load saved data in `initState` and save it when the user changes a setting.
- ✓ Set the app name, version, and icon.
- ✓ Run `flutter analyze`, fix warnings, build a release APK, install it on a phone, and write a README.

## Introduction and motivation

Your app now has subjects, tasks, focus points, and resources from the internet. Close the app and open it again: everything is gone. That is a bad surprise for a study planner. A student should not lose their tasks when the phone restarts.

This week StudyTrack starts to **remember**. You also prepare the app for real users: a proper name, a version number, a clean analyzer result, and an installable file. This is the last step before your capstone submission.

## Real-world connection

Think about a **school locker**.

- You put small things in the locker: a notebook, a pen, your ID. Each thing goes in one place, and you know where to find it because you gave it a **key**: notebook goes on the top shelf, ID in the small door.
- That is **key-value storage**. A key is the name; the value is the data.
- A locker cannot hold a whole sofa. It holds small things. For big data, you need a warehouse. In Flutter, the warehouse is a database such as `sqflite`.
- If you want to keep a list of tasks in the locker, you cannot drop a stack of loose papers inside. You put the list in one **envelope** and label it. `jsonEncode` packs the envelope. `jsonDecode` opens it later.

## Concept discussion

### Concept 1: Key-value storage with `shared_preferences`

**Level 1: Beginner explanation.** `shared_preferences` is a small box on the phone that remembers a few values after the app closes. You save a value with a name, and you read it back with the same name. If the name was never saved, you get a default value that you choose.

**Level 2: Technical explanation.** `SharedPreferences` is a plugin that stores data in the platform's preferences store: `SharedPreferences` on Android and `NSUserDefaults` on iOS. Values are typed: `String`, `bool`, `int`, `double`, or `List<String>`. `SharedPreferences.getInstance()` returns a `Future<SharedPreferences>`. Each getter returns a nullable type, for example `getBool` returns `bool?`, so use `??` to supply a default. Data survives an app restart. It is removed when the app is uninstalled or the app data is cleared.

**Level 3: Practical implementation.** Add the package with `flutter pub add shared_preferences`. Use short, clear key names, such as `reminders_on` or `student_name`. Store the key in one place so a typo cannot happen twice.

| Need | Method | Getter and default |
| --- | --- | --- |
| Save text | `prefs.setString('student_name', name)` | `prefs.getString('student_name') ?? ''` |
| Save a switch | `prefs.setBool('reminders_on', true)` | `prefs.getBool('reminders_on') ?? true` |
| Save a whole number | `prefs.setInt('goal', 30)` | `prefs.getInt('goal') ?? 30` |
| Save a decimal | `prefs.setDouble('hours', 1.5)` | `prefs.getDouble('hours') ?? 0.0` |
| Save a list of text | `prefs.setStringList('tags', tags)` | `prefs.getStringList('tags') ?? []` |

### Concept 2: Saving a list with JSON

**Level 1: Beginner explanation.** `shared_preferences` cannot store a `Task` object. You turn the list into text with `jsonEncode`, save that text, and turn it back into objects with `jsonDecode` when the app starts.

**Level 2: Technical explanation.** A `List<Task>` is not a JSON type. Each model needs a `toMap()` (or `toJson()`) method that returns a JSON-compatible map, and a `fromJson(Map<String, dynamic>)` factory that rebuilds the object. `jsonEncode(list.map((task) => task.toMap()).toList())` produces one `String`. `jsonDecode` returns `List<dynamic>`, so cast each item to `Map<String, dynamic>` before you call `fromJson`.

**Level 3: Practical implementation.**

```kotlin title="Task with JSON methods"
class Task {
  Task(this.title, {this.done = false, this.priority = 'Normal'});

  String title;
  bool done;
  String priority;

  Map<String, dynamic> toMap() {
    return {
      'title': title,
      'done': done,
      'priority': priority,
    };
  }

  factory Task.fromJson(Map<String, dynamic> json) {
    return Task(
      json['title'] as String,
      done: json['done'] as bool? ?? false,
      priority: json['priority'] as String? ?? 'Normal',
    );
  }
}
```

```kotlin title="Save and load the list"
import 'dart:convert';
import 'package:shared_preferences/shared_preferences.dart';

Future<void> saveTasks(List<Task> tasks) async {
  final prefs = await SharedPreferences.getInstance();
  final text = jsonEncode(tasks.map((task) => task.toMap()).toList());
  await prefs.setString('tasks', text);
}

Future<List<Task>> loadTasks() async {
  final prefs = await SharedPreferences.getInstance();
  final raw = prefs.getString('tasks');
  if (raw == null) return [];
  final decoded = jsonDecode(raw) as List<dynamic>;
  return decoded
      .map((item) => Task.fromJson(item as Map<String, dynamic>))
      .toList();
}
```

### Concept 3: Load in `initState`, save on change

**Level 1: Beginner explanation.** When the screen opens, it reads the saved value. When the user flips a switch, the screen saves the new value right away. That way the app and the stored data never disagree.

**Level 2: Technical explanation.** `initState()` runs once before the first `build()`. Start the async load there with a helper method, then call `setState` after the `await`, guarded by `if (!mounted) return;`. Show a spinner until the load finishes, so the switch does not jump from its default to the saved value. On every change, update the state first so the UI feels fast, then persist the value.

**Level 3: Practical implementation.**

```kotlin title="Settings state pattern"
class _SettingsScreenState extends State<SettingsScreen> {
  bool _isLoading = true;
  bool _remindersOn = true;

  @override
  void initState() {
    super.initState();
    _loadSettings();
  }

  Future<void> _loadSettings() async {
    final prefs = await SharedPreferences.getInstance();
    if (!mounted) return;
    setState(() {
      _remindersOn = prefs.getBool('reminders_on') ?? true;
      _isLoading = false;
    });
  }

  Future<void> _setReminders(bool value) async {
    setState(() {
      _remindersOn = value;
    });
    final prefs = await SharedPreferences.getInstance();
    await prefs.setBool('reminders_on', value);
  }
}
```

### Concept 4: Polishing and building the release app

**Level 1: Beginner explanation.** Before you give the app to a user, give it a real name, a version number, and an icon. Then ask the analyzer for mistakes, like a teacher checking your paper. Finally, pack the app into one file that installs on a phone.

**Level 2: Technical explanation.** `android:label` in `AndroidManifest.xml` sets the name under the icon on the home screen. `version:` in `pubspec.yaml` sets the version name and build number shown in the Play Store and in the app's info. A launcher icon comes from `flutter_launcher_icons` or the `mipmap` folders. `flutter analyze` runs the Dart analyzer and reports errors, warnings, and lints. `flutter build apk --release` compiles an optimized APK to `build/app/outputs/flutter-apk/app-release.apk`. `adb install` installs that file on a connected phone.

**Level 3: Practical implementation.**

| Task | Where | What to change |
| --- | --- | --- |
| App name | `android/app/src/main/AndroidManifest.xml` | `android:label="StudyTrack"` |
| Version | `pubspec.yaml` | `version: 1.0.0+1` (version name + build number) |
| Icon | `android/app/src/main/res/mipmap-*` or `flutter_launcher_icons` | Replace the default Flutter icon |
| Analyzer | Terminal | `flutter analyze` |
| Release build | Terminal | `flutter build apk --release` |
| Install on a phone | Terminal | `adb install build/app/outputs/flutter-apk/app-release.apk` |

```plaintext title="Release commands"
flutter analyze
flutter test
flutter build apk --release
adb install build/app/outputs/flutter-apk/app-release.apk
```

A README is part of the deliverable. It tells a reader what the app does and how to run it:

```plaintext title="README.md outline"
# StudyTrack

StudyTrack is a study planner for MOB 210. It stores subjects, tasks, and focus
points on the device.

## Features
- Subjects list with details
- Tasks with priority, done checkbox, and delete
- Focus tracker with a goal
- Study resources from dummyjson.com/posts
- Settings saved with shared_preferences

## Screenshots
(Add 3 to 4 screenshots here.)

## How to run
1. Install Flutter 3.x and Android Studio.
2. Run `flutter pub get`.
3. Connect a phone or start an emulator.
4. Run `flutter run`.
5. To build a release APK: `flutter build apk --release`.

## Author
Your name, section, and date.
```

## Technical definitions

| Term | Definition |
| --- | --- |
| `shared_preferences` | A plugin that stores small values on the device under string keys. |
| Key | The name you use to save and read a value, such as `reminders_on`. |
| Key-value storage | A store where each value is found by its key, not by position. |
| `getInstance()` | Returns a `Future<SharedPreferences>` you await before using the store. |
| Default value | The value you return when a key has never been saved, using `??`. |
| `jsonEncode` | Turns Dart lists and maps into JSON text. |
| `jsonDecode` | Turns JSON text back into Dart lists and maps. |
| `toMap` / `fromJson` | Methods that convert one model object to and from a JSON map. |
| `flutter analyze` | The static checker that reports errors and warnings without running the app. |
| Release APK | The optimized, installable Android package built by `flutter build apk --release`. |
| `adb install` | The Android Debug Bridge command that installs an APK on a connected device. |

## Visual illustration

The storage flow when the app opens and when the user flips a switch:

```plaintext
App opens
   │
   ▼
initState() ──► _loadSettings() ──► SharedPreferences.getInstance()
   │                                        │
   │◄──────────── await ────────────────────┘
   ▼
setState: _remindersOn = prefs.getBool('reminders_on') ?? true
   │
   ▼
build() shows the switch in the saved position

User flips the switch
   │
   ▼
onChanged(value) ──► setState: _remindersOn = value   (UI updates now)
   │
   ▼
await prefs.setBool('reminders_on', value)             (saved for next time)
```

What fits in `shared_preferences`, and what does not:

```plaintext
  small values (good fit)              large data (use a database)
┌───────────────────────────┐        ┌───────────────────────────┐
│ flags: dark_mode, sound   │        │ thousands of records      │
│ names: student_name       │        │ search by many fields     │
│ counts: goal, best_streak │        │ relations between tables  │
│ small lists: tasks, notes │        │ full-text search          │
└───────────────────────────┘        └───────────────────────────┘
```

## Step-by-step example

1. Create a practice app: `flutter create settings_demo`, then run `cd settings_demo`.
2. Run `flutter pub add shared_preferences`.
3. Replace `lib/main.dart` with the Settings code below.
4. Run the app. The switch starts at **on**.
5. Turn the switch off. Close the app fully: press `q` in the terminal, then run `flutter run` again. The switch is still off. The setting survived the restart.
6. Turn it on again and restart. It stays on.
7. Change `android:label` in `AndroidManifest.xml` to `Settings Demo`. Run again. The name under the app icon changes.
8. Run `flutter analyze`. Fix every issue it reports.
9. Run `flutter build apk --release`. Find the APK in `build/app/outputs/flutter-apk/`.

```plaintext title="Terminal commands"
flutter create settings_demo
cd settings_demo
flutter pub add shared_preferences
flutter run
```

## Programming demonstration

```kotlin title="lib/main.dart"
import 'package:flutter/material.dart';
import 'package:shared_preferences/shared_preferences.dart';

void main() {
  runApp(const StudyTrackApp());
}

class StudyTrackApp extends StatelessWidget {
  const StudyTrackApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'StudyTrack',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(seedColor: Colors.indigo),
        useMaterial3: true,
      ),
      home: const SettingsScreen(),
    );
  }
}

class SettingsScreen extends StatefulWidget {
  const SettingsScreen({super.key});

  @override
  State<SettingsScreen> createState() => _SettingsScreenState();
}

class _SettingsScreenState extends State<SettingsScreen> {
  bool _isLoading = true;
  bool _remindersOn = true;

  @override
  void initState() {
    super.initState();
    _loadSettings();
  }

  Future<void> _loadSettings() async {
    final prefs = await SharedPreferences.getInstance();
    if (!mounted) return;
    setState(() {
      _remindersOn = prefs.getBool('reminders_on') ?? true;
      _isLoading = false;
    });
  }

  Future<void> _setReminders(bool value) async {
    setState(() {
      _remindersOn = value;
    });
    final prefs = await SharedPreferences.getInstance();
    await prefs.setBool('reminders_on', value);
  }

  Future<void> _resetSettings() async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.remove('reminders_on');
    if (!mounted) return;
    setState(() {
      _remindersOn = true;
    });
    ScaffoldMessenger.of(context).showSnackBar(
      const SnackBar(content: Text('Settings reset to defaults.')),
    );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Settings')),
      body: _isLoading
          ? const Center(child: CircularProgressIndicator())
          : ListView(
              children: [
                SwitchListTile(
                  title: const Text('Daily study reminder'),
                  subtitle: const Text('Show a reminder on the home screen'),
                  value: _remindersOn,
                  onChanged: _setReminders,
                ),
                ListTile(
                  leading: const Icon(Icons.restore),
                  title: const Text('Reset settings'),
                  onTap: _resetSettings,
                ),
              ],
            ),
    );
  }
}
```

## Code explanation

| Line or part | What it does |
| --- | --- |
| `import 'package:shared_preferences/shared_preferences.dart';` | Loads the storage plugin. |
| `bool _isLoading = true;` | True until the saved data arrives, so the UI can show a spinner. |
| `bool _remindersOn = true;` | The switch value. The default is **on**. |
| `initState()` | Runs once before the first `build`. It starts the load. |
| `_loadSettings()` | Loads the saved switch and then turns off the spinner. |
| `if (!mounted) return;` | Stops if the screen closed while the load was running. |
| `prefs.getBool('reminders_on') ?? true` | Reads the saved value. If the key is missing, returns `true`. |
| `_setReminders(bool value)` | Updates the switch on screen first, then saves the value. |
| `await prefs.setBool('reminders_on', value)` | Writes the new value to the device. |
| `prefs.remove('reminders_on')` | Deletes the key, so the next load uses the default again. |
| `SwitchListTile(...)` | A list row with a switch. `onChanged` receives the new `bool`. |
| `_isLoading ? spinner : ListView` | Shows the spinner until the saved data is known. Without it, the switch would jump after loading. |

**Why the spinner matters.** The switch starts at `true` by default. If the saved value is `false`, the switch would first draw as **on** and then snap to **off**. The spinner hides that jump and makes the screen feel calm.

**Saving a list of tasks.** Use the `Task.toMap` and `Task.fromJson` code from Concept 2. Save the list on every add, toggle, and delete. Load it once in `initState`. Then tasks survive an app restart.

## Sample program output

- Top bar: **Settings**.
- A short spinner, then a list with:
  - **Daily study reminder** with the subtitle **Show a reminder on the home screen** and a switch.
  - **Reset settings** with a restore icon.
- Turn the switch off. Close the app with `q` and run `flutter run` again. The switch is still off.
- Tap **Reset settings**. The switch returns to on and a snack bar shows **Settings reset to defaults.**
- In the terminal, `flutter analyze` prints `No issues found!` when the code is clean.

## Guided learning activity

| Step | Task | Check you can do it |
| --- | --- | --- |
| 1 | Run the demo. Turn the switch off, stop the app with `q`, and run it again. | The switch stays off. Explain where the value lives. |
| 2 | Remove `?? true` from `prefs.getBool('reminders_on')`. | Run `flutter analyze` and read the message. Put it back. |
| 3 | Change the key to `'reminder'` in `_loadSettings` only, not in `_setReminders`. | Save, restart, and see that the switch goes back to on. Explain the bug. Fix it. |
| 4 | Add a second switch for **Dark colors** or **Sound effects** with its own key. | Save it, restart, and check that each switch keeps its own value. |
| 5 | Change `_isLoading` to start as `false` and remove the spinner. | Set the switch to off, restart, and watch it jump from on to off. Put it back. |
| 6 | Run `flutter analyze` on the demo. | Fix one issue it reports, then run it again. |

## Independent learning activity

Build the **saved settings** part of your capstone on your own.

1. Add `flutter pub add shared_preferences` to your `studytrack` project.
2. Create a `SettingsScreen` with at least two saved settings: a **daily reminder** switch and a **student name** text field saved with `setString`.
3. Load both values in `initState` and save them on change.
4. Set `android:label="StudyTrack"` and `version: 1.0.0+1` in `pubspec.yaml`.
5. Replace the launcher icon. You can use `flutter pub add --dev flutter_launcher_icons` with a 1024×1024 PNG, or edit the `mipmap` folders.
6. Run `flutter analyze` and fix every error and warning. Run `flutter test` too.
7. Build a release APK with `flutter build apk --release` and install it with `adb install`.
8. Write a `README.md` with the outline in this module, including at least three screenshots.
9. **Debugging challenge:** save a `List<Task>` with the JSON pattern. On load, save one task with a missing `priority` field and check that `fromJson` falls back to `'Normal'` through `??`.
10. **Challenge:** add a **Clear all data** button that removes every key you use, inside `setState`, and confirm the action with an `AlertDialog`.

**Success check:**

- ✓ At least two settings survive a full app restart.
- ✓ The app has its own name, version, and icon.
- ✓ `flutter analyze` prints `No issues found!`.
- ✓ The release APK installs and runs on a phone.
- ✓ The README lets a classmate run the app from scratch.

## Real-world application

**The problem.** A study planner must keep the student's tasks and settings after the phone restarts. The app must also be easy to install and understand.

**How Flutter solves it.** `shared_preferences` keeps small values under clear keys. JSON turns lists of models into one saved string. The analyzer catches mistakes before the build. The release APK is one file that installs on any Android phone with the same signature.

**Real apps that use the same pattern.** Any app with a dark mode switch, a saved login name, a last-used tab, or a notification setting uses key-value storage for that small data. Games save your level and high score the same way. Large data, such as chat history, goes into a database.

## Common errors and troubleshooting

| Symptom | Cause | Fix |
| --- | --- | --- |
| `MissingPluginException` | The plugin was added but the app was not rebuilt. | Stop the app and run `flutter run` again. A hot reload does not load a new plugin. |
| The saved value is lost after restart | The key has a typo, or the save call was not awaited. | Use one constant for the key and `await` the `set` call. |
| `The argument type 'bool?' can't be assigned to 'bool'` | `getBool` returns a nullable value. | Add a default: `prefs.getBool('key') ?? false`. |
| `type 'List<dynamic>' is not a subtype of type 'Map<String, dynamic>'` | `jsonDecode` returned a list, but the code expects a map. | Check what you saved. Save a whole list as a list, and one object as a map. |
| `FormatException: Unexpected character` | The stored text is not valid JSON. | Check that `jsonEncode` produced the saved string. Clear the old key with `remove` after a format change. |
| The switch jumps on open | There is no loading state. | Show a spinner until the saved value loads. |
| `setState() called after dispose()` in `_loadSettings` | The screen closed while the load was running. | Add `if (!mounted) return;` after the `await`. |
| `flutter analyze` reports `prefer_const_constructors` | A widget can be `const` but is not. | Add `const` where the analyzer suggests. |
| `flutter build apk --release` fails | An analyzer error or a missing dependency. | Run `flutter pub get`, fix the error that the build prints, then build again. |
| The APK installs on the emulator but not on a phone | The phone blocks installs from unknown sources, or the USB cable is in charge-only mode. | Allow installs from unknown sources for the file manager, and use a data cable with USB debugging on. |

## Assessment and evaluation

### Part A: Multiple choice

1. Which package stores small values on the device under string keys?
   - A. `http`
   - B. `shared_preferences`
   - C. `sqflite`
   - D. `flutter_launcher_icons`
2. What does `prefs.getBool('reminders_on') ?? true` do when the key is missing?
   - A. Crashes
   - B. Returns `null`
   - C. Returns `true`
   - D. Saves `true`
3. How do you save a `List<Task>` with `shared_preferences`?
   - A. `prefs.setList('tasks', tasks)`
   - B. `prefs.setString('tasks', jsonEncode(...))`
   - C. `prefs.setBool('tasks', true)`
   - D. `prefs.add('tasks', tasks)`
4. Which command builds the installable file?
   - A. `flutter run`
   - B. `flutter analyze`
   - C. `flutter build apk --release`
   - D. `flutter pub get`

### Part B: Identification

5. The method that returns a `Future<SharedPreferences>`.
6. The function that turns a Dart list into JSON text.
7. The command that reports errors and warnings without running the app.
8. The file where `android:label` sets the app name.

### Part C: True or False

9. `shared_preferences` is a good place for thousands of searchable records. `True` or `False`
10. `getString` returns a nullable `String?`. `True` or `False`
11. Saved preferences are removed when the user uninstalls the app. `True` or `False`
12. `initState` is a good place to start loading saved data. `True` or `False`

### Part D: Predict the output

13. A user saves `reminders_on` as `false`, closes the app, and opens it again. What does `prefs.getBool('reminders_on') ?? true` return?
14. `jsonEncode` is given `[{"title": "Read", "done": false}]`. What type does `jsonDecode` return for the whole value, and what type is the first item inside it?

### Part E: Debugging exercises

15. Find and fix the bug:

```kotlin
Future<void> _loadSettings() async {
  final prefs = await SharedPreferences.getInstance();
  setState(() {
    _remindersOn = prefs.getBool('reminders_on');
    _isLoading = false;
  });
}
```

16. Find and fix the bug:

```kotlin
Future<void> _setReminders(bool value) async {
  final prefs = await SharedPreferences.getInstance();
  await prefs.setBool('reminders_on', value);
}
```

### Part F: Practical activity

17. Build a screen with two saved settings: a `bool` switch for **Show done tasks** and a `String` field for the student's **display name**. Load both in `initState`, show a spinner while loading, and save each value when it changes. Restart the app and confirm the values stay.

### Answer key

| Item | Answer | Why |
| --- | --- | --- |
| 1 | B | `shared_preferences` stores key-value data. |
| 2 | C | `??` returns the right side when the left side is `null`. |
| 3 | B | A list is saved as one JSON string. |
| 4 | C | It produces `app-release.apk`. |
| 5 | `SharedPreferences.getInstance()` | It returns a future that resolves to the store. |
| 6 | `jsonEncode` | It turns Dart values into JSON text. |
| 7 | `flutter analyze` | It is the static analyzer. |
| 8 | `android/app/src/main/AndroidManifest.xml` | `android:label` sets the launcher name. |
| 9 | False | A database such as `sqflite` is better for large or searchable data. |
| 10 | True | The getter returns the value or `null`. |
| 11 | True | Uninstalling removes the app's preference store. |
| 12 | True | It runs once before the first build. |
| 13 | `false` | The saved value exists, so the `??` default is not used. |
| 14 | A `List<dynamic>`; the first item is a `Map<String, dynamic>`. | JSON arrays decode to `List<dynamic>`. |
| 15 | Add a default after `getBool('reminders_on')`: `?? true`. The getter returns `bool?`, and `_remindersOn` is `bool`. | The analyzer rejects the nullable value. |
| 16 | The switch on screen does not update. Call `setState(() { _remindersOn = value; });` before saving. | Saving alone does not rebuild the UI. |
| 17 | Sample answer below. | It must load both values, show a spinner, and save on change. |

Sample answer for item 17:

```kotlin
class ProfileSettingsScreen extends StatefulWidget {
  const ProfileSettingsScreen({super.key});

  @override
  State<ProfileSettingsScreen> createState() => _ProfileSettingsScreenState();
}

class _ProfileSettingsScreenState extends State<ProfileSettingsScreen> {
  final TextEditingController _nameController = TextEditingController();
  bool _isLoading = true;
  bool _showDone = true;

  @override
  void initState() {
    super.initState();
    _load();
  }

  Future<void> _load() async {
    final prefs = await SharedPreferences.getInstance();
    if (!mounted) return;
    setState(() {
      _showDone = prefs.getBool('show_done') ?? true;
      _nameController.text = prefs.getString('display_name') ?? '';
      _isLoading = false;
    });
  }

  Future<void> _saveSwitch(bool value) async {
    setState(() {
      _showDone = value;
    });
    final prefs = await SharedPreferences.getInstance();
    await prefs.setBool('show_done', value);
  }

  Future<void> _saveName(String value) async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.setString('display_name', value.trim());
  }

  @override
  void dispose() {
    _nameController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Settings')),
      body: _isLoading
          ? const Center(child: CircularProgressIndicator())
          : ListView(
              padding: const EdgeInsets.all(16),
              children: [
                TextField(
                  controller: _nameController,
                  decoration: const InputDecoration(
                    labelText: 'Display name',
                    border: OutlineInputBorder(),
                  ),
                  onChanged: _saveName,
                ),
                const SizedBox(height: 8),
                SwitchListTile(
                  title: const Text('Show done tasks'),
                  value: _showDone,
                  onChanged: _saveSwitch,
                ),
              ],
            ),
    );
  }
}
```

**Scoring guide:** Part A 4 points, Part B 4 points, Part C 4 points, Part D 2 points, Part E 4 points, Part F 6 points. Total: 24 points. For Part F, check that both values survive a restart and that the screen shows a spinner while loading.

## Lesson summary

- `shared_preferences` stores small values under string keys and keeps them after the app closes.
- Getters return nullable types. Always give a default with `??`.
- Save a list as one JSON string with `jsonEncode`, and load it with `jsonDecode` plus `fromJson`.
- Load saved data in `initState`, show a spinner until it arrives, and save each change right away.
- Set the app name, version, and icon before the release build.
- Run `flutter analyze`, fix every issue, then build with `flutter build apk --release`.
- A README with run steps and screenshots is part of the final deliverable.

## Reflection questions

1. Why is `shared_preferences` a good fit for settings but a poor fit for thousands of tasks?
2. Explain how `jsonEncode` and `jsonDecode` work together to save a list. Use the locker envelope analogy.
3. What happened when you removed the default from `getBool`? What does the analyzer teach you about null safety?
4. You flipped a switch and restarted the app. Describe the steps that saved and loaded the value.
5. Of all the milestones from Week 01 to Week 07, which one taught you the most, and why?

This is the last module. Go back to the [Instructional Modules overview](/docs/lessons) or start the [StudyTrack final release](/docs/course/week07/project).
