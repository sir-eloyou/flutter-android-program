---
title: "Code-along: Profile Card"
sidebar_label: "Code-along"
---

*Week 01 · Middle of Week · Code-along*

Build a complete profile card app. You follow along on a separate practice project, and the pattern (a card, an icon, a column, tidy spacing) is the same pattern you use on the StudyTrack welcome screen.

## What you will build

- One screen with a card in the center.
- Inside the card: a circular avatar, a name, a role, and a row of three icons with tooltips.
- The app bar shows **Profile Card**.
- The result is your own, with your name and your colors.

## Concepts used

- `MaterialApp`, `Scaffold`, `AppBar`, `Center`, `Card`, `Padding`, `Column`, `Row`, `CircleAvatar`, `Icon`, `Text`, `SizedBox`, `Tooltip`, `const`.

## Steps

1. Create a new practice project: `flutter create profile_card`, then `cd profile_card`. Keep your `studytrack` project tidy; practice in its own folder.
2. Open `lib/main.dart` and select all. Delete the starter code.
3. Type the full code below yourself. Type it; do not copy and paste. You learn more from typing.
4. Run `flutter run` and open the app on the emulator.
5. Change the name, the role, and the avatar color. Press `r` after each change.
6. Add a second tooltip to the third icon. Press `r` and long-press the icon on the emulator to see the tooltip.
7. Try the challenge at the end.

## Full code

```kotlin title="lib/main.dart"
import 'package:flutter/material.dart';

void main() {
  runApp(const ProfileApp());
}

class ProfileApp extends StatelessWidget {
  const ProfileApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Profile Card',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(seedColor: Colors.deepPurple),
        useMaterial3: true,
      ),
      home: const ProfilePage(),
    );
  }
}

class ProfilePage extends StatelessWidget {
  const ProfilePage({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Profile Card'),
        centerTitle: true,
      ),
      body: Center(
        child: Card(
          margin: const EdgeInsets.all(24),
          elevation: 4,
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(20),
          ),
          child: Padding(
            padding: const EdgeInsets.symmetric(horizontal: 32, vertical: 28),
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                const CircleAvatar(
                  radius: 40,
                  backgroundColor: Colors.deepPurple,
                  child: Icon(Icons.person, size: 44, color: Colors.white),
                ),
                const SizedBox(height: 16),
                const Text(
                  'Ada Lovelace',
                  style: TextStyle(fontSize: 22, fontWeight: FontWeight.bold),
                ),
                const SizedBox(height: 4),
                const Text(
                  'Flutter Student',
                  style: TextStyle(fontSize: 15, color: Colors.grey),
                ),
                const SizedBox(height: 20),
                Row(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    _toolIcon(Icons.code, 'Analytical Engine'),
                    const SizedBox(width: 20),
                    _toolIcon(Icons.phone_android, 'Android'),
                    const SizedBox(width: 20),
                    _toolIcon(Icons.brush, 'Design'),
                  ],
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }

  Widget _toolIcon(IconData icon, String tip) {
    return Tooltip(
      message: tip,
      child: Icon(icon, color: Colors.deepPurple, size: 26),
    );
  }
}
```

## How the code works

| Part | Explanation |
| --- | --- |
| `ProfileApp` | Root widget. It sets the theme and the home screen. `debugShowCheckedModeBanner: false` hides the debug ribbon. |
| `ProfilePage` | The screen. It has the `Scaffold`, the `AppBar`, and the body. |
| `Card` | Gives the content a raised surface. `shape` sets rounded corners. |
| `Padding` with `EdgeInsets.symmetric` | Adds space around the column: 32 left and right, 28 top and bottom. |
| `Column(mainAxisSize: min)` | Stacks the avatar, name, role, and icons; the card stays as small as its content. |
| `Row(mainAxisSize: min)` | Places the three icons side by side. `SizedBox(width: 20)` puts space between them. |
| `_toolIcon` | A private helper method that returns one icon with a tooltip. It keeps the `build()` method short. The leading underscore means "private to this file". |

## Expected output

- A purple-tinted app bar with **Profile Card** centered.
- A white card with a purple circular avatar with a white person icon.
- The name in bold, the role in gray, and three purple icons in a row.
- Long-press an icon and a tooltip appears with its label.
- After you change the name and hot reload, the card updates at once.

## Checkpoints

Check each item before you continue:

- ✓ The app runs with no red error screen.
- ✓ The card does not stretch to fill the whole screen.
- ✓ All three icons fit on one row.
- ✓ Tooltips appear on long-press.
- ✓ You can explain what `mainAxisSize: MainAxisSize.min` did on the `Column`.

## Common problems and fixes

| Symptom | Cause | Fix |
| --- | --- | --- |
| Yellow or black overflow stripes across the row | The row is wider than the card. | Reduce the icon sizes or the `SizedBox` widths. |
| Card touches the top and bottom of the screen | The `Column` uses `MainAxisSize.max`. | Set `mainAxisSize: MainAxisSize.min`. |
| `The method '_toolIcon' isn't defined` | The helper is outside the class or misspelled. | Put it inside `ProfilePage`, before the last `}`. |
| Icon has no tooltip | The icon is not wrapped in `Tooltip`. | Return `Tooltip(message: tip, child: Icon(...))`. |
| `debugShowCheckedModeBanner` shows no effect | It is not a `MaterialApp` argument. | Keep it inside `MaterialApp(...)`, not in `Scaffold`. |

## Challenge

Do at least one:

1. Add a small green "Online" dot in the corner of the avatar, using a `Stack`.
2. Add an `ElevatedButton` labeled **Contact** that does nothing yet (`onPressed: () {}`).
3. Replace the icon row with a `Row` of chips built from a `List<String>` of skills, using a loop inside `children:`.

:::info Submitting the code-along

Your code-along is part of the course grade. Keep the project folder, and take one screenshot for your journal. In the project, build your own version: see [Milestone 1](/docs/course/week01/project).

:::

Next: [Project: Hello, StudyTrack →](/docs/course/week01/project)
