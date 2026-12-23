---
title: "Learning Activity 1: Your First Flutter App"
sidebar_label: "Activity 1"
---

*Week 01 · Middle of Week · Learning Activity 1*

**Project link:** This activity gives you the project setup and the app entry point that you need for [Milestone 1: StudyTrack App Shell](/docs/course/week01/project).

In this activity you create a Flutter project, run it on the Android emulator, and read the files that Flutter generates. Then you replace the starter counter screen with your own first screen so you understand every line.

## Learning objectives

By the end of this activity you can:

- ✓ Explain how Dart, Flutter, and Android work together.
- ✓ Create a project with `flutter create` and run it with `flutter run`.
- ✓ Find and edit the entry point in `lib/main.dart`.
- ✓ Identify `main`, `runApp`, `MaterialApp`, `Scaffold`, `AppBar`, `Center`, and `Text`.
- ✓ Read a Flutter error message and find the line it names.

## Concept: how the three pieces fit

| Piece | What it is | Your part in it |
| --- | --- | --- |
| Dart | The programming language. Flutter apps are written in Dart. | You write the logic and the UI in `.dart` files. |
| Flutter | The framework of widgets and tools. It draws every pixel itself. | You compose widgets such as `Column` and `Text`. |
| Android | The operating system of the phone. | It runs your compiled app and gives it a screen, touch input, and storage. |

When you press Run, the Flutter tool compiles your Dart code, packages it with the Flutter engine into an Android app, installs it on the emulator, and starts it. That is why the first run is slow and later runs are fast.

## Concept: the anatomy of a Flutter app

Every screen you build in this course has the same outer shape:

```plaintext
main()
  └─ runApp(MyApp())
       └─ MaterialApp            ← app-wide setup: theme, title, home
            └─ Scaffold          ← one screen: app bar, body, buttons
                 ├─ AppBar       ← bar at the top
                 └─ body         ← the main content
```

| Name | Type | Role |
| --- | --- | --- |
| `main()` | Function | The first code that runs. It calls `runApp`. |
| `runApp()` | Function | Takes one widget and makes it the root of the app. |
| `MaterialApp` | Widget | Adds Material design, a theme, and the `home` screen. |
| `Scaffold` | Widget | Gives one screen its structure: app bar, body, floating button. |
| `StatelessWidget` | Class | A widget that does not change after it is built. |
| `build()` | Method | Returns the widgets that describe this part of the screen. |

:::tip Key idea

In Flutter the user interface **is** code. There is no separate layout file. When you change a widget in `build()` and save, Flutter rebuilds that part of the screen.

:::

## Steps

1. Open a terminal in the folder where you keep your school projects. Do not create the folder inside Another project folder.
2. Run `flutter create hello_android` to create a practice app. Later, in the project, you will use `studytrack` instead.
3. Move into the folder with `cd hello_android`.
4. Start your Android emulator from Android Studio's Device Manager. Wait for the home screen. Or connect a phone with USB debugging on.
5. Run `flutter devices` to confirm that Flutter sees the device.
6. Run `flutter run`. Choose the emulator if Flutter asks. Wait for the first build.
7. Tap the + button. The starter counter goes up. This is the sample app that Flutter generated.
8. Open `lib/main.dart` in your editor. Read it from top to bottom. Find `main`, `runApp`, `MaterialApp`, and `Scaffold`.
9. Select all of `lib/main.dart` and replace it with the full code below.
10. Save the file. In the terminal, press `R` (capital R) for a hot restart. The emulator now shows **Hello, Flutter!**.
11. Change the text to your own name, save, and press `r` (small r) for a hot reload. Watch the screen change.

## Full code

```kotlin title="lib/main.dart"
import 'package:flutter/material.dart';

void main() {
  runApp(const HelloApp());
}

class HelloApp extends StatelessWidget {
  const HelloApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Hello Android',
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(seedColor: Colors.indigo),
        useMaterial3: true,
      ),
      home: const HelloPage(),
    );
  }
}

class HelloPage extends StatelessWidget {
  const HelloPage({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Hello Android'),
      ),
      body: const Center(
        child: Text(
          'Hello, Flutter!',
          style: TextStyle(fontSize: 28, fontWeight: FontWeight.bold),
        ),
      ),
    );
  }
}
```

### Line by line

| Line | What it does |
| --- | --- |
| `import 'package:flutter/material.dart';` | Loads the Material widgets. Every screen file needs this import. |
| `void main() { runApp(...); }` | The entry point. Dart runs this first. |
| `const HelloApp()` | `const` marks a widget whose values never change. Flutter can build it faster. |
| `extends StatelessWidget` | Says this class is a widget with no changing data. |
| `const HelloApp({super.key});` | The constructor. `super.key` passes the widget's identity up to Flutter. |
| `Widget build(BuildContext context)` | Returns the widget tree for this widget. It runs again when Flutter needs to redraw. |
| `MaterialApp(...)` | Adds Material theme, text direction, and the `home` screen. |
| `home: const HelloPage()` | The first screen that opens. |
| `Scaffold(...)` | The page frame: app bar at the top, body below. |
| `Center(child: ...)` | Places its one child in the middle of the free space. |
| `Text(...)` | Draws text. The `style` sets size and weight. |

## Expected output

- The emulator shows a blue-indigo app bar with the title **Hello Android**.
- In the middle of the screen you see **Hello, Flutter!** in large bold text.
- After you swap in your name and press `r`, the new name appears in about one second.
- The terminal prints `Reloaded 1 of ... libraries` after each `r`.

## Checkpoints

Check each item before you continue:

- ✓ `flutter devices` shows the running emulator.
- ✓ The app opens and shows the app bar and the centered text.
- ✓ You can name the file and line where `runApp` is called.
- ✓ You can explain what `MaterialApp` adds to the app.
- ✓ You can point to the `Scaffold` that gives the page its structure.

## Common problems and fixes

| Symptom | Cause | Fix |
| --- | --- | --- |
| `No devices found` | Emulator not started, or phone not authorized. | Start the emulator, or accept the USB debugging prompt on the phone. |
| Red screen that says `No Material widget found` | A Material widget is used without `MaterialApp` above it. | Keep `MaterialApp` as the root widget. |
| `Error: 'HelloPage' isn't defined` | Spelling differs, or the class is missing. | Check the class name and the `const HelloPage()` call. |
| Text does not change | You edited a different file or forgot to save. | Save `lib/main.dart`, then press `r` again. |
| `Hot reload was rejected` | The change needs a full restart. | Press `R` for hot restart. |
| A red error screen names a line | Dart cannot compile that line. | Read the line number, fix the code there, then press `R`. |

## Practice

After the basic screen works, do at least two of these:

1. Change the `seedColor` to `Colors.teal` and restart. What colors change?
2. Add a second `Text` under the first inside a `Column`. Center the column.
3. Add an `Icon(Icons.android, size: 64)` above the text.
4. Break something on purpose, such as removing a `;`, and read the error. Fix it.

## Key takeaways

- Every Flutter app starts at `main()`, and `runApp()` makes one widget the root.
- The screen is a tree of widgets, and `build()` describes that tree.
- `MaterialApp` sets up the app; `Scaffold` sets up one screen.
- Save the file, then press `r` to hot reload or `R` to hot restart.

Next: [Learning Activity 2: Widgets and Hot Reload →](/docs/course/week01/prepare-2)
