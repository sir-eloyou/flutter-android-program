---
title: "Learning Activity 1: StatefulWidget and setState"
sidebar_label: "Activity 1"
---

*Week 03 · Middle of Week · Learning Activity 1*

**Project link:** The StudyTrack Focus Tracker keeps a count of focus points and changes it when the user taps a button. This activity teaches you the state pattern that makes that feature work.

Build a counter screen that changes its text when the user taps a button, and learn why the state must live in the State class.

## Learning objectives

By the end of this activity you can:

- ✓ Split a stateful widget into the widget class and the State class.
- ✓ Store changing data in the State class as a field.
- ✓ Call `setState` to rebuild the UI with new values.
- ✓ Connect a button with `onPressed`.
- ✓ Avoid the `setState` mistakes that cause stale UI and setState-after-dispose errors.

## Concept: why state exists

A `StatelessWidget` is built once and never changes. That is enough for a static dashboard, but not for an app where a number goes up when the user taps. In Flutter, data that changes during the app's life is called **state**, and it lives in a `State` object attached to a `StatefulWidget`.

When the user taps a button, three things happen:

1. Your code changes a field in the State class.
2. You call `setState(() { ... })` around the change.
3. Flutter runs `build()` again with the new field value, and the screen updates.

If you skip step 2, the field changes in memory but the screen still shows the old value. This is the most common Flutter bug for beginners.

## Concept: the two classes

A stateful widget is always written as two classes:

```kotlin title="The shape of a StatefulWidget"
class CounterPage extends StatefulWidget {
  const CounterPage({super.key});

  @override
  State<CounterPage> createState() => _CounterPageState();
}

class _CounterPageState extends State<CounterPage> {
  int count = 0; // state lives here

  void _increment() {
    setState(() {
      count++;
    });
  }

  @override
  Widget build(BuildContext context) {
    return Text('Count: $count');
  }
}
```

| Part | Role |
| --- | --- |
| `StatefulWidget` class | A small, immutable configuration object. It creates the State. |
| `createState()` | Returns a new instance of the State class. |
| `_State` class | Holds the mutable fields, the helper methods, and `build()`. |
| `_` prefix | Marks the State class private to its file. |
| `setState(() { ... })` | Runs the change and schedules a rebuild. |

You can pass data into a stateful widget through its constructor just like a stateless widget, and read it with `widget.someField` inside the State class. You do not need that yet; the Focus Tracker keeps its own fields.

## Concept: buttons and `onPressed`

Every button widget takes an `onPressed` function. The function runs when the user taps the button. If `onPressed` is `null`, the button is shown disabled.

```kotlin title="Three common buttons"
ElevatedButton(
  onPressed: _increment,          // run _increment when tapped
  child: const Text('Add'),
),
OutlinedButton(
  onPressed: _reset,
  child: const Text('Reset'),
),
FloatingActionButton(
  onPressed: _increment,
  child: const Icon(Icons.add),
),
```

## Concept: rules for good state code

| Rule | Why |
| --- | --- |
| Change state fields only inside `setState`. | Otherwise the screen will not rebuild. |
| Keep `setState` fast: change values, do not run heavy work inside it. | Flutter calls `build()` right after. |
| Start async work (like a network call) outside `setState`, then call `setState` when the result arrives. | `setState` is not async. |
| After an `await`, check `if (!mounted) return;` before `setState`. | The screen may be closed while you waited. |
| If a widget never changes, make it stateless. | Less code, fewer bugs. |

:::tip Key idea

State is the memory of a screen. `setState` is the signal that says "the memory changed; draw the screen again."

:::

## Steps

1. Create a practice project or reuse your Week 02 practice app: `flutter create counter_demo`, then `cd counter_demo`.
2. Open `lib/main.dart` and replace the whole file with the full code below.
3. Run the app on the emulator and tap the + button. The count goes up.
4. Tap Reset. The count returns to 0.
5. **Break it on purpose.** Remove the `setState` wrapper from `_increment` (just leave `count++;`) and hot reload. Tap +. Notice that the screen does not change, but the debug print still runs. Undo the change.
6. Add a second button or method that adds 5 in one tap. Test that Reset brings it back to 0.
7. Add `debugPrint('count=$count')` inside `_increment` after the change, hot reload, and watch the terminal while you tap.

### Full code

```kotlin title="lib/main.dart"
import 'package:flutter/material.dart';

void main() {
  runApp(const CounterApp());
}

class CounterApp extends StatelessWidget {
  const CounterApp({super.key});

  @override
  Widget build(BuildContext context) {
    return const MaterialApp(
      debugShowCheckedModeBanner: false,
      home: CounterPage(),
    );
  }
}

class CounterPage extends StatefulWidget {
  const CounterPage({super.key});

  @override
  State<CounterPage> createState() => _CounterPageState();
}

class _CounterPageState extends State<CounterPage> {
  int count = 0;

  void _increment() {
    setState(() {
      count++;
    });
  }

  void _addFive() {
    setState(() {
      count += 5;
    });
  }

  void _reset() {
    setState(() {
      count = 0;
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Counter')),
      body: Center(
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            Text(
              'Count: $count',
              style: const TextStyle(fontSize: 40, fontWeight: FontWeight.bold),
            ),
            const SizedBox(height: 8),
            Text(
              count == 0 ? 'Start counting!' : 'You tapped $count times.',
              style: const TextStyle(color: Colors.grey),
            ),
            const SizedBox(height: 24),
            Row(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                ElevatedButton(onPressed: _increment, child: const Text('+1')),
                const SizedBox(width: 12),
                ElevatedButton(onPressed: _addFive, child: const Text('+5')),
                const SizedBox(width: 12),
                OutlinedButton(onPressed: _reset, child: const Text('Reset')),
              ],
            ),
          ],
        ),
      ),
      floatingActionButton: FloatingActionButton(
        onPressed: _increment,
        child: const Icon(Icons.add),
      ),
    );
  }
}
```

## Expected output

- An app bar titled **Counter**.
- **Count: 0** in large bold text with the gray line **Start counting!** under it.
- Three buttons: **+1**, **+5**, and **Reset**. Each tap updates the count and the gray message at once.
- The floating **+** button also adds 1.
- When you remove `setState` in step 5, the number on screen freezes while the field still changes.

## Checkpoints

Check each item before you continue:

- ✓ The count changes on tap and the gray message changes with it.
- ✓ Reset sets the count to 0 and the message back to **Start counting!**.
- ✓ You saw for yourself that a state change without `setState` does not redraw the screen.
- ✓ You can name the two classes and say what each one holds.
- ✓ No field is changed outside `setState`.

## Common problems and fixes

| Symptom | Cause | Fix |
| --- | --- | --- |
| Number changes in the log but not on screen | Field changed without `setState`. | Wrap the change in `setState(() { ... })`. |
| `setState() or markNeedsBuild() called during build` | `setState` was called while `build()` was running, for example directly inside `build()`. | Move the change into a button handler or `initState` with a post-frame callback. |
| `setState() called after dispose()` | An async task finished after the screen closed. | Check `if (!mounted) return;` before `setState` after an `await`. |
| Button does nothing and looks faded | `onPressed` is `null`. | Pass the method name: `onPressed: _increment`. |
| `Too many positional arguments` | You wrote `onPressed: _increment()`. | Pass the function, not its result: `onPressed: _increment`. |

## Practice

Do at least three of these:

1. Add a **-1** button that never lets the count go below 0.
2. Show `You reached 10!` in the gray line when the count is 10 or more.
3. Change the count color to green when the count is 10 or more, orange otherwise.
4. Move the counter into its own file `lib/counter_page.dart` and import it from `main.dart`.

## Key takeaways

- A `StatefulWidget` is two classes: the widget (configuration) and the State (mutable data and `build()`).
- Changing a field alone does not update the screen. Always use `setState`.
- `onPressed` takes a function; pass the method name without parentheses.
- Guard `setState` with `mounted` after any `await`.

Next: [Learning Activity 2: Handling Input →](/docs/course/week03/prepare-2)
