---
title: "Code-along: Weather Card"
sidebar_label: "Code-along"
---

*Week 02 · Middle of Week · Code-along*

Build a complete static weather card app with a current temperature and a three-day forecast row. The card uses the same layout skills as the StudyTrack dashboard: a centered card, a column of content, a row of reusable items, and text that must not overflow.

## What you will build

- One screen with a card in the center.
- Inside the card: city name, a large weather icon, the temperature, a short condition line, and a row of three forecast days.
- A private `_Day` widget class used three times.
- A layout that survives long text and a small screen.

## Concepts used

- `Center`, `Card`, `Padding`, `Column`, `Row`, `SizedBox`, `Text`, `Icon`.
- `Expanded` to keep the forecast row from overflowing.
- A private reusable widget class with a `required` constructor.

## Steps

1. Create a practice project: `flutter create weather_card`, then `cd weather_card`.
2. Open `lib/main.dart` and replace the whole file with the full code below.
3. Run the app on the emulator. Check the card against the expected output.
4. Change the city to your town and the temperature to a value you like. Hot reload.
5. Make the condition line much longer, for example repeat the sentence twice. Hot reload and watch the text wrap. If it overflows, wrap the `Text` in `Expanded` or let it wrap inside the column.
6. Rotate or resize the emulator. Fix any overflow with `SingleChildScrollView` or smaller sizes.
7. Try the challenge at the end.

## Full code

```kotlin title="lib/main.dart"
import 'package:flutter/material.dart';

void main() {
  runApp(const WeatherApp());
}

class WeatherApp extends StatelessWidget {
  const WeatherApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Weather Card',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(seedColor: Colors.blue),
        useMaterial3: true,
      ),
      home: const WeatherPage(),
    );
  }
}

class WeatherPage extends StatelessWidget {
  const WeatherPage({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Weather Card')),
      body: Center(
        child: SingleChildScrollView(
          padding: const EdgeInsets.all(24),
          child: Card(
            elevation: 3,
            child: Padding(
              padding: const EdgeInsets.all(24),
              child: Column(
                mainAxisSize: MainAxisSize.min,
                children: const [
                  Text(
                    'Rexburg, ID',
                    style: TextStyle(fontSize: 20, fontWeight: FontWeight.w600),
                  ),
                  SizedBox(height: 8),
                  Icon(Icons.wb_sunny, size: 72, color: Colors.orange),
                  SizedBox(height: 4),
                  Text(
                    '72°F',
                    style: TextStyle(fontSize: 48, fontWeight: FontWeight.bold),
                  ),
                  Text(
                    'Sunny · Wind 4 mph',
                    textAlign: TextAlign.center,
                    style: TextStyle(color: Colors.grey),
                  ),
                  SizedBox(height: 20),
                  Row(
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      _Day(day: 'Mon', icon: Icons.wb_sunny, temp: '70°'),
                      SizedBox(width: 24),
                      _Day(day: 'Tue', icon: Icons.cloud, temp: '66°'),
                      SizedBox(width: 24),
                      _Day(day: 'Wed', icon: Icons.grain, temp: '61°'),
                    ],
                  ),
                ],
              ),
            ),
          ),
        ),
      ),
    );
  }
}

class _Day extends StatelessWidget {
  const _Day({required this.day, required this.icon, required this.temp});

  final String day;
  final IconData icon;
  final String temp;

  @override
  Widget build(BuildContext context) {
    return Column(
      mainAxisSize: MainAxisSize.min,
      children: [
        Text(day, style: const TextStyle(fontWeight: FontWeight.w600)),
        const SizedBox(height: 4),
        Icon(icon, size: 24, color: Colors.blueGrey),
        const SizedBox(height: 4),
        Text(temp),
      ],
    );
  }
}
```

## How the code works

| Part | Explanation |
| --- | --- |
| `SingleChildScrollView` | Lets the card scroll if the screen is short, so the `Column` never overflows vertically. |
| Outer `Column(mainAxisSize: min)` | Stacks the city, icon, temperature, condition, and forecast row; the card shrinks to fit the content. |
| `Row(mainAxisSize: min)` | Places the three `_Day` widgets side by side, centered in the card. |
| `_Day` | A private reusable widget. One class, three uses, each with its own day, icon, and temperature. |
| `const` list of children | All values are literals, so the whole list can be constant. |

:::tip Private classes for local widgets

Start a widget class name with `_` when only this file uses it: `_Day` lives inside `main.dart`. When another file needs it, remove the underscore and move it to `lib/widgets/`.

:::

## Expected output

- An app bar titled **Weather Card**.
- A raised card centered on the screen with **Rexburg, ID**, an orange sun, **72°F** in large bold text, and the gray condition line.
- A forecast row with three columns: day, icon, and temperature.
- When you make the condition long, it wraps to a second line instead of overflowing.
- On a small screen or in landscape, the card scrolls instead of showing stripes.

## Checkpoints

Check each item before you continue:

- ✓ The card is centered and is not taller than its content.
- ✓ The three forecast columns are evenly spaced and aligned.
- ✓ `_Day` is defined once and used three times.
- ✓ No overflow stripes in portrait or landscape.
- ✓ You can explain why the outer `Column` has `mainAxisSize: MainAxisSize.min`.

## Common problems and fixes

| Symptom | Cause | Fix |
| --- | --- | --- |
| Bottom overflow in landscape | The card is taller than the screen. | Keep the body inside `SingleChildScrollView`, as in the code. |
| Forecast row overflows on a narrow screen | The columns plus the 24-pixel gaps are too wide. | Reduce the gaps to 12, or wrap each `_Day` in `Expanded`. |
| `const` error in the `children` list | One child is not a constant expression. | Remove `const` from the list and add `const` to the literal children only. |
| Card fills the screen height | The `Column` uses `MainAxisSize.max`. | Set `mainAxisSize: MainAxisSize.min`. |
| Text is cut off with three dots | The text is inside a widget that limits lines. | Remove `maxLines` or let it wrap inside the column. |

## Challenge

Do at least one:

1. Add a small alert badge between the city and the sun icon: a rounded `Container` with text such as **Heat advisory**.
2. Add a second row of three days, using the same `_Day` widget, for Thursday to Saturday.
3. Add a `high / low` line under each day's temperature. Update `_Day` with two more `required` fields.

:::info Submitting the code-along

Keep the project folder and one screenshot for your journal. In the project, build your own version: see [Milestone 2](/docs/course/week02/project).

:::

Next: [Project: StudyTrack Dashboard Layout →](/docs/course/week02/project)
