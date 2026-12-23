---
title: "Project Track: StudyTrack"
sidebar_label: "Project Track"
---

*MOB 210 · Project Track*

This page is the master brief for the course project. Read it once at the start of the course, then open it again at the start of every week.

## The problem

Students carry too many small pieces of information: subjects, due tasks, study goals, and notes. StudyTrack gives one student one place to plan a study week and track progress on a phone.

The app is for a real user: you. Each week you add a feature that you would use, and you test it as a user before you submit it.

## What you build

You build one Android app named **StudyTrack** across seven milestones.

| Milestone | Week | Feature you add | Main skills |
| --- | --- | --- | --- |
| M1: App Shell | [01](/docs/course/week01/project) | Project setup, welcome screen, name, program, goal | `flutter create`, widgets, hot reload |
| M2: Dashboard Layout | [02](/docs/course/week02/project) | Static dashboard with stats and preview sections | layouts, spacing, reusable widgets |
| M3: Focus Tracker | [03](/docs/course/week03/project) | Focus point counter, status message, session goal input | state, `setState`, controllers |
| M4: Multiple Screens | [04](/docs/course/week04/project) | Subject list, subject detail, add subject form | navigation, data passing, returned results |
| M5: Task Manager | [05](/docs/course/week05/project) | Tasks per subject with validation, done state, delete | models, `ListView.builder`, forms |
| M6: Study Resources | [06](/docs/course/week06/project) | Resources loaded from a public API | async, HTTP, JSON, loading and error states |
| M7: Final Release | [07](/docs/course/week07/project) | Saved data, settings, polish, release APK, README | local storage, analyzer, release build |

## The final app at a glance

At the end of Week 07, StudyTrack has:

- A welcome or home screen with a bottom navigation bar or buttons that open each feature.
- A dashboard with a focus summary and today's tasks.
- A **Focus** screen that adds and removes focus points and shows a goal from a text field.
- A **Subjects** screen with a list of subjects, a detail screen for each subject, and an add form with validation.
- A **Tasks** feature for each subject with add, complete, delete, and an empty state.
- A **Resources** screen that loads study resources from `https://dummyjson.com/posts` with loading, error, and retry states.
- **Local saving** so subjects, tasks, and settings are still there after the app restarts.
- A **Settings** screen with at least one saved switch.
- A custom app name, a version, an app icon, and a release APK that installs on a phone.
- A **README** with a description, feature list, screenshots, and run steps.

You do not build all of this at once. Each week gives you the concepts, practice, and rubric for one milestone.

## Rules of the project

1. **One project, one folder.** Start with `flutter create studytrack` in Week 01. Keep using that folder for all seven weeks. Make a zip copy after each milestone in case a change breaks your app.
2. **Build it yourself.** You may use the course code as a model. You must type, run, and understand the code you submit. See the [AI policy](/docs/student/ai-policy).
3. **Run it on Android.** Every milestone must run on the Android emulator or a real Android phone. A screenshot is proof.
4. **Test the edge cases.** Empty input, very long text, a list with 0 items, no network. The rubrics name the cases that matter.
5. **Keep the analyzer clean.** Run `flutter analyze` before every submission. Fix errors and warnings you caused.
6. **Explain your work.** Each milestone needs the files, the screenshots, and the short writing that its page asks for.

## How each week feeds the project

Every week has the same flow, and every page says which part of the milestone it supports.

1. **Overview** gives you the project brief, the concept list, and the success criteria.
2. **Learning Activity 1 and 2** teach the concepts in the context of the project, with full code and self-checks.
3. **Quiz** checks that the concepts are clear before you build.
4. **Code-along** lets you rehearse in a small complete app, so mistakes are cheap.
5. **Project** is the milestone itself, with acceptance criteria, a suggested plan, and a rubric.
6. **Reflection** asks you to explain your decisions and your growth.

## Suggested repository layout

```plaintext
studytrack/
  lib/
    main.dart
    models/
      subject.dart
      task.dart
      resource.dart
    screens/
      home_screen.dart
      dashboard_screen.dart
      focus_screen.dart
      subjects_screen.dart
      subject_detail_screen.dart
      add_subject_screen.dart
      resources_screen.dart
      settings_screen.dart
    widgets/
      stat_card.dart
      section_header.dart
      task_tile.dart
    services/
      api_service.dart
      storage_service.dart
  pubspec.yaml
  README.md
```

You do not need every file on day one. Move a class into its own file when the file gets hard to read. If you finish the course with this structure or a similar clean one, your app is easy to grade and easy to explain.

## Submissions checklist

For each milestone, submit in this order:

1. The Dart files you changed or added.
2. Screenshots of every screen or state the rubric names.
3. The written part that the project page asks for.
4. A short note of what you tested and what still does not work, if anything.

## Getting help

- Stuck on a concept? Read the matching activity again, then the [Resources](/docs/student/resources) page.
- Stuck on an error? Read the full message, search the exact text, and try the fix. Then write what worked in your journal.
- Stuck on a requirement? Bring the requirement and your current code to class or office hours.

[Start Milestone 1: Week 01 →](/docs/course/week01/)
