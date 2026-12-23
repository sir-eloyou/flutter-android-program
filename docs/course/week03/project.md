---
title: "Project: StudyTrack Focus Tracker (Milestone 3)"
sidebar_label: "Project"
---

*Week 03 · End of Week · Milestone 3 of 7*

## Project brief

StudyTrack now gets its first live feature: a **Focus Tracker**. A student uses it to set a goal of focus points for a study session and to add or remove points as they work. Everything updates on screen at once, with no "Save" button.

Add a **Focus** screen to the `studytrack` app. The screen shows:

- The current focus points in large text.
- A progress bar toward the session goal.
- A status line: **"12 points to go"** or **"Goal reached!"**.
- A field where the student sets the goal for the session.
- Buttons: **+5**, **+10**, **-5**, and **Reset**.
- A short encouragement line that changes with the points.

On the Week 02 dashboard, add a button on the header that opens the Focus screen. You can use `Navigator.push` from the code-along if you want, but this week the main focus is state. A simple button that opens the screen is enough; Week 04 covers navigation in depth.

## What you will demonstrate

- A `StatefulWidget` screen with state fields and helper methods.
- `setState` after every user action.
- Input validation for the goal field.
- A count that never goes below 0.
- Clean controller handling with `dispose()`.

## Requirements and acceptance criteria

| # | Requirement | Acceptance criteria |
| --- | --- | --- |
| 1 | Focus points start at 0 and show in large text. | On first open, the counter shows `0` in a font of at least 32. |
| 2 | The +5, +10, and -5 buttons change the points correctly. | Each tap adds or subtracts the right amount; the screen updates at once. |
| 3 | Focus points never go below 0. | With 0 points, tapping -5 keeps the count at 0. |
| 4 | A Reset button sets the points back to 0. | After tapping Reset, the counter shows 0 and the status line returns to its starting text. |
| 5 | A goal field accepts a positive whole number. | The field uses a number keyboard. Empty, zero, negative, and non-number input shows a clear message and does not crash. |
| 6 | A progress bar shows progress toward the goal. | With 15 of 30 points, the bar is about half full; with 40 of 30, it is full; with 0 of 30, it is empty. |
| 7 | A status line shows the remaining points or **Goal reached!**. | `12 points to go` when 12 remain; `Goal reached!` when points are at or above the goal. |
| 8 | An encouragement line changes with progress. | At 0, a start message; at goal or more, a celebration message; in between, your own line. |
| 9 | The layout is clean on a small screen. | No overflow stripes in portrait; the body scrolls if needed. |
| 10 | `flutter analyze` shows no errors. | `flutter analyze` reports no errors. |

## Suggested plan

1. **Keep a copy.** Zip or copy `studytrack` from Milestone 2 before you change it.
2. **Create the screen file.** Create `lib/screens/focus_screen.dart` with a `FocusScreen` `StatefulWidget`.
3. **Add the state fields.**
   - `int _points = 0;`
   - `final _goalController = TextEditingController(text: '30');`
   - `int _goal = 30;`
4. **Add the helper methods.** `_addPoints(int amount)`, `_removePoints(int amount)` (clamp at 0 with `clamp(0, 1 << 31)` or an `if`), and `_reset()`.
5. **Validate the goal.** Write `_updateGoal()`: parse `_goalController.text.trim()` with `int.tryParse`. If it is `null` or less than 1, set an error message field and do not change `_goal`. Otherwise set `_goal` and clear the error. Call it from the Apply button and from `onChanged` if you want it live.
6. **Build the body.** A `SingleChildScrollView` > `Column` with: the big points text, progress bar, status line, goal field with an **Apply goal** button, the button row, and the encouragement line.
7. **Compute the display values in `build()`.**
   - `final remaining = _goal - _points;`
   - `final progress = (_points / _goal).clamp(0.0, 1.0);`
   - `final status = remaining <= 0 ? 'Goal reached!' : '$remaining points to go';`
8. **Open the screen from the dashboard.** In the Week 02 dashboard header, add an `ElevatedButton` or `TextButton` labeled **Start focus session**. Its `onPressed` pushes `FocusScreen` with `Navigator.push` and `MaterialPageRoute`.
9. **Dispose the controller.** Add `dispose()` and call `_goalController.dispose()`.
10. **Test the edge cases.** Goal 0, goal text `abc`, -5 at zero, points above the goal, a long status line.
11. **Run `flutter analyze` and take screenshots** of the start state, a mid-session state, and the goal reached state.

### State logic sketch

```kotlin title="State fields and methods"
int _points = 0;
int _goal = 30;
String? _goalError;
final _goalController = TextEditingController(text: '30');

void _addPoints(int amount) {
  setState(() {
    _points += amount;
  });
}

void _removePoints(int amount) {
  setState(() {
    _points = (_points - amount).clamp(0, 100000);
  });
}

void _reset() {
  setState(() {
    _points = 0;
  });
}

void _applyGoal() {
  final parsed = int.tryParse(_goalController.text.trim());
  setState(() {
    if (parsed == null || parsed < 1) {
      _goalError = 'Enter a whole number of 1 or more.';
    } else {
      _goalError = null;
      _goal = parsed;
    }
  });
}
```

### Progress bar sketch

```kotlin title="Progress and status in build()"
final remaining = _goal - _points;
final progress = (_points / _goal).clamp(0.0, 1.0);

LinearProgressIndicator(
  value: progress,
  minHeight: 10,
  borderRadius: BorderRadius.circular(6),
),
const SizedBox(height: 8),
Text(
  remaining <= 0 ? 'Goal reached!' : '$remaining points to go',
  style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w600),
),
```

## Rubric

| Criterion | Weight | Excellent | Needs work |
| --- | --- | --- | --- |
| Points logic is correct | 30% | +5, +10, -5 work; points never go below 0; Reset works. | A button adds the wrong amount, or the count goes negative. |
| Goal input and status update correctly | 25% | Valid goals update the bar and status; bad input shows a message. | Bad input crashes or is accepted silently. |
| Progress bar and messages are right | 20% | The bar is empty at 0, half at half, full at goal or more; status text is exact. | The bar overflows past full, or status disagrees with points. |
| Layout and code quality | 25% | Clean small-screen layout, controller disposed, methods small and clear, analyzer clean. | Overflow, missing `dispose`, or all logic inside `build()`. |

## Edge cases to test

- Tap -5 ten times from 0: the count stays at 0.
- Goal `abc`, empty, `0`, `-5`: each shows the error message and keeps the old goal.
- Points 40 with goal 30: bar is full, status is **Goal reached!**, no crash from dividing or clamping.
- Goal 1 with 0 points: status shows `1 points to go`. Accept that wording or improve it to `1 point to go`.
- A very large goal like `999999`: still works, and the bar behaves.

## Submission

Submit in this order:

1. `lib/screens/focus_screen.dart` and the changed `lib/main.dart` or dashboard file.
2. Three screenshots: at the start (0 points), at half progress, and at **Goal reached!**.
3. One short paragraph: where the state lives, which methods change it, and one bug you fixed.

:::note Before you submit

Run `flutter analyze` and test the app on the emulator. Fix every error, then take your screenshots. Check the screenshots against every acceptance criterion in the table above.

:::

## Self-review checklist

- ✓ Points start at 0, and +5, +10, -5, and Reset work.
- ✓ Points never go below 0.
- ✓ Goal field handles valid and invalid input with a message.
- ✓ Progress bar is clamped between empty and full.
- ✓ Status and encouragement lines change with the points.
- ✓ Focus screen opens from the dashboard.
- ✓ `flutter analyze` shows no errors, and three screenshots are ready.

## Where this goes next

In Week 04 you turn StudyTrack into a multi-screen app: a subjects list, a detail screen for each subject, and an add form that sends data back. Keep a zip copy of Milestone 3 before you start.

Next: [Week 03 Reflection →](/docs/course/week03/ponder)
