---
title: "Code-along: Settings Screen"
sidebar_label: "Code-along"
---

*Week 07 · Middle of Week · Code-along*

Build a complete settings screen with switches that are saved on the device and loaded when the screen opens. This is the same pattern as the StudyTrack Settings screen: values load in `initState`, change with `setState`, and save on every change.

## What you will build

- A `SettingsPage` with three saved settings: **Dark mode**, **Daily reminders**, and **Student name**.
- Switches that keep their values after the app restarts.
- A name field that is saved with `setString` and loaded on open.
- A **Reset settings** button that clears the saved values.

## Concepts used

- `shared_preferences`, `setBool`/`getBool`, `setString`/`getString`, `remove`.
- `SwitchListTile`, `TextField`, `TextEditingController`, `dispose`.
- `initState` loading with `if (!mounted) return;`.
- Saving on change in a helper method.

## Steps

1. Create a practice project: `flutter create settings_app`, then `cd settings_app`.
2. Run `flutter pub add shared_preferences`.
3. Replace `lib/main.dart` with the full code below.
4. Run the app. Toggle **Daily reminders** off and type your name.
5. Press `q` in the terminal to close the app fully, then run `flutter run` again. The switch and the name are still there.
6. Tap **Reset settings**. All three settings return to their defaults.
7. Try the challenge: connect **Dark mode** to the app theme so the whole app changes.

## Full code

```kotlin title="lib/main.dart"
import 'package:flutter/material.dart';
import 'package:shared_preferences/shared_preferences.dart';

void main() => runApp(const MaterialApp(
      debugShowCheckedModeBanner: false,
      home: SettingsPage(),
    ));

class SettingsPage extends StatefulWidget {
  const SettingsPage({super.key});

  @override
  State<SettingsPage> createState() => _SettingsPageState();
}

class _SettingsPageState extends State<SettingsPage> {
  bool _darkMode = false;
  bool _reminders = true;
  bool _loaded = false;
  final _nameController = TextEditingController();

  @override
  void initState() {
    super.initState();
    _load();
  }

  @override
  void dispose() {
    _nameController.dispose();
    super.dispose();
  }

  Future<void> _load() async {
    final prefs = await SharedPreferences.getInstance();
    if (!mounted) return;
    setState(() {
      _darkMode = prefs.getBool('dark_mode') ?? false;
      _reminders = prefs.getBool('reminders') ?? true;
      final savedName = prefs.getString('student_name') ?? '';
      _nameController.text = savedName;
      _loaded = true;
    });
  }

  Future<void> _setDarkMode(bool value) async {
    setState(() => _darkMode = value);
    final prefs = await SharedPreferences.getInstance();
    await prefs.setBool('dark_mode', value);
  }

  Future<void> _setReminders(bool value) async {
    setState(() => _reminders = value);
    final prefs = await SharedPreferences.getInstance();
    await prefs.setBool('reminders', value);
  }

  Future<void> _saveName() async {
    final name = _nameController.text.trim();
    final prefs = await SharedPreferences.getInstance();
    await prefs.setString('student_name', name);
    if (!mounted) return;
    FocusScope.of(context).unfocus();
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(content: Text(name.isEmpty ? 'Name cleared' : 'Name saved: $name')),
    );
  }

  Future<void> _resetAll() async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.remove('dark_mode');
    await prefs.remove('reminders');
    await prefs.remove('student_name');
    if (!mounted) return;
    setState(() {
      _darkMode = false;
      _reminders = true;
      _nameController.clear();
    });
    ScaffoldMessenger.of(context).showSnackBar(
      const SnackBar(content: Text('Settings reset')),
    );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Settings')),
      body: !_loaded
          ? const Center(child: CircularProgressIndicator())
          : ListView(
              children: [
                SwitchListTile(
                  secondary: const Icon(Icons.dark_mode_outlined),
                  title: const Text('Dark mode'),
                  subtitle: const Text('Saved automatically'),
                  value: _darkMode,
                  onChanged: _setDarkMode,
                ),
                SwitchListTile(
                  secondary: const Icon(Icons.notifications_outlined),
                  title: const Text('Daily reminders'),
                  subtitle: const Text('Remind me to study each day'),
                  value: _reminders,
                  onChanged: _setReminders,
                ),
                const Divider(),
                Padding(
                  padding: const EdgeInsets.all(16),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.stretch,
                    children: [
                      TextField(
                        controller: _nameController,
                        textCapitalization: TextCapitalization.words,
                        decoration: const InputDecoration(
                          labelText: 'Student name',
                          prefixIcon: Icon(Icons.person_outline),
                          border: OutlineInputBorder(),
                        ),
                        onSubmitted: (_) => _saveName(),
                      ),
                      const SizedBox(height: 12),
                      ElevatedButton(
                        onPressed: _saveName,
                        child: const Text('Save name'),
                      ),
                    ],
                  ),
                ),
                const Divider(),
                Padding(
                  padding: const EdgeInsets.all(16),
                  child: OutlinedButton.icon(
                    onPressed: _resetAll,
                    icon: const Icon(Icons.restore),
                    label: const Text('Reset settings'),
                  ),
                ),
              ],
            ),
    );
  }
}
```

## How the code works

| Part | Explanation |
| --- | --- |
| `_loaded` | False until `_load` finishes, so a spinner shows instead of a screen with default values flashing. |
| `_load` | Reads all saved values in one place, checks `mounted`, then calls `setState` once. It sets the controller's text to the saved name. |
| `_setDarkMode` / `_setReminders` | Update the UI at once with `setState`, then save the value to the device. |
| `_saveName` | Trims the name, saves it, closes the keyboard, and shows a SnackBar. |
| `_resetAll` | Removes the three keys, resets the fields, and tells the user. |
| `ListView` | The screen scrolls so it fits on a small display and with the keyboard open. |

:::tip Save after `setState`

Changing the UI first with `setState` makes the switch respond instantly. Saving after that waits for the disk write but does not block the user. Both calls are safe because the `setState` happens before the `await`.

:::

## Expected output

- A spinner on open, then a list with **Dark mode** (off), **Daily reminders** (on), a **Student name** field with a **Save name** button, and **Reset settings**.
- Toggling a switch flips it at once. After a full restart, the switch keeps its value.
- Saving the name shows **Name saved: Ada**. After a restart, the field already shows Ada.
- **Reset settings** turns Dark mode off, reminders on, clears the name, and shows **Settings reset**.

## Checkpoints

Check each item before you continue:

- ✓ Switches keep their values after a full restart (`q`, then `flutter run`).
- ✓ The saved name loads into the field on open.
- ✓ **Reset settings** removes the saved values and resets the UI.
- ✓ A spinner shows while loading, so no default values flash.
- ✓ The controller is disposed, and `mounted` is checked before `setState` after each `await`.

## Common problems and fixes

| Symptom | Cause | Fix |
| --- | --- | --- |
| Switch flips back after restart | `setBool` was not called, or the key name differs. | Save with the same key you read. |
| `MissingPluginException` | The package was added but the app was not rebuilt. | Stop the app and run `flutter run` again. |
| The field shows old text after reset | Only prefs were cleared; the controller was not. | Call `_nameController.clear()` in `_resetAll`. |
| Values flash from defaults to saved values | You did not wait for loading before building the list. | Use the `_loaded` flag as in the code. |
| SnackBar shows after leaving the screen | You used `context` after an `await` without a `mounted` check. | Check `if (!mounted) return;` first. |

## Challenge

Do at least one:

1. Connect **Dark mode** to the app theme. Move the setting to the top of the app: a `StatefulWidget` root that loads the flag and builds `MaterialApp(themeMode: _darkMode ? ThemeMode.dark : ThemeMode.light, theme: ..., darkTheme: ...)`.
2. Add a **Clear all app data** button that calls `prefs.clear()` and resets every screen in StudyTrack.
3. Add a fourth setting: an int for the daily focus goal, saved with `setInt` and `getInt`, loaded into a field.
4. Show a small version line at the bottom: **StudyTrack 1.0.0**, read from a constant.

:::info Submitting the code-along

Keep the project folder and screenshots of the settings before and after a restart for your journal. In the project, build your own version: see [Milestone 7](/docs/course/week07/project).

:::

Next: [Project: StudyTrack Final Release →](/docs/course/week07/project)
