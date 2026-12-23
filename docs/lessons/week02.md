---
title: "Module 02: Layouts and Widgets"
sidebar_label: "Module 02: Layouts and Widgets"
---

*MOB 210 · Full Instructional Module · Week 02*

**Lesson title:** Layouts and Reusable Widgets: Arranging the Screen

**Project link:** This module prepares you for [Milestone 2: StudyTrack Dashboard Layout](/docs/course/week02/project). Practice with [Activity 1](/docs/course/week02/prepare-1), [Activity 2](/docs/course/week02/prepare-2), [Quiz](/docs/course/week02/check-understanding), and the [Weather Card code-along](/docs/course/week02/code-along).

## Learning objectives

By the end of this module you can:

- ✓ Choose `Column` or `Row` for a layout and explain why.
- ✓ Explain the main axis and the cross axis of a flex widget.
- ✓ Use `Expanded`, `Flexible`, `Padding`, and `SizedBox` to control size and space.
- ✓ Read an overflow error and fix the widget that is too big.
- ✓ Move repeated UI into a `StatelessWidget` with constructor fields and reuse it.

## Introduction and motivation

In Week 01 your app had one column with a few texts. Real apps show more: a header, three summary cards, a task list, and a button row. If you place every widget one by one, the code becomes long and hard to fix.

This week you learn two skills. First, **layout**: how Flutter puts widgets side by side or on top of each other. Second, **reuse**: how to write one card widget and use it three times. These skills make the StudyTrack dashboard possible.

## Real-world connection

Think about moving into a new room.

- A **column** stacks boxes from bottom to top, like a shelf tower.
- A **row** puts boxes next to each other, like books on one shelf.
- **Free space** is the empty shelf left at the end. `Expanded` lets a box grow to fill part of that space.
- **Padding** is the gap between the box and the wall. `SizedBox` is a fixed spacer you place between two boxes.
- If a box is wider than the shelf, it sticks out. In Flutter that is **overflow**, and Flutter warns you with yellow and black stripes.

## Concept discussion

### Concept 1: `Column`, `Row`, and the two axes

**Level 1: Beginner explanation.** A `Column` stacks children one under another. A `Row` puts children side by side. Each has a direction and a crossing direction.

**Level 2: Technical explanation.** `Column` and `Row` are **flex widgets**. The **main axis** is the direction in which children are placed: vertical for `Column`, horizontal for `Row`. The **cross axis** is perpendicular to it. `mainAxisAlignment` arranges children along the main axis. `crossAxisAlignment` aligns children along the cross axis.

**Level 3: Practical implementation.** `Column(mainAxisAlignment: MainAxisAlignment.spaceBetween)` pushes the first child to the top and the last child to the bottom. `Row(crossAxisAlignment: CrossAxisAlignment.center)` lines up children by their vertical center.

| Widget | Main axis | Cross axis | `MainAxisAlignment` does |
| --- | --- | --- | --- |
| `Column` | Vertical | Horizontal | Moves children up or down and spreads the gaps |
| `Row` | Horizontal | Vertical | Moves children left or right and spreads the gaps |

| `MainAxisAlignment` value | Result in a `Column` | Result in a `Row` |
| --- | --- | --- |
| `start` | Group at the top | Group at the left |
| `center` | Group in the middle | Group in the middle |
| `end` | Group at the bottom | Group at the right |
| `spaceBetween` | Gaps between children | Gaps between children |
| `spaceEvenly` | Equal gaps everywhere | Equal gaps everywhere |

### Concept 2: `Expanded`, `Flexible`, and overflow

**Level 1: Beginner explanation.** When a row is too full, one child must allow itself to shrink or grow. `Expanded` says, "take the free space." `Flexible` says, "you may take some free space, but you can also stay small."

**Level 2: Technical explanation.** `Expanded` and `Flexible` must be direct children of a `Row` or `Column`. Both have a `flex` factor that sets the share of free space. `Expanded` is `Flexible` with `fit: FlexFit.tight`. `Flexible` with `fit: FlexFit.loose` lets the child keep its natural size, up to the free space. Overflow happens when the children's minimum sizes are larger than the parent's limit on the main axis.

**Level 3: Practical implementation.** A `Row` with three `Expanded` children and a `flex` of 1 each gives every child the same width. A `Text` inside a `Row` can overflow when the text is long. Wrap the `Text` in `Expanded` or `Flexible` so it takes the free width and wraps to a new line.

:::tip Rule of thumb

Use `Expanded` for cards and columns that should share space equally. Use `Flexible` for text and labels that should not force the row to overflow.

:::

### Concept 3: Reusable widgets

**Level 1: Beginner explanation.** If you paint the same kind of chair three times, you did the job three times. Instead, make a chair machine: give it a color and a size, and it gives back a chair. A reusable widget is that machine.

**Level 2: Technical explanation.** A **reusable widget** is a class that extends `StatelessWidget` and receives its changing parts through **constructor fields**. Each field is usually marked `final` and `required`. The class returns a widget tree that uses those fields. Reuse happens through instantiation, for example `StatCard(label: 'Tasks', value: '5', icon: Icons.checklist)`.

**Level 3: Practical implementation.** Put the class in its own file, such as `lib/widgets/stat_card.dart`, and import it where you need it. A `StatelessWidget` with `const` constructors rebuilds less work when nothing changes.

## Technical definitions

| Term | Definition |
| --- | --- |
| Flex widget | A widget that arranges children along one axis: `Row`, `Column`, or `Flex`. |
| Main axis | The direction children are placed: vertical for `Column`, horizontal for `Row`. |
| Cross axis | The direction across the main axis. |
| `Expanded` | A child that takes its share of the free space on the main axis. |
| `Flexible` | A child that may take up to its share of free space without being forced to fill it. |
| `EdgeInsets` | A class that sets space around a widget: `all`, `symmetric`, `only`. |
| `Padding` | A widget that wraps a child with space on its inside. |
| `SizedBox` | A box with a fixed width and height; an empty `SizedBox` adds a gap. |
| Overflow | A layout error when children need more space than the parent allows. |
| Reusable widget | A widget class with constructor fields that you can use many times. |
| `const` constructor | A constructor whose object never changes, so it can be created at compile time. |

## Visual illustration

The same screen as a tree, with the two directions marked:

```plaintext
Scaffold
 └─ Padding (16 on all sides)
     └─ Column                         main axis ↕   cross axis ↔
         ├─ Text "Welcome back"
         ├─ SizedBox (height: 16)
         └─ Row                        main axis ↔   cross axis ↕
             ├─ Expanded (flex 1)
             │   └─ StatCard "Subjects"
             ├─ SizedBox (width: 12)
             ├─ Expanded (flex 1)
             │   └─ StatCard "Tasks"
             ├─ SizedBox (width: 12)
             └─ Expanded (flex 1)
                 └─ StatCard "Focus"
```

How the free width of the `Row` is shared:

```plaintext
|<------------------------ screen width minus padding ------------------------>|
|  card 1 (1/3)  | gap 12 |  card 2 (1/3)  | gap 12 |  card 3 (1/3)  |
|◄── Expanded ──►|        |◄── Expanded ──►|        |◄── Expanded ──►|
```

Overflow, and the fix:

```plaintext
Before, with no Expanded:
[ Text: "Welcome back to StudyTrack, Ana!" .................... ]  ← runs past edge
                                                                YELLOW/BLACK STRIPES

After, with Expanded:
[ Text: "Welcome back to            ]
[       StudyTrack, Ana!"            ]  ← wraps inside the free width
```

## Step-by-step example

1. Open your `studytrack` project from Week 01. If you do not have it, run `flutter create studytrack` again.
2. Open `lib/main.dart`.
3. Replace the whole file with the dashboard code below.
4. Run `flutter run` and look at the dashboard. You should see one greeting and three stat cards in a row.
5. Find the `Row` and change the `SizedBox(width: 12)` between the cards to `width: 4`. Save and press `r`.
6. Rotate the emulator to landscape, or open the app on a small device. Watch how the cards share the width.
7. Find `StatCard`. Change the icon for `Subjects` to `Icons.timer`. Save and press `r`. The change appears in one card only.
8. Add a fourth `Expanded` with a `StatCard` for `'Done'` and value `'2'`. Read the result.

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
      home: const DashboardScreen(),
    );
  }
}

class DashboardScreen extends StatelessWidget {
  const DashboardScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Dashboard')),
      body: const Padding(
        padding: EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              'Welcome back, Ana',
              style: TextStyle(fontSize: 22, fontWeight: FontWeight.bold),
            ),
            SizedBox(height: 4),
            Text('Here is your study day at a glance.'),
            SizedBox(height: 16),
            Row(
              children: [
                Expanded(
                  child: StatCard(
                    label: 'Subjects',
                    value: '3',
                    icon: Icons.menu_book,
                  ),
                ),
                SizedBox(width: 12),
                Expanded(
                  child: StatCard(
                    label: 'Tasks',
                    value: '5',
                    icon: Icons.checklist,
                  ),
                ),
                SizedBox(width: 12),
                Expanded(
                  child: StatCard(
                    label: 'Focus',
                    value: '20',
                    icon: Icons.timer,
                  ),
                ),
              ],
            ),
          ],
        ),
      ),
    );
  }
}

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
    final colors = Theme.of(context).colorScheme;
    return Container(
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(
        color: colors.primaryContainer,
        borderRadius: BorderRadius.circular(12),
      ),
      child: Column(
        children: [
          Icon(icon, color: colors.onPrimaryContainer),
          const SizedBox(height: 8),
          Text(
            value,
            style: TextStyle(
              fontSize: 20,
              fontWeight: FontWeight.bold,
              color: colors.onPrimaryContainer,
            ),
          ),
          Text(
            label,
            style: TextStyle(color: colors.onPrimaryContainer),
          ),
        ],
      ),
    );
  }
}
```

## Code explanation

| Line or part | What it does |
| --- | --- |
| `Padding(padding: EdgeInsets.all(16), child: ...)` | Adds 16 pixels of space on all four sides of its child. |
| `Column(crossAxisAlignment: CrossAxisAlignment.start, ...)` | Stacks children top to bottom and lines them up at the left edge. |
| `SizedBox(height: 16)` | Adds a 16-pixel vertical gap between the subtitle and the row. |
| `Row(children: [...])` | Places the three cards side by side. |
| `Expanded(child: StatCard(...))` | Gives each card one equal share of the free width in the row. |
| `SizedBox(width: 12)` | Adds a 12-pixel gap between cards. It stays fixed while the cards share the rest. |
| `class StatCard extends StatelessWidget` | Defines a reusable widget that does not change by itself. |
| `required this.label` | A constructor field that every caller must provide. |
| `final String label;` | A field that cannot change after the widget is created. |
| `Theme.of(context).colorScheme` | Reads the app colors so the card matches the theme. |
| `Container(padding: ..., decoration: ...)` | A box with inner space, a background color, and rounded corners. |
| `BoxDecoration(color: ..., borderRadius: BorderRadius.circular(12))` | Paints the background and rounds each corner by 12 pixels. |
| `Icon(icon, color: colors.onPrimaryContainer)` | Uses the icon passed to the constructor and a color that reads well on the card. |

**Why `StatCard` is reusable.** The card does not know what a subject or a task is. It only knows a label, a value, and an icon. You can call it with any data. If you want to change the card design later, you change it in one class, and all three cards update.

**Common beginner mistakes.**

- Putting `Expanded` directly inside a `Column` with unlimited height, such as inside a `SingleChildScrollView`. `Expanded` needs a bounded main axis.
- Using `Row` for text that is too long and not wrapping the text in `Flexible`. The row overflows with yellow and black stripes.
- Using `mainAxisAlignment: MainAxisAlignment.start` in a `Row` and expecting the cards to spread to the right. Use `spaceBetween`, `spaceEvenly`, or `Expanded` children.
- Forgetting to mark a constructor parameter as `required` and then forgetting to pass it. Dart tells you at compile time, which is better than a wrong screen.
- Writing `Container` inside `Container` when a simple `Padding` or `SizedBox` is enough. Use the simplest widget that does the job.

## Sample program output

- The app bar shows **Dashboard**.
- Below it, left-aligned: **Welcome back, Ana** in bold, then **Here is your study day at a glance.**
- Below the greeting, three equal-width rounded cards in one row:
  - A book icon, **3**, and **Subjects**.
  - A checklist icon, **5**, and **Tasks**.
  - A timer icon, **20**, and **Focus**.
- The cards all have the same light indigo background and rounded corners.

## Guided learning activity

| Step | Task | Check you can do it |
| --- | --- | --- |
| 1 | Run the demo. Point to the `Column` on the screen, then to the `Row` inside it. | Say which axis each one uses. |
| 2 | Change `crossAxisAlignment` of the `Column` to `CrossAxisAlignment.center`. | Press `r`. Explain what moved. |
| 3 | Replace the `Expanded` around the `Tasks` card with a `Flexible`. | Press `r`. Do the cards still look the same? Why? |
| 4 | Set the middle `Expanded` to `flex: 2`. | Press `r`. Which card is wider, and by how much? |
| 5 | Make the label `'Mobile Development Fundamentals'` on the first card. | Press `r`. The card grows taller or the text wraps. Fix any overflow. |
| 6 | Move `StatCard` into a new file `lib/widgets/stat_card.dart`. | Import the file in `main.dart` and run the app again. |

## Independent learning activity

Build a **"Today"** section for StudyTrack on your own.

1. Start from the dashboard demo.
2. Below the stat cards row, add a section with:
   - a bold heading `'Today'`,
   - two task preview rows. Each row is a reusable widget `TaskPreview` with a `title` and a `time` field, a leading `Checkbox` with value `false`, and a `Text` title that wraps instead of overflowing.
3. Use `Padding` for the outer spacing and `SizedBox` for the gaps. Choose a consistent gap size, such as 8 or 12.
4. Make sure the whole screen does not overflow on a small phone. Test with a narrow emulator size.
5. **Debugging challenge:** add a long task title with 60 characters and no `Expanded` around the text. Take a screenshot of the overflow. Then fix it and take a second screenshot.
6. **Challenge:** make `StatCard` accept an optional `Color? color` field. If it is `null`, use the theme color.

**Success check:**

- ✓ `StatCard` is defined once and used three times.
- ✓ `TaskPreview` is defined once and used twice.
- ✓ No overflow stripes appear on a small screen.
- ✓ You can explain why each `Expanded` is needed.

## Real-world application

**The problem.** A study app must show the same summary card for subjects, tasks, and focus time. Each card has the same design but different data.

**How Flutter solves it.** One `StatCard` widget with three constructor fields. The dashboard passes different values. When the design changes, such as a new corner radius, you edit one file.

**Real apps that use the same pattern.** Weather cards, account balance tiles, shopping product cards, and dashboard analytics tiles all use one reusable card widget with fields. App teams call this **component reuse**. It saves time and keeps the app consistent.

## Common errors and troubleshooting

| Symptom | Cause | Fix |
| --- | --- | --- |
| `RenderFlex overflowed by 34 pixels on the right` | A `Row` child is wider than its share. | Wrap the wide child, often a `Text`, in `Flexible` or `Expanded`. |
| `RenderFlex overflowed ... on the bottom` | A `Column` is taller than its parent. | Remove a widget, make images smaller, or put the column inside a `ScrollView`. |
| `Incorrect use of ParentDataWidget` | `Expanded` is not a direct child of `Row` or `Column`. | Move `Expanded` so its parent is the `Row` or `Column`. |
| `The argument type 'IconData' can't be assigned to ...` | The field type and the value do not match. | Declare `final IconData icon;` and pass `Icons.something`. |
| `Required argument 'value' is missing` | A `required` constructor field was not passed. | Add the missing argument in the `StatCard(...)` call. |
| Cards have different heights | Each card grows to fit its own text. | Put the `Row` inside `IntrinsicHeight`, or set a fixed height on the cards with `SizedBox`. |
| `Expanded` inside a scroll view throws an error | A scroll view gives unlimited height, so there is no bounded space to share. | Remove `Expanded` or set a fixed height for the scroll view. |
| Nothing appears when you build a `Row` with only `Expanded` children | Expanded children have no natural size without content. | Give each child content, such as a card with text. |

## Assessment and evaluation

### Part A: Multiple choice

1. Which widget places children from left to right?
   - A. `Column`
   - B. `Row`
   - C. `Center`
   - D. `Padding`

2. In a `Column`, which property controls the vertical arrangement of children?
   - A. `crossAxisAlignment`
   - B. `mainAxisAlignment`
   - C. `padding`
   - D. `flex`

3. What does `Expanded` do to a child of a `Row`?
   - A. Makes it scroll.
   - B. Gives it a share of the free horizontal space.
   - C. Adds padding inside the child.
   - D. Centers it in the screen.

4. Which is the better fix for a `Text` that overflows in a `Row`?
   - A. Increase the font size.
   - B. Wrap the `Text` in `Flexible`.
   - C. Change the `Row` to a `Stack`.
   - D. Remove the text.

### Part B: Identification

5. The axis along which children are placed in a flex widget.
6. The widget that adds a fixed 8-pixel gap between two widgets in a `Column`.
7. The type you use for a field that receives an icon, such as `Icons.timer`.
8. The decoration class that gives a `Container` a background color and rounded corners.

### Part C: True or False

9. `Expanded` must be a direct child of a `Row` or `Column`. `True` or `False`
10. `Flexible` forces its child to fill all the free space. `True` or `False`
11. `SizedBox(width: 12)` in a `Row` takes 12 pixels of fixed width. `True` or `False`
12. A reusable widget receives its data through constructor fields. `True` or `False`

### Part D: Predict the output

13. A `Row` has `Expanded(flex: 1)`, `Expanded(flex: 3)`, and `Expanded(flex: 1)`, with no other children. The row has 500 pixels of free width. How wide is each child?
14. A `Column` has `mainAxisAlignment: MainAxisAlignment.spaceBetween` and three children, and its height is 400 pixels. Where is the middle child?

### Part E: Debugging exercises

15. Fix the overflow:

```kotlin
Row(
  children: [
    const Icon(Icons.book),
    const SizedBox(width: 8),
    Text('This is a very long subject name that will not fit on one line'),
  ],
),
```

16. Fix the error and explain it:

```kotlin
Column(
  children: [
    const Text('Hello'),
    Expanded(child: const Text('World')),
  ],
),
```

The `Column` is the `body` of a `Scaffold`, and it is inside a `SingleChildScrollView`.

### Part F: Practical activity

17. Write a reusable widget `InfoTile` with `label`, `value`, and `icon` fields. Use it twice in a `Row` with equal widths and a 12-pixel gap between the tiles. Show the whole `Row` inside a padded `Column`.

### Answer key

| Item | Answer | Why |
| --- | --- | --- |
| 1 | B | `Row` places children along the horizontal axis. |
| 2 | B | `mainAxisAlignment` works along the main axis, which is vertical for a `Column`. |
| 3 | B | `Expanded` takes a share of the free space along the main axis. |
| 4 | B | `Flexible` limits the text to the free width, so it wraps. |
| 5 | Main axis | For `Row` it is horizontal; for `Column` it is vertical. |
| 6 | `SizedBox` | It creates fixed empty space. |
| 7 | `IconData` | `Icons.timer` is an `IconData`. |
| 8 | `BoxDecoration` | It sets color, radius, border, and more. |
| 9 | True | `Expanded` reads the parent's flex data. A grandchild causes an error. |
| 10 | False | `Flexible` defaults to loose fit; the child can stay smaller than its share. |
| 11 | True | `SizedBox` with a width takes fixed space; it is not flexible. |
| 12 | True | Fields pass data into the widget class. |
| 13 | 100, 300, and 100 pixels | The total flex is 5. Each unit gets 100 pixels. |
| 14 | In the vertical center of the column | `spaceBetween` puts the free space between children; with three children the middle one stays in the center. |
| 15 | Wrap the `Text` in `Expanded` or `Flexible`. | The text becomes limited to the free width and wraps to more lines. |
| 16 | Remove the `Expanded` or give the scroll view a fixed height. | A scroll view has unlimited height, so `Expanded` has no bounded space to share. |
| 17 | Sample answer below. | The layout must have two equal tiles with a gap and use the constructor fields. |

Sample answer for item 17:

```kotlin
class InfoTile extends StatelessWidget {
  const InfoTile({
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
      child: Padding(
        padding: const EdgeInsets.all(12),
        child: Column(
          children: [
            Icon(icon),
            const SizedBox(height: 8),
            Text(value, style: const TextStyle(fontSize: 20, fontWeight: FontWeight.bold)),
            Text(label),
          ],
        ),
      ),
    );
  }
}

// Inside a build method:
Padding(
  padding: const EdgeInsets.all(16),
  child: Column(
    children: [
      Row(
        children: const [
          Expanded(child: InfoTile(label: 'Subjects', value: '3', icon: Icons.menu_book)),
          SizedBox(width: 12),
          Expanded(child: InfoTile(label: 'Tasks', value: '5', icon: Icons.checklist)),
        ],
      ),
    ],
  ),
)
```

**Scoring guide:** Part A 4 points, Part B 4 points, Part C 4 points, Part D 2 points, Part E 4 points, Part F 6 points. Total: 24 points. For Part F, check that the `InfoTile` class has all three fields and that the `Row` uses `Expanded` and a gap.

## Lesson summary

- `Column` stacks top to bottom. `Row` places left to right.
- The main axis is the direction children are placed. The cross axis crosses it.
- `Expanded` shares free space along the main axis. `Flexible` lets a child stay smaller and helps text wrap.
- `Padding` adds space inside a widget's border. `SizedBox` adds a fixed gap.
- Overflow means the children need more room than the parent has. Fix the widest child or wrap it.
- A reusable widget is a `StatelessWidget` with `final` constructor fields. Write it once, use it many times.

## Reflection questions

1. Explain the main axis and the cross axis in your own words. Use a `Row` and a `Column` as examples.
2. When is `Flexible` a better choice than `Expanded`? Give one example from your work.
3. You saw the overflow stripes. What steps did you take to find the widget that caused them?
4. Your dashboard uses `StatCard` three times. What is one change that becomes easier because of that?
5. What is one layout you want to build next, and which widgets would you use?

Next module: [Module 03: State and Interactivity →](/docs/lessons/week03)
