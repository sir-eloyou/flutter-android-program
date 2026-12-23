---
title: "Quiz: Data, JSON, and APIs"
sidebar_label: "Quiz"
---

*Week 06 · Middle of Week · Quiz*

This quiz checks the concepts you learned in Activities 1 and 2. Answer each question in your notes first. Then open the answer to check yourself. Each question has one best answer.

## What this quiz covers

- `Future`, `async`, `await`, and errors.
- `initState`, `mounted`, and `setState` after a wait.
- `http`, status codes, and `jsonDecode`.
- Model factories and JSON lists.
- `FutureBuilder` states and the internet permission.

## Questions

### Question 1

What does a function that returns `Future<String>` give you?

- **A.** A `String` right away.
- **B.** A value of type `String` that will be available later.
- **C.** A list of strings.
- **D.** A widget.

<details>
<summary>Show answer</summary>

**B.** A `Future<T>` holds a value of type `T` that arrives later. Use `await` inside an `async` function to get the value.

</details>

### Question 2

What does `await` do inside an `async` function?

- **A.** Freezes the whole app until the result is ready.
- **B.** Pauses only that function until the `Future` completes; the UI keeps running.
- **C.** Restarts the app.
- **D.** Turns a `Future` into a `Stream`.

<details>
<summary>Show answer</summary>

**B.** `await` pauses the async function. The UI stays responsive while the work happens.

</details>

### Question 3

Where should you start a network request when a screen opens?

- **A.** In `build()`
- **B.** In `initState()`
- **C.** In `dispose()`
- **D.** In `main()`

<details>
<summary>Show answer</summary>

**B. `initState()`** — It runs once when the screen is created. `build()` runs many times, which would start many requests.

</details>

### Question 4

Why add `if (!mounted) return;` after an `await` before `setState`?

- **A.** To check the network status.
- **B.** To stop if the screen was closed while waiting, which avoids a `setState` after dispose error.
- **C.** To make the request faster.
- **D.** To keep the loading spinner visible.

<details>
<summary>Show answer</summary>

**B.** The screen may be removed during the wait. `mounted` is false then, and calling `setState` would throw.

</details>

### Question 5

What does `jsonDecode(response.body)` return for a response that starts with `[`?

- **A.** A `Map<String, dynamic>`
- **B.** A `List<dynamic>`
- **C.** A `String`
- **D.** An `int`

<details>
<summary>Show answer</summary>

**B.** A JSON array decodes to a `List`. A JSON object decodes to a `Map<String, dynamic>`.

</details>

### Question 6

What is the job of `Todo.fromJson(Map<String, dynamic> json)`?

- **A.** To send a request to the server.
- **B.** To read values from the decoded map and return a typed `Todo` object.
- **C.** To turn a `Todo` back into text.
- **D.** To check the status code.

<details>
<summary>Show answer</summary>

**B.** `fromJson` maps the untyped JSON fields to the typed fields of the model. It does not perform network work.

</details>

### Question 7

In a `FutureBuilder`, which condition correctly shows the loading state?

- **A.** `snapshot.hasError`
- **B.** `snapshot.connectionState == ConnectionState.waiting`
- **C.** `snapshot.hasData`
- **D.** `snapshot.data == null`

<details>
<summary>Show answer</summary>

**B.** `ConnectionState.waiting` means the future has not completed yet. `hasData` and `data == null` are not reliable for the waiting state.

</details>

### Question 8

Your debug app loads data, but the release APK cannot reach the internet. What is the most likely fix?

- **A.** Add `<uses-permission android:name="android.permission.INTERNET"/>` to `android/app/src/main/AndroidManifest.xml`.
- **B.** Add the `http` package again.
- **C.** Change the URL to `http://`.
- **D.** Increase the timeout.

<details>
<summary>Show answer</summary>

**A.** The release manifest needs the internet permission. Debug builds include it automatically through the debug manifest.

</details>

## Score guide

| Score | Next step |
| --- | --- |
| 8 of 8 | Start the code-along. |
| 6 to 7 | Re-read the missed concept in Activity 1 or 2, then start the code-along. |
| 5 or fewer | Repeat the async demo in Activity 1 and the API demo in Activity 2 before the code-along. |

:::note Review tip

If you miss a question, reopen the matching learning activity and try the code again before you start the code-along.

:::

Next: [Code-along: Quote of the Day →](/docs/course/week06/code-along)
