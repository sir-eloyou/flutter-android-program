---
title: "Learning Activity 2: Passing Data Between Screens"
sidebar_label: "Activity 2"
---

*Week 04 · Middle of Week · Learning Activity 2*

**Project link:** The StudyTrack subjects list sends a subject into the detail screen, and the add form sends a new subject back to the list. This activity gives you both directions for [Milestone 4](/docs/course/week04/project).

Send a title to a details screen, and send a result back when the screen closes.

## Learning objectives

By the end of this activity you can:

- ✓ Add `required` fields to a screen widget and use them in `build()`.
- ✓ Send values into a new route through the constructor.
- ✓ Return a value with `Navigator.pop(context, value)`.
- ✓ Receive the value with `await Navigator.push<Type>(...)`.
- ✓ Handle a `null` result when the user goes back without saving.
- ✓ Check `mounted` before `setState` after the `await`.

## Concept: sending data in

A screen is a widget. You send data to it the same way you send data to any widget: a constructor.

```kotlin title="A screen that takes data"
class DetailsPage extends StatelessWidget {
  const DetailsPage({super.key, required this.title});

  final String title;

  @override
  Widget build(BuildContext context) {
    return Scaffold(appBar: AppBar(title: Text(title)));
  }
}
```

Open it with values from the screen that owns the data:

```kotlin title="Send the data in"
Navigator.push(
  context,
  MaterialPageRoute(
    builder: (context) => const DetailsPage(title: 'Week 04'),
  ),
);
```

The detail screen can also take more than one field: a whole `Subject` object, or a `String` and an `int`. Keep the fields `final`; screens do not change the values you pass in. If the user changes something, pop the new value back.

## Concept: sending a result back

A form screen should not change the data it receives. Instead, it closes and **returns a result** to the screen that opened it:

1. The caller uses `await Navigator.push<String>(...)`. The type in `<>` is the type of the result.
2. The form calls `Navigator.pop(context, 'Saved!')` when the user saves, or `Navigator.pop(context)` when the user cancels.
3. The `await` finishes with the result: a `String` when saved, `null` when cancelled.
4. The caller updates its state with `setState` and shows the new data.

```kotlin title="Caller waits for the result"
Future<void> _openForm() async {
  final result = await Navigator.push<String>(
    context,
    MaterialPageRoute(builder: (context) => const AddItemPage()),
  );
  if (!mounted) return; // the screen may have closed while we waited
  if (result == null) return; // the user went back without saving
  setState(() {
    _items.add(result);
  });
}
```

```kotlin title="Form returns a result"
ElevatedButton(
  onPressed: () {
    Navigator.pop(context, _controller.text.trim());
  },
  child: const Text('Save'),
),
```

| Situation | `result` in the caller |
| --- | --- |
| User taps Save | The value passed to `pop` |
| User taps the back arrow or system back | `null` |
| User saves an empty value because you did not validate | `''` (empty string) or whatever you returned |

So always **validate before you pop** if the result must be valid.

:::tip Why `await`?

`Navigator.push` returns a `Future`. The `Future` completes when the pushed route is popped, with the value from `pop`. `await` waits for that moment without blocking the UI. That is why the handler that waits is marked `async`.

:::

## Steps

1. Create `lib/details_page.dart` in your `navigation_demo` project with the passing-data version below.
2. Create `lib/add_item_page.dart` with a `TextField` and a Save button that validates and pops the text.
3. Replace `lib/main.dart` with the full code below: a home page with a status line, a button to open details with a title, and a button to open the form and add the result to a list.
4. Run the app. Tap **Open details**. The details screen shows the title you passed.
5. Tap **Return a result**. The home screen status changes to the returned text.
6. Tap **Open details** again, then the back arrow. The status says the screen closed without a result.
7. Tap **Add item**, type `Calculus`, and save. `Calculus` appears in the list on home.
8. Tap **Add item**, leave it empty, and tap Save. The form shows an error and stays open. Tap **Add item** again and go back. Nothing is added.

### `lib/details_page.dart`

```kotlin title="lib/details_page.dart"
import 'package:flutter/material.dart';

class DetailsPage extends StatelessWidget {
  const DetailsPage({super.key, required this.title});

  final String title;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text(title)),
      body: Center(
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            Text('You opened: $title', style: const TextStyle(fontSize: 18)),
            const SizedBox(height: 16),
            ElevatedButton(
              onPressed: () => Navigator.pop(context, 'Saved!'),
              child: const Text('Return a result'),
            ),
          ],
        ),
      ),
    );
  }
}
```

### `lib/add_item_page.dart`

```kotlin title="lib/add_item_page.dart"
import 'package:flutter/material.dart';

class AddItemPage extends StatefulWidget {
  const AddItemPage({super.key});

  @override
  State<AddItemPage> createState() => _AddItemPageState();
}

class _AddItemPageState extends State<AddItemPage> {
  final _controller = TextEditingController();
  String? _error;

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  void _save() {
    final text = _controller.text.trim();
    if (text.isEmpty) {
      setState(() => _error = 'Please enter a name.');
      return;
    }
    Navigator.pop(context, text);
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Add item')),
      body: Padding(
        padding: const EdgeInsets.all(24),
        child: Column(
          children: [
            TextField(
              controller: _controller,
              autofocus: true,
              decoration: InputDecoration(
                labelText: 'Item name',
                errorText: _error,
                border: const OutlineInputBorder(),
              ),
            ),
            const SizedBox(height: 16),
            SizedBox(
              width: double.infinity,
              child: ElevatedButton(onPressed: _save, child: const Text('Save')),
            ),
          ],
        ),
      ),
    );
  }
}
```

### `lib/main.dart`

```kotlin title="lib/main.dart"
import 'package:flutter/material.dart';
import 'add_item_page.dart';
import 'details_page.dart';

void main() {
  runApp(const NavDemoApp());
}

class NavDemoApp extends StatelessWidget {
  const NavDemoApp({super.key});

  @override
  Widget build(BuildContext context) {
    return const MaterialApp(
      debugShowCheckedModeBanner: false,
      home: HomePage(),
    );
  }
}

class HomePage extends StatefulWidget {
  const HomePage({super.key});

  @override
  State<HomePage> createState() => _HomePageState();
}

class _HomePageState extends State<HomePage> {
  String _status = 'Nothing opened yet.';
  final List<String> _items = [];

  Future<void> _openDetails() async {
    final result = await Navigator.push<String>(
      context,
      MaterialPageRoute(
        builder: (context) => const DetailsPage(title: 'Week 04'),
      ),
    );
    if (!mounted) return;
    setState(() {
      _status = result ?? 'Closed without a result';
    });
  }

  Future<void> _openForm() async {
    final result = await Navigator.push<String>(
      context,
      MaterialPageRoute(builder: (context) => const AddItemPage()),
    );
    if (!mounted) return;
    if (result == null) return;
    setState(() {
      _items.add(result);
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Home')),
      body: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Text('Status: $_status'),
            const SizedBox(height: 12),
            ElevatedButton(
              onPressed: _openDetails,
              child: const Text('Open details'),
            ),
            const SizedBox(height: 8),
            OutlinedButton(
              onPressed: _openForm,
              child: const Text('Add item'),
            ),
            const SizedBox(height: 16),
            Expanded(
              child: _items.isEmpty
                  ? const Center(child: Text('No items yet.'))
                  : ListView(
                      children: [
                        for (final item in _items)
                          ListTile(
                            leading: const Icon(Icons.check_circle_outline),
                            title: Text(item),
                          ),
                      ],
                    ),
            ),
          ],
        ),
      ),
    );
  }
}
```

## Expected output

- Home shows **Status: Nothing opened yet.**, two buttons, and **No items yet.**
- **Open details** opens a screen with the title `Week 04` and the text **You opened: Week 04**.
- **Return a result** returns home and the status becomes **Status: Saved!**.
- Going back with the arrow returns home and the status becomes **Status: Closed without a result**.
- **Add item** opens a form. Saving `Calculus` adds a row to the list on home. An empty save shows a red error under the field and the form stays open.

## Checkpoints

Check each item before you continue:

- ✓ The details screen shows the title passed through its constructor.
- ✓ Saving the form adds an item on home at once.
- ✓ Cancelling the form adds nothing.
- ✓ An empty form cannot be saved.
- ✓ `mounted` is checked before `setState` after each `await`.

## Common problems and fixes

| Symptom | Cause | Fix |
| --- | --- | --- |
| `type 'Null' is not a subtype of type 'String'` | You assigned `result` to a non-nullable `String`, but the user went back. | Use `result ?? 'default'`, or check `if (result == null) return;`. |
| The list does not update after returning | You forgot `setState` around `_items.add(result)`. | Wrap the change in `setState`. |
| `The argument type 'Future<void> Function()' can't be assigned to 'void Function()?'` | You passed an `async` method directly? This is valid; if you see it, you passed `_openForm()` with parentheses. | Pass `_openForm` without parentheses. |
| Form closes with an empty result | You pop before validating. | Validate, then `Navigator.pop(context, text)` only on success. |
| `setState` called after dispose | The calling screen was closed before the pushed screen returned. | Add `if (!mounted) return;` right after the `await`. |

## Practice

Do at least three of these:

1. Add a second field to the form (for example a number) and return a small class with both values instead of a `String`.
2. Change the details screen to take an `int score` and a `String title`, and show both.
3. Show a `SnackBar` on home when an item is added and when the user cancels.
4. Add a delete icon to each item row that updates the list with `setState`.

## Key takeaways

- Pass data **into** a screen with `required` constructor fields.
- Pass data **back** with `Navigator.pop(context, value)` and receive it with `await Navigator.push<T>(...)`.
- The result is `null` when the user goes back without saving, so always check.
- After `await`, check `if (!mounted) return;` before `setState`.

Next: [Quiz: Navigation and Multiple Screens →](/docs/course/week04/check-understanding)
