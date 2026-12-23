---
title: "Quiz: Flutter Foundations"
sidebar_label: "Quiz"
---

*Week 01 · Middle of Week · Quiz*

This quiz checks the concepts you learned in Activities 1 and 2. Answer each question in your notes first. Then open the answer to check yourself. Each question has one best answer.

## What this quiz covers

- How Dart, Flutter, and Android work together.
- The entry point (`main`, `runApp`) and the outer widgets (`MaterialApp`, `Scaffold`).
- Widget trees, `const`, spacing, and alignment.
- Hot reload and hot restart.
- Reading the files that `flutter create` generates.

## Questions

### Question 1

Which function starts a Flutter app?

- **A.** `main()`
- **B.** `build()`
- **C.** `runApp()`
- **D.** `initState()`

<details>
<summary>Show answer</summary>

**A. `main()`** — Dart runs `main()` first. Inside `main()`, `runApp()` makes one widget the root.

</details>

### Question 2

What is a widget in Flutter?

- **A.** A separate XML layout file.
- **B.** A Dart object that describes part of the user interface.
- **C.** A plugin from pub.dev.
- **D.** A test that checks the screen.

<details>
<summary>Show answer</summary>

**B.** The UI is built from Dart objects called widgets. There is no XML layout file in a Flutter screen.

</details>

### Question 3

You changed a color in `build()` and saved the file. Which key updates the emulator fastest?

- **A.** `q`
- **B.** `r` (hot reload)
- **C.** `R` (hot restart)
- **D.** You must close and reopen the app.

<details>
<summary>Show answer</summary>

**B. `r`** — Hot reload rebuilds changed widgets in about one second and keeps state.

</details>

### Question 4

You added a new field to a widget class. Hot reload shows no change. What should you do?

- **A.** Delete the emulator.
- **B.** Press `R` for a hot restart.
- **C.** Reinstall Flutter.
- **D.** Change the app name.

<details>
<summary>Show answer</summary>

**B.** Constructor and field changes need a hot restart. `R` restarts from `main()` and resets state.

</details>

### Question 5

In `MaterialApp(home: Scaffold(appBar: AppBar(title: Text('Hi'))))`, which widget gives the page its app bar area?

- **A.** `MaterialApp`
- **B.** `Scaffold`
- **C.** `Text`
- **D.** `AppBar`

<details>
<summary>Show answer</summary>

**B. `Scaffold`** — `Scaffold` is the page frame. It has slots such as `appBar`, `body`, and `floatingActionButton`.

</details>

### Question 6

Why is `const` added to many widgets in this course?

- **A.** It makes the widget change its values at run time.
- **B.** It tells Dart the widget is fixed at compile time, which is clearer and faster.
- **C.** It is required on every widget.
- **D.** It adds padding to the widget.

<details>
<summary>Show answer</summary>

**B.** `const` marks literal values that never change. It helps performance and shows intent.

</details>

### Question 7

Which widget adds empty vertical space between two children of a `Column`?

- **A.** `Padding`
- **B.** `SizedBox(height: 16)`
- **C.** `Expanded`
- **D.** `Card`

<details>
<summary>Show answer</summary>

**B. `SizedBox(height: 16)`** — It creates a box with that height and no child. `Padding` also works but wraps a child.

</details>

### Question 8

Where should you edit the code of a Flutter app?

- **A.** `android/app/src/main/AndroidManifest.xml`
- **B.** `pubspec.yaml`
- **C.** In the `lib/` folder, starting with `lib/main.dart`
- **D.** In the `build/` folder

<details>
<summary>Show answer</summary>

**C.** Your Dart code lives in `lib/`, and `lib/main.dart` is the entry point. `build/` is generated output; never edit it.

</details>

## Score guide

| Score | Next step |
| --- | --- |
| 8 of 8 | Start the code-along. |
| 6 to 7 | Skim the missed concept in Activity 1 or 2, then start the code-along. |
| 5 or fewer | Repeat the steps in Activity 1 and 2 before the code-along. |

:::note Review tip

If you miss a question, reopen the matching learning activity and try the code again before you start the code-along.

:::

Next: [Code-along: Profile Card →](/docs/course/week01/code-along)
