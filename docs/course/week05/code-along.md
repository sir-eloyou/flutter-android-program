---
title: "Code-along: To-Do List"
sidebar_label: "Code-along"
---

*Week 05 · Middle of Week · Code-along*

Build a complete to-do list app with a validated form above the list. New tasks appear at once. This is the same screen pattern as the StudyTrack Task Manager: a form at the top, a `ListView` below, an empty state, and a count in the app bar.

## What you will build

- A `Task` model and a `TaskTile` reusable widget in `lib/widgets/task_tile.dart`.
- A form with validation and an **Add** button at the top.
- A list of tasks with a checkbox and a delete button on each row.
- An empty state when there are no tasks.
- The number of open tasks in the app bar.

## Concepts used

- Model class, `List<Task>` in state.
- `Form`, `GlobalKey<FormState>`, `TextFormField`, validator.
- `ListView.separated`, `CheckboxListTile`, `Expanded`.
- `SnackBar`, `IconButton`, `TextDecoration.lineThrough`.

## Steps

1. Create a practice project: `flutter create todo_app`, then `cd todo_app`.
2. Run `flutter pub get` (not needed yet; it just checks the project).
3. Create `lib/widgets/task_tile.dart` with the `TaskTile` widget below.
4. Replace `lib/main.dart` with the full code below. It imports `widgets/task_tile.dart`.
5. Run the app. Tap **Add** with an empty field: an error shows.
6. Add **Review chapter 3** and **Plan the week**. Both appear; the field clears after each add.
7. Check one task: the open count updates and the title has a strike-through.
8. Delete a task: it disappears and a SnackBar confirms it.
9. Delete all tasks. The empty message shows.
10. Try the challenge: edit a task.

### `lib/widgets/task_tile.dart`

```kotlin title="lib/widgets/task_tile.dart"
import 'package:flutter/material.dart';

class TaskTile extends StatelessWidget {
  const TaskTile({
    super.key,
    required this.title,
    required this.done,
    required this.onChanged,
    required this.onDelete,
  });

  final String title;
  final bool done;
  final ValueChanged<bool> onChanged;
  final VoidCallback onDelete;

  @override
  Widget build(BuildContext context) {
    return CheckboxListTile(
      title: Text(
        title,
        style: TextStyle(
          decoration: done ? TextDecoration.lineThrough : null,
          color: done ? Colors.grey : null,
        ),
      ),
      value: done,
      onChanged: (value) => onChanged(value ?? false),
      secondary: IconButton(
        tooltip: 'Delete',
        icon: const Icon(Icons.delete_outline),
        onPressed: onDelete,
      ),
    );
  }
}
```

### `lib/main.dart`

```kotlin title="lib/main.dart"
import 'package:flutter/material.dart';
import 'widgets/task_tile.dart';

void main() {
  runApp(const TodoApp());
}

class Task {
  Task(this.title, {this.done = false});

  final String title;
  bool done;
}

class TodoApp extends StatelessWidget {
  const TodoApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'To-Do List',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(seedColor: Colors.indigo),
        useMaterial3: true,
      ),
      home: const TodoPage(),
    );
  }
}

class TodoPage extends StatefulWidget {
  const TodoPage({super.key});

  @override
  State<TodoPage> createState() => _TodoPageState();
}

class _TodoPageState extends State<TodoPage> {
  final _formKey = GlobalKey<FormState>();
  final _controller = TextEditingController();
  final List<Task> _tasks = [];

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
      _tasks.insert(0, Task(title));
      _controller.clear();
    });
    FocusScope.of(context).unfocus();
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(content: Text('Task added: $title')),
    );
  }

  void _toggle(int index, bool value) {
    setState(() {
      _tasks[index].done = value;
    });
  }

  void _delete(int index) {
    final removed = _tasks[index];
    setState(() {
      _tasks.removeAt(index);
    });
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(content: Text('Deleted "${removed.title}"')),
    );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text('To-Do List ($_openCount open)'),
      ),
      body: Column(
        children: [
          Padding(
            padding: const EdgeInsets.fromLTRB(16, 16, 16, 8),
            child: Form(
              key: _formKey,
              child: Row(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Expanded(
                    child: TextFormField(
                      controller: _controller,
                      textInputAction: TextInputAction.done,
                      onFieldSubmitted: (_) => _addTask(),
                      decoration: const InputDecoration(
                        labelText: 'New task',
                        border: OutlineInputBorder(),
                      ),
                      validator: (value) {
                        final text = value?.trim() ?? '';
                        if (text.isEmpty) {
                          return 'Enter a task.';
                        }
                        if (text.length < 3) {
                          return 'Use at least 3 characters.';
                        }
                        return null;
                      },
                    ),
                  ),
                  const SizedBox(width: 8),
                  SizedBox(
                    height: 56,
                    child: FilledButton(
                      onPressed: _addTask,
                      child: const Text('Add'),
                    ),
                  ),
                ],
              ),
            ),
          ),
          Expanded(
            child: _tasks.isEmpty
                ? const Center(
                    child: Column(
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        Icon(Icons.checklist, size: 56, color: Colors.grey),
                        SizedBox(height: 8),
                        Text(
                          'No tasks yet.\nAdd one above.',
                          textAlign: TextAlign.center,
                          style: TextStyle(color: Colors.grey, fontSize: 16),
                        ),
                      ],
                    ),
                  )
                : ListView.separated(
                    itemCount: _tasks.length,
                    separatorBuilder: (context, index) =>
                        const Divider(height: 1),
                    itemBuilder: (context, index) {
                      final task = _tasks[index];
                      return TaskTile(
                        title: task.title,
                        done: task.done,
                        onChanged: (value) => _toggle(index, value),
                        onDelete: () => _delete(index),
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

## How the code works

| Part | Explanation |
| --- | --- |
| `TaskTile` | A reusable row that takes the title, state, and two callbacks. It does not know about the list; the page does. |
| `ValueChanged<bool>` | The type of `onChanged`: a function that takes a `bool`. `VoidCallback` is a function with no arguments. |
| `Expanded` around the field and the list | The field shares the row, and the list gets the remaining height below the form. |
| `_addTask` | Validates, trims, inserts at the top, clears the field, closes the keyboard, shows a SnackBar. |
| `_toggle(index, value)` | Changes the task at that index in state. |
| `_delete(index)` | Removes the task and confirms with a SnackBar. |
| Empty state | Shown in the `Expanded` area when `_tasks` is empty. |

:::tip Hand callbacks to reusable widgets

`TaskTile` does not change the list itself. It calls `onChanged` and `onDelete`, and the page decides what to do. That keeps the row reusable and the list logic in one place. Use the same idea for StudyTrack's task rows.

:::

## Expected output

- An app bar **To-Do List (0 open)** with a form row (field and **Add** button) at the top.
- An empty state with a checklist icon and **No tasks yet. Add one above.**
- Adding **Review chapter 3** clears the field, shows a SnackBar, adds a row, and changes the app bar to **(1 open)**.
- Checking the box strikes the title through, grays it, and drops the open count.
- Delete removes the row and shows a SnackBar with the deleted title.

## Checkpoints

Check each item before you continue:

- ✓ The form blocks empty and short titles with clear messages.
- ✓ Added tasks appear at the top and the field clears.
- ✓ The open count in the app bar always matches the unchecked tasks.
- ✓ Check, delete, and the empty state all work.
- ✓ `TaskTile` is a separate, reusable file with callbacks.

## Common problems and fixes

| Symptom | Cause | Fix |
| --- | --- | --- |
| Error text pushes the button down | The form row is centered instead of top-aligned. | Use `crossAxisAlignment: CrossAxisAlignment.start` on the `Row`, as in the code. |
| Keyboard covers the list | Normal: the list scrolls inside `Expanded`; the field is at the top. | After adding, call `FocusScope.of(context).unfocus()`. |
| Wrong task gets deleted after several deletes | A stored index went stale. | Use the `index` from the current `itemBuilder` closure, as in the code. |
| The field keeps old error text | `TextFormField` validates again on the next `validate()` call. | This clears itself on a valid add; use `reset()` if you need a full reset. |
| The list is hidden behind the keyboard | The layout uses `Column` with `Expanded`, which shrinks. | Works as designed; the list scrolls. |

## Challenge

Do at least one:

1. Add an **Edit** action: tapping it loads the task title into a dialog or the form, and saving replaces the title. Update the `Task` model so `title` is not `final`, or replace the whole `Task` object.
2. Add filter chips: **All**, **Open**, **Done**. Show a filtered view of the same list.
3. Add a **Clear done** button that removes all tasks where `done` is true, with a SnackBar that shows how many were removed.

:::info Submitting the code-along

Keep the project folder and screenshots of the empty state and a filled list for your journal. In the project, build your own version: see [Milestone 5](/docs/course/week05/project).

:::

Next: [Project: StudyTrack Task Manager →](/docs/course/week05/project)
