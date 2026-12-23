---
title: "Learning Activity 1: Building Layouts"
sidebar_label: "Activity 1"
---

*Week 02 · Middle of Week · Learning Activity 1*

**Project link:** The StudyTrack dashboard is mostly layout work: a header, a row of three stat cards, and preview sections stacked below. This activity gives you every layout tool you need for [Milestone 2](/docs/course/week02/project).

Use `Column`, `Row`, `Expanded`, and padding to place widgets on the screen, and learn to read and fix overflow.

## Learning objectives

By the end of this activity you can:

- ✓ Place widgets vertically with `Column` and horizontally with `Row`.
- ✓ Share free space with `Expanded` and `Flexible`, and explain the difference.
- ✓ Add space with `Padding`, `SizedBox`, and `EdgeInsets`.
- ✓ Use `MainAxisAlignment` and `CrossAxisAlignment` on purpose.
- ✓ Explain what causes an overflow error and fix it.

## Concept: the main axis and the cross axis

Every `Column` and `Row` has two directions:

| | `Column` | `Row` |
| --- | --- | --- |
| Main axis (where children are placed) | Vertical, top to bottom | Horizontal, left to right |
| Cross axis (across the children) | Horizontal, left to right | Vertical, top to bottom |
| `MainAxisAlignment` controls | Vertical placement | Horizontal placement |
| `CrossAxisAlignment` controls | Horizontal placement | Vertical placement |

Common alignment values:

- `start`: pack children at the beginning.
- `center`: pack children in the middle.
- `end`: pack children at the end.
- `spaceBetween`: the first child is at the start, the last is at the end, and the rest are spaced evenly.
- `spaceEvenly`: equal space around and between every child.
- `stretch` (cross axis only): children fill the cross axis.

Useful rules:

- A `Column` or `Row` takes all the space it can get along its main axis unless you set `mainAxisSize: MainAxisSize.min`.
- Along the cross axis, children take only the space they need unless you set `CrossAxisAlignment.stretch`.
- A `Column` inside a scrollable or a small screen can overflow vertically. Fix that with `SingleChildScrollView`.

## Concept: `Expanded` and `Flexible`

When a `Row` or `Column` has free space, `Expanded` gives that space to one child. `Flexible` gives a child the space only if it needs it.

```kotlin title="Expanded children share the row"
Row(
  children: [
    Expanded(child: Card(child: Text('Left'))),
    const SizedBox(width: 12),
    Expanded(child: Card(child: Text('Right'))),
    const SizedBox(width: 12),
    Expanded(child: Card(child: Text('Third'))),
  ],
)
```

Each `Expanded` gets one third of the row. You can give more space with the `flex` argument: `Expanded(flex: 2, child: ...)` takes twice as much as `flex: 1`.

Use `Expanded` around a `Text` inside a `Row` when the text is long. Without it, the text cannot wrap and the row overflows.

## Concept: overflow

An overflow happens when a child is bigger than the space its parent gave it. Flutter draws yellow and black stripes and prints a message like:

```plaintext
A RenderFlex overflowed by 64 pixels on the right.
```

How to read the message:

1. It names the direction: **right** means a `Row`; **bottom** means a `Column`.
2. It gives the number of pixels.
3. The debug console lists the widget that overflowed.

Fixes, in order of preference:

| Fix | When to use it |
| --- | --- |
| Wrap the wide child in `Expanded` or `Flexible` | A `Row` has text or other long content. |
| Wrap the whole body in `SingleChildScrollView` | A `Column` is taller than the screen. |
| Reduce sizes or remove fixed widths | An element is simply too large. |
| Use `Wrap` instead of `Row` | Children should move to the next line instead of shrinking. |

:::tip Key idea

Do not hide an overflow. Flutter shows the stripes because part of your UI is invisible. Fix the layout until the stripes are gone.

:::

## Steps

1. Create a practice project or reuse your Week 01 practice app: `flutter create layout_practice`, then `cd layout_practice`.
2. Open `lib/main.dart` and replace the whole file with the complete code below.
3. Run the app on the emulator. You should see a top label, a row with three colored cards, and a bottom label.
4. Change `MainAxisAlignment.spaceEvenly` to `spaceBetween`, save, and hot reload. Describe what moved.
5. Change `CrossAxisAlignment.center` on the outer `Column` to `stretch` and hot reload. What happened?
6. Try the `Expanded` experiment below. Watch the row shrink and grow.
7. Make the row overflow on purpose: replace `Expanded` with fixed-width `SizedBox(width: 160)` cards. Read the console message, then undo it.

### Full code

```kotlin title="lib/main.dart"
import 'package:flutter/material.dart';

void main() {
  runApp(const LayoutPracticeApp());
}

class LayoutPracticeApp extends StatelessWidget {
  const LayoutPracticeApp({super.key});

  @override
  Widget build(BuildContext context) {
    return const MaterialApp(
      debugShowCheckedModeBanner: false,
      home: LayoutPracticePage(),
    );
  }
}

class LayoutPracticePage extends StatelessWidget {
  const LayoutPracticePage({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Layout Practice')),
      body: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          crossAxisAlignment: CrossAxisAlignment.center,
          children: [
            const Text('Top', style: TextStyle(fontSize: 20)),
            const SizedBox(height: 16),
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceEvenly,
              children: const [
                Expanded(child: _Box(label: 'Left', color: Colors.indigo)),
                SizedBox(width: 12),
                Expanded(child: _Box(label: 'Middle', color: Colors.teal)),
                SizedBox(width: 12),
                Expanded(child: _Box(label: 'Right', color: Colors.deepOrange)),
              ],
            ),
            const SizedBox(height: 16),
            const Text('Bottom', style: TextStyle(fontSize: 20)),
          ],
        ),
      ),
    );
  }
}

class _Box extends StatelessWidget {
  const _Box({required this.label, required this.color});

  final String label;
  final Color color;

  @override
  Widget build(BuildContext context) {
    return Container(
      height: 90,
      alignment: Alignment.center,
      decoration: BoxDecoration(
        color: color,
        borderRadius: BorderRadius.circular(12),
      ),
      child: Text(
        label,
        style: const TextStyle(color: Colors.white, fontWeight: FontWeight.bold),
      ),
    );
  }
}
```

### The `Expanded` experiment

```kotlin title="Compare Expanded and Flexible"
Row(
  children: [
    Expanded(flex: 2, child: _Box(label: 'flex 2', color: Colors.indigo)),
    const SizedBox(width: 12),
    Expanded(flex: 1, child: _Box(label: 'flex 1', color: Colors.teal)),
  ],
)
```

The first box is twice as wide as the second. Change `flex: 2` to `flex: 3` and hot reload.

## Expected output

- A white screen with the app bar **Layout Practice**.
- The word **Top**, a row of three colored rounded boxes (Left, Middle, Right), and the word **Bottom**, grouped in the center.
- After the experiment, a wide **flex 2** box and a narrow **flex 1** box.
- When you use fixed widths that are too large, stripes appear at the right edge and the console names a right overflow.

## Checkpoints

Check each item before you continue:

- ✓ The three boxes share the row evenly and have 12 pixels between them.
- ✓ You can explain why `SizedBox(width: 12)` is placed between the boxes, not inside them.
- ✓ You saw an overflow message and fixed it.
- ✓ You can say what `flex` changes.
- ✓ You can name the main axis and the cross axis of a `Row`.

## Common problems and fixes

| Symptom | Cause | Fix |
| --- | --- | --- |
| `RenderFlex children have non-zero flex but incoming width constraints are unbounded` | `Expanded` is inside a `Row` with no width limit, such as a horizontal scroll view. | Remove the horizontal scroll view, or give the row a bounded width. |
| Right overflow in a `Row` | The children are wider than the screen. | Wrap text or cards in `Expanded`, or reduce sizes. |
| Bottom overflow in a `Column` | Content is taller than the screen. | Wrap the body in `SingleChildScrollView`. |
| Boxes are not centered vertically | The `Column` is not centered in the screen. | Add `mainAxisAlignment: MainAxisAlignment.center` to the outer `Column`. |
| `const` error on the `Row` | A child is not constant. | Remove `const` from the `Row` and put it on each literal child instead. |

## Practice

Do at least three of these:

1. Add a fourth box to the row. Check that all four still fit.
2. Wrap the outer `Column` in a `SingleChildScrollView` and set the body padding to `EdgeInsets.all(40)`. Does it still look right on a small screen?
3. Replace `spaceEvenly` with `center` and add a `SizedBox(width: 12)` between children. Compare the two results.
4. Give the second box `Expanded(flex: 2, child: ...)`. Describe the new widths.

## Key takeaways

- `Column` is top to bottom; `Row` is left to right.
- `MainAxisAlignment` works along the main axis; `CrossAxisAlignment` works across it.
- `Expanded` fills free space and takes a `flex` factor; `Flexible` takes only what it needs.
- `SingleChildScrollView` fixes a `Column` that is too tall.
- Never ignore overflow stripes: something is hidden.

Next: [Learning Activity 2: Reusable Widgets →](/docs/course/week02/prepare-2)
