---
title: "Week 02: Layouts and Widgets"
sidebar_label: "Overview"
---

*MOB 210 · Week 02*

This week you arrange widgets on the screen. You use rows, columns, padding, and flexible space, and you split your UI into reusable widgets. Then you replace the StudyTrack welcome screen with a full dashboard layout.

## Project milestone

**Milestone 2: StudyTrack Dashboard Layout** ([full brief](/docs/course/week02/project))

Build the static dashboard for StudyTrack: a greeting header, three stat cards in a row, and preview sections for today's tasks and subjects. The dashboard shows sample data for now. In later weeks the numbers and lists become real. You must use at least two reusable widget classes, each used more than once, and the layout must not overflow on a small phone.

## What you will learn

- ✓ Arrange widgets vertically with `Column` and horizontally with `Row`.
- ✓ Share free space with `Expanded` and protect text with `Flexible`.
- ✓ Use `Padding`, `SizedBox`, and `EdgeInsets` for clean spacing.
- ✓ Use `MainAxisAlignment` and `CrossAxisAlignment` on purpose.
- ✓ Read an overflow error and fix it.
- ✓ Move repeated UI into a `StatelessWidget` with constructor fields and reuse it.

## Concept map for the week

| Concept | Meaning in one sentence | Where you practice it |
| --- | --- | --- |
| `Column` | Stacks children from top to bottom. | [Activity 1](/docs/course/week02/prepare-1) |
| `Row` | Places children from left to right. | [Activity 1](/docs/course/week02/prepare-1) |
| `Expanded` / `Flexible` | Gives a child part of the free space along the main axis. | [Activity 1](/docs/course/week02/prepare-1) |
| `Padding` / `SizedBox` | Adds space around or between widgets. | [Activity 1](/docs/course/week02/prepare-1) |
| Overflow | The yellow and black stripes when a child is too big for its parent. | [Activity 1](/docs/course/week02/prepare-1) |
| Reusable widget | A widget class with constructor fields that you use many times. | [Activity 2](/docs/course/week02/prepare-2) |

## Weekly path

Work through the pages in this order. Each page takes about the time shown.

| Step | Page | Time | What you finish |
| --- | --- | --- | --- |
| 1 | [Activity 1: Building Layouts](/docs/course/week02/prepare-1) | 60 min | A practice screen with rows, columns, and expanded children |
| 2 | [Activity 2: Reusable Widgets](/docs/course/week02/prepare-2) | 60 min | Your first widgets in `lib/widgets/` |
| 3 | [Quiz: Layouts and Widgets](/docs/course/week02/check-understanding) | 15 min | 8 questions checked with explained answers |
| 4 | [Code-along: Weather Card](/docs/course/week02/code-along) | 50 min | A complete weather card app |
| 5 | [Project: StudyTrack Dashboard](/docs/course/week02/project) | 120 min | Milestone 2 submitted |
| 6 | [Reflection](/docs/course/week02/ponder) | 15 min | Journal entry for Week 02 |

## Getting Started

- MOB 210: [AI Policy](/docs/student/ai-policy)
- Setup: [Tools (Week 01 setup guide)](/docs/course/week01/setup)
- Project: you continue in the `studytrack` folder from Week 01. If it is lost, redo [Milestone 1](/docs/course/week01/project).

## Middle of Week

W02 Learning Activities: Layouts and Widgets

- W02 Learning Activity 1: [Building Layouts](/docs/course/week02/prepare-1)
- W02 Learning Activity 2: [Reusable Widgets](/docs/course/week02/prepare-2)

- W02 Quiz: [Layouts and Widgets](/docs/course/week02/check-understanding)
- W02 Code-along Activity: [Weather Card](/docs/course/week02/code-along)

## End of Week

- W02 Project: [StudyTrack Dashboard Layout](/docs/course/week02/project)
- W02 [Reflection](/docs/course/week02/ponder)

## Success criteria

You are ready for Week 03 when:

- ✓ You can choose between `Column` and `Row` without guessing.
- ✓ You can explain what `Expanded` does along the main axis.
- ✓ You can look at an overflow error and name the widget that is too wide.
- ✓ You moved at least two repeated pieces of UI into their own widget classes.
- ✓ Your dashboard looks complete on a small phone with no overflow stripes.
