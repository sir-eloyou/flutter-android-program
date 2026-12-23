---
title: "Week 03: State and Interactivity"
sidebar_label: "Overview"
---

*MOB 210 · Week 03*

In this week your app starts to react to the user. You learn how state works in Flutter, how `setState` rebuilds the screen, and how to read input from text fields. Then you add the StudyTrack **Focus Tracker**: a live feature where buttons and a text field change what the user sees.

## Project milestone

**Milestone 3: StudyTrack Focus Tracker** ([full brief](/docs/course/week03/project))

Add a Focus screen to StudyTrack. Focus points live in state. Buttons add 5, add 10, or remove 5 points, and the count never goes below zero. A text field sets the session goal. The screen shows a progress bar, a status message ("20 points to go" or "Goal reached!"), and a Reset button. The numbers on the dashboard from Week 02 become real in later weeks.

## What you will learn

- ✓ Explain the difference between `StatelessWidget` and `StatefulWidget`.
- ✓ Store changing data in the State class and change it with `setState`.
- ✓ Connect buttons with `onPressed`.
- ✓ Read input with a `TextEditingController`.
- ✓ Clean up controllers in `dispose()`.
- ✓ Check `mounted` before you call `setState` after an `await`.

## Concept map for the week

| Concept | Meaning in one sentence | Where you practice it |
| --- | --- | --- |
| State | Data that changes while the app runs, such as a score or a count. | [Activity 1](/docs/course/week03/prepare-1) |
| `StatefulWidget` | A widget whose look can change over time. | [Activity 1](/docs/course/week03/prepare-1) |
| `State` class | The class that holds the fields and the `build()` method for a stateful widget. | [Activity 1](/docs/course/week03/prepare-1) |
| `setState` | Tells Flutter "data changed, rebuild this widget now." | [Activity 1](/docs/course/week03/prepare-1) |
| `TextEditingController` | An object that holds the text of a field. | [Activity 2](/docs/course/week03/prepare-2) |
| `dispose` | A method where you free controllers and other resources. | [Activity 2](/docs/course/week03/prepare-2) |

## Weekly path

Work through the pages in this order. Each page takes about the time shown.

| Step | Page | Time | What you finish |
| --- | --- | --- | --- |
| 1 | [Activity 1: StatefulWidget and setState](/docs/course/week03/prepare-1) | 60 min | A working counter screen with reset |
| 2 | [Activity 2: Handling Input](/docs/course/week03/prepare-2) | 60 min | A greeting form that reads and validates a name |
| 3 | [Quiz: State and Interactivity](/docs/course/week03/check-understanding) | 15 min | 8 questions checked with explained answers |
| 4 | [Code-along: Tip Calculator](/docs/course/week03/code-along) | 60 min | A complete tip calculator app |
| 5 | [Project: StudyTrack Focus Tracker](/docs/course/week03/project) | 120 min | Milestone 3 submitted |
| 6 | [Reflection](/docs/course/week03/ponder) | 15 min | Journal entry for Week 03 |

## Getting Started

- MOB 210: [AI Policy](/docs/student/ai-policy)
- Setup: [Tools (Week 01 setup guide)](/docs/course/week01/setup)
- Project: continue in `studytrack` from Week 02. Keep your zip copy of Milestone 2.

## Middle of Week

W03 Learning Activities: State and Interactivity

- W03 Learning Activity 1: [StatefulWidget and setState](/docs/course/week03/prepare-1)
- W03 Learning Activity 2: [Handling Input](/docs/course/week03/prepare-2)

- W03 Quiz: [State and Interactivity](/docs/course/week03/check-understanding)
- W03 Code-along Activity: [Tip Calculator](/docs/course/week03/code-along)

## End of Week

- W03 Project: [StudyTrack Focus Tracker](/docs/course/week03/project)
- W03 [Reflection](/docs/course/week03/ponder)

## Success criteria

You are ready for Week 04 when:

- ✓ You can split a stateful widget into the widget class and the State class from memory.
- ✓ You always change state inside `setState`, never outside it.
- ✓ You can read the text of a field and validate it.
- ✓ You dispose every controller you create.
- ✓ Your Focus Tracker works for a goal of 0, a goal of 500, and a goal larger than the current points.
