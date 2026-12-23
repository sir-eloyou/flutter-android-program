---
title: "Learning Activity 1: Saving Data Locally"
sidebar_label: "Activity 1"
---

*Week 07 · Middle of Week · Learning Activity 1*

**Project link:** StudyTrack should remember the student's subjects, tasks, and settings after the app restarts. This activity teaches `shared_preferences` and JSON encoding, the storage tools you need for [Milestone 7](/docs/course/week07/project).

Save a name on the device. Load it again after the app restarts.

## Learning objectives

By the end of this activity you can:

- ✓ Add a package with `flutter pub add shared_preferences`.
- ✓ Save values with `prefs.setString` and `prefs.setBool`.
- ✓ Read values with `prefs.getString` and `prefs.getBool`, with defaults.
- ✓ Save a list as a JSON string with `jsonEncode` and read it with `jsonDecode`.
- ✓ Load saved data in `initState`.
- ✓ Decide when to use `shared_preferences` and when a database is better.

## Concept: key-value storage

`shared_preferences` stores small values on the device under string keys. Each value is one of these types: `String`, `bool`, `int`, `double`, or `List<String>`. Data survives app restarts but is removed if the user uninstalls the app or clears the app data.

| Operation | Code | Notes |
| --- | --- | --- |
| Get the store | `final prefs = await SharedPreferences.getInstance();` | Async; returns the store. |
| Save a string | `await prefs.setString('student_name', name);` | Returns a `bool` that says if the save worked. |
| Read a string | `prefs.getString('student_name') ?? ''` | Returns `String?`; use `??` for a default. |
| Save a bool | `await prefs.setBool('dark_mode', true);` | Returns a `bool`. |
| Read a bool | `prefs.getBool('dark_mode') ?? false` | Returns `bool?`; default to `false`. |
| Save an int | `await prefs.setInt('goal', 30);` | Returns a `bool`. |
| Read an int | `prefs.getInt('goal') ?? 30` | Returns `int?`. |
| Remove one value | `await prefs.remove('student_name');` | Deletes the key. |
| Clear everything | `await prefs.clear();` | Use carefully, for example for a "Reset app data" button. |

Rules:

- **Keys are strings you choose.** Keep them short and stable: `student_name`, `dark_mode`, `tasks_json`. If you change a key name later, old saved data is not found.
- **`get` returns a nullable type.** Always give a default with `??`.
- **Write small helper functions** in one file (`lib/services/storage_service.dart`) so screens do not repeat keys.

## Concept: saving a list with JSON

`shared_preferences` cannot store a `List<Task>` directly. Save it as a JSON string:

1. Add a `toJson` method to the model that returns a `Map<String, dynamic>`.
2. Encode the whole list with `jsonEncode(list.map((t) => t.toJson()).toList())`.
3. Save the string with `setString('tasks_json', encoded)`.
4. Read it with `jsonDecode`, cast to `List<dynamic>`, and map with `Task.fromJson`.

```kotlin title="Model with toJson and fromJson"
class Task {
  Task({required this.title, this.done = false, this.priority = 'Normal'});

  factory Task.fromJson(Map<String, dynamic> json) {
    return Task(
      title: json['title'] as String? ?? 'Untitled',
      done: json['done'] as bool? ?? false,
      priority: json['priority'] as String? ?? 'Normal',
    );
  }

  final String title;
  bool done;
  String priority;

  Map<String, dynamic> toJson() {
    return {'title': title, 'done': done, 'priority': priority};
  }
}
```

```kotlin title="Save and load a list of tasks"
Future<void> saveTasks(List<Task> tasks) async {
  final prefs = await SharedPreferences.getInstance();
  final encoded = jsonEncode(tasks.map((t) => t.toJson()).toList());
  await prefs.setString('tasks_json', encoded);
}

Future<List<Task>> loadTasks() async {
  final prefs = await SharedPreferences.getInstance();
  final raw = prefs.getString('tasks_json');
  if (raw == null || raw.isEmpty) return [];
  final decoded = jsonDecode(raw) as List<dynamic>;
  return decoded
      .map((item) => Task.fromJson(item as Map<String, dynamic>))
      .toList();
}
```

## Concept: load in `initState`, save on change

| Moment | What to do |
| --- | --- |
| Screen opens | Call `_load()` from `initState`. It is async, so call it without `await`. |
| After loading | `if (!mounted) return;` then `setState` with the loaded values. |
| User changes something | Call the save function. You may call it without `await` if you do not need the result, or with `await` and check `mounted`. |

```kotlin title="Load on open"
@override
void initState() {
  super.initState();
  _load();
}

Future<void> _load() async {
  final name = await loadName();
  if (!mounted) return;
  setState(() {
    _name = name;
  });
}
```

Do not call `SharedPreferences.getInstance()` before `WidgetsFlutterBinding.ensureInitialized()`. In a normal Flutter app `runApp()` does that for you. If you ever do async work in `main()` before `runApp`, call `WidgetsFlutterBinding.ensureInitialized();` first.

:::tip When to use a database instead

`shared_preferences` is for small values: settings, a name, a flag, and small lists (tens or a few hundred items). For large data, searching, or relationships, use a database such as `sqflite`. For StudyTrack, `shared_preferences` with JSON is enough.

:::

## Steps

1. Create a practice project: `flutter create storage_demo`, then `cd storage_demo`.
2. Run `flutter pub add shared_preferences`.
3. Create `lib/storage.dart` with the helper functions below.
4. Replace `lib/main.dart` with the screen below. It has a name field, a **Save** button, and loads the saved name on open.
5. Run the app, type your name, and tap **Save**.
6. Close the app fully: press `q` in the terminal, then run `flutter run` again. Your name is still there.
7. Add a `TextField` for a hobby saved under `hobby` with the same pattern.
8. Save a small list of tasks as JSON (you can copy the `Task` code above) and load it back in `initState`.
9. Remove `if (!mounted) return;` from `_load` and press back quickly while loading. See the dispose error, then put the check back.

### `lib/storage.dart`

```kotlin title="lib/storage.dart"
import 'package:shared_preferences/shared_preferences.dart';

Future<void> saveName(String name) async {
  final prefs = await SharedPreferences.getInstance();
  await prefs.setString('student_name', name);
}

Future<String> loadName() async {
  final prefs = await SharedPreferences.getInstance();
  return prefs.getString('student_name') ?? '';
}

Future<void> saveDarkMode(bool value) async {
  final prefs = await SharedPreferences.getInstance();
  await prefs.setBool('dark_mode', value);
}

Future<bool> loadDarkMode() async {
  final prefs = await SharedPreferences.getInstance();
  return prefs.getBool('dark_mode') ?? false;
}
```

### `lib/main.dart`

```kotlin title="lib/main.dart"
import 'package:flutter/material.dart';
import 'storage.dart';

void main() => runApp(const MaterialApp(
      debugShowCheckedModeBanner: false,
      home: StorageDemoPage(),
    ));

class StorageDemoPage extends StatefulWidget {
  const StorageDemoPage({super.key});

  @override
  State<StorageDemoPage> createState() => _StorageDemoPageState();
}

class _StorageDemoPageState extends State<StorageDemoPage> {
  final _controller = TextEditingController();
  String _savedName = '';
  bool _loaded = false;

  @override
  void initState() {
    super.initState();
    _load();
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  Future<void> _load() async {
    final name = await loadName();
    if (!mounted) return;
    setState(() {
      _savedName = name;
      _controller.text = name;
      _loaded = true;
    });
  }

  Future<void> _save() async {
    final name = _controller.text.trim();
    await saveName(name);
    if (!mounted) return;
    setState(() => _savedName = name);
    ScaffoldMessenger.of(context).showSnackBar(
      const SnackBar(content: Text('Name saved on this device')),
    );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Local Storage')),
      body: Padding(
        padding: const EdgeInsets.all(24),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            TextField(
              controller: _controller,
              decoration: const InputDecoration(
                labelText: 'Your name',
                border: OutlineInputBorder(),
              ),
            ),
            const SizedBox(height: 12),
            ElevatedButton(onPressed: _save, child: const Text('Save')),
            const SizedBox(height: 24),
            if (!_loaded)
              const Center(child: CircularProgressIndicator())
            else
              Text(
                _savedName.isEmpty
                    ? 'Nothing saved yet.'
                    : 'Saved name: $_savedName',
                textAlign: TextAlign.center,
                style: const TextStyle(fontSize: 18),
              ),
          ],
        ),
      ),
    );
  }
}
```

## Expected output

- An app bar **Local Storage**, a name field, and a **Save** button.
- On first open: a short spinner, then **Nothing saved yet.**
- After saving **Ada**: a SnackBar **Name saved on this device** and **Saved name: Ada**.
- After quitting and running again: the field and the text already show **Ada**, with no typing.

## Checkpoints

Check each item before you continue:

- ✓ The name is gone from a fresh install and stays after a restart.
- ✓ Empty saved values are handled (empty field shows a clear message).
- ✓ Loading starts in `initState` and checks `mounted` before `setState`.
- ✓ Keys are kept in one file, and each `get` has a default with `??`.
- ✓ You can explain why a list must be JSON-encoded.

## Common problems and fixes

| Symptom | Cause | Fix |
| --- | --- | --- |
| Data disappears on every launch | The emulator is cold-booted or the app is uninstalled each run. | Use hot restart and normal relaunch instead; check `flutter run` on the same emulator. |
| `MissingPluginException` | The package was added but the app was not rebuilt. | Stop the app (`q`) and run `flutter run` again; hot reload cannot add native plugins. |
| `type 'String' is not a subtype of type 'List<dynamic>'` | The stored JSON is not a list, or an old key holds different data. | Check what you saved; clear the key with `prefs.remove(...)` while testing. |
| Saved value is always the default | You read with a key that differs from the key you saved with. | Use one constants file or helper functions for keys. |
| `setState() called after dispose` | The screen closed during `_load`. | Keep `if (!mounted) return;` after every `await`. |

## Practice

Do at least three of these:

1. Save an `int` goal for the day and show it on reopen.
2. Save a `List<Task>` with `toJson`/`fromJson` and reload it in `initState`.
3. Add a **Clear data** button that calls `prefs.clear()` and resets the screen.
4. Save the dashboard's student name in StudyTrack so the greeting uses the saved name next time.

## Key takeaways

- `shared_preferences` stores small values under string keys and survives restarts.
- `get*` returns a nullable type; always provide a default with `??`.
- Save lists as JSON with `jsonEncode` and `toJson`; read them with `jsonDecode` and `fromJson`.
- Load in `initState`, check `mounted` after the `await`, then `setState`.

Next: [Learning Activity 2: Polishing and Building the App →](/docs/course/week07/prepare-2)
