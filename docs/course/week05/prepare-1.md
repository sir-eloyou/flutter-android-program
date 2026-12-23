---
title: "Learning Activity 1: Building Lists with ListView"
sidebar_label: "Activity 1"
---

*Week 05 · Middle of Week · Learning Activity 1*

**Project link:** The StudyTrack Task Manager shows the tasks for each subject as a list, lets the user mark one done, and deletes one. This activity teaches the model class, the list widget, and the update pattern you need for [Milestone 5](/docs/course/week05/project).

Create a task model and show a toggling task list with `ListView.builder`.

## Learning objectives

By the end of this activity you can:

- ✓ Write a simple model class with fields and a copy of the data you need.
- ✓ Store a `List` of items in the State class.
- ✓ Build list rows with `ListView.builder` and `itemCount`/`itemBuilder`.
- ✓ Update one item in the list and rebuild with `setState`.
- ✓ Add and remove items from the list correctly.

## Concept: the model class

When a list holds more than one value per item, do not use a raw `String`. Write a model:

```kotlin title="A simple task model"
class Task {
  Task(this.title, {this.done = false, this.priority = 'Normal'});

  String title;
  bool done;
  String priority;
}
```

A model keeps the fields together. If the item later has a date, an id, or a priority, you add a field in one place. `List<Task>` then means "a list of tasks," not "a list of strings."

`Task` here has mutable fields so you can flip `done` in place. In Week 06 you add a `fromJson` factory; you do not need a full `copyWith` yet.

## Concept: `ListView.builder`

A `ListView` shows a scrollable list. The simplest form takes a list of widgets:

```kotlin title="ListView with all children"
ListView(
  children: [for (final task in _tasks) Text(task.title)],
),
```

That builds every row at once. For many items, use `ListView.builder`:

```kotlin title="ListView.builder"
ListView.builder(
  itemCount: _tasks.length,
  itemBuilder: (context, index) {
    final task = _tasks[index];
    return CheckboxListTile(
      title: Text(task.title),
      value: task.done,
      onChanged: (value) {
        setState(() => task.done = value ?? false);
      },
    );
  },
),
```

| Argument | Meaning |
| --- | --- |
| `itemCount` | How many rows exist. Usually `list.length`. |
| `itemBuilder` | A function called for a visible row; returns the widget for that `index`. |
| `index` | The position of the row, from 0 to `itemCount - 1`. |

`ListView.builder` builds only the rows near the screen. With 3 items or 3,000 items, the code is the same and the app stays fast.

Use `ListView.separated` when you want a divider between rows: add `separatorBuilder: (context, index) => const Divider(height: 1)`. That is the version you used in the Week 04 code-along.

## Concept: updating a list

| Action | Correct pattern |
| --- | --- |
| Change one item | Change a field on the item, then `setState`. `CheckboxListTile` does this in `onChanged`. |
| Add an item | `setState(() { _tasks.insert(0, newTask); });` or `_tasks.add(newTask)`. `insert(0, ...)` puts the newest task at the top. |
| Remove one item | `setState(() { _tasks.removeAt(index); });` |
| Replace one item | `setState(() { _tasks[index] = newTask; });` |

Always change the list **inside** `setState`. If you change the list outside and then call `setState` with an unrelated change, the UI may not match the data.

## Concept: lists inside a `Column`

A `ListView` needs bounded height. If you place it inside a `Column` with other widgets, wrap it in `Expanded`:

```kotlin title="Form above, list below"
Column(
  children: [
    Form(...),
    Expanded(child: ListView.builder(...)),
  ],
),
```

Without `Expanded`, the `ListView` tries to take infinite height and Flutter throws an error about unbounded height.

:::tip Keys for lists that change

When rows can be added, removed, or reordered and each row holds a text field or its own state, give each row a `key`. A simple model with a unique `id` works: `Key('task-${task.id}')`. In this course the checkbox state lives in the `Task` object, so no key is needed yet. If a row ever keeps its own state or holds a `TextEditingController`, add a key.

:::

## Steps

1. Create a practice project: `flutter create task_list_demo`, then `cd task_list_demo`.
2. Open `lib/main.dart` and replace the whole file with the full code below.
3. Run the app. Tap checkboxes: the check toggles and the open count in the app bar changes.
4. Tap the **+** button: a new task appears at the top of the list.
5. Add a delete icon to each row and implement `_deleteTask(index)` using `_tasks.removeAt(index)` inside `setState`. Test it on the first, middle, and last rows.
6. Delete every task. Notice the empty message.
7. Tap **+** again. A new task appears even when the list was empty.

### Full code

```kotlin title="lib/main.dart"
import 'package:flutter/material.dart';

void main() {
  runApp(const TaskDemoApp());
}

class Task {
  Task(this.title, {this.done = false, this.priority = 'Normal'});

  String title;
  bool done;
  String priority;
}

class TaskDemoApp extends StatelessWidget {
  const TaskDemoApp({super.key});

  @override
  Widget build(BuildContext context) {
    return const MaterialApp(
      debugShowCheckedModeBanner: false,
      home: TaskListPage(),
    );
  }
}

class TaskListPage extends StatefulWidget {
  const TaskListPage({super.key});

  @override
  State<TaskListPage> createState() => _TaskListPageState();
}

class _TaskListPageState extends State<TaskListPage> {
  final List<Task> _tasks = [
    Task('Install Flutter'),
    Task('Build a layout', done: true, priority: 'High'),
    Task('Learn setState'),
  ];
  int _nextNumber = 4;

  int get _openCount => _tasks.where((t) => !t.done).length;

  void _addTask() {
    setState(() {
      _tasks.insert(0, Task('New task #$_nextNumber'));
      _nextNumber++;
    });
  }

  void _toggle(Task task, bool value) {
    setState(() {
      task.done = value;
    });
  }

  void _deleteTask(int index) {
    final removed = _tasks.removeAt(index);
    setState(() {});
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(content: Text('Deleted "${removed.title}"')),
    );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text('My Tasks ($_openCount open)')),
      body: _tasks.isEmpty
          ? const Center(
              child: Text(
                'No tasks yet. Tap + to add one.',
                style: TextStyle(fontSize: 16, color: Colors.grey),
              ),
            )
          : ListView.separated(
              itemCount: _tasks.length,
              separatorBuilder: (context, index) => const Divider(height: 1),
              itemBuilder: (context, index) {
                final task = _tasks[index];
                return CheckboxListTile(
                  title: Text(
                    task.title,
                    style: TextStyle(
                      decoration:
                          task.done ? TextDecoration.lineThrough : null,
                    ),
                  ),
                  subtitle: Text(task.priority),
                  value: task.done,
                  onChanged: (value) => _toggle(task, value ?? false),
                  secondary: IconButton(
                    tooltip: 'Delete',
                    icon: const Icon(Icons.delete_outline),
                    onPressed: () => _deleteTask(index),
                  ),
                );
              },
            ),
      floatingActionButton: FloatingActionButton(
        onPressed: _addTask,
        tooltip: 'Add task',
        child: const Icon(Icons.add),
      ),
    );
  }
}
```

## How the code works

| Part | Explanation |
| --- | --- |
| `Task` | The model: title, done flag, and priority. `Task('Install Flutter')` uses the default priority. |
| `_tasks` | The list lives in the State class, so it survives rebuilds. |
| `_openCount` | A getter that counts tasks where `!t.done`. The app bar rebuilds with the new number after `setState`. |
| `_addTask` | Inserts at index 0 inside `setState`, so the new row shows at the top. |
| `_toggle` | Flips `done` inside `setState`; the checkbox and the app bar count update. |
| `_deleteTask` | `removeAt(index)` inside the list, then `setState`; a SnackBar confirms the delete. |
| Empty state | A conditional in `body:` shows a message instead of an empty `ListView`. |

:::tip Why `_deleteTask` calls `setState(() {})` after `removeAt`

`removeAt` changes the list directly (a mutation). Calling `setState` with an empty callback tells Flutter to rebuild, which is enough because the list is the state. A common alternative is to put `removeAt` inside `setState(() { ... })`; both work. Pick one style and keep it everywhere.

:::

## Expected output

- An app bar **My Tasks (3 open)** with three checkbox rows; the second is checked, struck through, and counted as closed.
- Tapping a checkbox flips it, adds or removes the strike-through, and changes the open count.
- The **+** button adds **New task #4**, then **#5**, at the top.
- Deleting a row removes it and shows a SnackBar such as `Deleted "Learn setState"`.
- When the last task is deleted, the screen shows **No tasks yet. Tap + to add one.**

## Checkpoints

Check each item before you continue:

- ✓ The list shows exactly as many rows as `_tasks.length`.
- ✓ Toggling a checkbox changes both the row and the open count.
- ✓ Adding puts a task at the top; deleting removes the correct row at any position.
- ✓ Deleting the last task shows the empty message.
- ✓ You can explain why the list must be in state and what happens if you put it inside `build()`.

## Common problems and fixes

| Symptom | Cause | Fix |
| --- | --- | --- |
| `Vertical viewport was given unbounded height` | A `ListView` is inside a `Column` without height. | Wrap the `ListView` in `Expanded`. |
| `RangeError (index): Invalid value` | You used a saved `index` after the list changed, for example in a delayed callback. | Look up the item by object, or check the index before use. |
| Checkbox taps do not update the count | You changed `task.done` outside `setState`. | Put the change in `setState`. |
| Deleting removes the wrong row | You deleted with a stored index that is out of date after earlier deletes. | Use `removeAt(index)` in the same `onPressed` closure that reads the current index, or remove by the object identity: `_tasks.remove(task)`. |
| Nothing changes when the list is empty | The body always builds `ListView` even with 0 items. | Add the empty-state condition in `body:`. |

## Practice

Do at least three of these:

1. Add a **Clear done** button in the app bar that removes all tasks where `done` is true.
2. Sort the list so open tasks come first: `_tasks.sort((a, b) => (a.done ? 1 : 0).compareTo(b.done ? 1 : 0));` inside `setState`.
3. Show a colored dot for priority: red for `High`, orange for `Normal`, gray for `Low`.
4. Add a `count` in the app bar showing both open and done, for example `My Tasks (3 open · 2 done)`.

## Key takeaways

- Use a model class for list items with more than one field.
- `ListView.builder` builds rows lazily; `ListView.separated` adds dividers.
- Keep the list in the State class and change it inside `setState`.
- Use `Expanded` when a list sits below other widgets in a `Column`.
- Always handle the empty list with a helpful message.

Next: [Learning Activity 2: Forms and Validation →](/docs/course/week05/prepare-2)
