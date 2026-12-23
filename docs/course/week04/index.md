---
title: "Week 04: Navigation and Multiple Screens"
sidebar_label: "Overview"
---

*MOB 210 · Week 04*

In this week your app grows from one screen to many. You open new screens, return to the last screen, pass data into a screen, and send a result back. Then you turn StudyTrack into a real multi-screen study planner.

## Project milestone

**Milestone 4: StudyTrack Multiple Screens** ([full brief](/docs/course/week04/project))

Turn StudyTrack's home into a **Subjects** screen. It lists at least three subjects. Tapping a subject opens a detail screen. An **Add subject** button opens a form screen that validates the name and returns the new subject to the home screen. The home list keeps its data when you go to another screen and come back.

## What you will learn

- ✓ Open a new screen with `Navigator.push` and `MaterialPageRoute`.
- ✓ Return to the last screen with `Navigator.pop` or the back arrow.
- ✓ Pass data to a screen through its constructor.
- ✓ Return a result from a screen with `Navigator.pop(context, value)`.
- ✓ Receive the result with `await Navigator.push(...)` and handle `null`.
- ✓ Check `mounted` before `setState` after an `await`.

## Concept map for the week

| Concept | Meaning in one sentence | Where you practice it |
| --- | --- | --- |
| Route | One screen in the app. | [Activity 1](/docs/course/week04/prepare-1) |
| Navigator | The object that keeps the stack of routes and moves between them. | [Activity 1](/docs/course/week04/prepare-1) |
| `Navigator.push` | Adds a new route on top of the stack. | [Activity 1](/docs/course/week04/prepare-1) |
| `Navigator.pop` | Removes the top route and shows the one below. | [Activity 1](/docs/course/week04/prepare-1) |
| Constructor data | Passing a value into a screen as a `required` field. | [Activity 2](/docs/course/week04/prepare-2) |
| Returned result | A value sent back by `pop` and received by `await push`. | [Activity 2](/docs/course/week04/prepare-2) |

## Weekly path

Work through the pages in this order. Each page takes about the time shown.

| Step | Page | Time | What you finish |
| --- | --- | --- | --- |
| 1 | [Activity 1: Routes with Navigator](/docs/course/week04/prepare-1) | 60 min | An app that opens a details screen and returns |
| 2 | [Activity 2: Passing Data Between Screens](/docs/course/week04/prepare-2) | 60 min | Data going into a screen and a result coming back |
| 3 | [Quiz: Navigation and Multiple Screens](/docs/course/week04/check-understanding) | 15 min | 8 questions checked with explained answers |
| 4 | [Code-along: Two-Screen Contact App](/docs/course/week04/code-along) | 60 min | A complete two-screen contact list app |
| 5 | [Project: StudyTrack Multiple Screens](/docs/course/week04/project) | 120 min | Milestone 4 submitted |
| 6 | [Reflection](/docs/course/week04/ponder) | 15 min | Journal entry for Week 04 |

## Getting Started

- MOB 210: [AI Policy](/docs/student/ai-policy)
- Setup: [Tools (Week 01 setup guide)](/docs/course/week01/setup)
- Project: continue in `studytrack` from Week 03. Keep your zip copy of Milestone 3.

## Middle of Week

W04 Learning Activities: Navigation and Multiple Screens

- W04 Learning Activity 1: [Routes with Navigator](/docs/course/week04/prepare-1)
- W04 Learning Activity 2: [Passing Data Between Screens](/docs/course/week04/prepare-2)

- W04 Quiz: [Navigation and Multiple Screens](/docs/course/week04/check-understanding)
- W04 Code-along Activity: [Two-Screen Contact App](/docs/course/week04/code-along)

## End of Week

- W04 Project: [StudyTrack Multiple Screens](/docs/course/week04/project)
- W04 [Reflection](/docs/course/week04/ponder)

## Success criteria

You are ready for Week 05 when:

- ✓ You can open any screen from any other screen with `Navigator.push`.
- ✓ The back arrow and the Android system back button both return you to the previous screen.
- ✓ You can pass an object into a screen's constructor and use it there.
- ✓ You can add a subject from a form and see it on the home list at once.
- ✓ The home list is still there after you open a detail screen and come back.
