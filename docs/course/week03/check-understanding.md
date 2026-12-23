---
title: "Quiz: State and Interactivity"
sidebar_label: "Quiz"
---

*Week 03 · Middle of Week · Quiz*

This quiz checks the concepts you learned in Activities 1 and 2. Answer each question in your notes first. Then open the answer to check yourself. Each question has one best answer.

## What this quiz covers

- `StatelessWidget` vs `StatefulWidget`.
- The State class, state fields, and `setState`.
- Buttons and `onPressed`.
- `TextEditingController`, `dispose`, and input handling.
- Common state errors.

## Questions

### Question 1

What is state in a Flutter app?

- **A.** A file in `android/`.
- **B.** Data that changes while the app runs, such as a counter or a list of tasks.
- **C.** A style sheet for colors.
- **D.** A package from pub.dev.

<details>
<summary>Show answer</summary>

**B.** State is data that can change during the app's life. In a simple screen it lives in the State class and changes with `setState`.

</details>

### Question 2

What is the main difference between a `StatelessWidget` and a `StatefulWidget`?

- **A.** A `StatelessWidget` can change its fields; a `StatefulWidget` cannot.
- **B.** A `StatefulWidget` has a State object that can hold data that changes and trigger rebuilds.
- **C.** A `StatefulWidget` does not have a `build()` method.
- **D.** A `StatelessWidget` is only for text.

<details>
<summary>Show answer</summary>

**B.** A `StatefulWidget` creates a State object. The State holds mutable fields, and `setState` asks Flutter to call `build()` again.

</details>

### Question 3

You change `_count++` in a button handler, but the number on screen does not change. What is the most likely cause?

- **A.** You did not wrap the change in `setState`.
- **B.** The emulator is offline.
- **C.** The button needs an icon.
- **D.** The field is `final`.

<details>
<summary>Show answer</summary>

**A.** Changing the field without `setState` updates memory but does not rebuild the UI.

</details>

### Question 4

Which is the correct way to connect a method to a button?

- **A.** `onPressed: _increment()`
- **B.** `onPressed: _increment`
- **C.** `onPressed = _increment`
- **D.** `onPressed: '_increment'`

<details>
<summary>Show answer</summary>

**B.** Pass the function name with no parentheses. With `()`, Dart runs the method during build and passes the result.

</details>

### Question 5

Which object do you attach to a `TextField` to read its text?

- **A.** `GlobalKey<FormState>`
- **B.** `TextEditingController`
- **C.** `ScrollController`
- **D.** `FocusNode`

<details>
<summary>Show answer</summary>

**B. `TextEditingController`** — Read the current text with `controller.text`.

</details>

### Question 6

Why must you call `_controller.dispose()` in `dispose()`?

- **A.** To free the controller's resources when the screen is removed.
- **B.** To clear the field's text before the next build.
- **C.** To make the field read-only.
- **D.** To keep the text after the app restarts.

<details>
<summary>Show answer</summary>

**A.** Controllers hold resources. Disposing them prevents leaks and framework warnings.

</details>

### Question 7

What does `int.tryParse(_goalController.text.trim())` return when the field holds `"abc"`?

- **A.** `0`
- **B.** `null`
- **C.** An exception that crashes the app.
- **D.** `"abc"`

<details>
<summary>Show answer</summary>

**B. `null`** — `tryParse` returns `null` when the text is not a whole number. Use `?? 0` or an if-check to handle it.

</details>

### Question 8

You start an async task in a button handler, `await` it, and then call `setState`. What should you check first?

- **A.** `if (mounted)` — the state object may be removed while you waited.
- **B.** `if (controller.text.isNotEmpty)`
- **C.** `if (count > 0)`
- **D.** Nothing; `setState` always works.

<details>
<summary>Show answer</summary>

**A.** After an `await`, the screen may have closed. `if (!mounted) return;` prevents a "setState called after dispose" error.

</details>

## Score guide

| Score | Next step |
| --- | --- |
| 8 of 8 | Start the code-along. |
| 6 to 7 | Re-read the missed concept in Activity 1 or 2, then start the code-along. |
| 5 or fewer | Rebuild the counter in Activity 1 and the form in Activity 2 before the code-along. |

:::note Review tip

If you miss a question, reopen the matching learning activity and try the code again before you start the code-along.

:::

Next: [Code-along: Tip Calculator →](/docs/course/week03/code-along)
