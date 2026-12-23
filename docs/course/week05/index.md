---
title: "Week 05: Lists, Forms, and Validation"
sidebar_label: "Overview"
---

*MOB 210 · Week 05*

In this week you build real lists and real forms. You write a model class for your data, show many items with `ListView.builder`, and check user input before you save it. Then you turn the StudyTrack subject detail screen into a working **Task Manager**.

## Project milestone

**Milestone 5: StudyTrack Task Manager** ([full brief](/docs/course/week05/project))

Replace the task placeholder on the subject detail screen with a real task list. Each subject keeps its own tasks in state. A validated form adds a task (title of at least 3 characters and a priority). Each task row has a checkbox to mark it done and a delete action with a confirmation. The screen shows an empty state when there are no tasks and the number of open tasks in the app bar.

## What you will learn

- ✓ Write a model class for your data with `fromMap`/`toMap` or plain fields.
- ✓ Store a `List` of items in state and update one item with `setState`.
- ✓ Build list rows with `ListView.builder` and `ListView.separated`.
- ✓ Wrap fields in a `Form` with `GlobalKey<FormState>`.
- ✓ Validate with `TextFormField` and `validator`.
- ✓ Show feedback with a `SnackBar` and a confirmation dialog.

## Concept map for the week

| Concept | Meaning in one sentence | Where you practice it |
| --- | --- | --- |
| Model class | A small class that holds the fields of one item, such as a task. | [Activity 1](/docs/course/week05/prepare-1) |
| `ListView.builder` | Builds a list row only when it is visible on screen. | [Activity 1](/docs/course/week05/prepare-1) |
| `Form` and `GlobalKey<FormState>` | Groups fields and checks them all at once. | [Activity 2](/docs/course/week05/prepare-2) |
| `TextFormField` | A text field with a `validator` that can show an error. | [Activity 2](/docs/course/week05/prepare-2) |
| Validator | A function that returns an error message as a `String`, or `null` when the value is valid. | [Activity 2](/docs/course/week05/prepare-2) |
| Empty state | A helpful message shown when a list has no items. | [Code-along](/docs/course/week05/code-along) |

## Weekly path

Work through the pages in this order. Each page takes about the time shown.

| Step | Page | Time | What you finish |
| --- | --- | --- | --- |
| 1 | [Activity 1: Building Lists with ListView](/docs/course/week05/prepare-1) | 60 min | A task model and a toggling task list |
| 2 | [Activity 2: Forms and Validation](/docs/course/week05/prepare-2) | 60 min | A validated form with `TextFormField` |
| 3 | [Quiz: Lists, Forms, and Validation](/docs/course/week05/check-understanding) | 15 min | 8 questions checked with explained answers |
| 4 | [Code-along: To-Do List](/docs/course/week05/code-along) | 60 min | A complete to-do app with a form above the list |
| 5 | [Project: StudyTrack Task Manager](/docs/course/week05/project) | 120 min | Milestone 5 submitted |
| 6 | [Reflection](/docs/course/week05/ponder) | 15 min | Journal entry for Week 05 |

## Getting Started

- MOB 210: [AI Policy](/docs/student/ai-policy)
- Setup: [Tools (Week 01 setup guide)](/docs/course/week01/setup)
- Project: continue in `studytrack` from Week 04. Keep your zip copy of Milestone 4.

## Middle of Week

W05 Learning Activities: Lists, Forms, and Validation

- W05 Learning Activity 1: [Building Lists with ListView](/docs/course/week05/prepare-1)
- W05 Learning Activity 2: [Forms and Validation](/docs/course/week05/prepare-2)

- W05 Quiz: [Lists, Forms, and Validation](/docs/course/week05/check-understanding)
- W05 Code-along Activity: [To-Do List](/docs/course/week05/code-along)

## End of Week

- W05 Project: [StudyTrack Task Manager](/docs/course/week05/project)
- W05 [Reflection](/docs/course/week05/ponder)

## Success criteria

You are ready for Week 06 when:

- ✓ Tasks are objects, not raw strings scattered in your code.
- ✓ You can add a task through a validated form and see it in the list at once.
- ✓ Toggling a checkbox and deleting a task both update the list with `setState`.
- ✓ An empty list shows a helpful message, not a blank screen.
- ✓ You can explain why `ListView.builder` is better than a `Column` for long lists.
