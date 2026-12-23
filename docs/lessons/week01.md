---
title: "Module 01: Flutter Foundations"
sidebar_label: "Module 01: Flutter Foundations"
---

*MOB 210 · Full Instructional Module · Week 01*

**Lesson title:** Flutter Foundations: How a Flutter App Is Built

**Project link:** This module prepares you for [Milestone 1: StudyTrack App Shell](/docs/course/week01/project). The module is the full lesson. The weekly pages ([Activity 1](/docs/course/week01/prepare-1), [Activity 2](/docs/course/week01/prepare-2), [Quiz](/docs/course/week01/check-understanding), [Code-along](/docs/course/week01/code-along)) are your practice path.

## Learning objectives

By the end of this module you can:

- ✓ Explain how Dart, Flutter, and Android work together to run one app.
- ✓ Describe a widget as a Dart object that describes part of a screen.
- ✓ Read a widget tree and name the role of each widget.
- ✓ Change a widget, then use hot reload or hot restart correctly.
- ✓ Write and run a small Flutter screen that uses `MaterialApp`, `Scaffold`, `AppBar`, `Center`, `Column`, `Icon`, and `Text`.

## Introduction and motivation

Imagine that you want to build a study planner. You know what it should show: your subjects, your tasks, and your focus time. You open your laptop and see a code editor. Where do you start?

A Flutter app starts with one question: **what should the user see, and what should happen when they touch it?** This week answers the first part of that question. You learn how code becomes a screen, one small piece at a time. Every piece has a name. In Flutter that piece is called a **widget**.

You will also meet the tools you use for the next seven weeks. By the end of this module you will have a real app on the emulator and the confidence to change it.

## Real-world connection

Think about building with LEGO bricks.

- A single brick is simple. It does one job.
- You do not paint a picture of a house. You **snap bricks together**.
- Small bricks go inside bigger bricks. The whole model is a tree of pieces.
- To change the roof color, you swap only the roof bricks. You do not rebuild the house.

Flutter works the same way. A `Text` widget is a brick. A `Column` holds bricks in a stack. A `Scaffold` is the base plate. A `MaterialApp` is the whole LEGO set: the box, the instructions, and the colors.

## Concept discussion

### Concept 1: Dart, Flutter, and Android

**Level 1: Beginner explanation.** Think of a stage play. Dart is the script. Flutter is the stage, lights, and actors. Android is the theater building. The script tells everyone what to do. The stage makes it visible. The theater gives it a place to perform.

**Level 2: Technical explanation.** **Dart** is a programming language with its own compiler. **Flutter** is an open-source UI toolkit written in Dart. It draws every pixel of the interface with its own rendering engine, so the same code looks the same on Android, iOS, web, and desktop. **Android** is the mobile operating system. It runs the compiled app, gives it a window, touch input, and storage.

**Level 3: Practical implementation.** You write `.dart` files inside the `lib/` folder of your project. When you run `flutter run`, the Flutter tool compiles Dart, packages it with the Flutter engine into an Android package, installs that package on the emulator or phone, and starts it.

| Piece | What it is | Your job |
| --- | --- | --- |
| Dart | The programming language | Write logic and screens in `.dart` files |
| Flutter | The UI toolkit and widgets | Compose widgets such as `Column` and `Text` |
| Android | The phone's operating system | Runs the app and provides screen, touch, and storage |

### Concept 2: Widgets and the widget tree

**Level 1: Beginner explanation.** A widget is a description of a piece of the screen. A `Text` widget does not hold letters on the screen. It is a note that says, "please show these letters." Flutter reads the notes and draws the screen. When you put widgets inside other widgets, you get a **widget tree**, like a family tree for the screen.

**Level 2: Technical explanation.** A **widget** is an immutable Dart object that describes part of the user interface. Widgets are configured in a tree. A **parent** widget receives **children** in its constructor, for example `child:` for one widget or `children:` for a list. Flutter compares the new tree with the old tree and updates only what changed.

**Level 3: Practical implementation.** In the code below, `MaterialApp` is the root. Its `home` is `WelcomeScreen`. `WelcomeScreen` returns a `Scaffold`. The body of the `Scaffold` is a `Center`, and the `Center` holds a `Column` with an icon and two texts.

### Concept 3: Hot reload and hot restart

**Level 1: Beginner explanation.** Hot reload is like editing a slide while the projector is on. You change a title, save, and the title changes in one second. Hot restart is like closing the slideshow and starting again from slide one. Everything resets.

**Level 2: Technical explanation.** **Hot reload** injects changed code into the running Dart virtual machine and rebuilds the widget tree. It keeps the current state of stateful widgets. **Hot restart** restarts the Dart isolate from `main()`, rebuilds everything, and resets all state.

**Level 3: Practical implementation.** In the terminal where `flutter run` is active, press `r` for hot reload and `R` (capital R) for hot restart. Hot reload fails when you change a `main()`, a class hierarchy, or global variables. Then use `R`.

## Technical definitions

| Term | Definition |
| --- | --- |
| Dart | The programming language used to write Flutter apps. |
| Flutter | A UI toolkit that draws widgets from Dart code. |
| Widget | An immutable object that describes one part of the screen. |
| Widget tree | The nested structure of widgets that makes up the interface. |
| `main()` | The first function that runs when the app starts. |
| `runApp()` | The function that attaches a widget as the root of the app. |
| `StatelessWidget` | A widget with no changing data of its own. |
| `build()` | The method that returns the widgets for this widget. |
| `MaterialApp` | The root widget that adds Material design, theme, and the `home` screen. |
| `Scaffold` | The structure of one screen: app bar, body, and buttons. |
| Hot reload | Rebuilds changed widgets in the running app and keeps state. |
| Hot restart | Restarts the app from `main()` and clears all state. |

## Visual illustration

The tree of the app you build in this module:

```plaintext
StudyTrackApp (StatelessWidget)
  └─ MaterialApp                     app-wide settings: title, theme, home
       └─ WelcomeScreen (StatelessWidget)
            └─ Scaffold              one screen: app bar + body
                 ├─ AppBar           top bar
                 │    └─ Text        "StudyTrack"
                 └─ Center           body, content in the middle
                      └─ Column      stacks children top to bottom
                           ├─ Icon          school icon
                           ├─ SizedBox      space of 16 pixels
                           ├─ Text          "Hello, StudyTrack!"
                           ├─ SizedBox      space of 8 pixels
                           └─ Text          "My first Flutter app"
```

How your code becomes a running app:

```plaintext
You write lib/main.dart
        │
        ▼
flutter run ──► compile Dart ──► package with Flutter engine ──► APK
                                                               │
                                                               ▼
                                   install on emulator ──► Android starts the app
                                                               │
                                                               ▼
                                                        main() runs
                                                               │
                                                               ▼
                                                 runApp(StudyTrackApp())
```

## Step-by-step example

1. Open a terminal in the folder where you keep your school projects. Do not put the project inside another project folder.
2. Run `flutter create hello_android` to create a practice app. Later you use `studytrack` for the project.
3. Run `cd hello_android` to enter the folder.
4. Start the Android emulator from the Device Manager in Android Studio. Wait for the home screen.
5. Run `flutter devices` to confirm that Flutter sees the emulator.
6. Run `flutter run` in the project folder. Wait for the first build. The first build can take a few minutes.
7. Tap the `+` button. The starter counter goes up. This is the sample app that Flutter generated.
8. Open `lib/main.dart`. Read it from top to bottom and find `main`, `runApp`, `MaterialApp`, and `Scaffold`.
9. Replace the whole file with the code in the next section.
10. Save the file. Press `R` in the terminal for a hot restart. The emulator now shows the StudyTrack welcome screen.
11. Change the text `'Hello, StudyTrack!'` to your own name. Save and press `r`. The screen changes in about one second.

```plaintext title="Terminal commands"
flutter create hello_android
cd hello_android
flutter devices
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
      home: const WelcomeScreen(),
    );
  }
}

class WelcomeScreen extends StatelessWidget {
  const WelcomeScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('StudyTrack'),
      ),
      body: const Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Icon(Icons.school, size: 72, color: Colors.indigo),
            SizedBox(height: 16),
            Text(
              'Hello, StudyTrack!',
              style: TextStyle(fontSize: 26, fontWeight: FontWeight.bold),
            ),
            SizedBox(height: 8),
            Text('My first Flutter app'),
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
| `import 'package:flutter/material.dart';` | Loads the Material widgets. Every screen file needs this line. |
| `void main() { runApp(...); }` | The entry point. Dart runs `main` first. `void` means it returns nothing. |
| `const StudyTrackApp()` | `const` marks a value that never changes, so Flutter can build it faster. |
| `extends StatelessWidget` | Says this class is a widget with no changing data. |
| `const StudyTrackApp({super.key});` | The constructor. `super.key` passes the widget's identity up to Flutter. |
| `@override` | Tells Dart that this method replaces the one from the parent class. |
| `Widget build(BuildContext context)` | Returns the widget tree. `context` gives the widget its place in the tree. |
| `MaterialApp(...)` | Adds Material design, a theme, and the first screen through `home`. |
| `debugShowCheckedModeBanner: false` | Hides the red DEBUG banner in the corner. |
| `ColorScheme.fromSeed(seedColor: Colors.indigo)` | Builds a matching color palette from one seed color. |
| `home: const WelcomeScreen()` | The screen that opens first. |
| `Scaffold(...)` | The frame of one screen: `appBar` at the top and `body` below it. |
| `AppBar(title: const Text('StudyTrack'))` | The top bar with its title. |
| `Center(child: ...)` | Places its one child in the middle of the free space. |
| `Column(mainAxisAlignment: MainAxisAlignment.center, children: [...])` | Stacks children from top to bottom, centered vertically. |
| `Icon(Icons.school, size: 72, color: Colors.indigo)` | Draws a built-in icon at 72 logical pixels wide. |
| `SizedBox(height: 16)` | An empty box that adds 16 pixels of vertical space. |
| `Text('...', style: TextStyle(...))` | Draws text. `fontSize` is the size, `fontWeight` is the thickness. |

**How the program runs, step by step:**

1. Android starts the app and Dart calls `main()`.
2. `runApp(const StudyTrackApp())` makes `StudyTrackApp` the root widget.
3. Flutter calls `build()` on `StudyTrackApp`. It returns a `MaterialApp`.
4. `MaterialApp` reads `home` and builds `WelcomeScreen`.
5. `WelcomeScreen.build()` returns a `Scaffold`. Flutter builds the `AppBar` and the body.
6. `Center` places the `Column` in the middle of the body.
7. The `Column` asks each child for its size, then stacks them top to bottom with the `SizedBox` gaps.
8. Flutter paints the result on the screen.

## Sample program output

- Top bar: the title **StudyTrack** on the theme color.
- Center of the screen, top to bottom:
  - A school icon in indigo.
  - **Hello, StudyTrack!** in large bold text.
  - **My first Flutter app** in normal text.
- After you press `r`, the terminal prints a line such as `Reloaded 1 of 843 libraries in 320ms.` and the emulator shows your change.

## Guided learning activity

Do this with your teacher or with a classmate. Check each step before you move on.

| Step | Task | Check you can do it |
| --- | --- | --- |
| 1 | Run `flutter doctor` and read the output together. | Explain which check is green and which one needs work. |
| 2 | Run the demo code and open the app. | Point to the `AppBar` on the screen and find it in the code. |
| 3 | Find the `Column` and change its `Icons.school` to `Icons.menu_book`. | Press `r` and see the new icon. |
| 4 | Add one more `Text('My goal: learn Flutter')` at the end of the `children` list. | Add a comma after the previous `Text` and see the new line. |
| 5 | Change `Colors.indigo` in `seedColor` to `Colors.teal`. | Press `R`. Explain why the app bar color changed too. |
| 6 | Draw the widget tree on paper. | The tree has `MaterialApp` at the top and `Text` at the bottom. |

:::tip Ask yourself

If you change `home: const WelcomeScreen()` to a different class, which part of the screen changes? Which part stays the same?

:::

## Independent learning activity

Complete this alone. Submit a screenshot and a short note that explains one change you made.

1. Create a new project named `practice_w01` with `flutter create practice_w01`.
2. Build a welcome screen for a club you like. It must have:
   - an `AppBar` with the club name,
   - a `Center` with a `Column`,
   - an `Icon` of your choice,
   - a large bold title,
   - one normal text line that states the club's goal,
   - at least two `SizedBox` widgets for spacing.
3. Use a seed color that is not indigo.
4. Run the app on the emulator. Press `r` at least three times while you tune the spacing.
5. Break one thing on purpose: delete a semicolon. Read the error message. Write down the file name and line number it names. Fix it.
6. Challenge: add a second `Text` that shows today's date as plain text, such as `'Today is Monday'`.

**Success check:**

- ✓ The app runs with no red error screen.
- ✓ All spacing comes from `SizedBox` widgets, not from many blank lines.
- ✓ You can name every widget in your tree from memory.

## Real-world application

**The problem.** A student wants a quick app that shows their name, program, and study goal on one clean screen, so classmates can see who they are during a group activity.

**How Flutter solves it.** One `Scaffold` gives the screen structure. A `Column` inside a `Center` stacks the icon, name, program, and goal. The theme sets the color for the whole app from one seed color. Change the seed color, and the app bar, icons, and buttons update together.

**Real apps that use the same structure.** A profile screen in a social app, a login screen with a logo and a title, a splash screen, and an error screen all use the same layout: one screen frame, one centered column, an icon, and text.

## Common errors and troubleshooting

| Symptom | Cause | Fix |
| --- | --- | --- |
| `No devices found` | The emulator is not running, or the phone is locked. | Start the emulator in Android Studio, or accept the USB debugging prompt on the phone. |
| Red screen: `No Material widget found` | A Material widget is used without a `MaterialApp` above it. | Keep `MaterialApp` as the root widget in `main.dart`. |
| `Error: 'WelcomeScreen' isn't defined` | The class name is spelled differently from the call, or the class is missing. | Check the class name and the `const WelcomeScreen()` call. Both must match exactly, including capital letters. |
| `Target of URI doesn't exist: 'package:flutter/material.dart'` | Flutter is not installed, or the editor opened the wrong folder. | Run `flutter doctor`. Open the project folder that contains `pubspec.yaml`. |
| Nothing changes after you press `r` | You did not save the file, or the change needs a full restart. | Save `lib/main.dart`. Press `r`. If it still fails, press `R`. |
| `Hot reload was rejected` | You changed `main()` or a class definition. | Press `R` for hot restart. |
| A red error screen names a line | Dart cannot compile that line. | Read the line number, fix the code on that line, and press `R`. |
| `RenderFlex overflowed` yellow and black stripes | The column is taller than the screen. | Remove a child, make the icon smaller, or reduce the `SizedBox` heights. |

**Beginner mistake 1:** Forgetting a comma after a child in `children`. Dart reads the next widget as part of the previous one. The error names the line near the missing comma.

**Beginner mistake 2:** Writing `Text('Hi')` without `const` inside a `const Center(...)`. Either add `const` or remove `const` from the parent.

**Beginner mistake 3:** Using `Colors.indigo` with a capital letter, such as `Colors.Indigo`. The compiler reports that the getter does not exist. Match the exact name.

## Assessment and evaluation

Answer all parts. Write your answers before you look at the key.

### Part A: Multiple choice

1. Which file is the entry point of a new Flutter app?
   - A. `pubspec.yaml`
   - B. `lib/main.dart`
   - C. `android/app/build.gradle`
   - D. `test/widget_test.dart`

2. Which widget adds Material design and the first screen to an app?
   - A. `Scaffold`
   - B. `Center`
   - C. `MaterialApp`
   - D. `Column`

3. What does `runApp()` do?
   - A. Installs the app on a phone.
   - B. Makes one widget the root of the app.
   - C. Opens the emulator.
   - D. Downloads packages.

4. Which key starts a hot restart in the `flutter run` terminal?
   - A. `r`
   - B. `R`
   - C. `q`
   - D. `H`

### Part B: Identification

5. The class a widget extends when it has no changing data.
6. The widget that stacks children from top to bottom.
7. The widget that adds empty space between children.
8. The method that returns the widgets for a `StatelessWidget`.

### Part C: True or False

9. Hot reload keeps the state of the running app. `True` or `False`
10. `MaterialApp` must be inside `Scaffold`. `True` or `False`
11. A `Column` can hold more than one child. `True` or `False`
12. `const` marks a value that cannot change after it is created. `True` or `False`

### Part D: Predict the output

13. A screen contains a `Column` with `Text('A')`, `Text('B')`, and `Text('C')`, in that order. Where does `'B'` appear?
14. A screen shows `Text('Hi')`. You change it to `Text('Hello')` and press `r`. How many seconds does the update usually take, and does the app restart from `main()`?

### Part E: Debugging exercises

15. Find and fix the error:

```kotlin
body: Center(
  child: Column(
    children: [
      Text('One')
      Text('Two'),
    ],
  ),
),
```

16. Find the error and explain why the yellow and black stripes appear:

```kotlin
body: Center(
  child: Column(
    children: [
      Icon(Icons.school, size: 400),
      SizedBox(height: 300),
      Text('Goal', style: TextStyle(fontSize: 60)),
    ],
  ),
),
```

### Part F: Practical activity

17. Write a complete `lib/main.dart` for a screen with:
    - an app title `'My Study Goal'`,
    - a `Center` with a `Column`,
    - one icon, one bold title, and one goal sentence,
    - at least two gaps made with `SizedBox`,
    - a seed color of `Colors.deepPurple`.

### Answer key

| Item | Answer | Why |
| --- | --- | --- |
| 1 | B | Dart runs `main()` in `lib/main.dart` first. |
| 2 | C | `MaterialApp` sets up the theme and the `home` screen. |
| 3 | B | `runApp` attaches one widget as the root. |
| 4 | B | Capital `R` restarts from `main()`. Small `r` is hot reload. |
| 5 | `StatelessWidget` | It has no changing state of its own. |
| 6 | `Column` | `Row` goes left to right; `Column` goes top to bottom. |
| 7 | `SizedBox` | `height` and `width` give exact space. |
| 8 | `build` | It returns the widget subtree. |
| 9 | True | Hot reload keeps state; hot restart resets it. |
| 10 | False | `MaterialApp` is the root. `Scaffold` is inside its `home` or its routes. |
| 11 | True | `children` takes a list of widgets. |
| 12 | True | A `const` value is fixed at compile time. |
| 13 | In the middle, between `'A'` and `'C'`. | A `Column` draws children in list order from top to bottom. |
| 14 | About one second. No, it does not restart from `main()`. | Hot reload rebuilds the changed widget and keeps state. |
| 15 | Add a comma after `Text('One')`. | `children` is a list. Each item needs a comma. |
| 16 | The icon is 400 pixels, the gap is 300, and the text adds more height. The total is taller than a phone screen. | Make the icon smaller, for example `size: 72`, and use `SizedBox(height: 16)`. A `Column` in a `Center` does not scroll. |
| 17 | Sample answer below. | It must compile and meet every listed point. |

Sample answer for item 17:

```kotlin
import 'package:flutter/material.dart';

void main() {
  runApp(const GoalApp());
}

class GoalApp extends StatelessWidget {
  const GoalApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'My Study Goal',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(seedColor: Colors.deepPurple),
        useMaterial3: true,
      ),
      home: const GoalScreen(),
    );
  }
}

class GoalScreen extends StatelessWidget {
  const GoalScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('My Study Goal')),
      body: const Center(
        child: Column(
          children: [
            Icon(Icons.flag, size: 64, color: Colors.deepPurple),
            SizedBox(height: 16),
            Text(
              'Learn Flutter',
              style: TextStyle(fontSize: 28, fontWeight: FontWeight.bold),
            ),
            SizedBox(height: 12),
            Text('I will build StudyTrack this semester.'),
          ],
        ),
      ),
    );
  }
}
```

**Scoring guide:** Part A 4 points, Part B 4 points, Part C 4 points, Part D 2 points, Part E 4 points, Part F 6 points. Total: 24 points. For Part F, require the app to run, the layout to match, and the seed color to be set.

## Lesson summary

- Dart is the language, Flutter is the UI toolkit, and Android runs the app.
- Every app starts at `main()`, and `runApp()` makes one widget the root.
- A widget describes part of the screen. Nested widgets form the widget tree.
- `MaterialApp` sets up the app. `Scaffold` gives one screen its structure.
- Save the file. Press `r` for hot reload, which keeps state. Press `R` for hot restart, which resets state.
- When an error appears, read the file name and line it names. Fix that place first.

## Reflection questions

1. In your own words, what is a widget? Why is "description" a better word than "pixel"?
2. Which part of a Flutter app did you find hardest this week? What did you do to understand it?
3. You changed the seed color and the whole app changed. How does this help a real team keep an app consistent?
4. When would you press `R` instead of `r`? Give one example from your practice.
5. What is one question you still have before you start Milestone 1?

Next module: [Module 02: Layouts and Widgets →](/docs/lessons/week02)
