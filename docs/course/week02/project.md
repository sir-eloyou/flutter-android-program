---
title: "Project: StudyTrack Dashboard Layout (Milestone 2)"
sidebar_label: "Project"
---

*Week 02 · End of Week · Milestone 2 of 7*

## Project brief

StudyTrack now needs a home screen that a student wants to open every day: a **dashboard**. In this milestone you replace the Week 01 welcome card with a full dashboard layout. The dashboard shows sample data for now. In Weeks 03 to 07 you make the numbers and lists real.

The layout has three parts, from top to bottom:

1. **Header**: a greeting with your name and a short line about the study day.
2. **Stats row**: three stat cards in one row: focus points, tasks done today, and subjects.
3. **Preview sections**: a **Today's tasks** section with three sample task rows and a **Subjects** section with three sample subjects.

You also use at least two reusable widget classes, each used more than once. This is the week where StudyTrack starts to look like a real app.

## What you will demonstrate

- A complete multi-section layout built from `Column`, `Row`, `Expanded`, and spacing.
- Reusable widgets in `lib/widgets/` with `required` fields.
- Clean handling of small screens with no overflow.
- A visual style that fits a study app: clear hierarchy, readable text, consistent spacing.

## Requirements and acceptance criteria

| # | Requirement | Acceptance criteria |
| --- | --- | --- |
| 1 | The dashboard replaces the welcome card as the app's home screen. | When the app opens, the dashboard shows first. |
| 2 | A header shows a greeting and your name. | Two lines at the top of the body: a greeting such as **Good morning** and a line with your name and a short study message. |
| 3 | Three stat cards appear in one row. | **Focus points**, **Tasks done**, and **Subjects** show with values, in a single row, at equal widths. |
| 4 | A **Today's tasks** section shows at least three sample tasks. | A section header and three rows; each row has a leading icon or checkbox look-alike and a task title. |
| 5 | A **Subjects** section shows at least three sample subjects. | A section header and three subject rows; each shows a subject name and a small detail such as the task count. |
| 6 | At least two reusable widget classes are each used more than once. | For example `StatCard` three times and `SectionHeader` twice; both live in `lib/widgets/`. |
| 7 | The layout does not overflow on a small phone. | No yellow and black stripes in portrait or landscape on a small device profile. |
| 8 | The whole page scrolls. | Everything is reachable with a scroll on a small screen. |
| 9 | `flutter analyze` shows no errors. | `flutter analyze` reports no errors. |

## Suggested plan

1. **Open the project.** Open `studytrack` from Week 01. Run it and check that Milestone 1 still works.
2. **Create the widgets folder.** Add `lib/widgets/stat_card.dart` (from Activity 2) and `lib/widgets/section_header.dart` with a `title` field.
3. **Create a task row widget** in `lib/widgets/task_tile.dart`: a `ListTile` with a leading icon and a title. You will use it three times now and upgrade it in Week 05.
4. **Create a subject row widget** in `lib/widgets/subject_tile.dart`: a `ListTile` with a book icon, a name, and a trailing count.
5. **Build the page.** In `lib/screens/dashboard_screen.dart` (or in `main.dart` if you prefer smaller steps), build a `Scaffold` whose body is a `SingleChildScrollView` with a `Column`.
6. **Header first.** A `Column` with `CrossAxisAlignment.start` and two `Text` widgets.
7. **Stats row.** A `Row` of three `Expanded` `StatCard` widgets with 12-pixel gaps.
8. **Sections.** A `SectionHeader(title: "Today's tasks")`, three `TaskTile`s, then a `SectionHeader(title: 'Subjects')` and three `SubjectTile`s.
9. **Space it out.** Use one parent `Padding(padding: EdgeInsets.all(16))` and `SizedBox` gaps between sections.
10. **Test on small and large screens.** Check the emulator in portrait and landscape. Fix every overflow. Run `flutter analyze`.
11. **Capture proof.** Take a full-screen screenshot of the top of the dashboard and one after scrolling to the bottom.

### Sample data you can use

```kotlin title="Sample data for the dashboard"
const _tasks = [
  ('Review Dart basics', 'StudyTrack · 20 min'),
  ('Math quiz practice', 'Calculus · 30 min'),
  ('Read chapter 4', 'Programming · 25 min'),
];

const _subjects = [
  ('Calculus', '3 tasks'),
  ('Programming', '5 tasks'),
  ('Writing', '1 task'),
];
```

### Dashboard layout sketch

```kotlin title="Body structure"
body: SingleChildScrollView(
  padding: const EdgeInsets.all(16),
  child: Column(
    crossAxisAlignment: CrossAxisAlignment.start,
    children: [
      const Text('Good morning, Ada',
          style: TextStyle(fontSize: 22, fontWeight: FontWeight.bold)),
      const SizedBox(height: 4),
      const Text('You have 3 tasks planned for today.',
          style: TextStyle(color: Colors.grey)),
      const SizedBox(height: 16),
      Row(
        children: const [
          Expanded(child: StatCard(label: 'Focus points', value: '12', icon: Icons.timer)),
          SizedBox(width: 12),
          Expanded(child: StatCard(label: 'Tasks done', value: '5', icon: Icons.check_circle)),
          SizedBox(width: 12),
          Expanded(child: StatCard(label: 'Subjects', value: '4', icon: Icons.book)),
        ],
      ),
      const SizedBox(height: 24),
      const SectionHeader(title: "Today's tasks"),
      // Three TaskTile widgets here.
      const SizedBox(height: 24),
      const SectionHeader(title: 'Subjects'),
      // Three SubjectTile widgets here.
    ],
  ),
),
```

## Rubric

| Criterion | Weight | Excellent | Needs work |
| --- | --- | --- | --- |
| Complete, balanced layout | 30% | All three parts show, with clear hierarchy and even spacing. | A part is missing or spacing is uneven. |
| No overflow on a small screen | 20% | Portrait and landscape are clean, and the page scrolls. | Stripes appear, or content is cut off. |
| At least two reusable widgets, each used more than once | 25% | The widgets live in `lib/widgets/`, use `required` fields, and are reused. | Widgets are pasted copies or only defined once. |
| Content and polish | 25% | Sample data is realistic, text is readable, icons and colors match the theme. | Placeholder text such as "Text 1" or clashing colors. |

## Edge cases to test

- A task title with 60 characters: it wraps or ends with three dots, and the row does not overflow.
- A small screen profile such as Pixel 4 in landscape: the page scrolls and the stats row still fits.
- A large font scale. In the emulator settings, increase the font size and check the task rows.

## Submission

Submit in this order:

1. `lib/main.dart` and every file you created under `lib/widgets/`.
2. Two screenshots: the top of the dashboard and the bottom after scrolling.
3. One short paragraph: which widgets are reusable, how many times each is used, and what you fixed to remove overflow.

:::note Before you submit

Run `flutter analyze` and test the app on the emulator. Fix every error, then take your screenshots. Check the screenshots against every acceptance criterion in the table above.

:::

## Self-review checklist

- ✓ The dashboard is the home screen.
- ✓ Header, three stat cards, Today's tasks, and Subjects are all present.
- ✓ Two or more widget classes are reused.
- ✓ No overflow in portrait, landscape, or with long text.
- ✓ `flutter analyze` shows no errors.
- ✓ Two screenshots are current and clear.

## Where this goes next

In Week 03 you turn the static dashboard into a live one: a focus tracker with real state that updates when the user taps. Keep a zip copy of Milestone 2 before you start.

Next: [Week 02 Reflection →](/docs/course/week02/ponder)
