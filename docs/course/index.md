---
title: "Android Development with Flutter"
sidebar_label: "Course Outline"
---

*MOB 210 · Course Outline*

MOB 210 is a 7-week, project-based course for students who want to build Android apps with Flutter and Dart. You do not learn ideas in isolation. Each week you add one working milestone to one real app, **StudyTrack**, and finish the course with a release APK of your own.

## The course project: StudyTrack

StudyTrack is a study planner for students. It tracks subjects, tasks, focus sessions, and study resources. You start with an empty Flutter project in Week 01 and add one feature each week.

| Week | Milestone | What the app can do after this week |
| --- | --- | --- |
| [Week 01](/docs/course/week01/) | [M1: App Shell](/docs/course/week01/project) | Runs on Android and shows a welcome screen with your name, program, and course goal. |
| [Week 02](/docs/course/week02/) | [M2: Dashboard Layout](/docs/course/week02/project) | Shows a full dashboard with a header, stat cards, and preview sections. |
| [Week 03](/docs/course/week03/) | [M3: Focus Tracker](/docs/course/week03/project) | Tracks focus points with buttons, shows the status, and reads a session goal. |
| [Week 04](/docs/course/week04/) | [M4: Multiple Screens](/docs/course/week04/project) | Lists subjects, opens a subject detail screen, and adds a subject from a form. |
| [Week 05](/docs/course/week05/) | [M5: Task Manager](/docs/course/week05/project) | Adds validated tasks to a subject, marks them done, deletes them, and shows an empty state. |
| [Week 06](/docs/course/week06/) | [M6: Study Resources](/docs/course/week06/project) | Loads a list of study resources from a public API with loading, error, and retry states. |
| [Week 07](/docs/course/week07/) | [M7: Final Release](/docs/course/week07/project) | Saves data on the device, polishes the app, and builds a release APK. |

Read the [Project Track](/docs/course/project-track) page for the full brief, the feature list, and the rules for the project.

## What you will learn

By the end of the course you can:

- ✓ Set up Flutter, Android Studio, and the Android emulator.
- ✓ Build layouts with widgets, rows, columns, and reusable components.
- ✓ Manage state with `StatefulWidget` and `setState`.
- ✓ Move between screens and pass data with `Navigator`.
- ✓ Build lists, forms, and validation with `ListView` and `Form`.
- ✓ Read JSON from an API and handle loading and errors.
- ✓ Save data on the device and build a release APK.
- ✓ Plan, build, test, and document a complete Android app.

## How each week works (project-based)

Every week follows the same six-step cycle. The project comes first, and each activity gives you one piece you need to finish it.

| Step | Page | What you do |
| --- | --- | --- |
| 1. Read the brief | Week Overview | See the milestone, the concepts, and the success criteria. |
| 2. Learn the concepts | Activities 1 and 2 | Study a concept with explanations, examples, full code, and self-checks. |
| 3. Check your understanding | Quiz | Answer 8 questions with explained answers. |
| 4. Rehearse | Code-along | Build a small complete app that uses the same concepts. |
| 5. Build the milestone | Project | Apply everything to StudyTrack with accepted criteria and a rubric. |
| 6. Reflect | Reflection | Explain what you built, what was hard, and what you will change. |

## Weekly modules

- [Week 01: Flutter Foundations](/docs/course/week01/) — Setup and Milestone 1: App Shell
- [Week 02: Layouts and Widgets](/docs/course/week02/) — Rows, columns, and Milestone 2: Dashboard Layout
- [Week 03: State and Interactivity](/docs/course/week03/) — `StatefulWidget`, `setState`, and Milestone 3: Focus Tracker
- [Week 04: Navigation and Multiple Screens](/docs/course/week04/) — Routes, data passing, and Milestone 4: Multiple Screens
- [Week 05: Lists, Forms, and Validation](/docs/course/week05/) — `ListView`, models, forms, and Milestone 5: Task Manager
- [Week 06: Data, JSON, and APIs](/docs/course/week06/) — Async Dart, HTTP, and Milestone 6: Study Resources
- [Week 07: Local Storage and Publishing](/docs/course/week07/) — Save data, polish, and Milestone 7: Final Release

## Course schedule

| Week | Topic | Project milestone | Key concepts |
| --- | --- | --- | --- |
| [01](/docs/course/week01/) | Flutter Foundations | App Shell | `flutter create`, `flutter run`, widgets, hot reload |
| [02](/docs/course/week02/) | Layouts and Widgets | Dashboard Layout | `Column`, `Row`, `Expanded`, reusable widgets |
| [03](/docs/course/week03/) | State and Interactivity | Focus Tracker | `StatefulWidget`, `setState`, `TextEditingController` |
| [04](/docs/course/week04/) | Navigation and Multiple Screens | Multiple Screens | `Navigator.push`, `Navigator.pop`, constructor data |
| [05](/docs/course/week05/) | Lists, Forms, and Validation | Task Manager | models, `ListView.builder`, `Form`, validators |
| [06](/docs/course/week06/) | Data, JSON, and APIs | Study Resources | `Future`, `http`, `jsonDecode`, `FutureBuilder` |
| [07](/docs/course/week07/) | Local Storage and Publishing | Final Release | `shared_preferences`, `flutter analyze`, release APK |

## What "complete work" means in this course

Every activity, code-along, and project has the same bar. Work is complete when:

- ✓ The code compiles and runs on the Android emulator with no errors.
- ✓ `flutter analyze` shows no errors.
- ✓ Every required feature works, and you tested both normal and edge cases.
- ✓ The layout does not overflow on a small phone screen.
- ✓ You can explain every line of code you submit in your own words.
- ✓ You turn in the files, screenshots, and written parts that the task asks for.

## Grading

| Item | Weight |
| --- | --- |
| Learning activities (Weeks 01 to 07) | 10% |
| Quizzes (Weeks 01 to 07) | 10% |
| Code-along activities (Weeks 01 to 07) | 10% |
| Project milestones (Weeks 01 to 06) | 35% |
| Final project: Milestone 7 (capstone release) | 25% |
| Reflection journal (Weeks 01 to 07) | 10% |

## Before you start

Read the [AI policy](/docs/student/ai-policy). Then install your [tools](/docs/student/tools) with the [Week 01 setup guide](/docs/course/week01/setup) and finish with a green `flutter doctor`.

[Start Week 01 →](/docs/course/week01/)
