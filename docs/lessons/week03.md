---
title: "Module 03: State and Interactivity"
sidebar_label: "Module 03: State and Interactivity"
---

*MOB 210 · Full Instructional Module · Week 03*

**Lesson title:** State and Interactivity: Making the App React

**Project link:** This module prepares you for [Milestone 3: StudyTrack Focus Tracker](/docs/course/week03/project). Practice with [Activity 1](/docs/course/week03/prepare-1), [Activity 2](/docs/course/week03/prepare-2), [Quiz](/docs/course/week03/check-understanding), and the [Tip Calculator code-along](/docs/course/week03/code-along).

## Learning objectives

By the end of this module you can:

- ✓ Explain the difference between a `StatelessWidget` and a `StatefulWidget`.
- ✓ Store changing data in a `State` class and change it inside `setState`.
- ✓ Connect a button to a function with `onPressed`.
- ✓ Read and validate text with a `TextEditingController`.
- ✓ Free controllers in `dispose()` and check `mounted` before `setState` after an `await`.

## Introduction and motivation

Up to now your app shows the same screen forever. It looks nice, but it does not listen. A study planner must count your focus points, update a progress bar, read your goal, and reset when you ask.

This week your app learns to **remember** and **react**. You press a button, the number changes. You type a goal, the message changes. This is the difference between a poster and an app.

## Real-world connection

Think about a **scoreboard** at a basketball game.

- The board shows a score. The score is **state**: data that changes during the game.
- The referee presses a button. The board operator changes the number and presses "update."
- The board lights up with the new number. Nothing else on the board is rebuilt.

In Flutter, the **State class** is the operator's clipboard. `setState` is the "update" button. `build()` is the board that redraws. A **stateless widget** is like a printed poster: it never changes after you print it.

## Concept discussion

### Concept 1: `StatelessWidget` vs `StatefulWidget`

**Level 1: Beginner explanation.** Some things never change: a logo, a page title, a divider. Some things change: a counter, a text field, a checkbox. Use a `StatelessWidget` for the first kind and a `StatefulWidget` for the second.

**Level 2: Technical explanation.** A `StatelessWidget` is immutable. Its `build()` output depends only on its constructor fields and the `BuildContext`. A `StatefulWidget` creates a separate `State` object with `createState()`. The `State` object lives as long as the widget is in the tree and holds mutable fields. When a field changes, calling `setState` marks the state object dirty and schedules a rebuild of `build()`.

**Level 3: Practical implementation.** A `StatefulWidget` comes in two classes: the public widget class and the private state class. The widget class is immutable and short. The state class holds the fields and the logic. The private class name starts with an underscore, such as `_FocusScreenState`.

```kotlin title="The two classes"
class FocusScreen extends StatefulWidget {
  const FocusScreen({super.key});

  @override
  State<FocusScreen> createState() => _FocusScreenState();
}

class _FocusScreenState extends State<FocusScreen> {
  int points = 0;

  void _addPoints(int amount) {
    setState(() {
      points = points + amount;
    });
  }

  @override
  Widget build(BuildContext context) {
    return Text('$points points');
  }
}
```

### Concept 2: `setState` and button callbacks

**Level 1: Beginner explanation.** A button does nothing until you tell it what to do. You give it a function. When the user taps, Flutter runs that function. Inside the function, you change the data and call `setState`. Then the screen updates.

**Level 2: Technical explanation.** `onPressed` takes a `VoidCallback`, which is a function with no parameters and no return value. `setState` takes a closure that changes fields of the `State` object and then calls `build()` again. Changing a field **outside** `setState` does not trigger a rebuild, so the screen shows old data while the variable holds new data.

**Level 3: Practical implementation.** Write small handler methods such as `_addPoints(int amount)` and pass them as `onPressed: () => _addPoints(5)` or `onPressed: _reset`. Use a fat arrow `=>` when the function has one line. Use braces when it has more.

| Rule | Good code | Bad code |
| --- | --- | --- |
| Change state inside `setState` | `setState(() { points = points + 5; });` | `points = points + 5;` then nothing |
| Keep `build` free of logic | `_addPoints(5)` in the button | Long calculations inside `build` |
| Use a method for each action | `void _reset() { ... }` | Copy the same code in two buttons |
| Guard values that have limits | `points = points < 0 ? 0 : points` | Let points go to -10 |

### Concept 3: Text input and cleanup

**Level 1: Beginner explanation.** A text field is like a form on paper. A `TextEditingController` is the pencil and the paper together: it holds what the user typed, so your code can read it. When you leave the screen, you must put the pencil down. That cleanup step is `dispose`.

**Level 2: Technical explanation.** `TextEditingController` is a `ChangeNotifier` that holds the current `TextEditingValue`. Attach it with `TextField(controller: ...)` or `TextFormField(controller: ...)`. Reading `controller.text` gives a `String`. `int.tryParse(text)` returns an `int` or `null`, so you can validate without a crash. Override `dispose()` and call `controller.dispose()` before `super.dispose()` to free the listener. After an `await`, check `if (!mounted) return;` before you call `setState`, because the widget may have left the tree while the app waited.

**Level 3: Practical implementation.**

```kotlin title="Controller lifecycle"
final TextEditingController _goalController = TextEditingController();

void _applyGoal() {
  final parsed = int.tryParse(_goalController.text.trim());
  if (parsed == null || parsed <= 0) {
    ScaffoldMessenger.of(context).showSnackBar(
      const SnackBar(content: Text('Enter a whole number greater than 0.')),
    );
    return;
  }
  setState(() {
    goal = parsed;
  });
}

@override
void dispose() {
  _goalController.dispose();
  super.dispose();
}
```

## Technical definitions

| Term | Definition |
| --- | --- |
| State | Data that changes while the app runs and affects what the screen shows. |
| `StatefulWidget` | A widget that has a `State` object and can rebuild when that state changes. |
| `State` class | The class that holds mutable fields and the `build()` method for a stateful widget. |
| `createState()` | The method that creates the `State` object for a `StatefulWidget`. |
| `setState` | A method that runs a change and schedules a rebuild of the widget. |
| `onPressed` | A callback on a button that runs when the user taps it. |
| `VoidCallback` | A function type that takes no arguments and returns nothing. |
| `TextEditingController` | An object that holds and updates the text of a field. |
| `dispose` | A cleanup method called when the widget leaves the tree for good. |
| `mounted` | A property that is `true` while the state object is still in the tree. |
| `int.tryParse` | A function that turns a `String` into an `int`, or `null` if it is not a number. |

## Visual illustration

What happens when a user taps a button:

```plaintext
User taps "+5"
      │
      ▼
onPressed runs  ──►  _addPoints(5)
                          │
                          ▼
                   setState(() { points = points + 5; })
                          │
                          ▼
              Flutter marks the State object dirty
                          │
                          ▼
                     build() runs again
                          │
                          ▼
         New screen: "5 points", progress bar moves
```

The lifecycle of a stateful screen:

```plaintext
createState() ──► initState() ──► build() ──► build() ──► ... ──► dispose()
                  (once)          ▲            ▲
                                  │            │
                             setState()   parent rebuilds
```

## Step-by-step example

1. Create a practice app with `flutter create focus_demo`, then run `cd focus_demo`.
2. Open `lib/main.dart` and replace its content with the Focus Tracker code below.
3. Run `flutter run` on the emulator.
4. Tap **+5** three times. The points go up by 15 and the progress bar moves.
5. Tap **-5** four times. The count stops at 0 and never goes below it.
6. Type `50` in the goal field and tap **Set goal**. The message changes to **35 points to go**.
7. Type `abc` and tap **Set goal**. A snack bar appears at the bottom.
8. Tap **Reset**. Points return to 0, the goal returns to 30, and the field is empty.

```plaintext title="Terminal commands"
flutter create focus_demo
cd focus_demo
flutter run
```

## Programming demonstration

```kotlin title="lib/main.dart"
import 'package:flutter/material.dart';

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
      home: const FocusScreen(),
    );
  }
}

class FocusScreen extends StatefulWidget {
  const FocusScreen({super.key});

  @override
  State<FocusScreen> createState() => _FocusScreenState();
}

class _FocusScreenState extends State<FocusScreen> {
  int points = 0;
  int goal = 30;
  final TextEditingController _goalController = TextEditingController();

  void _addPoints(int amount) {
    setState(() {
      points = points + amount;
    });
  }

  void _removePoints(int amount) {
    setState(() {
      points = points - amount < 0 ? 0 : points - amount;
    });
  }

  void _applyGoal() {
    final parsed = int.tryParse(_goalController.text.trim());
    if (parsed == null || parsed <= 0) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('Enter a whole number greater than 0.')),
      );
      return;
    }
    setState(() {
      goal = parsed;
    });
  }

  void _reset() {
    setState(() {
      points = 0;
      goal = 30;
      _goalController.clear();
    });
  }

  @override
  void dispose() {
    _goalController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final remaining = goal - points;
    final progress = (points / goal).clamp(0.0, 1.0).toDouble();

    return Scaffold(
      appBar: AppBar(title: const Text('Focus Tracker')),
      body: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Text(
              '$points points',
              style: const TextStyle(fontSize: 32, fontWeight: FontWeight.bold),
            ),
            const SizedBox(height: 8),
            LinearProgressIndicator(value: progress),
            const SizedBox(height: 8),
            Text(remaining > 0 ? '$remaining points to go' : 'Goal reached!'),
            const SizedBox(height: 16),
            Row(
              children: [
                Expanded(
                  child: FilledButton(
                    onPressed: () => _addPoints(5),
                    child: const Text('+5'),
                  ),
                ),
                const SizedBox(width: 8),
                Expanded(
                  child: FilledButton(
                    onPressed: () => _addPoints(10),
                    child: const Text('+10'),
                  ),
                ),
                const SizedBox(width: 8),
                Expanded(
                  child: OutlinedButton(
                    onPressed: () => _removePoints(5),
                    child: const Text('-5'),
                  ),
                ),
              ],
            ),
            const SizedBox(height: 24),
            TextField(
              controller: _goalController,
              keyboardType: TextInputType.number,
              decoration: const InputDecoration(
                labelText: 'Session goal',
                border: OutlineInputBorder(),
              ),
            ),
            const SizedBox(height: 8),
            OutlinedButton(
              onPressed: _applyGoal,
              child: const Text('Set goal'),
            ),
            const SizedBox(height: 12),
            TextButton(
              onPressed: _reset,
              child: const Text('Reset'),
            ),
          ],
        ),
      ),
    );
  }
}
```

## Code explanation

| Line or part | What it does |
| --- | --- |
| `extends StatefulWidget` | Declares a widget whose screen can change. |
| `State<FocusScreen> createState() => _FocusScreenState();` | Connects the widget to its state class. |
| `int points = 0;` | A state field. It lives as long as the screen is open. |
| `final TextEditingController _goalController = ...;` | Creates one controller for the whole life of the screen. Put it outside `build()`. |
| `setState(() { ... });` | Applies the change and tells Flutter to rebuild. |
| `points - amount < 0 ? 0 : points - amount` | The ternary operator: if the result is negative, use 0; otherwise use the result. |
| `int.tryParse(_goalController.text.trim())` | Removes spaces and turns the text into an `int`. Returns `null` if it is not a number. |
| `ScaffoldMessenger.of(context).showSnackBar(...)` | Shows a short message at the bottom of the screen. |
| `_goalController.clear()` | Empties the text field when the user resets. |
| `dispose()` | Frees the controller before the screen is removed. |
| `final remaining = goal - points;` | A local variable inside `build` that depends on state. It is recomputed on every rebuild. |
| `(points / goal).clamp(0.0, 1.0).toDouble()` | Keeps the progress value between 0 and 1, as the progress bar requires. |
| `onPressed: _applyGoal` | Passes the method itself. Flutter calls it when the user taps. |
| `onPressed: () => _addPoints(5)` | A small anonymous function that calls the method with `5`. |
| `onPressed: _reset` | The same pattern, with a method that needs no argument. |

**Why `KeyboardType.number` helps.** The emulator shows a number pad for the goal field, so the user is less likely to type letters. It does not replace validation. A user can still paste text.

## Sample program output

- Top bar: **Focus Tracker**.
- Large bold text: **0 points**.
- A progress bar at 0 percent, then **30 points to go**.
- Three buttons in one row: **+5**, **+10**, **-5**.
- A goal field with the label **Session goal**, a **Set goal** button, and a **Reset** button.
- After three taps on **+5**: **15 points**, the bar is half full, and the message reads **15 points to go**.
- After the goal is set to 10 and the points pass 10: the message reads **Goal reached!** and the bar stays full.

## Guided learning activity

| Step | Task | Check you can do it |
| --- | --- | --- |
| 1 | Run the demo. Tap **+5** and point to the line in the code that caused the rebuild. | Say which call ran the change. |
| 2 | Remove `setState` from `_addPoints` and keep the line `points = points + amount;`. Tap **+5**. | The number on screen does not change. Explain why. Put `setState` back. |
| 3 | Change `_removePoints` so the count goes below zero. | Press `r`. Tap **-5** three times on 0 points and see `-15`. Then fix it again. |
| 4 | Move `final TextEditingController _goalController = TextEditingController();` inside `build()`. | Type in the field, then tap **+5**. The text disappears. Explain why. Move it back. |
| 5 | Change the default goal from `30` to `50`. | Update the reset method too, so both places match. |
| 6 | Add a **+25** button. | Reuse `_addPoints(25)` without writing a new method. |
| 7 | Remove `_goalController.dispose();` and read the message in the debug console when you leave the screen. | Put `dispose()` back. Explain why the framework warns you. |

## Independent learning activity

Build a **Focus screen with a daily log** on your own.

1. Start from the demo code.
2. Add a state field `final List<int> _sessions = [];`. Each time the user taps **+10**, add `10` to the list inside `setState`.
3. Show the number of sessions and their total as text, for example `'2 sessions, 20 points'`.
4. Add a **Dispose test**: inside `dispose()`, do not add print statements. Instead, explain in a comment why the controller needs `dispose()`.
5. Add validation so that a goal above 500 shows a snack bar that says `'Goal is too large. Use 500 or less.'`.
6. **Predict-the-output challenge:** before you run the app, write down what happens when the goal is `0`, when the goal is `500`, and when the points are more than the goal. Then run and check your predictions.
7. **Debugging challenge:** replace `int.tryParse` with `int.parse`. Type `abc` and tap **Set goal**. Read the error and write one sentence that explains why `tryParse` is safer.

**Success check:**

- ✓ Every change to a field happens inside `setState`.
- ✓ The controller is created once and disposed once.
- ✓ The app does not crash when you type letters in the goal field.
- ✓ You can explain why the progress bar value is clamped to `1.0`.

## Real-world application

**The problem.** A student wants to track focus points during a study session. The app must count, stop at zero, show progress toward a goal, and let the student change the goal.

**How Flutter solves it.** Three state fields hold the points, the goal, and the controller. Each button calls one small method. `setState` redraws the point count, the bar, and the message together.

**Real apps that use the same pattern.** Step counters, quiz scores, shopping cart totals, workout reps, and game health bars all keep a number in state and update it from user actions. The pattern is the same at any size: change data, call `setState`, redraw.

## Common errors and troubleshooting

| Symptom | Cause | Fix |
| --- | --- | --- |
| The number changes in code but not on screen | The field was changed outside `setState`. | Wrap the change in `setState(() { ... });`. |
| The text field clears every time a button is tapped | The controller was created inside `build()`. | Create it as a field of the state class. |
| `A TextEditingController was used after being disposed` | The controller was used after `dispose()` ran, often after an `await`. | Check `if (!mounted) return;` before using it, and do not keep a reference after the screen closes. |
| `setState() called after dispose()` | An `await` finished after the user left the screen. | Add `if (!mounted) return;` before `setState`. |
| `FormatException: Invalid radix-10 number` | `int.parse` received text that is not a number. | Use `int.tryParse` and check for `null`. |
| `The method 'setState' isn't defined` | The class extends `StatelessWidget` instead of `StatefulWidget`, or the state class does not extend `State`. | Make the screen a `StatefulWidget` with a `State` class. |
| `The non-nullable local variable ... must be assigned` | A variable is declared without a value and used before assignment. | Set a value at declaration or in `initState`. |
| The keyboard covers the field | The screen does not scroll. | Wrap the body in `SingleChildScrollView` if the screen is long. |

**Beginner mistake 1:** Calling `setState` inside `build()`. This causes an endless rebuild loop. `setState` belongs in handlers such as `_addPoints`, not in `build`.

**Beginner mistake 2:** Creating the controller in `build()`. Every rebuild creates a new controller, so the field loses its text. Create it once as a field.

**Beginner mistake 3:** Using `dispose()` without `@override` and `super.dispose()`. Always end with `super.dispose();`.

## Assessment and evaluation

### Part A: Multiple choice

1. Which widget should you use for a screen with a counter that changes?
   - A. `StatelessWidget`
   - B. `StatefulWidget`
   - C. `MaterialApp`
   - D. `Scaffold`

2. What does `setState` do?
   - A. Saves data to the phone.
   - B. Runs a change and schedules a rebuild.
   - C. Opens a new screen.
   - D. Reads text from a field.

3. Where should a `TextEditingController` be created?
   - A. Inside `build()`.
   - B. As a field of the `State` class.
   - C. Inside `main()`.
   - D. Inside `dispose()`.

4. Which method should free a controller?
   - A. `build()`
   - B. `initState()`
   - C. `dispose()`
   - D. `createState()`

### Part B: Identification

5. The class that holds mutable fields for a `StatefulWidget`.
6. The callback property of a button that runs when the user taps.
7. The function that turns a `String` into an `int` or returns `null`.
8. The property that tells you the state object is still in the tree.

### Part C: True or False

9. Changing a state field outside `setState` always updates the screen. `True` or `False`
10. `dispose()` runs when the widget leaves the tree for good. `True` or `False`
11. A `StatefulWidget` class itself holds the mutable fields. `True` or `False`
12. `int.tryParse('12')` returns `12`. `True` or `False`

### Part D: Predict the output

13. `points` is `8` and `goal` is `10`. What does the message show when the code is `remaining > 0 ? '$remaining points to go' : 'Goal reached!'`? Then the user taps **+5**. What does the message show now?
14. `goal` is `50` and `points` is `0`. What value does `(points / goal).clamp(0.0, 1.0).toDouble()` return?

### Part E: Debugging exercises

15. Find and fix the bug:

```kotlin
void _addPoints(int amount) {
  points = points + amount;
}
```

16. Find and fix the bug:

```kotlin
class _FormState extends State<FormScreen> {
  final TextEditingController _controller = TextEditingController();

  @override
  Widget build(BuildContext context) {
    return TextField(controller: TextEditingController());
  }
}
```

### Part F: Practical activity

17. Build a screen with a state field `int _streak = 0`. Add a **Study today** button that adds 1, a **Missed a day** button that subtracts 1 but never goes below 0, and a **Reset** button. Show the streak in bold text and one sentence that changes when the streak reaches 5.

### Answer key

| Item | Answer | Why |
| --- | --- | --- |
| 1 | B | A changing counter needs mutable state and a rebuild. |
| 2 | B | `setState` applies changes and marks the state dirty. |
| 3 | B | It must live as long as the screen, so create it once as a field. |
| 4 | C | `dispose()` frees the controller's listeners. |
| 5 | `State` | The private class such as `_FocusScreenState` extends `State<FocusScreen>`. |
| 6 | `onPressed` | It takes a `VoidCallback`. |
| 7 | `int.tryParse` | It returns `null` on bad input. |
| 8 | `mounted` | It becomes `false` after `dispose()`. |
| 9 | False | Without `setState`, the screen does not rebuild. |
| 10 | True | The framework calls `dispose()` once when the state is removed permanently. |
| 11 | False | The widget class is immutable. The fields live in the `State` class. |
| 12 | True | `'12'` is a valid integer string. |
| 13 | First `'2 points to go'`, then `'Goal reached!'` | `remaining` is 2, which is greater than 0. After +5, `points` is 13 and `remaining` is -3. |
| 14 | `0.0` | `0 / 50` is `0.0`. Clamping keeps it between 0 and 1. |
| 15 | Add `setState(() { ... });` around the change. | The field changes, but no rebuild is scheduled. |
| 16 | Use the field `_controller` in the `TextField`, not a new controller. | A new controller in `build()` loses the text on every rebuild. The field controller must also be disposed. |
| 17 | Sample answer below. | It must use state, clamp at 0, and rebuild with `setState`. |

Sample answer for item 17:

```kotlin
class StreakScreen extends StatefulWidget {
  const StreakScreen({super.key});

  @override
  State<StreakScreen> createState() => _StreakScreenState();
}

class _StreakScreenState extends State<StreakScreen> {
  int _streak = 0;

  void _increase() {
    setState(() {
      _streak = _streak + 1;
    });
  }

  void _decrease() {
    setState(() {
      _streak = _streak <= 0 ? 0 : _streak - 1;
    });
  }

  void _reset() {
    setState(() {
      _streak = 0;
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Streak')),
      body: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Text(
              '$_streak days',
              style: const TextStyle(fontSize: 32, fontWeight: FontWeight.bold),
            ),
            Text(
              _streak >= 5 ? 'Great habit! Keep going.' : 'Build your streak.',
            ),
            const SizedBox(height: 16),
            FilledButton(onPressed: _increase, child: const Text('Study today')),
            const SizedBox(height: 8),
            OutlinedButton(onPressed: _decrease, child: const Text('Missed a day')),
            const SizedBox(height: 8),
            TextButton(onPressed: _reset, child: const Text('Reset')),
          ],
        ),
      ),
    );
  }
}
```

**Scoring guide:** Part A 4 points, Part B 4 points, Part C 4 points, Part D 2 points, Part E 4 points, Part F 6 points. Total: 24 points. For Part F, check that no change happens outside `setState` and that the streak stops at 0.

## Lesson summary

- A `StatelessWidget` never changes. A `StatefulWidget` has a `State` object that holds changing data.
- Change state fields inside `setState`. Flutter then runs `build()` again.
- `onPressed` connects a button to a method. Use `() => method(arg)` when the method needs an argument.
- A `TextEditingController` holds the text of a field. Create it once as a state field.
- Validate numbers with `int.tryParse`. Check for `null` before you use the value.
- Free controllers in `dispose()`. Check `mounted` before `setState` after an `await`.

## Reflection questions

1. Explain the difference between the widget class and the state class to a classmate who missed this week.
2. Why does removing `setState` stop the screen from updating? Use the scoreboard analogy.
3. Describe a bug you found this week. What clue helped you find the cause?
4. When would you create a controller inside `build()`? Why is that almost never correct?
5. What is one feature in StudyTrack that will need state in a later week?

Next module: [Module 04: Navigation and Multiple Screens →](/docs/lessons/week04)
