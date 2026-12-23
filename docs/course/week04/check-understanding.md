---
title: "Quiz: Navigation and Multiple Screens"
sidebar_label: "Quiz"
---

*Week 04 · Middle of Week · Quiz*

This quiz checks the concepts you learned in Activities 1 and 2. Answer each question in your notes first. Then open the answer to check yourself. Each question has one best answer.

## What this quiz covers

- Routes and the Navigator stack.
- `Navigator.push`, `MaterialPageRoute`, and `Navigator.pop`.
- Passing data into a screen.
- Returning a result and handling `null`.
- `await` and `mounted`.

## Questions

### Question 1

What is a route in Flutter?

- **A.** A file in `lib/`.
- **B.** One screen or page in the app.
- **C.** A network request.
- **D.** A color theme.

<details>
<summary>Show answer</summary>

**B.** A route is a screen or page. `MaterialApp(home: ...)` creates the first route; each push adds another.

</details>

### Question 2

Which method opens a new screen on top of the current one?

- **A.** `Navigator.pop(context)`
- **B.** `Navigator.push(context, MaterialPageRoute(...))`
- **C.** `showDialog(...)`
- **D.** `setState(...)`

<details>
<summary>Show answer</summary>

**B. `Navigator.push`** — It adds the new route to the top of the Navigator stack. `pop` removes the top route.

</details>

### Question 3

You are on the home screen and call `Navigator.push` to open `DetailsPage`. What is on the stack right after the push?

- **A.** `[DetailsPage]`
- **B.** `[HomePage, DetailsPage]`
- **C.** `[DetailsPage, HomePage]`
- **D.** `[HomePage]`

<details>
<summary>Show answer</summary>

**B.** `HomePage` is below and `DetailsPage` is on top. The detail screen is what you see.

</details>

### Question 4

How does `DetailsPage` receive a `title` from the screen that opens it?

- **A.** Through a `required` constructor field passed in `MaterialPageRoute`.
- **B.** Through `setState`.
- **C.** From `pubspec.yaml`.
- **D.** From `Navigator.pop`.

<details>
<summary>Show answer</summary>

**A.** Screens are widgets. Constructor fields are the standard way to send data into a screen.

</details>

### Question 5

What does `Navigator.pop(context, 'Saved!')` do?

- **A.** Closes the app.
- **B.** Removes the top route and returns `'Saved!'` to the caller of `push`.
- **C.** Opens a new screen called `Saved!`.
- **D.** Shows a SnackBar.

<details>
<summary>Show answer</summary>

**B.** The screen closes, and the `Future` returned by `Navigator.push` completes with `'Saved!'`.

</details>

### Question 6

The user opens a form with `await Navigator.push<String>(...)` and then presses the back arrow without saving. What is the result?

- **A.** `'Saved!'`
- **B.** An empty string `''`
- **C.** `null`
- **D.** The app throws an error.

<details>
<summary>Show answer</summary>

**C. `null`** — A plain `pop` with no value completes the `Future` with `null`. Always check for `null`.

</details>

### Question 7

Why is the handler that waits for a result marked `async`?

- **A.** Because it calls `setState`.
- **B.** Because it uses `await` on the `Future` returned by `Navigator.push`.
- **C.** Because it builds widgets.
- **D.** Because it pops a route.

<details>
<summary>Show answer</summary>

**B.** `await` can only be used inside an `async` function. It waits for the pushed screen to close without blocking the UI.

</details>

### Question 8

What should you do right after `await Navigator.push(...)` before you call `setState`?

- **A.** Check `if (!mounted) return;`.
- **B.** Call `Navigator.pop`.
- **C.** Rebuild the entire app.
- **D.** Nothing; it is always safe.

<details>
<summary>Show answer</summary>

**A.** The screen that started the wait may have been closed. `if (!mounted) return;` prevents calling `setState` on a disposed State.

</details>

## Score guide

| Score | Next step |
| --- | --- |
| 8 of 8 | Start the code-along. |
| 6 to 7 | Re-read the missed concept in Activity 1 or 2, then start the code-along. |
| 5 or fewer | Repeat the push and return steps in Activities 1 and 2 before the code-along. |

:::note Review tip

If you miss a question, reopen the matching learning activity and try the code again before you start the code-along.

:::

Next: [Code-along: Two-Screen Contact App →](/docs/course/week04/code-along)
