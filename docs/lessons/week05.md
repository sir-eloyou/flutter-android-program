---
title: "Module 05: Lists, Forms, and Validation"
sidebar_label: "Module 05: Lists, Forms, and Validation"
---

*MOB 210 · Full Instructional Module · Week 05*

**Lesson title:** Lists, Forms, and Validation: Managing Real Data

**Project link:** This module prepares you for [Milestone 5: StudyTrack Task Manager](/docs/course/week05/project). Practice with [Activity 1](/docs/course/week05/prepare-1), [Activity 2](/docs/course/week05/prepare-2), [Quiz](/docs/course/week05/check-understanding), and the [To-Do List code-along](/docs/course/week05/code-along).

## Learning objectives

By the end of this module you can:

- ✓ Write a model class that groups the fields of one item.
- ✓ Store a `List` of items in state and add, update, and remove items inside `setState`.
- ✓ Build list rows with `ListView.builder` and `ListView.separated`.
- ✓ Wrap fields in a `Form` with a `GlobalKey<FormState>`.
- ✓ Validate input with `TextFormField` and a `validator` function.
- ✓ Give feedback with a `SnackBar` and a confirmation dialog, and show an empty state.

## Introduction and motivation

A study planner without tasks is only a list of subjects. This week you add real tasks: each one has a title, a priority, and a done flag. You add tasks with a form, check them off, and delete them with care.

You also learn to protect the app from bad input. A task with an empty title or a two-letter title should never reach the list. The form stops it first, and it tells the user why.

## Real-world connection

Think about a **clerk at a registration desk**.

- The clerk has a **record form** for each student: name, ID, program. One paper form per student is a **model**.
- The clerk keeps the forms in one folder. That folder is a `List`.
- A new student fills out a form. The clerk checks the required fields before filing it. That check is a **validator**.
- The clerk never pulls every form out of the cabinet at once. The cabinet shows the forms near the front. That is what `ListView.builder` does: it builds rows on demand.
- If the student writes a nickname on the name line, the clerk sends the form back with a note. That note is the **error message** under the field.

## Concept discussion

### Concept 1: The model class

**Level 1: Beginner explanation.** If you write a task on three separate notes, you will lose one. Put the title, the priority, and the done flag on one card. That card is a model.

**Level 2: Technical explanation.** A **model class** groups related fields in one type. A `List<Task>` is then a typed list where every item has the same fields. Mutable fields, such as `done`, can change in place inside `setState`. `final` fields keep identity data, such as the title, from changing by accident.

**Level 3: Practical implementation.**

```kotlin title="The Task model"
class Task {
  Task(this.title, {this.done = false, this.priority = 'Normal'});

  String title;
  bool done;
  String priority;
}
```

Create one with `Task('Read Chapter 3', priority: 'High')`. The `done` field starts as `false` because of the default value.

### Concept 2: Lists in state and `ListView.builder`

**Level 1: Beginner explanation.** A list is a row of items that can grow or shrink. `ListView.builder` is a smart shelf: it only takes down the items you can see. If the list has 10,000 tasks, the app still opens fast.

**Level 2: Technical explanation.** `ListView.builder` takes an `itemCount` and an `itemBuilder` function. Flutter calls `itemBuilder(context, index)` only for rows near the visible area. `ListView.separated` adds a `separatorBuilder` between rows. A `ListView` inside a `Column` must be wrapped in `Expanded` so it gets a bounded height.

| Operation | Code inside `setState` | Note |
| --- | --- | --- |
| Add at the end | `_tasks.add(newTask);` | The new row appears at the bottom. |
| Add at the top | `_tasks.insert(0, newTask);` | The newest row appears first. |
| Change one item | `task.done = value ?? false;` | The same object stays in the list. |
| Remove one item | `_tasks.removeAt(index);` | The index comes from the row's builder. |
| Replace one item | `_tasks[index] = newTask;` | Use a new object. |

### Concept 3: Forms and validation

**Level 1: Beginner explanation.** A form is a gate. Every field passes through one check before the data is saved. If a field fails, the gate says why and keeps the gate closed.

**Level 2: Technical explanation.** `Form` groups `FormField` widgets. It needs a `GlobalKey<FormState>` so your code can call `_formKey.currentState!.validate()`. That method runs the `validator` of every `TextFormField` in the form. A `validator` receives the current value and returns `null` when the value is valid, or a `String` error message when it is not. When `validate()` returns `false`, each failing field shows its error message and the form stays open. `_formKey.currentState!.reset()` clears the fields back to their initial values.

**Level 3: Practical implementation.**

```kotlin title="Form with one validated field"
final GlobalKey<FormState> _formKey = GlobalKey<FormState>();

Form(
  key: _formKey,
  child: TextFormField(
    controller: _titleController,
    decoration: const InputDecoration(labelText: 'Task title'),
    validator: (value) {
      if (value == null || value.trim().length < 3) {
        return 'Use at least 3 characters.';
      }
      return null;
    },
  ),
)
```

Then in the save method:

```kotlin
void _addTask() {
  if (!_formKey.currentState!.validate()) return;
  setState(() {
    _tasks.add(Task(title: _titleController.text.trim(), priority: _priority));
  });
  _titleController.clear();
  _formKey.currentState!.reset();
  setState(() {
    _priority = 'Normal';
  });
}
```

Look at the order. Validate first. Return early if the form is not valid. Only then change the list.

## Technical definitions

| Term | Definition |
| --- | --- |
| Model class | A class that holds the fields of one item, such as `Task`. |
| `ListView.builder` | A list that builds rows only when they are near the screen. |
| `ListView.separated` | A `ListView.builder` with a separator widget between rows. |
| `Expanded` | Gives a `ListView` a bounded height inside a `Column`. |
| `Form` | A widget that groups fields and validates them together. |
| `GlobalKey<FormState>` | The key that lets your code call `validate()` and `reset()` on the form. |
| `TextFormField` | A text field with a `validator` and error display. |
| `validator` | A function that returns `null` when valid, or an error message. |
| `SnackBar` | A short message at the bottom of the screen, shown by `ScaffoldMessenger`. |
| `AlertDialog` | A modal dialog that asks the user to confirm or cancel. |
| Empty state | A helpful message shown when a list has no items. |

## Visual illustration

The task manager layout:

```plaintext
Scaffold
 ├─ AppBar: "Tasks (2 open)"
 └─ Column
     ├─ Padding
     │   └─ Form (key: _formKey)
     │       ├─ TextFormField  title   ← validator: 3+ characters
     │       ├─ SegmentedButton priority ← Low / Normal / High
     │       └─ FilledButton "Add task"
     └─ Expanded
         └─ _tasks.isEmpty ?
              YES → Center(Text "No tasks yet...")     ← empty state
              NO  → ListView.separated
                      ├─ CheckboxListTile  task 1
                      ├─ CheckboxListTile  task 2
                      └─ ...
```

The validation flow when the user taps **Add task**:

```plaintext
Tap "Add task"
      │
      ▼
_formKey.currentState!.validate()
      │
      ├── returns false ──► field shows error message ──► stop
      │
      └── returns true
              │
              ▼
        setState: _tasks.add(newTask)
              │
              ▼
        clear field, reset form, show SnackBar
              │
              ▼
        list rebuilds with the new row
```

## Step-by-step example

1. Create a practice app: `flutter create tasks_demo`, then run `cd tasks_demo`.
2. Replace `lib/main.dart` with the code below.
3. Run the app. You see two sample tasks and a form above them.
4. Clear the title field and tap **Add task**. The field shows **Use at least 3 characters.** and no task is added.
5. Type `Quiz review`, choose **High**, and tap **Add task**. The task appears in the list, the field clears, and a snack bar shows **Task added.**
6. Tap the checkbox on **Quiz review**. The title shows a line through it and the open count in the app bar goes down.
7. Tap the trash icon on one task. A dialog asks **Delete task?**. Tap **Cancel**: nothing happens. Tap the trash icon again and tap **Delete**: the task disappears.
8. Delete all tasks. The list is replaced by **No tasks yet. Add your first task above.**

```plaintext title="Terminal commands"
flutter create tasks_demo
cd tasks_demo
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
      home: const TaskManagerScreen(),
    );
  }
}

class Task {
  Task(this.title, {this.done = false, this.priority = 'Normal'});

  String title;
  bool done;
  String priority;
}

class TaskManagerScreen extends StatefulWidget {
  const TaskManagerScreen({super.key});

  @override
  State<TaskManagerScreen> createState() => _TaskManagerScreenState();
}

class _TaskManagerScreenState extends State<TaskManagerScreen> {
  final List<Task> _tasks = [
    Task('Read Chapter 3', priority: 'High'),
    Task('Practice Flutter layouts'),
  ];
  final GlobalKey<FormState> _formKey = GlobalKey<FormState>();
  final TextEditingController _titleController = TextEditingController();
  String _priority = 'Normal';

  void _addTask() {
    if (!_formKey.currentState!.validate()) return;
    setState(() {
      _tasks.add(
        Task(_titleController.text.trim(), priority: _priority),
      );
    });
    _titleController.clear();
    _priority = 'Normal';
    _formKey.currentState!.reset();
    setState(() {});
    ScaffoldMessenger.of(context).showSnackBar(
      const SnackBar(content: Text('Task added.')),
    );
  }

  Future<void> _deleteTask(int index) async {
    final task = _tasks[index];
    final confirmed = await showDialog<bool>(
      context: context,
      builder: (context) => AlertDialog(
        title: const Text('Delete task?'),
        content: Text('Remove "${task.title}" from this subject?'),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(context, false),
            child: const Text('Cancel'),
          ),
          FilledButton(
            onPressed: () => Navigator.pop(context, true),
            child: const Text('Delete'),
          ),
        ],
      ),
    );
    if (confirmed != true) return;
    if (!mounted) return;
    setState(() {
      _tasks.removeAt(index);
    });
  }

  @override
  void dispose() {
    _titleController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final openCount = _tasks.where((task) => !task.done).length;

    return Scaffold(
      appBar: AppBar(title: Text('Tasks ($openCount open)')),
      body: Column(
        children: [
          Padding(
            padding: const EdgeInsets.all(16),
            child: Form(
              key: _formKey,
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.stretch,
                children: [
                  TextFormField(
                    controller: _titleController,
                    decoration: const InputDecoration(
                      labelText: 'Task title',
                      border: OutlineInputBorder(),
                    ),
                    validator: (value) {
                      if (value == null || value.trim().length < 3) {
                        return 'Use at least 3 characters.';
                      }
                      return null;
                    },
                  ),
                  const SizedBox(height: 12),
                  SegmentedButton<String>(
                    segments: const [
                      ButtonSegment(value: 'Low', label: Text('Low')),
                      ButtonSegment(value: 'Normal', label: Text('Normal')),
                      ButtonSegment(value: 'High', label: Text('High')),
                    ],
                    selected: {_priority},
                    onSelectionChanged: (selection) {
                      setState(() {
                        _priority = selection.first;
                      });
                    },
                  ),
                  const SizedBox(height: 12),
                  FilledButton(
                    onPressed: _addTask,
                    child: const Text('Add task'),
                  ),
                ],
              ),
            ),
          ),
          Expanded(
            child: _tasks.isEmpty
                ? const Center(
                    child: Text('No tasks yet. Add your first task above.'),
                  )
                : ListView.separated(
                    itemCount: _tasks.length,
                    separatorBuilder: (context, index) =>
                        const Divider(height: 1),
                    itemBuilder: (context, index) {
                      final task = _tasks[index];
                      return CheckboxListTile(
                        value: task.done,
                        title: Text(
                          task.title,
                          style: task.done
                              ? const TextStyle(
                                  decoration: TextDecoration.lineThrough,
                                )
                              : null,
                        ),
                        subtitle: Text(task.priority),
                        onChanged: (value) {
                          setState(() {
                            task.done = value ?? false;
                          });
                        },
                        secondary: IconButton(
                          icon: const Icon(Icons.delete_outline),
                          tooltip: 'Delete task',
                          onPressed: () => _deleteTask(index),
                        ),
                      );
                    },
                  ),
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
| `class Task` | The model. Three fields stay together in one object. |
| `Task(this.title, {this.done = false, this.priority = 'Normal'})` | A constructor with one required positional argument and two optional named arguments. |
| `final List<Task> _tasks = [...]` | State that holds all tasks. |
| `final GlobalKey<FormState> _formKey = ...;` | The key that connects the form widget to your code. Create it once as a field. |
| `if (!_formKey.currentState!.validate()) return;` | Runs every validator. If any fails, the method stops before it adds data. |
| `validator: (value) { ... }` | Checks the text. Returns an error message as a `String`, or `null` when the value is valid. `trim()` ignores leading and trailing spaces. |
| `SegmentedButton<String>(...)` | Shows three choices and reports the selected one through `onSelectionChanged`. |
| `_formKey.currentState!.reset()` | Resets the form fields to their initial state. |
| `ScaffoldMessenger.of(context).showSnackBar(...)` | Shows a short message at the bottom of the screen. |
| `showDialog<bool>(...)` | Opens an `AlertDialog` and waits for a `bool` result. |
| `Navigator.pop(context, true)` | Closes the dialog and returns `true` for **Delete**. |
| `if (confirmed != true) return;` | Handles both `false` from **Cancel** and `null` from a tap outside the dialog. |
| `if (!mounted) return;` | Guards `setState` after the `await`. |
| `_tasks.where((task) => !task.done).length` | Counts tasks that are not done yet. |
| `Expanded(child: ...)` | Gives the list a bounded height inside the `Column`. |
| `_tasks.isEmpty ? ... : ...` | Shows the empty state or the list. |
| `CheckboxListTile(...)` | A row with a checkbox, a title, a subtitle, and a secondary widget. |
| `onChanged: (value) { setState(() { task.done = value ?? false; }); }` | Changes the task inside `setState`. `value` can be `null`, so use `?? false`. |
| `secondary: IconButton(...)` | Places the delete button on the right side of the row. |

**Why `itemBuilder` is fast.** Your list has two tasks now. Imagine a list with 2,000. A plain `Column` would build 2,000 widgets before showing the screen. `ListView.builder` builds only the rows that fit on screen, plus a small buffer.

## Sample program output

- Top bar: **Tasks (2 open)**.
- Form at the top: a **Task title** field, a three-part selector with **Low**, **Normal**, and **High**, and an **Add task** button.
- Two rows below:
  - **Read Chapter 3**, with subtitle **High**.
  - **Practice Flutter layouts**, with subtitle **Normal**.
- Tapping a checkbox marks the row done and lowers the open count.
- Deleting the last task shows **No tasks yet. Add your first task above.** in the center.

## Guided learning activity

| Step | Task | Check you can do it |
| --- | --- | --- |
| 1 | Run the demo. Tap **Add task** with an empty field. | Read the error message under the field. Find the line that returns it. |
| 2 | Type `  ab  ` and tap **Add task**. | The form still rejects it because `trim()` removes the spaces first. |
| 3 | Change the validator to require at least 5 characters. | Update the message too, so both match. |
| 4 | Change `_tasks.add(...)` to `_tasks.insert(0, ...)`. | Press `r`. Where does the new task appear? |
| 5 | Change `_priority = 'Normal';` to `_priority = 'High';` inside `_addTask`. Also change the field's initial value. | Explain why both places must agree. |
| 6 | Remove `setState(() {});` after the reset. | Add a task. The field clears, but the priority selector keeps the old choice. Explain why. |
| 7 | Remove `if (confirmed != true) return;`. | Tap **Cancel** on the delete dialog. The task is removed anyway. Explain why comparing to `true` is safer. |
| 8 | Wrap the `ListView.separated` in a `Column` without `Expanded`. | Read the error about unbounded height. Fix it. |

## Independent learning activity

Build a **subject task manager** on your own. This is a smaller version of Milestone 5.

1. Add a second field to the task model: `String dueDate`, with a default of `'Today'`.
2. Add a second validated form field for the due date. Require at least 3 characters.
3. Show the due date on each row as part of the subtitle, for example `'High · Tomorrow'`.
4. Add a **Clear done** button in the app bar that removes every task with `done == true`, inside `setState`.
5. Add a counter line above the list: `'3 open, 1 done'`.
6. **Predict-the-output challenge:** you have three tasks. You call `_tasks.removeAt(1)` twice. Which tasks remain? Write the answer before you test it. Then test with a **Remove second** button.
7. **Debugging challenge:** put `_tasks.add(...)` before `validate()` returns. Add a task with a title of `a`. The invalid task appears in the list. Take a screenshot of the bug, then fix it.
8. **Challenge:** disable the **Add task** button while the title field is empty. Use `onChanged` on the `TextFormField` and `setState`.

**Success check:**

- ✓ Invalid input never reaches the list.
- ✓ Every list change happens inside `setState`.
- ✓ Deleting asks for confirmation first.
- ✓ An empty list shows a helpful message.
- ✓ The list does not overflow when there are 20 tasks.

## Real-world application

**The problem.** A student planner must keep many tasks per subject. Each task has a title, a priority, and a done state. Bad input must be rejected. Accidental deletes must be reversible.

**How Flutter solves it.** The `Task` model groups the fields. A `List<Task>` in state holds the items. `Form` and `validator` protect the data. `CheckboxListTile` changes one task. A confirmation dialog protects deletes. `ListView.separated` keeps long lists fast.

**Real apps that use the same pattern.** Any to-do app, a shopping list, a class roster, an inventory list, and a chat list all keep a list of models in state, validate new items, and confirm destructive actions.

## Common errors and troubleshooting

| Symptom | Cause | Fix |
| --- | --- | --- |
| `Null check operator used on a null value` on `_formKey.currentState` | The `Form` is not built yet, or the key was not attached to the `Form`. | Pass `key: _formKey` to the `Form`. Call `validate()` from a button inside the form. |
| The error message never shows | The `TextFormField` is not inside the `Form`, or `validate()` is not called. | Put every field inside the `Form` and call `_formKey.currentState!.validate()` before saving. |
| A vertical `viewport was given unbounded height` | The `ListView` is inside a `Column` without `Expanded`. | Wrap the list in `Expanded`. |
| `RangeError (index): Invalid value` on `removeAt` | The index is out of range, often after the list changed. | Confirm the index is still valid, or remove the task by identity instead of index. |
| The checkbox does not change | `task.done` was changed outside `setState`. | Wrap the change in `setState`. |
| `The argument type 'String?' can't be assigned to 'String'` | A nullable value was used where a non-nullable value is required. | Use `??` with a default, or check for `null` first. |
| The form does not clear after adding | `controller.clear()` was not called, or the controller is created inside `build()`. | Create the controller as a state field, then call `clear()`. |
| A task is added twice with one tap | The handler calls `setState` twice with `add`, or the button is tapped twice fast. | Add the task once inside a single `setState`. |

## Assessment and evaluation

### Part A: Multiple choice

1. Which widget builds rows only when they are visible?
   - A. `Column`
   - B. `ListView.builder`
   - C. `Form`
   - D. `Scaffold`

2. What must a `validator` return when the value is valid?
   - A. An empty string
   - B. `null`
   - C. `true`
   - D. The value

3. What does `_formKey.currentState!.validate()` do?
   - A. Saves the form to the phone.
   - B. Runs every validator and returns `true` only if all pass.
   - C. Clears every field.
   - D. Closes the screen.

4. Which widget asks the user to confirm an action?
   - A. `SnackBar`
   - B. `AlertDialog`
   - C. `ListTile`
   - D. `Form`

### Part B: Identification

5. The class that holds the fields of one task.
6. The key type that lets your code call `validate()` on a form.
7. The widget that shows a short message at the bottom of the screen.
8. The widget that must wrap a `ListView` inside a `Column`.

### Part C: True or False

9. Changing a list outside `setState` still updates the list on screen. `True` or `False`
10. `ListView.separated` needs a `separatorBuilder` function. `True` or `False`
11. A `validator` should return a `String` to show an error message. `True` or `False`
12. `_tasks.removeAt(index)` removes the item at that position. `True` or `False`

### Part D: Predict the output

13. `_tasks` has `A`, `B`, `C` in that order. `_tasks.insert(0, D)` runs, then `_tasks.removeAt(2)`. What is the list now?
14. The title field contains `'  Hi  '`. What does `'  Hi  '.trim().length` return?

### Part E: Debugging exercises

15. Find and fix the bug:

```kotlin
FilledButton(
  onPressed: () {
    _tasks.add(Task(_titleController.text));
    _formKey.currentState!.validate();
  },
  child: const Text('Add task'),
)
```

16. Find the error and explain it:

```kotlin
Scaffold(
  body: Column(
    children: [
      const Text('Tasks'),
      ListView.builder(
        itemCount: _tasks.length,
        itemBuilder: (context, index) => Text(_tasks[index].title),
      ),
    ],
  ),
)
```

### Part F: Practical activity

17. Build a `Form` with two `TextFormField` widgets for a **task title** (at least 3 characters) and a **due date** (at least 3 characters). On save, validate the form, add a new item to a `List<String>` in state, and show a `SnackBar`. Show the list below the form with `ListView.separated`, and show an empty state when the list has no items.

### Answer key

| Item | Answer | Why |
| --- | --- | --- |
| 1 | B | `ListView.builder` builds rows lazily. |
| 2 | B | `null` means no error. |
| 3 | B | It runs all validators and returns a `bool`. |
| 4 | B | `AlertDialog` is a modal confirmation dialog. |
| 5 | Model class, for example `Task`. | It groups the related fields. |
| 6 | `GlobalKey<FormState>` | It lets you call `validate` and `reset`. |
| 7 | `SnackBar` | Shown by `ScaffoldMessenger`. |
| 8 | `Expanded` | It gives the list a bounded height. |
| 9 | False | The screen rebuilds only after `setState`. |
| 10 | True | The separator builder returns a widget for the space between rows. |
| 11 | True | The returned message appears under the field. |
| 12 | True | It removes the item at that index and shifts the rest left. |
| 13 | `D`, `B`, `C` | After insert: `D, A, B, C`. Removing index 2 removes `B`. |
| 14 | `2` | `trim()` removes the spaces, leaving two characters. |
| 15 | Validate first, then add only if valid: `if (!_formKey.currentState!.validate()) return;` then `setState(() { _tasks.add(...); });` | The current code adds invalid tasks and does not rebuild. |
| 16 | Wrap the `ListView.builder` in `Expanded`. | A `ListView` inside a `Column` needs a bounded height. |
| 17 | Sample answer below. | It must validate both fields, use `setState`, and show the empty state. |

Sample answer for item 17:

```kotlin
class TaskFormScreen extends StatefulWidget {
  const TaskFormScreen({super.key});

  @override
  State<TaskFormScreen> createState() => _TaskFormScreenState();
}

class _TaskFormScreenState extends State<TaskFormScreen> {
  final GlobalKey<FormState> _formKey = GlobalKey<FormState>();
  final TextEditingController _titleController = TextEditingController();
  final TextEditingController _dueController = TextEditingController();
  final List<String> _items = [];

  void _save() {
    if (!_formKey.currentState!.validate()) return;
    setState(() {
      _items.add('${_titleController.text.trim()} — ${_dueController.text.trim()}');
    });
    _titleController.clear();
    _dueController.clear();
    _formKey.currentState!.reset();
    ScaffoldMessenger.of(context).showSnackBar(
      const SnackBar(content: Text('Saved.')),
    );
  }

  String? _check(String? value) {
    if (value == null || value.trim().length < 3) {
      return 'Use at least 3 characters.';
    }
    return null;
  }

  @override
  void dispose() {
    _titleController.dispose();
    _dueController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('New task')),
      body: Column(
        children: [
          Padding(
            padding: const EdgeInsets.all(16),
            child: Form(
              key: _formKey,
              child: Column(
                children: [
                  TextFormField(
                    controller: _titleController,
                    decoration: const InputDecoration(
                      labelText: 'Task title',
                      border: OutlineInputBorder(),
                    ),
                    validator: _check,
                  ),
                  const SizedBox(height: 12),
                  TextFormField(
                    controller: _dueController,
                    decoration: const InputDecoration(
                      labelText: 'Due date',
                      border: OutlineInputBorder(),
                    ),
                    validator: _check,
                  ),
                  const SizedBox(height: 12),
                  SizedBox(
                    width: double.infinity,
                    child: FilledButton(
                      onPressed: _save,
                      child: const Text('Save task'),
                    ),
                  ),
                ],
              ),
            ),
          ),
          Expanded(
            child: _items.isEmpty
                ? const Center(child: Text('No tasks yet.'))
                : ListView.separated(
                    itemCount: _items.length,
                    separatorBuilder: (context, index) =>
                        const Divider(height: 1),
                    itemBuilder: (context, index) => ListTile(
                      title: Text(_items[index]),
                    ),
                  ),
          ),
        ],
      ),
    );
  }
}
```

**Scoring guide:** Part A 4 points, Part B 4 points, Part C 4 points, Part D 2 points, Part E 4 points, Part F 6 points. Total: 24 points. For Part F, check the order: validate, then `setState`, then clear.

## Lesson summary

- A model class groups the fields of one item. `List<Task>` is clearer than many separate lists.
- `ListView.builder` builds rows on demand. Use `ListView.separated` when you want dividers.
- Wrap a `ListView` in `Expanded` when it sits inside a `Column`.
- Add, change, and remove list items inside `setState`.
- Use `Form` with a `GlobalKey<FormState>`, `TextFormField`, and `validator` to protect your data.
- Validate first. Return early on failure. Save only when the form is valid.
- Use `AlertDialog` for destructive actions and `SnackBar` for short feedback.

## Reflection questions

1. Why is a `Task` class better than three separate lists for titles, priorities, and done flags?
2. Explain how `ListView.builder` stays fast with 10,000 items.
3. What is one invalid input your form catches? What would happen in the app without that check?
4. Why does `validate()` run before `setState` in `_addTask`? What breaks if you swap the order?
5. How does an empty state help a new user? What text did you add to your empty state?

Next module: [Module 06: Data, JSON, and APIs →](/docs/lessons/week06)
