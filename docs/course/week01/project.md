---
title: "Project: Hello, StudyTrack (Milestone 1)"
sidebar_label: "Project"
---

*Week 01 · End of Week · Milestone 1 of 7*

## Project brief

This is the first milestone of StudyTrack, the course project. You create the `studytrack` project and build its welcome screen. The screen introduces the app's owner (you) to the app: your name, your program, and one goal for this course. It also proves that your tools work, on Android, before the harder weeks begin.

This milestone is not the whole app. It is the **app shell**: the project, the folder, the entry point, and the first screen. Every later milestone adds a new screen or feature to this project.

## What you will demonstrate

- Creating and running a real Android project with Flutter.
- Composing a small widget tree, including `Card`, `Column`, and `Icon`.
- Using an icon, a custom text color, and clean spacing.
- Using hot reload to refine the UI.
- Turning in proof: code, screenshot, and a short description.

## Requirements and acceptance criteria

A requirement is a goal. The acceptance criteria say how a grader confirms it is met.

| # | Requirement | Acceptance criteria |
| --- | --- | --- |
| 1 | The app runs on Android. | `flutter run` opens the app on the emulator or a real phone with no error screen. |
| 2 | The project is named `studytrack`. | A folder named `studytrack` exists and holds the project. |
| 3 | The screen shows your name, your program, and one course goal. | All three pieces of text are visible without scrolling on a small phone. |
| 4 | The screen uses at least one icon. | At least one `Icon` widget is visible, for example `Icons.school` or `Icons.flutter_dash`. |
| 5 | The screen uses at least one non-default text color. | A `Text` has a `style` with a `color` that is not the theme's default. |
| 6 | The app bar shows the title **StudyTrack**. | The `AppBar` title reads exactly `StudyTrack`. |
| 7 | The code lives in `lib/main.dart`, and `flutter analyze` shows no errors. | `flutter analyze` prints `No issues found!` or only harmless info messages you can explain. |
| 8 | You submit a screenshot and a short description. | The screenshot shows the running app; the description is one paragraph in your own words. |

## Suggested plan

Follow these steps. Each one is small and testable.

1. **Create the project.** In your school folder, run `flutter create studytrack`, then `cd studytrack`.
2. **Clean the starter code.** Open `lib/main.dart`, delete the counter app, and type the shell from Activity 1 with the names changed for StudyTrack.
3. **Set the app bar.** `title: const Text('StudyTrack')`.
4. **Build the welcome card.** A `Center` > `Card` > `Padding` > `Column` with an icon, your name, your program, and your goal.
5. **Add the visual details.** One non-default color on the goal text; one accent icon; spacing with `SizedBox`.
6. **Set an app color.** In `MaterialApp`, use `ColorScheme.fromSeed(seedColor: Colors.indigo)` or a color you like.
7. **Run and refine.** Run on the emulator, hot reload after each change, and check for overflow stripes.
8. **Test on a small screen.** In the emulator, try a small phone size such as Pixel 4 or a 5-inch profile. Nothing should overflow.
9. **Run the analyzer.** Run `flutter analyze` and fix every error.
10. **Capture proof.** Take a screenshot of the running emulator. Write your one-paragraph description.

### Starting code to adapt

This is a skeleton to make your own. Change the values, the layout, and the colors.

```kotlin title="lib/main.dart (skeleton to adapt)"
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
      home: const WelcomePage(),
    );
  }
}

class WelcomePage extends StatelessWidget {
  const WelcomePage({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('StudyTrack')),
      body: Center(
        child: Card(
          margin: const EdgeInsets.all(24),
          child: Padding(
            padding: const EdgeInsets.all(24),
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                const Icon(Icons.school, size: 64, color: Colors.indigo),
                const SizedBox(height: 16),
                const Text(
                  'Your Name Here',
                  style: TextStyle(fontSize: 24, fontWeight: FontWeight.bold),
                ),
                const SizedBox(height: 4),
                const Text('Your program here'),
                const SizedBox(height: 16),
                // TODO: add your goal with a non-default color.
              ],
            ),
          ),
        ),
      ),
    );
  }
}
```

## Rubric

| Criterion | Weight | Excellent | Needs work |
| --- | --- | --- | --- |
| The app builds and runs on Android | 30% | Runs on the emulator with no errors. | Fails to build or shows a red screen. |
| Required content is complete | 30% | Name, program, goal, icon, and app bar title all show, on one screen. | A piece is missing or off screen. |
| Icon, custom color, and clean spacing | 20% | The screen is readable and balanced, with space between elements. | Elements touch, overflow, or use only default colors. |
| Screenshot and description | 20% | The screenshot is clear; the paragraph explains the screen in your own words. | Missing, or copied from a template. |

## Edge cases to test

- A very long name or goal: does the text wrap instead of overflowing?
- A small phone screen: is everything still visible?
- Rotate the emulator: if the screen overflows, either fix the layout or lock portrait mode (you learn how in Week 07).

## Submission

Submit in this order:

1. `lib/main.dart`.
2. One screenshot of the running app.
3. One paragraph (3 to 5 sentences): what the screen shows, which widgets you used, and one thing you fixed while building it.

:::note Before you submit

Run `flutter analyze` and test the app on the emulator. Fix every error, then take your screenshot. Check that the screenshot shows the final screen, not an old version.

:::

## Self-review checklist

- ✓ App bar title is exactly `StudyTrack`.
- ✓ My name, my program, and my goal are visible.
- ✓ At least one icon and one non-default text color.
- ✓ No yellow and black overflow stripes.
- ✓ `flutter analyze` shows no errors.
- ✓ The screenshot is clear and current.

## Where this goes next

In Week 02 you keep this project and turn the welcome screen into the StudyTrack dashboard with rows, columns, and reusable widgets. Keep a copy of this milestone folder: `zip -r studytrack-m1.zip studytrack` or copy the folder.

Next: [Week 01 Reflection →](/docs/course/week01/ponder)
