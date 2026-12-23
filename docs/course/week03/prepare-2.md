---
title: "Learning Activity 2: Handling Input"
sidebar_label: "Activity 2"
---

*Week 03 · Middle of Week · Learning Activity 2*

**Project link:** The StudyTrack Focus Tracker lets the student type a session goal, such as 30 points. This activity shows you how to read input from a text field, validate it, and clean up the controller.

Read a name from a `TextField`, show a greeting, and handle the empty case.

## Learning objectives

By the end of this activity you can:

- ✓ Attach a `TextEditingController` to a `TextField`.
- ✓ Read the text with `controller.text` and trim spaces.
- ✓ React to typing with `onChanged` or with a button.
- ✓ Show an error message for empty input.
- ✓ Dispose the controller in `dispose()`.
- ✓ Choose the right keyboard for the input with `keyboardType`.

## Concept: `TextEditingController`

A `TextField` shows and edits text. To read that text from your code, you connect a controller:

```kotlin title="Controller and field"
final _nameController = TextEditingController();

TextField(
  controller: _nameController,
  decoration: const InputDecoration(
    labelText: 'Your name',
    border: OutlineInputBorder(),
  ),
),
```

| Member | What it gives you |
| --- | --- |
| `controller.text` | The current text, as a `String`. |
| `controller.clear()` | Empties the field and updates the cursor. |
| `controller.dispose()` | Frees the controller when the widget is removed. |
| `onChanged: (value) { ... }` | Runs on every keystroke with the new text. |
| `onSubmitted: (value) { ... }` | Runs when the user presses the keyboard action key. |

`controller.text` is a `String`. It is **not** a number. Convert it with `int.tryParse(text)` or `double.tryParse(text)`. `tryParse` returns `null` when the text is not a valid number, so you can show a friendly message instead of crashing.

## Concept: `InputDecoration` and keyboard type

`InputDecoration` controls the look of a field: the label, a hint, an error text, and a border.

```kotlin title="Useful decoration options"
TextField(
  controller: _goalController,
  keyboardType: TextInputType.number,
  textInputAction: TextInputAction.done,
  decoration: const InputDecoration(
    labelText: 'Session goal (points)',
    hintText: 'For example: 30',
    prefixIcon: Icon(Icons.flag),
    border: OutlineInputBorder(),
  ),
),
```

| `keyboardType` value | Use it for |
| --- | --- |
| `TextInputType.text` | Names, titles, notes. The default. |
| `TextInputType.number` | Whole numbers. Note: the phone keyboard can still send a decimal point on some devices, so validate with `int.tryParse`. |
| `TextInputType.phone` | Phone numbers. |
| `TextInputType.multiline` | Long text; set `maxLines` too. |

Also useful: `textCapitalization: TextCapitalization.words` for names.

## Concept: `dispose`

Every controller you create must be disposed when the screen is removed. If you forget, the controller stays in memory and Flutter may warn you.

```kotlin title="Dispose pattern"
@override
void dispose() {
  _nameController.dispose();
  super.dispose();
}
```

Call `super.dispose()` last. In Week 06, you use the same pattern for async work and timers.

:::tip Key idea

A `TextEditingController` holds the text of a field between rebuilds. Create it once as a field, read `.text` when you need it, and dispose it in `dispose()`.

:::

## Steps

1. Create a practice project or reuse the counter project from Activity 1. Create `lib/greeting_form.dart` for this activity.
2. Type the full code below into `lib/greeting_form.dart`.
3. In `lib/main.dart`, import the file and set `home: const GreetingForm()`.
4. Run the app. Type your name and tap **Greet me**. The greeting appears.
5. Clear the field and tap the button again. The app asks for a name instead of greeting an empty string.
6. Type a name with spaces around it, such as `  Ada  `. Check that the greeting is trimmed.
7. Add a second field for a hobby. Include it in the greeting when it is not empty.
8. Close and reopen the app. The greeting returns to its starting text. Explain why: the state is not saved to the device yet. You fix that in Week 07.

### Full code

```kotlin title="lib/greeting_form.dart"
import 'package:flutter/material.dart';

class GreetingForm extends StatefulWidget {
  const GreetingForm({super.key});

  @override
  State<GreetingForm> createState() => _GreetingFormState();
}

class _GreetingFormState extends State<GreetingForm> {
  final _nameController = TextEditingController();
  String _greeting = 'Type your name and press the button.';
  bool _isError = false;

  @override
  void dispose() {
    _nameController.dispose();
    super.dispose();
  }

  void _greet() {
    final name = _nameController.text.trim();
    setState(() {
      if (name.isEmpty) {
        _greeting = 'Please enter a name first.';
        _isError = true;
      } else {
        _greeting = 'Hello, $name! Welcome to StudyTrack.';
        _isError = false;
      }
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Greeting')),
      body: Padding(
        padding: const EdgeInsets.all(24),
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            TextField(
              controller: _nameController,
              textCapitalization: TextCapitalization.words,
              textInputAction: TextInputAction.done,
              onSubmitted: (_) => _greet(),
              decoration: const InputDecoration(
                labelText: 'Your name',
                prefixIcon: Icon(Icons.person),
                border: OutlineInputBorder(),
              ),
            ),
            const SizedBox(height: 16),
            SizedBox(
              width: double.infinity,
              child: ElevatedButton(
                onPressed: _greet,
                child: const Text('Greet me'),
              ),
            ),
            const SizedBox(height: 24),
            Text(
              _greeting,
              textAlign: TextAlign.center,
              style: TextStyle(
                fontSize: 18,
                color: _isError ? Colors.red.shade700 : Colors.black87,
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

- An app bar titled **Greeting**.
- A labeled field with a person icon, a full-width **Greet me** button, and a line of helper text.
- Typing **Ada** and pressing the button shows **Hello, Ada! Welcome to StudyTrack.** in black.
- Pressing the button with an empty field shows **Please enter a name first.** in red.
- Pressing the keyboard's done key also greets.
- The text resets after the app restarts.

## Checkpoints

Check each item before you continue:

- ✓ The greeting uses the trimmed text from the field.
- ✓ An empty or whitespace-only field shows the error message.
- ✓ The error message is visually different from the normal greeting.
- ✓ The controller is disposed in `dispose()`.
- ✓ You can explain why the greeting resets when the app restarts.

## Common problems and fixes

| Symptom | Cause | Fix |
| --- | --- | --- |
| Greeting does not change | `controller.text` read without `setState`. | Read the text, then set the greeting inside `setState`. |
| Whitespace-only name is accepted | `name.isEmpty` without `trim()`. | Use `_nameController.text.trim()` before the check. |
| `A TextEditingController was used after being disposed` | A controller is used after the screen closed. | Do not hold controllers in code that runs after `dispose()`. |
| Keyboard covers the button | The column is not scrollable with the keyboard open. | Wrap the body in `SingleChildScrollView`. |
| Button stays focused after tap | Normal behavior. | Use `FocusScope.of(context).unfocus()` inside `_greet` if you want the keyboard to close. |

## Practice

Do at least three of these:

1. Add the hobby field and include it in the greeting when it is not empty.
2. Add a **Clear** button that empties the field and resets the greeting.
3. Show a live character count under the field with `onChanged` and `setState`.
4. Change the greeting to use the field only when the name is at least 2 characters long, and show the error for 1 character.

## Key takeaways

- `TextEditingController` reads and clears a field; create it as a field and dispose it.
- `controller.text` is a string; trim it and convert numbers with `tryParse`.
- `keyboardType` chooses the keyboard; `InputDecoration` shapes the field's look.
- State that only lives in memory disappears when the app restarts.

Next: [Quiz: State and Interactivity →](/docs/course/week03/check-understanding)
