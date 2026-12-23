---
title: "Module 04: Navigation and Multiple Screens"
sidebar_label: "Module 04: Navigation and Multiple Screens"
---

*MOB 210 · Full Instructional Module · Week 04*

**Lesson title:** Navigation and Multiple Screens: Moving Between Pages

**Project link:** This module prepares you for [Milestone 4: StudyTrack Multiple Screens](/docs/course/week04/project). Practice with [Activity 1](/docs/course/week04/prepare-1), [Activity 2](/docs/course/week04/prepare-2), [Quiz](/docs/course/week04/check-understanding), and the [Two-Screen Contact App code-along](/docs/course/week04/code-along).

## Learning objectives

By the end of this module you can:

- ✓ Explain what a route is and how the `Navigator` stack works.
- ✓ Open a screen with `Navigator.push` and `MaterialPageRoute`.
- ✓ Go back with `Navigator.pop`, the back arrow, or the Android system back button.
- ✓ Pass data into a screen through its constructor.
- ✓ Return a result with `Navigator.pop(context, value)` and read it with `await Navigator.push(...)`.
- ✓ Handle a `null` result and check `mounted` before `setState` after an `await`.

## Introduction and motivation

A one-screen app can show one thing. StudyTrack needs at least four: a home list of subjects, a subject detail screen, an add-subject form, and a resources screen. The user must move between them and must not lose their place.

This week you learn how Flutter keeps track of screens. You also learn the skill that makes forms useful: sending data to a screen and sending a result back.

## Real-world connection

Think about a **stack of plates** in a kitchen, or a stack of papers on a desk.

- The plate on top is the screen you see now.
- To see the plate below, you lift the top plate off. That is **pop**.
- To look at a new plate, you put it on top. That is **push**.
- The back arrow on a phone is the same as lifting the top plate.
- When you close a form that asks for a new subject, you hand the answer back to the list. That is a **result**.

## Concept discussion

### Concept 1: Routes, the Navigator, and the stack

**Level 1: Beginner explanation.** A **route** is one screen. The **Navigator** is the hand that moves plates on and off. The phone keeps the plates in a stack. The newest screen sits on top and covers the ones below. When you go back, the top plate comes off and you see the one under it again.

**Level 2: Technical explanation.** In Flutter, every full screen is a `Route`. `MaterialPageRoute` is the standard route that adds a Material transition. The `Navigator` widget manages a stack of routes. `Navigator.push(context, route)` adds a route on top. `Navigator.pop(context)` removes the top route. The `BuildContext` finds the nearest `Navigator` above the widget, usually from `MaterialApp`.

**Level 3: Practical implementation.**

```kotlin title="Open a screen"
Navigator.push(
  context,
  MaterialPageRoute(builder: (context) => const DetailsScreen()),
);
```

| Action | Code | Result |
| --- | --- | --- |
| Open a new screen | `Navigator.push(context, MaterialPageRoute(builder: (context) => const DetailsScreen()))` | The new screen is on top of the stack. |
| Go back | `Navigator.pop(context)` | The top screen closes and the previous screen appears. |
| Go back with a value | `Navigator.pop(context, value)` | The previous screen receives `value` from the route below. |
| Back arrow | Automatic in the `AppBar` when a route was pushed | Calls `pop` for you. |
| Android system back | Automatic when a route was pushed | Calls `pop` for you. |

### Concept 2: Passing data into a screen

**Level 1: Beginner explanation.** A detail screen needs to know which subject to show. You tell it when you open it, the same way you give a delivery address when you order food. The address is a constructor argument.

**Level 2: Technical explanation.** Constructor data is passed through the screen's constructor with `final` fields marked `required`. The screen reads the field in `build()`. This keeps the screen reusable: the same `SubjectDetailScreen` shows any subject you pass to it.

**Level 3: Practical implementation.**

```kotlin title="Send data in"
class SubjectDetailScreen extends StatelessWidget {
  const SubjectDetailScreen({super.key, required this.subject});

  final Subject subject;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text(subject.name)),
      body: Text('Teacher: ${subject.teacher}'),
    );
  }
}
```

Open it with `MaterialPageRoute(builder: (context) => SubjectDetailScreen(subject: subject))`.

### Concept 3: Returning a result

**Level 1: Beginner explanation.** When you add a subject, the form closes and the list must show the new subject. The form sends the answer back, and the list waits for it. The word `await` means "wait here until the answer comes."

**Level 2: Technical explanation.** `Navigator.push<T>(...)` returns a `Future<T?>`. The result arrives when the pushed route is popped with a value. `Navigator.pop(context, value)` completes that future. A `Future<T?>` is needed because the user can leave with the system back button, and then there is no value, so the result is `null`. Use `await` inside an `async` function, then check for `null` and for `mounted` before calling `setState`.

**Level 3: Practical implementation.**

```kotlin title="Send a result back"
// In the form screen:
Navigator.pop(context, Subject(name, teacher));

// In the list screen:
Future<void> _addSubject() async {
  final newSubject = await Navigator.push<Subject>(
    context,
    MaterialPageRoute(builder: (context) => const AddSubjectScreen()),
  );
  if (newSubject == null) return;
  if (!mounted) return;
  setState(() {
    _subjects.add(newSubject);
  });
}
```

Look at the type: `Navigator.push<Subject>` makes the future a `Future<Subject?>`. That is why the result can be `null`, and why you check it first.

## Technical definitions

| Term | Definition |
| --- | --- |
| Route | One screen in the app. `MaterialPageRoute` is the standard Material route. |
| Navigator | The widget that keeps the stack of routes and moves between them. |
| Route stack | The list of routes, with the visible route on top. |
| `Navigator.push` | Adds a new route on top of the stack and returns a future for its result. |
| `Navigator.pop` | Removes the top route and optionally returns a value to the route below. |
| Constructor data | Values passed into a screen through `required` constructor fields. |
| Returned result | The value sent by `pop` and received by `await push`. |
| `Future<T?>` | A value of type `T` or `null` that arrives later. |
| `async` / `await` | Keywords to write code that waits for a `Future`. |
| `mounted` | A guard that is `true` while the state object is still in the tree. |

## Visual illustration

The route stack when you open a subject detail screen:

```plaintext
      ┌───────────────────────────┐
      │  SubjectDetailScreen      │  ← top: visible now
      ├───────────────────────────┤
      │  SubjectsScreen           │  ← still alive below, keeps its list
      └───────────────────────────┘
              Navigator stack
```

Adding a subject and getting the result back:

```plaintext
SubjectsScreen                    AddSubjectScreen
     │                                   │
     │  push<Subject>(...)               │
     ├──────────────────────────────────►│  user types "Physics"
     │                                   │  user taps Save
     │                                   │  pop(context, Subject(...))
     │◄──────────────────────────────────┤
     │  result arrives                   │
     │  if result != null → setState(add)│
     │  list shows "Physics"             │
```

Three ways to go back:

| Way | What happens | When it works |
| --- | --- | --- |
| Back arrow in the `AppBar` | Calls `Navigator.pop(context)` with no value | When the screen was opened with `push` |
| Android system back button | Calls `Navigator.pop(context)` with no value | When the screen was opened with `push` |
| Your own button | You call `Navigator.pop(context, value)` | Any time you need to send a result |

## Step-by-step example

1. Create a practice app: `flutter create nav_demo`, then run `cd nav_demo`.
2. Replace `lib/main.dart` with the Subjects app below.
3. Run the app. The home screen lists three subjects.
4. Tap **Mobile Development**. A detail screen opens with the teacher name.
5. Tap the back arrow. You return to the list. The list is still the same.
6. Tap **Add subject**. Type `Physics`, then `Prof. Lim`, and tap **Save subject**.
7. You return to the list and `Physics` appears at the bottom.
8. Tap **Add subject** again, type `ab`, and tap **Save subject**. The form shows an error and stays open.
9. Tap the back arrow on the form without saving. Nothing is added to the list.

```plaintext title="Terminal commands"
flutter create nav_demo
cd nav_demo
flutter run
```

## Programming demonstration

```kotlin title="lib/main.dart"
import 'package:flutter/material.dart';

void main() {
  runApp(const StudyTrackApp());
}

class StudyTrackApp extends StatelessWidget {
  const StudyTrackApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'StudyTrack',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(seedColor: Colors.indigo),
        useMaterial3: true,
      ),
      home: const SubjectsScreen(),
    );
  }
}

class Subject {
  const Subject(this.name, this.teacher);

  final String name;
  final String teacher;
}

class SubjectsScreen extends StatefulWidget {
  const SubjectsScreen({super.key});

  @override
  State<SubjectsScreen> createState() => _SubjectsScreenState();
}

class _SubjectsScreenState extends State<SubjectsScreen> {
  final List<Subject> _subjects = [
    const Subject('Mobile Development', 'Prof. Cruz'),
    const Subject('Data Structures', 'Prof. Santos'),
    const Subject('Web Systems', 'Prof. Reyes'),
  ];

  Future<void> _openDetail(Subject subject) async {
    await Navigator.push(
      context,
      MaterialPageRoute(
        builder: (context) => SubjectDetailScreen(subject: subject),
      ),
    );
  }

  Future<void> _addSubject() async {
    final newSubject = await Navigator.push<Subject>(
      context,
      MaterialPageRoute(builder: (context) => const AddSubjectScreen()),
    );
    if (newSubject == null) return;
    if (!mounted) return;
    setState(() {
      _subjects.add(newSubject);
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Subjects')),
      floatingActionButton: FloatingActionButton.extended(
        onPressed: _addSubject,
        icon: const Icon(Icons.add),
        label: const Text('Add subject'),
      ),
      body: ListView.separated(
        itemCount: _subjects.length,
        separatorBuilder: (context, index) => const Divider(height: 1),
        itemBuilder: (context, index) {
          final subject = _subjects[index];
          return ListTile(
            leading: const Icon(Icons.menu_book),
            title: Text(subject.name),
            subtitle: Text(subject.teacher),
            trailing: const Icon(Icons.chevron_right),
            onTap: () => _openDetail(subject),
          );
        },
      ),
    );
  }
}

class SubjectDetailScreen extends StatelessWidget {
  const SubjectDetailScreen({super.key, required this.subject});

  final Subject subject;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text(subject.name)),
      body: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              subject.name,
              style: const TextStyle(fontSize: 24, fontWeight: FontWeight.bold),
            ),
            const SizedBox(height: 8),
            Text('Teacher: ${subject.teacher}'),
            const SizedBox(height: 16),
            FilledButton(
              onPressed: () => Navigator.pop(context),
              child: const Text('Back to subjects'),
            ),
          ],
        ),
      ),
    );
  }
}

class AddSubjectScreen extends StatefulWidget {
  const AddSubjectScreen({super.key});

  @override
  State<AddSubjectScreen> createState() => _AddSubjectScreenState();
}

class _AddSubjectScreenState extends State<AddSubjectScreen> {
  final TextEditingController _nameController = TextEditingController();
  final TextEditingController _teacherController = TextEditingController();
  String? _error;

  void _save() {
    final name = _nameController.text.trim();
    if (name.length < 3) {
      setState(() {
        _error = 'Enter a subject name with at least 3 characters.';
      });
      return;
    }
    Navigator.pop(context, Subject(name, _teacherController.text.trim()));
  }

  @override
  void dispose() {
    _nameController.dispose();
    _teacherController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Add subject')),
      body: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            TextField(
              controller: _nameController,
              decoration: InputDecoration(
                labelText: 'Subject name',
                errorText: _error,
                border: const OutlineInputBorder(),
              ),
            ),
            const SizedBox(height: 12),
            TextField(
              controller: _teacherController,
              decoration: const InputDecoration(
                labelText: 'Teacher (optional)',
                border: OutlineInputBorder(),
              ),
            ),
            const SizedBox(height: 16),
            FilledButton(
              onPressed: _save,
              child: const Text('Save subject'),
            ),
          ],
        ),
      ),
    );
  }
}
```

## Code explanation

| Line or part | What it does |
| --- | --- |
| `class Subject` | A small model with two `final` fields. It carries data between screens. |
| `final List<Subject> _subjects = [...]` | State that lives in the list screen. It survives while the screen stays in the stack. |
| `Navigator.push(context, MaterialPageRoute(...))` | Adds the detail screen on top of the current screen. |
| `builder: (context) => SubjectDetailScreen(subject: subject)` | Creates the detail screen and passes the tapped subject into it. |
| `Navigator.push<Subject>(...)` | The same push, but now the future carries a `Subject`. |
| `await Navigator.push<Subject>(...)` | Waits for the form screen to close and returns the value it sent. |
| `if (newSubject == null) return;` | The user left with the back arrow, so there is no result. Stop here. |
| `if (!mounted) return;` | The list screen may be gone while the form was open. Do not call `setState` on a gone widget. |
| `setState(() { _subjects.add(newSubject); });` | Adds the new subject and rebuilds the list. |
| `Navigator.pop(context, Subject(...))` | Closes the form and sends the new subject back to the list screen. |
| `onPressed: () => Navigator.pop(context)` | A plain close on the detail screen. It returns `null`. |
| `FloatingActionButton.extended(...)` | A button with an icon and a label, placed above the content. |
| `ListView.separated(...)` | Builds one row per subject with a divider between rows. |

**Why the list keeps its data.** The list screen does not close when the detail screen opens. It stays in the route stack under the top screen. Its state object stays alive, so `_subjects` is still there when the detail screen pops.

## Sample program output

- Top bar: **Subjects**.
- Three rows, each with a book icon, a subject name, and a teacher name:
  - **Mobile Development** — Prof. Cruz
  - **Data Structures** — Prof. Santos
  - **Web Systems** — Prof. Reyes
- A rounded **Add subject** button at the bottom right.
- Tapping a row opens a detail screen with the subject name as the title, a large bold name, a teacher line, and a **Back to subjects** button.
- Saving a new subject from the form returns to the list, and the new subject appears at the bottom.

## Guided learning activity

| Step | Task | Check you can do it |
| --- | --- | --- |
| 1 | Run the demo. Tap a subject and open the detail screen. | Point to the place in the code that pushes the route. |
| 2 | Add a **Print** action inside `_openDetail` after the `await`. | Go to a detail screen, come back, and read the debug console. |
| 3 | In the form, change `Navigator.pop(context, Subject(...))` to `Navigator.pop(context)` only. | Save a subject. Back on the list, nothing is added. Explain why the `null` check matters. |
| 4 | Change the form's validation to allow names of 1 character or more. | Add a one-letter subject and see it on the list. |
| 5 | Add a second `Navigator.pop(context)` button on the detail screen and remove the first. | Both buttons do the same job. |
| 6 | In `SubjectDetailScreen`, move `Navigator.pop(context)` into a separate method `void _goBack()`. | Change the button to `onPressed: _goBack`. |
| 7 | Add a **Clear subjects** button that removes the last subject. | Put the change inside `setState`. |

## Independent learning activity

Build a **two-screen notes app** on your own.

1. Create `flutter create notes_demo` and run it.
2. Screen 1, `NotesScreen`, shows a list of note titles. Start with two sample notes.
3. Screen 2, `NoteDetailScreen`, shows one note's title and body. It receives the note through its constructor.
4. Screen 3, `AddNoteScreen`, has two fields: title and body. On save, it returns a new note with `Navigator.pop`.
5. The list screen adds the new note and shows a `SnackBar` that says `'Note saved'`.
6. **Edge cases to handle:**
   - the user presses the back arrow on the add screen without saving,
   - the title is empty,
   - the note body is longer than 200 characters.
7. **Predict-the-output challenge:** what does `await Navigator.push<Note>(...)` return when the user taps the back arrow? Write the answer before you test it.
8. **Challenge:** add an optional `title` argument to `NoteDetailScreen` that changes the app bar text, with a default value.

**Success check:**

- ✓ The list screen keeps its notes after you open a detail screen and go back.
- ✓ The add screen returns a note only when the user taps Save.
- ✓ You check for `null` and for `mounted` before `setState`.
- ✓ Every controller you create is disposed.

## Real-world application

**The problem.** A student opens the app to check a subject, then adds a new subject from a form. After saving, the list must show the new subject at once.

**How Flutter solves it.** The list screen waits on `Navigator.push<Subject>`. The form closes with `pop(context, subject)`. The list receives the result, calls `setState`, and rebuilds.

**Real apps that use the same pattern.** Settings pages, checkout flows, photo pickers, and any screen that asks for one piece of information before it returns all use this pattern. The stack also gives users the back button for free, so they never feel trapped.

## Common errors and troubleshooting

| Symptom | Cause | Fix |
| --- | --- | --- |
| `Navigator operation requested with a context that does not include a Navigator` | The `context` comes from above the `MaterialApp`. | Use the `context` inside `build()` of a screen that is under `MaterialApp`. |
| The detail screen shows `null` values | The wrong object was passed, or the field is not `required`. | Pass the tapped item and mark the field `required`. |
| `type 'Null' is not a subtype of type 'Subject'` | The future result can be `null`, but the code treats it as non-null. | Use `push<Subject>` and check `if (result == null) return;`. |
| Nothing is added after saving the form | The form called `pop(context)` without a value. | Call `Navigator.pop(context, newSubject)`. |
| `setState() called after dispose()` | The user closed the list screen while the form was open. | Add `if (!mounted) return;` before `setState`. |
| The form does not close | `pop` was not called on success, or validation always fails. | Check the validation branch and make sure `pop` runs after it. |
| Two app bars appear | A screen returns a `Scaffold` inside another screen's `Scaffold`. | Each screen has its own `Scaffold`. Push the screen, do not nest it in the body. |
| The back arrow is missing on the detail screen | The screen was used as `home` instead of being pushed. | Use `home` only for the first screen. Open other screens with `push`. |

## Assessment and evaluation

### Part A: Multiple choice

1. Which method adds a new screen on top of the current screen?
   - A. `Navigator.pop`
   - B. `Navigator.push`
   - C. `Route.open`
   - D. `MaterialApp.home`

2. Which route type gives a standard Material transition?
   - A. `MaterialPageRoute`
   - B. `ScaffoldRoute`
   - C. `PageRouteBuilder`
   - D. `NavigatorRoute`

3. What does `await Navigator.push<Subject>(...)` return when the user taps the back arrow?
   - A. An empty `Subject`
   - B. `null`
   - C. `0`
   - D. An error

4. How does a screen receive data from the screen that opens it?
   - A. Through a global variable
   - B. Through its constructor fields
   - C. Through `setState`
   - D. Through `dispose`

### Part B: Identification

5. The widget that keeps the stack of screens.
6. The method that closes the top screen.
7. The keyword that waits for a `Future` to finish.
8. The guard that checks whether a state object is still in the tree.

### Part C: True or False

9. The route below the top screen keeps its state while a new screen is on top. `True` or `False`
10. `Navigator.pop(context, value)` sends `value` back to the screen below. `True` or `False`
11. `MaterialPageRoute` must be given a `builder` function. `True` or `False`
12. The Android system back button only works if your code adds a listener. `True` or `False`

### Part D: Predict the output

13. The list screen calls `await Navigator.push<String>(...)`. The form calls `Navigator.pop(context, 'Math')`. What is the value of the result? Now the user taps the back arrow instead. What is the value?
14. A list screen has three subjects. The user opens the detail screen and then goes back. How many subjects does the list show?

### Part E: Debugging exercises

15. Find and fix the bug:

```kotlin
Future<void> _addSubject() async {
  final newSubject = await Navigator.push<Subject>(
    context,
    MaterialPageRoute(builder: (context) => const AddSubjectScreen()),
  );
  setState(() {
    _subjects.add(newSubject);
  });
}
```

16. Find the error and explain it:

```kotlin
class DetailsScreen extends StatelessWidget {
  const DetailsScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Center(
        child: ElevatedButton(
          onPressed: () => Navigator.push(
            context,
            MaterialPageRoute(builder: (context) => const HomeScreen()),
          ),
          child: const Text('Open home'),
        ),
      ),
    );
  }
}
```

The app starts at `HomeScreen` as `home`.

### Part F: Practical activity

17. Build a screen `BooksScreen` with a list of three book titles. Tapping a title opens `BookDetailScreen` with the title in the app bar and the author in the body. Add a second button **Add book** that opens `AddBookScreen`, returns the new title with `pop`, and adds it to the list with `setState`.

### Answer key

| Item | Answer | Why |
| --- | --- | --- |
| 1 | B | `push` adds a route on top. |
| 2 | A | `MaterialPageRoute` uses the Material page transition. |
| 3 | B | Back with no value completes the future with `null`. |
| 4 | B | Constructor fields keep the screen reusable. |
| 5 | `Navigator` | It manages the route stack. |
| 6 | `Navigator.pop` | It removes the top route. |
| 7 | `await` | It waits for a `Future` inside an `async` function. |
| 8 | `mounted` | It is `true` while the state object is in the tree. |
| 9 | True | The route below stays alive in the stack. |
| 10 | True | The value completes the future from `push`. |
| 11 | True | The `builder` returns the screen widget. |
| 12 | False | The framework handles the system back button for pushed routes. |
| 13 | `'Math'`, then `null` | Pop with a value returns that value. Back with no value returns `null`. |
| 14 | Three | The list state stayed alive under the detail screen. |
| 15 | Check for `null` and `mounted` before `setState`: `if (newSubject == null) return; if (!mounted) return;` | Without the checks, the app throws when the result is `null` or the list is gone. |
| 16 | This creates a loop: `DetailsScreen` pushes a new `HomeScreen`. | Use `Navigator.pop(context)` to go back, or push `DetailsScreen` from home. Pushing home adds another home on the stack. |
| 17 | Sample answer below. | It must pass the book into the detail screen and return a new title from the add screen. |

Sample answer for item 17 (key parts):

```kotlin
class BooksScreen extends StatefulWidget {
  const BooksScreen({super.key});

  @override
  State<BooksScreen> createState() => _BooksScreenState();
}

class _BooksScreenState extends State<BooksScreen> {
  final List<String> _books = ['Flutter in Action', 'Clean Code', 'The Pragmatic Programmer'];

  Future<void> _addBook() async {
    final newTitle = await Navigator.push<String>(
      context,
      MaterialPageRoute(builder: (context) => const AddBookScreen()),
    );
    if (newTitle == null) return;
    if (!mounted) return;
    setState(() {
      _books.add(newTitle);
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Books')),
      floatingActionButton: FloatingActionButton(
        onPressed: _addBook,
        child: const Icon(Icons.add),
      ),
      body: ListView.builder(
        itemCount: _books.length,
        itemBuilder: (context, index) {
          final title = _books[index];
          return ListTile(
            title: Text(title),
            onTap: () {
              Navigator.push(
                context,
                MaterialPageRoute(
                  builder: (context) => BookDetailScreen(title: title),
                ),
              );
            },
          );
        },
      ),
    );
  }
}
```

**Scoring guide:** Part A 4 points, Part B 4 points, Part C 4 points, Part D 2 points, Part E 4 points, Part F 6 points. Total: 24 points. For Part F, check that data goes in through the constructor and comes back through `pop`.

## Lesson summary

- A route is one screen. The `Navigator` keeps the routes in a stack.
- `Navigator.push` adds a route on top. `Navigator.pop` removes the top route.
- Pass data into a screen through `required` constructor fields.
- `Navigator.pop(context, value)` sends a result back. `await Navigator.push<T>(...)` waits for it.
- The result can be `null` when the user leaves with the back button. Always check it.
- The screen below keeps its state while a new screen is on top.
- Check `if (!mounted) return;` before `setState` after an `await`.

## Reflection questions

1. Explain the route stack with the plate analogy. What does `pop` do to the stack?
2. Why does `Navigator.push<Subject>` return a `Future<Subject?>` and not a `Subject`?
3. You added a subject and the list updated. Which line sent the data, and which line added it to the list?
4. What bug happens if you skip the `null` check? Describe the error message you saw or would expect.
5. How does the back arrow help users feel safe when they explore your app?

Next module: [Module 05: Lists, Forms, and Validation →](/docs/lessons/week05)
