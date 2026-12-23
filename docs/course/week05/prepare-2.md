---
title: "Learning Activity 2: Forms and Validation"
sidebar_label: "Activity 2"
---

*Week 05 · Middle of Week · Learning Activity 2*

**Project link:** StudyTrack must not save a task with an empty title or with only two letters. This activity teaches the `Form` and `TextFormField` pattern that [Milestone 5](/docs/course/week05/project) requires for its add-task form.

Build a form with a required field and a minimum length. Block empty input.

## Learning objectives

By the end of this activity you can:

- ✓ Wrap fields in a `Form` with a `GlobalKey<FormState>`.
- ✓ Use `TextFormField` with a `validator`.
- ✓ Check the whole form with `_formKey.currentState!.validate()`.
- ✓ Let a field show its own error under the input.
- ✓ Clear the form after a successful save and show feedback with a `SnackBar`.

## Concept: `Form` and `FormState`

A `Form` groups `TextFormField` widgets and validates all of them together. You connect your code to the form with a key:

```kotlin title="Form key"
final _formKey = GlobalKey<FormState>();

Form(
  key: _formKey,
  child: Column(children: [ /* TextFormField widgets */ ]),
),
```

Then, in the Save button handler:

```kotlin title="Validate the whole form"
if (_formKey.currentState!.validate()) {
  // Every field returned null from its validator: save the data.
}
```

| Call | What it does |
| --- | --- |
| `_formKey.currentState!.validate()` | Calls every `validator`. Shows errors and returns `true` only if all fields are valid. |
| `_formKey.currentState!.reset()` | Clears the fields and their error messages. It also clears controllers if they are inside the form. |
| `_formKey.currentState!.save()` | Calls each field's `onSaved`. Rarely needed; reading controllers is simpler. |

The `!` after `currentState` says "I know this is not null." The key is attached to a `Form` in the tree, so `currentState` is set by the time a user can tap the button.

## Concept: a validator

A `validator` is a function that takes the current text and returns:

- `null` when the value is valid, or
- an error message as a `String` when it is not.

The `TextFormField` shows the message under the field in red.

```kotlin title="A validator with two rules"
validator: (value) {
  final text = value?.trim() ?? '';
  if (text.isEmpty) {
    return 'Please enter a task title.';
  }
  if (text.length < 3) {
    return 'Use at least 3 characters.';
  }
  return null;
},
```

Rules for good error messages:

- Say what is wrong and what to do: "Use at least 3 characters," not "Invalid."
- Keep them short; they show on one or two lines under the field.
- Check the order: empty first, then length, then any other rule.

## Concept: what `validate()` does to the screen

When you call `validate()`, Flutter runs every validator and rebuilds the form with error texts. That is why you do **not** need your own `setState` to show or hide errors on `TextFormField`. The form manages that for you.

Clear errors after a cancel or reset by calling `reset()`, or by clearing the controllers and calling `setState`. Pick one style and keep it.

:::tip Use controllers with `TextFormField`

`TextFormField` works with or without a controller. In this course you use a `TextEditingController` so you can trim, read, clear, and dispose the text in one known place. Remember to dispose it.

:::

## Steps

1. Create a practice project or reuse your Week 05 practice project: create `lib/task_form.dart` in your `task_list_demo` project.
2. Type the full code below into `lib/task_form.dart`.
3. In `lib/main.dart`, import the file and set `home: const TaskFormPage()`.
4. Run the app. Tap **Save task** with an empty field. The error appears under the field.
5. Type `ab` and tap Save. A different error appears.
6. Type `Review notes` and tap Save. A `SnackBar` shows, the field clears, and the saved title appears in the "Last saved" line.
7. Press Save with `   ` (spaces only). The empty error appears, because the validator trims first.
8. Check that the controller is disposed in `dispose()`.

### Full code

```kotlin title="lib/task_form.dart"
import 'package:flutter/material.dart';

class TaskFormPage extends StatefulWidget {
  const TaskFormPage({super.key});

  @override
  State<TaskFormPage> createState() => _TaskFormPageState();
}

class _TaskFormPageState extends State<TaskFormPage> {
  final _formKey = GlobalKey<FormState>();
  final _controller = TextEditingController();
  String _lastSaved = '(nothing saved yet)';

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  void _save() {
    if (!_formKey.currentState!.validate()) return;
    final title = _controller.text.trim();
    setState(() {
      _lastSaved = title;
    });
    _controller.clear();
    FocusScope.of(context).unfocus();
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(content: Text('Saved "$title"')),
    );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Task Form')),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(24),
        child: Form(
          key: _formKey,
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              TextFormField(
                controller: _controller,
                textInputAction: TextInputAction.done,
                onFieldSubmitted: (_) => _save(),
                decoration: const InputDecoration(
                  labelText: 'Task title',
                  prefixIcon: Icon(Icons.task_alt),
                  border: OutlineInputBorder(),
                ),
                validator: (value) {
                  final text = value?.trim() ?? '';
                  if (text.isEmpty) {
                    return 'Please enter a task title.';
                  }
                  if (text.length < 3) {
                    return 'Use at least 3 characters.';
                  }
                  return null;
                },
              ),
              const SizedBox(height: 16),
              ElevatedButton(
                onPressed: _save,
                child: const Text('Save task'),
              ),
              const SizedBox(height: 24),
              Text(
                'Last saved: $_lastSaved',
                style: const TextStyle(color: Colors.grey),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
```

## Expected output

- An app bar **Task Form**, one labeled field with an icon, a full-width **Save task** button, and the line **Last saved: (nothing saved yet)**.
- Saving an empty field shows **Please enter a task title.** under the field.
- Saving `ab` shows **Use at least 3 characters.**
- Saving `Review notes` shows a SnackBar `Saved "Review notes"`, clears the field, and updates the last saved line.
- The error clears as soon as the next valid save runs, because the field revalidates.

## Checkpoints

Check each item before you continue:

- ✓ The `Form` has a `GlobalKey<FormState>` and the key is passed to `key:`.
- ✓ Each `TextFormField` has a `validator` that returns `null` when valid.
- ✓ Empty and whitespace-only input shows the empty error; two letters show the length error.
- ✓ A valid save clears the field and shows a SnackBar.
- ✓ The controller is disposed.

## Common problems and fixes

| Symptom | Cause | Fix |
| --- | --- | --- |
| Tapping Save does nothing and no error shows | The `Form` `key` is missing, or `validate()` is not called. | Pass `key: _formKey` and check `if (!_formKey.currentState!.validate()) return;`. |
| `Null check operator used on a null value` | `_formKey.currentState` is null because the `Form` is not in the tree (or was disposed). | Make sure the button is inside the same screen and the form is built. |
| Error stays after a valid save | The field was not revalidated. | Call `validate()` again on the next save; `TextFormField` clears its error when the validator returns `null`. |
| Spaces count as a valid title | No `trim()` before the checks. | Trim the value before checking `isEmpty` and `length`. |
| `TextEditingController was used after being disposed` | You call `_controller` after leaving the screen. | Keep controller use inside the screen, and dispose in `dispose()`. |

## Practice

Do at least three of these:

1. Add a second field for a priority with a `DropdownButtonFormField` and validate that a value is chosen.
2. Add a maximum length rule: more than 60 characters shows **Keep the title under 60 characters.**
3. Disable the Save button when the field is empty by using `onChanged` and a `_canSave` bool. Explain the difference from using a validator.
4. Call `_formKey.currentState!.reset()` and `_controller.clear()` in a **Reset** button, and explain what each part clears.

## Key takeaways

- A `Form` with a `GlobalKey<FormState>` validates all its `TextFormField`s together.
- A validator returns `null` when valid, or an error `String` when not.
- `validate()` returns a bool: save only when it is `true`.
- Trim before you check, and keep messages clear and short.
- Dispose controllers and clear the form after a save.

Next: [Quiz: Lists, Forms, and Validation →](/docs/course/week05/check-understanding)
