---
title: "Learning Activity 2: Reusable Widgets"
sidebar_label: "Activity 2"
---

*Week 02 · Middle of Week · Learning Activity 2*

**Project link:** The StudyTrack dashboard shows three stat cards and several section headers. You should write each one once and use it many times. This activity gives you the reusable widgets that [Milestone 2](/docs/course/week02/project) requires.

Move a repeated piece of UI into its own widget class and give it data through the constructor.

## Learning objectives

By the end of this activity you can:

- ✓ Create a new file under `lib/widgets/`.
- ✓ Make a `StatelessWidget` with `required` constructor fields.
- ✓ Pass data into a widget when you use it.
- ✓ Import one file into another.
- ✓ Build a list of widgets from a list of data with `.map`.

## Concept: from copy and paste to a class

Suppose three cards on a screen look the same but show different numbers. Copy and paste works until you want to change the style. Then you must change three places and you will miss one.

The fix is a widget class:

```kotlin title="Before: repeated code"
Card(child: Text('12')), // Focus points
Card(child: Text('5')),  // Tasks done
Card(child: Text('4')),  // Subjects
```

```kotlin title="After: one widget, three uses"
StatCard(label: 'Focus points', value: '12', icon: Icons.timer),
StatCard(label: 'Tasks done', value: '5', icon: Icons.check_circle),
StatCard(label: 'Subjects', value: '4', icon: Icons.book),
```

Now one change to `StatCard` changes all three cards.

## Concept: constructor fields

A widget receives its data through the constructor:

```kotlin title="The shape of a reusable widget"
class StatCard extends StatelessWidget {
  const StatCard({
    super.key,
    required this.label,
    required this.value,
    required this.icon,
  });

  final String label;
  final String value;
  final IconData icon;

  @override
  Widget build(BuildContext context) {
    // Use label, value, and icon to build the card.
  }
}
```

| Part | Meaning |
| --- | --- |
| `required` | The caller must pass this value. The code will not compile without it. |
| `final` | The value cannot change after the widget is created. |
| `IconData` | The type of an icon such as `Icons.timer`. |
| `super.key` | Passes the widget key to Flutter. Keep it on every widget class. |
| `const` constructor | Good practice: lets callers use `const` when the values are constant. |

You can also give a field a default value: `this.color = Colors.indigo` instead of `required this.color`.

## Concept: files and imports

When a widget is used by more than one screen, put it in its own file:

```plaintext
lib/
  main.dart
  widgets/
    stat_card.dart
```

In `lib/main.dart`, import it with a relative path:

```kotlin title="Import a widget from another file"
import 'widgets/stat_card.dart';
```

In `lib/widgets/stat_card.dart`, import Material and declare the class:

```kotlin title="lib/widgets/stat_card.dart"
import 'package:flutter/material.dart';

class StatCard extends StatelessWidget {
  // ...
}
```

Rules:

- One main class per widget file, named like the file: `StatCard` in `stat_card.dart`.
- The file in `widgets/` also needs `import 'package:flutter/material.dart';`.
- A class that starts with `_` is private to its file. A reusable widget used in other files must **not** start with `_`.

## Concept: build a list from data

When the same widget appears for each item in a list, map the data to widgets:

```kotlin title="A row of stat cards from a list"
final stats = [
  ('Focus points', '12', Icons.timer),
  ('Tasks done', '5', Icons.check_circle),
  ('Subjects', '4', Icons.book),
];

Row(
  children: [
    for (final stat in stats)
      Expanded(
        child: StatCard(label: stat.$1, value: stat.$2, icon: stat.$3),
      ),
  ],
)
```

The `for` inside `children:` is a collection-for. It is Dart, not Flutter, and it works in any list.

## Steps

1. Stay in your practice project from Activity 1 (or use `studytrack` if you prefer to practice there).
2. Create the folder `lib/widgets/`.
3. Create the file `lib/widgets/stat_card.dart` and type the full class below.
4. Open `lib/main.dart`, add the import, and replace the body with the preview code below.
5. Hot reload. You should see three stat cards in one row.
6. Add a second field to the card: a short subtitle shown under the value. Update all three uses.
7. Create one more reusable widget, `SectionHeader`, with a title and an optional trailing icon. Use it twice.
8. Change the card color in `stat_card.dart` only. Confirm all three cards change together.

### `lib/widgets/stat_card.dart`

```kotlin title="lib/widgets/stat_card.dart"
import 'package:flutter/material.dart';

class StatCard extends StatelessWidget {
  const StatCard({
    super.key,
    required this.label,
    required this.value,
    required this.icon,
  });

  final String label;
  final String value;
  final IconData icon;

  @override
  Widget build(BuildContext context) {
    return Card(
      margin: EdgeInsets.zero,
      child: Padding(
        padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 16),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            Icon(icon, color: Colors.indigo, size: 26),
            const SizedBox(height: 8),
            Text(
              value,
              style: const TextStyle(fontSize: 22, fontWeight: FontWeight.bold),
            ),
            const SizedBox(height: 2),
            Text(
              label,
              textAlign: TextAlign.center,
              style: const TextStyle(fontSize: 12, color: Colors.grey),
            ),
          ],
        ),
      ),
    );
  }
}
```

### Use it three times in `main.dart`

```kotlin title="lib/main.dart (body preview)"
import 'package:flutter/material.dart';
import 'widgets/stat_card.dart';

// ... StudyTrackApp stays the same ...

class StatsPreviewPage extends StatelessWidget {
  const StatsPreviewPage({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Stat Cards')),
      body: Padding(
        padding: const EdgeInsets.all(16),
        child: Row(
          children: const [
            Expanded(
              child: StatCard(label: 'Focus points', value: '12', icon: Icons.timer),
            ),
            SizedBox(width: 12),
            Expanded(
              child: StatCard(label: 'Tasks done', value: '5', icon: Icons.check_circle),
            ),
            SizedBox(width: 12),
            Expanded(
              child: StatCard(label: 'Subjects', value: '4', icon: Icons.book),
            ),
          ],
        ),
      ),
    );
  }
}
```

## Expected output

- Three equal-width cards in one row, each with an icon, a large value, and a small gray label.
- After the styling change in `stat_card.dart`, all three cards change together after one hot reload.
- After step 6, a small subtitle appears under each value.
- No overflow stripes, even on a small screen, because each card is inside an `Expanded`.

## Checkpoints

Check each item before you continue:

- ✓ `lib/widgets/stat_card.dart` holds one public widget class.
- ✓ `main.dart` imports the file and uses the widget three times.
- ✓ You changed the design in one file and all three cards changed.
- ✓ You can explain the difference between `required` and an optional field with a default.
- ✓ You can explain why the class name does not start with `_`.

## Common problems and fixes

| Symptom | Cause | Fix |
| --- | --- | --- |
| `The getter 'StatCard' isn't defined` | Missing import or wrong file name. | Add `import 'widgets/stat_card.dart';` and check the spelling and the path. |
| `Required named parameter 'label' is missing` | A use omits a required field. | Pass every required field at each use. |
| `The private type '_StatCard' can't be used in a public API` | You named the class with `_`. | Remove the leading underscore for widgets used across files. |
| Overflow inside a card on a small phone | The value or label is too wide at the current font size. | Reduce the font size, or wrap the value in `FittedBox`. |
| Text overlaps | `Column` has no spacing. | Add `SizedBox(height: ...)` between children. |

## Practice

Do at least three of these:

1. Add an optional `color` field with a default of `Colors.indigo` and use it in the icon color.
2. Build a `SectionHeader` widget with `title` and an optional `actionText`, and use it twice.
3. Build the row of cards from the list of records with the collection-`for` shown above.
4. Tap the card on the emulator: wrap it in `InkWell` and print a message with `debugPrint`. (Buttons come in Week 03.)

## Key takeaways

- A reusable widget is a `StatelessWidget` with `required final` fields.
- Put shared widgets in `lib/widgets/` and import them where you need them.
- Use a widget many times with different values instead of copying code.
- Change one file, and every use updates.

Next: [Quiz: Layouts and Widgets →](/docs/course/week02/check-understanding)
