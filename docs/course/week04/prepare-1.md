---
title: "Learning Activity 1: Routes with Navigator"
sidebar_label: "Activity 1"
---

*Week 04 · Middle of Week · Learning Activity 1*

**Project link:** StudyTrack Milestone 4 has three screens: a subjects list, a subject detail screen, and an add form. This activity teaches you how screens open and how you move back, which you need for [Milestone 4](/docs/course/week04/project).

Open a details screen from a button and return to the home screen.

## Learning objectives

By the end of this activity you can:

- ✓ Explain what a route is and how the Navigator stack works.
- ✓ Push a new route with `Navigator.push` and `MaterialPageRoute`.
- ✓ Go back with `Navigator.pop`, the app bar arrow, or the system back button.
- ✓ Choose between the `push` style (one screen at a time) and a `home` swap.
- ✓ Read the Navigator history in the Flutter DevTools or with `debugPrint`.

## Concept: routes and the Navigator stack

Everything you see on screen is a route. A route is usually a screen built by a widget such as `HomePage` or `DetailsPage`.

The `Navigator` is a stack of routes. A stack follows last in, first out:

```plaintext
push DetailsPage       →   stack: [ HomePage, DetailsPage ]
                          screen shows DetailsPage

pop                     →   stack: [ HomePage ]
                          screen shows HomePage again
```

| Action | Method | Where you call it |
| --- | --- | --- |
| Open a screen | `Navigator.push(context, MaterialPageRoute(...))` | In the screen you are on |
| Go back | `Navigator.pop(context)` | In the screen on top |
| Go back and return a value | `Navigator.pop(context, value)` | In the screen on top |

`MaterialApp(home: ...)` creates the first route in the stack. When you push a route, the new screen covers the old one. The old screen stays in memory, so its state is kept when you come back.

## Concept: the `push` code

```kotlin title="Open a screen from a button"
ElevatedButton(
  onPressed: () {
    Navigator.push(
      context,
      MaterialPageRoute(builder: (context) => const DetailsPage()),
    );
  },
  child: const Text('Open details'),
),
```

Read it in parts:

| Part | Meaning |
| --- | --- |
| `onPressed: () { ... }` | The callback that runs on tap. |
| `Navigator.push(context, ...)` | Asks the Navigator nearest to `context` to push a route. |
| `MaterialPageRoute(builder: ...)` | Builds the route with the Material page transition (slides in from the side or fades). |
| `(context) => const DetailsPage()` | The builder returns the widget for the new screen. It runs when the route needs the screen. |

On iOS, `MaterialPageRoute` gives the back-swipe gesture. On Android, it slides up or fades. You get the back arrow in the `AppBar` automatically when there is a route below.

## Concept: three ways to go back

1. **The app bar back arrow.** Appears when the route can pop.
2. **The Android system back button or gesture.** Works with the Navigator, the same as `pop`.
3. **Your own button.** Calls `Navigator.pop(context)`.

If a screen should not go back, for example a login or onboarding screen, you can use `Navigator.pushReplacement` instead. It replaces the top route, so the stack never grows. In this course, the add form returns its result with `pop`, so use `push` there.

:::tip `context` matters

`Navigator.push(context, ...)` needs a `context` that is under a `Navigator` (under `MaterialApp`). Every `build(BuildContext context)` has one. If you see an error like "No Navigator found", you are using a context above `MaterialApp` or a context from a disposed widget.

:::

## Steps

1. Create a practice project: `flutter create navigation_demo`, then `cd navigation_demo`.
2. Create `lib/details_page.dart` with the `DetailsPage` class from the code below.
3. Replace `lib/main.dart` with the full code below. It builds a home screen with a button that pushes `DetailsPage`.
4. Run on the emulator and tap **Open details**. The details screen appears. Tap the app bar back arrow.
5. Tap **Open details** again, then use the Android back button (or the emulator's back arrow in its side toolbar). You return home.
6. Tap **Open details**, then tap **Go back** on the details screen. That button calls `Navigator.pop`.
7. Add `debugPrint('Opened details')` inside the `onPressed` before the push. Watch the terminal.
8. Hot restart (`R`) and repeat step 4. Anything work differently? A new route is built each time you push, so the screen starts fresh.

### `lib/details_page.dart`

```kotlin title="lib/details_page.dart"
import 'package:flutter/material.dart';

class DetailsPage extends StatelessWidget {
  const DetailsPage({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Details')),
      body: Center(
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            const Icon(Icons.pageview, size: 56, color: Colors.indigo),
            const SizedBox(height: 12),
            const Text('This is the details screen.'),
            const SizedBox(height: 16),
            ElevatedButton(
              onPressed: () => Navigator.pop(context),
              child: const Text('Go back'),
            ),
          ],
        ),
      ),
    );
  }
}
```

### `lib/main.dart`

```kotlin title="lib/main.dart"
import 'package:flutter/material.dart';
import 'details_page.dart';

void main() {
  runApp(const NavDemoApp());
}

class NavDemoApp extends StatelessWidget {
  const NavDemoApp({super.key});

  @override
  Widget build(BuildContext context) {
    return const MaterialApp(
      debugShowCheckedModeBanner: false,
      home: HomePage(),
    );
  }
}

class HomePage extends StatelessWidget {
  const HomePage({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Home')),
      body: Center(
        child: ElevatedButton.icon(
          icon: const Icon(Icons.arrow_forward),
          label: const Text('Open details'),
          onPressed: () {
            debugPrint('Opened details');
            Navigator.push(
              context,
              MaterialPageRoute(builder: (context) => const DetailsPage()),
            );
          },
        ),
      ),
    );
  }
}
```

## Expected output

- A home screen with the title **Home** and a button labeled **Open details**.
- Tapping the button slides in a screen titled **Details** with a back arrow.
- The back arrow, the Android back button, and the **Go back** button all return you to the home screen.
- The terminal prints `Opened details` once per tap.
- On the details screen, pushing is not possible (no button there), so you simply return.

## Checkpoints

Check each item before you continue:

- ✓ You opened the details screen with a button.
- ✓ All three ways to go back work.
- ✓ You can explain why the back arrow appears on the details screen and not on the home screen.
- ✓ You can draw the stack before and after a push.
- ✓ You did not use `Navigator.pop` on the home screen, which has nothing below it.

## Common problems and fixes

| Symptom | Cause | Fix |
| --- | --- | --- |
| `Navigator operation requested with a context that does not include a Navigator` | The `context` used is above `MaterialApp`, for example from `runApp` or a widget outside it. | Call `Navigator.push` from a widget inside `MaterialApp`, such as the home screen. |
| `Route settings did not have a name` (rare) | Some plugins expect named routes. | Not needed in this course; ignore unless a plugin asks for it. |
| Back arrow shows a blank screen after pop | Nothing was pushed; the app has a single route. | Push the route before you use pop. |
| The details screen keeps old data after re-push | It is rebuilt on each push, so it should not. If it does, you are using a global variable. | Keep data in the widget's state or pass it through the constructor. |
| `setState() called after dispose()` | The screen called `setState` after it was popped. | For async work, check `if (!mounted) return;` after `await`. |

## Practice

Do at least three of these:

1. Add a second button on the home screen that opens a different screen, for example an `AboutPage` with one note.
2. On `DetailsPage`, add a button that pushes a third screen (`MorePage`). Check that back returns through all three.
3. Store a counter in the home screen state, go to details, and come back. Confirm the counter is still there.
4. Replace `MaterialPageRoute` with a second `DetailsPage` push before the first one is closed (double tap fast). Watch the stack grow when you press back twice.

## Key takeaways

- A route is a screen; the Navigator keeps a stack of routes.
- `Navigator.push` adds a route; `Navigator.pop` removes the top route.
- `MaterialPageRoute` builds a screen and gives the platform transition and the back arrow.
- Screens below the top route stay alive, so their state is kept.
- Use `pushReplacement` only when the old screen should not stay in the stack.

Next: [Learning Activity 2: Passing Data Between Screens →](/docs/course/week04/prepare-2)
