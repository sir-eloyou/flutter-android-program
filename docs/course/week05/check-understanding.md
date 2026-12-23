---
title: "Quiz: Lists, Forms, and Validation"
sidebar_label: "Quiz"
---

*Week 05 · Middle of Week · Quiz*

This quiz checks the concepts you learned in Activities 1 and 2. Answer each question in your notes first. Then open the answer to check yourself. Each question has one best answer.

## What this quiz covers

- Model classes and `List<T>` in state.
- `ListView.builder` and list updates.
- `Form`, `GlobalKey<FormState>`, and `TextFormField`.
- Validators and `validate()`.
- Empty states and `Expanded` around lists.

## Questions

### Question 1

Which widget builds list items only when they are visible on screen?

- **A.** `Column`
- **B.** `ListView.builder`
- **C.** `Wrap`
- **D.** `Card`

<details>
<summary>Show answer</summary>

**B. `ListView.builder`** — It calls `itemBuilder` lazily for visible rows, so long lists stay fast.

</details>

### Question 2

Why use a `Task` model class instead of a `List<String>`?

- **A.** A model class is faster to type.
- **B.** It keeps several fields (title, done, priority) together and makes the code clearer and safer.
- **C.** `List<String>` cannot be shown in a `ListView`.
- **D.** Flutter requires one model per screen.

<details>
<summary>Show answer</summary>

**B.** A model groups related fields. You add a field in one place, and the code reads `task.done` instead of guessing what a string means.

</details>

### Question 3

Which widget should wrap a `ListView` that sits below a form in a `Column`?

- **A.** `Padding`
- **B.** `Expanded`
- **C.** `Center`
- **D.** `Card`

<details>
<summary>Show answer</summary>

**B. `Expanded`** — It gives the list a bounded height, so it does not throw the unbounded height error.

</details>

### Question 4

How do you check every field in a `Form` at once?

- **A.** `_formKey.currentState!.validate()`
- **B.** `form.check()`
- **C.** `validateAll()`
- **D.** `TextFormField.isValid`

<details>
<summary>Show answer</summary>

**A.** `validate()` on the `FormState` calls every validator, shows the error messages, and returns `true` only when all values are valid.

</details>

### Question 5

What does a validator return when a value is valid?

- **A.** A string message
- **B.** `true`
- **C.** `null`
- **D.** `false`

<details>
<summary>Show answer</summary>

**C. `null`** — `null` means there is no error. A `String` is shown as the error under the field.

</details>

### Question 6

Where should you store list data so that the list can update?

- **A.** In the State class, changed with `setState`
- **B.** In a local variable inside `build()`
- **C.** In a `const` list
- **D.** In `pubspec.yaml`

<details>
<summary>Show answer</summary>

**A.** Data that changes and drives the UI belongs in the State class. A local variable in `build()` is recreated on every rebuild.

</details>

### Question 7

You added a `Form` and a `_formKey`, but tapping the Save button never shows validation errors. What is the most likely mistake?

- **A.** You did not pass `key: _formKey` to the `Form`.
- **B.** The button has no icon.
- **C.** The `TextFormField` has a controller.
- **D.** The list is empty.

<details>
<summary>Show answer</summary>

**A.** Without the key on the `Form`, `_formKey.currentState` is `null` or points to nothing, so `validate()` cannot run on your fields.

</details>

### Question 8

What is the best test input to catch a missing `trim()` in a title validator?

- **A.** The string `"abc"`
- **B.** The string `"   "` (three spaces)
- **C.** The string `"Task 1"`
- **D.** The string `"ab"`

<details>
<summary>Show answer</summary>

**B.** Three spaces have length 3, so a validator without `trim()` accepts them. With `trim()`, they become empty and fail.

</details>

## Score guide

| Score | Next step |
| --- | --- |
| 8 of 8 | Start the code-along. |
| 6 to 7 | Re-read the missed concept in Activity 1 or 2, then start the code-along. |
| 5 or fewer | Repeat the list steps in Activity 1 and the form steps in Activity 2 before the code-along. |

:::note Review tip

If you miss a question, reopen the matching learning activity and try the code again before you start the code-along.

:::

Next: [Code-along: To-Do List →](/docs/course/week05/code-along)
