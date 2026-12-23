---
title: "Quiz: Layouts and Widgets"
sidebar_label: "Quiz"
---

*Week 02 · Middle of Week · Quiz*

This quiz checks the concepts you learned in Activities 1 and 2. Answer each question in your notes first. Then open the answer to check yourself. Each question has one best answer.

## What this quiz covers

- `Column`, `Row`, and the two axes.
- `Expanded` and `Flexible`.
- Spacing and alignment.
- Overflow errors and their fixes.
- Reusable widgets, constructor fields, and files.

## Questions

### Question 1

Which widget places its children from left to right?

- **A.** `Column`
- **B.** `Row`
- **C.** `Stack`
- **D.** `Center`

<details>
<summary>Show answer</summary>

**B. `Row`** — A `Row` lays children out along the horizontal axis, from left to right.

</details>

### Question 2

On a `Column`, what does `MainAxisAlignment.spaceBetween` control?

- **A.** Horizontal space between children.
- **B.** Vertical placement, with the first child at the top and the last at the bottom.
- **C.** The size of each child.
- **D.** The padding of the column.

<details>
<summary>Show answer</summary>

**B.** For a `Column`, the main axis is vertical. `spaceBetween` puts the first child at the top, the last at the bottom, and spreads the rest evenly.

</details>

### Question 3

Which widget makes its child take all the free space in a `Row`?

- **A.** `Padding`
- **B.** `SizedBox`
- **C.** `Expanded`
- **D.** `Center`

<details>
<summary>Show answer</summary>

**C. `Expanded`** — `Expanded` fills the free space along the main axis. `Flexible` takes only the space the child needs.

</details>

### Question 4

A `Row` shows yellow and black stripes and the console says "A RenderFlex overflowed by 40 pixels on the right." What is the best first fix?

- **A.** Ignore it; it only appears in debug mode.
- **B.** Wrap the wide child (usually a `Text`) in `Expanded` so it can fit or wrap.
- **C.** Remove the `Row`.
- **D.** Add more padding to the row.

<details>
<summary>Show answer</summary>

**B.** The row is 40 pixels too wide. `Expanded` or `Flexible` lets the text wrap inside the available width. Padding would make the overflow worse.

</details>

### Question 5

A `Column` in the body overflows at the bottom on a small phone. Which is the simplest fix?

- **A.** Wrap the body in `SingleChildScrollView`.
- **B.** Change the `Column` to a `Row`.
- **C.** Set `mainAxisSize: MainAxisSize.max`.
- **D.** Add more children.

<details>
<summary>Show answer</summary>

**A.** `SingleChildScrollView` lets the column scroll, so tall content is reachable on any screen.

</details>

### Question 6

How does a reusable widget receive its data?

- **A.** From a global variable.
- **B.** Through constructor fields, such as `required this.label`.
- **C.** From `pubspec.yaml`.
- **D.** From `main()`.

<details>
<summary>Show answer</summary>

**B.** The constructor takes the values, usually as `required final` fields. Each use passes different values.

</details>

### Question 7

Where should you put a `StatCard` widget class that three screens use?

- **A.** Inside `main.dart`, after the main class.
- **B.** In `lib/widgets/stat_card.dart`, imported where needed.
- **C.** In `pubspec.yaml`.
- **D.** In the `build/` folder.

<details>
<summary>Show answer</summary>

**B.** Shared widgets go in their own file under `lib/widgets/` and are imported by the files that use them.

</details>

### Question 8

What does the `required` keyword do in a widget constructor?

- **A.** It makes the field optional.
- **B.** It makes the code run faster.
- **C.** It forces the caller to pass a value for that field.
- **D.** It adds a default value.

<details>
<summary>Show answer</summary>

**C.** Without `required`, a non-nullable `final` field must have a default or the code will not compile. `required` tells the caller to provide it.

</details>

## Score guide

| Score | Next step |
| --- | --- |
| 8 of 8 | Start the code-along. |
| 6 to 7 | Re-read the missed concept in Activity 1 or 2, then start the code-along. |
| 5 or fewer | Rebuild the practice screen in Activity 1 before the code-along. |

:::note Review tip

If you miss a question, reopen the matching learning activity and try the code again before you start the code-along.

:::

Next: [Code-along: Weather Card →](/docs/course/week02/code-along)
