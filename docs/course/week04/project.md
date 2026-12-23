---
title: "Project: StudyTrack Multiple Screens (Milestone 4)"
sidebar_label: "Project"
---

*Week 04 · End of Week · Milestone 4 of 7*

## Project brief

StudyTrack is growing into a real planner. In this milestone you turn the home screen into a **Subjects** screen with three screens that work together:

1. **Subjects screen (home).** Lists at least three subjects. Each row shows a subject name and a small detail. It also has a floating **Add subject** button.
2. **Subject detail screen.** Opens when you tap a subject. It receives the subject object, shows its name in the app bar, shows the subject's details, and previews the tasks for that subject.
3. **Add subject screen.** Opens from the Add button. It has a form with validation, and it returns the new subject to the home screen when saved.

You also keep the Focus screen from Week 03 reachable from the home screen, for example from an app bar icon or a button at the bottom. The home list must keep its data when you open a detail screen and come back.

## What you will demonstrate

- Navigation with `Navigator.push`, `pop`, and the back arrow on every screen.
- Passing a model object into a screen's constructor.
- Returning a new object from a form screen and adding it to the home state.
- `StatefulWidget` on the home screen so the list survives navigation and updates at once.

## Requirements and acceptance criteria

| # | Requirement | Acceptance criteria |
| --- | --- | --- |
| 1 | A `Subject` model class. | In `lib/models/subject.dart`, with at least `final String name` and `final int taskCount` (or a list of tasks). |
| 2 | Home lists at least three subjects. | Three subject rows show when the app opens, each with a name and a detail line. |
| 3 | Tapping a subject opens its detail screen. | The detail screen shows the subject's name in the app bar and its data in the body. |
| 4 | The detail screen receives the subject object. | It takes a `required Subject subject` field; it does not look the subject up by index. |
| 5 | The Add subject button opens a form. | A `FloatingActionButton` labeled or iconed **Add** opens `AddSubjectScreen`. |
| 6 | The form validates the name. | Empty or whitespace-only names show an error and do not close. A name shorter than 3 characters also shows an error. |
| 7 | The form returns the new subject. | On Save, `Navigator.pop` returns the new `Subject`; the home list shows it at once. |
| 8 | Cancel adds nothing. | Going back from the form without saving leaves the list unchanged. |
| 9 | Back works on every screen. | The app bar arrow and the system back button return to the correct previous screen. |
| 10 | Home keeps its list after navigation. | Open a detail screen, go back, and the added subjects are still listed. |
| 11 | The Focus screen from Week 03 is still reachable. | At least one control on the home screen opens the Focus Tracker. |
| 12 | `flutter analyze` shows no errors. | `flutter analyze` reports no errors. |

## Suggested plan

1. **Keep a copy.** Zip or copy `studytrack` from Milestone 3.
2. **Create the model.** `lib/models/subject.dart` with a `Subject` class. Start with `name` and `taskCount`, or `List<String> tasks` if you feel ready for Week 05 early.
3. **Create the detail screen.** `lib/screens/subject_detail_screen.dart`: takes `Subject subject`; `AppBar(title: Text(subject.name))`; body shows an icon, the name, the task count, and a placeholder line such as "Task list comes in Week 05".
4. **Create the add form.** `lib/screens/add_subject_screen.dart`: a `StatefulWidget` with a `TextEditingController`, a `TextEditingController` for the optional task count (or default 0), an error message field, and a **Save** button. Validate in `_save()`, then `Navigator.pop(context, Subject(...))`.
5. **Convert the home to state.** In `lib/screens/subjects_screen.dart` (your new home), keep `final List<Subject> _subjects = [...]` with three sample subjects in the State class.
6. **Build the list.** `ListView.separated` of `ListTile`s with a book icon, the name, the task count text, and a chevron. `onTap` pushes the detail screen with the subject.
7. **Open the form.** `FloatingActionButton(onPressed: _addSubject, ...)` where `_addSubject` awaits the form result, checks `mounted` and `null`, then calls `setState(() => _subjects.add(result))`.
8. **Keep Focus reachable.** Add an `IconButton(icon: Icon(Icons.timer), ...)` in the app bar with a tooltip, or a button under the list, that pushes `FocusScreen`.
9. **Update `main.dart`.** Set `home: const SubjectsScreen()`.
10. **Test the flow.** Add `Writing`, open it, go back, open `Calculus`, go back, open and cancel the form, trigger both validation errors.
11. **Run `flutter analyze` and take screenshots** of home before adding, the validation error, home after adding, and the detail screen.

### Home state sketch

```kotlin title="lib/screens/subjects_screen.dart (state part)"
final List<Subject> _subjects = const [
  Subject(name: 'Calculus', taskCount: 3),
  Subject(name: 'Programming', taskCount: 5),
  Subject(name: 'Writing', taskCount: 1),
].toList();

Future<void> _addSubject() async {
  final result = await Navigator.push<Subject>(
    context,
    MaterialPageRoute(builder: (context) => const AddSubjectScreen()),
  );
  if (!mounted) return;
  if (result == null) return;
  setState(() {
    _subjects.add(result);
  });
}
```

### Form validation sketch

```kotlin title="lib/screens/add_subject_screen.dart (save method)"
void _save() {
  final name = _nameController.text.trim();
  if (name.isEmpty) {
    setState(() => _error = 'Please enter a subject name.');
    return;
  }
  if (name.length < 3) {
    setState(() => _error = 'Use at least 3 characters.');
    return;
  }
  Navigator.pop(context, Subject(name: name, taskCount: 0));
}
```

## Rubric

| Criterion | Weight | Excellent | Needs work |
| --- | --- | --- | --- |
| Navigation works on every screen | 30% | Home to detail, home to form, home to Focus, and back from each all work. | A screen cannot be reached, or back leads to a wrong screen. |
| Data moves from the form to home | 25% | Valid save returns a `Subject` and the list updates at once; cancel adds nothing. | The list does not update, or the object is rebuilt from an index. |
| Home list keeps its data | 20% | The list keeps added subjects after visiting detail or form screens. | The list resets when you come back. |
| Validation, model, and layout quality | 25% | Both validations work, `Subject` is clean with `final` fields, layout has no overflow, analyzer is clean. | Missing validation, raw strings instead of a model, or overflow. |

## Edge cases to test

- Save `  `, `ab`, and a normal name: each behaves as required.
- Open a detail screen for a subject you just added: it shows the right name.
- Add three subjects in a row, then open the first one: the order is what you expect.
- Press the Android system back button on the form: nothing is added.
- A very long subject name: it wraps or ends with three dots, and rows do not overflow.

## Submission

Submit in this order:

1. `lib/models/subject.dart`, the new screen files, and `lib/main.dart`.
2. Four screenshots: home, the detail screen, the validation error, and home after adding a subject.
3. One short paragraph: how a new subject travels from the form to the home list, and what you tested.

:::note Before you submit

Run `flutter analyze` and test the app on the emulator. Fix every error, then take your screenshots. Check the screenshots against every acceptance criterion in the table above.

:::

## Self-review checklist

- ✓ `Subject` class with `final` fields.
- ✓ Home lists three subjects and opens detail and form screens.
- ✓ Validation rejects empty and short names.
- ✓ Saved subjects appear on home at once; cancel adds nothing.
- ✓ Back works on every screen; the list is kept.
- ✓ Focus screen opens from home.
- ✓ `flutter analyze` shows no errors, and four screenshots are ready.

## Where this goes next

In Week 05 you replace the static task preview with a real task manager: validated task forms, `ListView.builder`, complete and delete actions, and an empty state. Keep a zip copy of Milestone 4 before you start.

Next: [Week 04 Reflection →](/docs/course/week04/ponder)
