---
title: "Project: StudyTrack Task Manager (Milestone 5)"
sidebar_label: "Project"
---

*Week 05 · End of Week · Milestone 5 of 7*

## Project brief

In Week 04 the subject detail screen showed a placeholder for tasks. Now it becomes the real thing: a **Task Manager** for each subject.

Upgrade the subject detail screen so that each subject has its own list of tasks, kept in state for the session. The student can add a task through a validated form, mark it done, and delete it. The screen shows how many tasks are open and shows a helpful message when the list is empty.

Because each subject has its own tasks, the detail screen becomes a `StatefulWidget` that holds `List<Task>`. For this week, tasks live in the detail screen's state: if you leave the subject and come back, the sample tasks come back. In Week 07 you save tasks on the device so they persist across restarts.

## What you will demonstrate

- A `Task` model class with a title, a done flag, and a priority.
- A validated add-task form.
- A `ListView` of tasks with toggle and delete actions.
- An empty state and an open-task count.
- Reusable widgets with callbacks.

## Requirements and acceptance criteria

| # | Requirement | Acceptance criteria |
| --- | --- | --- |
| 1 | A `Task` model class. | In `lib/models/task.dart`, with `final String title`, `bool done`, and a priority. No raw strings for tasks. |
| 2 | The subject detail screen shows a task list for that subject. | Each subject opens with at least two sample tasks related to it, shown with `ListView`. |
| 3 | A form adds a task. | A text field and an **Add task** button. The title must have at least 3 characters after trimming; empty or short input shows an error and adds nothing. |
| 4 | Priority is chosen when adding. | A `SegmentedButton` or `DropdownButtonFormField` with at least Low, Normal, and High. The chosen priority shows on the task row. |
| 5 | A checkbox marks a task done. | Checking strikes the title through and updates the open count at once. |
| 6 | A delete action removes one task. | The delete button removes the correct row and shows a `SnackBar` with the task title. |
| 7 | The app bar shows the number of open tasks. | For example `Calculus · 2 open`, and it updates after add, toggle, and delete. |
| 8 | An empty state appears when there are no tasks. | After deleting all tasks, a message and an icon show instead of a blank list. |
| 9 | The form is reusable or placed in a bottom sheet or dialog. | Either an `AlertDialog`/bottom sheet opened by an **Add task** button, or a form pinned at the top. Valid layout either way. |
| 10 | `flutter analyze` shows no errors. | `flutter analyze` reports no errors. |

## Suggested plan

1. **Keep a copy.** Zip or copy `studytrack` from Milestone 4.
2. **Create the model.** `lib/models/task.dart`:
   - `Task({required this.title, this.done = false, this.priority = 'Normal'})`
   - fields: `String title` (mutable only if you add edit), `bool done`, `String priority`.
3. **Create a task row widget** in `lib/widgets/task_tile.dart` from the code-along, extended to show the priority. It takes `title`, `done`, `priority`, `onChanged`, and `onDelete`.
4. **Convert the detail screen to state.** `SubjectDetailScreen extends StatefulWidget` takes `Subject subject` and creates a State that holds `final List<Task> _tasks = [ ... sample tasks ... ]`.
5. **Add the form.** Put the form in an `AlertDialog` or a `showModalBottomSheet`, opened by a `FloatingActionButton` or an **Add task** button. The dialog needs its own `StatefulBuilder` or a small stateful widget so the priority choice updates inside it. A simpler path: put a pinned form card at the top of the detail body, like the code-along. Pick one and keep it clean.
6. **Validate and add.** Trim the title; return an error for empty or under 3 characters. On save: `setState(() => _tasks.insert(0, Task(title: title, priority: priority)))`, clear the field, close the keyboard, show a SnackBar.
7. **Wire toggle and delete.** Toggle updates the task's `done` inside `setState`. Delete removes the right index inside `setState` and shows a SnackBar.
8. **Count open tasks.** `int get _openCount => _tasks.where((t) => !t.done).length;` Use it in the app bar: `Text('${widget.subject.name} · $_openCount open')`.
9. **Empty state.** In the list area, if `_tasks.isEmpty` show an icon and **No tasks yet. Add one to get started.**
10. **Test.** Add empty, short, and valid tasks; toggle several; delete first, middle, and last; delete all; rotate and check for overflow.
11. **Run `flutter analyze` and take screenshots** of the filled list, the validation error, the empty state, and a task marked done.

### State sketch

```kotlin title="lib/screens/subject_detail_screen.dart (state part)"
class _SubjectDetailScreenState extends State<SubjectDetailScreen> {
  final _formKey = GlobalKey<FormState>();
  final _controller = TextEditingController();
  String _priority = 'Normal';

  final List<Task> _tasks = [
    Task(title: 'Read chapter 1', priority: 'High'),
    Task(title: 'Practice problems', done: true),
  ];

  int get _openCount => _tasks.where((t) => !t.done).length;

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  void _addTask() {
    if (!_formKey.currentState!.validate()) return;
    final title = _controller.text.trim();
    setState(() {
      _tasks.insert(0, Task(title: title, priority: _priority));
      _controller.clear();
      _priority = 'Normal';
    });
    FocusScope.of(context).unfocus();
  }
}
```

### Priority picker sketch

```kotlin title="Priority with SegmentedButton"
SegmentedButton<String>(
  segments: const [
    ButtonSegment(value: 'Low', label: Text('Low')),
    ButtonSegment(value: 'Normal', label: Text('Normal')),
    ButtonSegment(value: 'High', label: Text('High')),
  ],
  selected: {_priority},
  onSelectionChanged: (selection) {
    setState(() => _priority = selection.first);
  },
),
```

## Rubric

| Criterion | Weight | Excellent | Needs work |
| --- | --- | --- | --- |
| Add and validation work | 25% | Valid tasks add with the chosen priority; empty, whitespace, and short titles show errors and add nothing. | Empty titles are accepted, or a bad title crashes the app. |
| Complete, delete, and count work | 25% | Checking updates the row and count; delete removes the right task with a SnackBar. | Wrong row deleted, or count does not match. |
| Empty state, model, and layout | 20% | Empty state shows after deleting all; `Task` is a real model; no overflow. | Blank list, raw strings, or overflow. |
| Priorities, reuse, and code quality | 30% | Priority picker works; `TaskTile` is reused; methods are small; analyzer is clean. | Priority ignored, pasted rows, or analyzer errors. |

## Edge cases to test

- Add `  `, `ab`, and `Read notes`: only the last one adds.
- Delete every task, then add one: the list shows the new task again.
- Add 20 tasks: the list scrolls under the form, and the form stays usable.
- Toggle a done task back to open: the count goes up again.
- A 70-character task title: it wraps and the delete button stays reachable.

## Submission

Submit in this order:

1. `lib/models/task.dart`, `lib/widgets/task_tile.dart`, the subject detail screen, and any changed parent files.
2. Four screenshots: the filled task list, the validation error, a done task, and the empty state.
3. One short paragraph: how a new task travels from the form to the list, and one bug you fixed.

:::note Before you submit

Run `flutter analyze` and test the app on the emulator. Fix every error, then take your screenshots. Check the screenshots against every acceptance criterion in the table above.

:::

## Self-review checklist

- ✓ `Task` model with title, done, and priority.
- ✓ Each subject opens its own task list.
- ✓ Form validation blocks empty and short titles.
- ✓ Checkbox, delete, SnackBar, open count, and empty state all work.
- ✓ No overflow in portrait, and `flutter analyze` shows no errors.
- ✓ Four screenshots are ready.

## Where this goes next

In Week 06 you add live data from the internet: a Study Resources screen that loads from a public API with loading, error, and retry states. Keep a zip copy of Milestone 5 before you start.

Next: [Week 05 Reflection →](/docs/course/week05/ponder)
