---
title: "Learning Activity 2: Widgets and Hot Reload"
sidebar_label: "Activity 2"
---

*Week 01 · Middle of Week · Learning Activity 2*

**Project link:** Milestone 1 asks for an icon, a custom color, and a clean welcome screen. In this activity you learn the widget composition and the hot reload habit that you need to build and refine that screen.

Change the user interface while the app runs, and see each change on the emulator without a full rebuild. You also learn the difference between hot reload and hot restart, and how to structure a small screen.

## Learning objectives

By the end of this activity you can:

- ✓ Compose widgets: `MaterialApp` > `Scaffold` > `AppBar` > `Center` > `Column` > children.
- ✓ Use `const` for widgets that never change.
- ✓ Add spacing with `SizedBox` and padding with `EdgeInsets`.
- ✓ Use hot reload (`r`) and hot restart (`R`) at the right time.
- ✓ Explain what a `StatelessWidget` does and when to make a new one.

## Concept: widgets are configuration, not pixels

A widget is a small Dart object that describes what part of the screen should look like. Widgets are cheap: a `build()` method can run many times in a minute. Flutter compares the new tree with the old tree and updates only what changed.

Widgets fall into a few common kinds:

| Kind | Examples | Job |
| --- | --- | --- |
| Structure | `MaterialApp`, `Scaffold`, `Column`, `Row`, `Center` | Place other widgets. |
| Display | `Text`, `Icon`, `Image`, `Card`, `CircleAvatar` | Show content. |
| Layout detail | `Padding`, `SizedBox`, `Expanded` | Add space and control size. |
| Input | `ElevatedButton`, `TextField`, `Checkbox` | Let the user act. You use these in Week 03. |

A widget that has no children is called a leaf widget, for example `Text` or `Icon`. A widget that has `child` or `children` is a parent widget, for example `Center`, `Column`, or `Card`.

## Concept: `const`, spacing, and alignment

- `const` tells Dart that a widget is fixed at compile time. Use it when a widget has only literal values. It keeps the code clear and helps Flutter skip rebuilds.
- `SizedBox(height: 16)` adds empty space between children of a `Column`. Use `width` for a `Row`.
- `Padding(padding: EdgeInsets.all(24), child: ...)` adds space inside the widget's edges.
- `EdgeInsets.all(16)` is the same on all sides. `EdgeInsets.symmetric(horizontal: 20, vertical: 8)` sets two directions. `EdgeInsets.only(left: 12)` sets one side.
- `MainAxisAlignment` places children along the main axis: a `Column` is vertical, a `Row` is horizontal. Common values: `start`, `center`, `end`, `spaceBetween`, `spaceEvenly`.
- `CrossAxisAlignment` places children across the other axis. Common values: `start`, `center`, `end`, `stretch`.

## Concept: hot reload vs hot restart

| Feature | Key | What happens | State | When to use |
| --- | --- | --- | --- | --- |
| Hot reload | `r` | Changed `build()` code is compiled and widgets are rebuilt. | Kept | After UI, text, color, or style changes. |
| Hot restart | `R` | The app restarts from `main()`. | Reset | After you change fields, `initState`, constructors, or imports. |
| Full rebuild | `flutter run` again | The app is compiled and reinstalled. | Reset | After you change `pubspec.yaml`, assets, or native files. |

## Steps

1. Stay in `hello_android` from Activity 1. Run `flutter run` if the app is not running.
2. Open `lib/main.dart`. Find the `body:` of the `Scaffold`.
3. Replace the `body` with the code below. It uses a `Center`, a `Column`, an `Icon`, a `Text`, and a `SizedBox`.
4. Save the file and press `r`. The emulator updates in about a second.
5. Change the icon color to `Colors.teal`. Save and press `r` again.
6. Change the font size to `30`. Save and press `r`. Notice that the app keeps its scroll position and other state.
7. Add a `Card` around the column as shown in the second block. Hot reload.
8. Press `R` for a hot restart. The app resets completely. Note the difference.
9. Change `main()` to rename the app title, then press `R`. Hot reload alone cannot change `main()`.

### Step 3: the new body

```kotlin title="Replace the body of the Scaffold"
body: const Center(
  child: Column(
    mainAxisAlignment: MainAxisAlignment.center,
    children: [
      Icon(Icons.android, size: 72, color: Colors.green),
      SizedBox(height: 16),
      Text(
        'Hello, Android!',
        style: TextStyle(fontSize: 24, fontWeight: FontWeight.w600),
      ),
      SizedBox(height: 6),
      Text(
        'Built with Flutter',
        style: TextStyle(fontSize: 16, color: Colors.grey),
      ),
    ],
  ),
),
```

### Step 7: wrap it in a Card

```kotlin title="Body with a Card"
body: Center(
  child: Card(
    margin: const EdgeInsets.all(24),
    child: Padding(
      padding: const EdgeInsets.all(24),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: const [
          Icon(Icons.android, size: 72, color: Colors.green),
          SizedBox(height: 16),
          Text(
            'Hello, Android!',
            style: TextStyle(fontSize: 24, fontWeight: FontWeight.w600),
          ),
          SizedBox(height: 6),
          Text(
            'Built with Flutter',
            style: TextStyle(fontSize: 16, color: Colors.grey),
          ),
        ],
      ),
    ),
  ),
),
```

:::tip Why `mainAxisSize: MainAxisSize.min`?

A `Column` takes all the height it can get by default. Inside a `Card`, that would stretch the card to the full screen height. `MainAxisSize.min` makes the column as small as its children.

:::

## Expected output

- The emulator shows an Android robot icon, a bold greeting, and a gray subtitle, all centered vertically and horizontally.
- After step 7, the same content sits inside a white rounded card with a soft shadow.
- Each save and `r` updates the screen in about one second, and the terminal prints `Reloaded ... libraries`.
- After `R`, the app starts again from `main()`.

## Checkpoints

Check each item before you continue:

- ✓ You changed a color and a font size and saw both with hot reload.
- ✓ You added a `Card` and the column does not stretch to the bottom of the screen.
- ✓ You can explain why `const` is on the `Column` in the second block.
- ✓ You can say when to press `R` instead of `r`.
- ✓ You can point to the parent and the children in the widget tree.

## Common problems and fixes

| Symptom | Cause | Fix |
| --- | --- | --- |
| `The argument type 'List<Widget>' can't be assigned...` | `const` is on a widget whose children are not all constant. | Remove the `const` on the parent, or add `const` to each literal child. |
| Yellow and black stripes at the edge | A `Column` or `Row` is too tall or too wide for its parent. | Use `mainAxisSize.min`, wrap in `SingleChildScrollView`, or remove fixed sizes. |
| The card fills the whole screen | `Column` uses the default `MainAxisSize.max`. | Add `mainAxisSize: MainAxisSize.min` to the `Column`. |
| Change does nothing after reload | The change is not in `build()` or the file is not saved. | Save the file and press `r`, or press `R` for state and constructor changes. |
| `Reload was rejected` | Constructor or field changes need a restart. | Press `R`. |

## Practice

Do at least three of these:

1. Add a second `Icon` with a different color beside the first, using a `Row`.
2. Replace the gray subtitle with your own short motto.
3. Add an `ElevatedButton` with an empty `onPressed: () {}`. It does nothing yet; in Week 03 it will change state.
4. Set `crossAxisAlignment: CrossAxisAlignment.start` on the `Column` and describe what moves.

## Key takeaways

- A screen is a tree of widgets, and `build()` describes that tree.
- `const` widgets are fixed at compile time; use them for literal values.
- Use `SizedBox` and `Padding` for space, and alignment to place children.
- `r` reloads UI changes and keeps state; `R` restarts the app and resets state.

Next: [Quiz: Flutter Foundations →](/docs/course/week01/check-understanding)
