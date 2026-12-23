---
title: "Code-along: Tip Calculator"
sidebar_label: "Code-along"
---

*Week 03 · Middle of Week · Code-along*

Build a complete tip calculator app. The tip and the total update as the user types a bill amount and moves a slider. This is the same pattern as the StudyTrack Focus Tracker: a text field for a number, a control that changes state, and a message that updates on every change.

## What you will build

- One screen with a bill amount field, a tip percent slider from 0 to 30, and results for tip and total.
- All results update live as the user types or moves the slider.
- A friendly hint when the bill amount is empty or not a valid number.
- A split control? Not yet. The challenge adds the split.

## Concepts used

- `StatefulWidget` and the State class.
- `TextEditingController` with `keyboardType: TextInputType.number`.
- `double.tryParse` and `?.` with `??`.
- `setState` on text change (`onChanged`) and slider change (`onChanged`).
- `dispose()` for the controller.
- `toStringAsFixed(2)` to format money.

## Steps

1. Create a practice project: `flutter create tip_calculator`, then `cd tip_calculator`.
2. Open `lib/main.dart` and replace the whole file with the full code below.
3. Run the app on the emulator. The bill starts at 50 and the tip at 15%.
4. Move the slider. The tip and total change while you drag.
5. Type `100` in the bill field. Check that the tip is 15.00 and the total is 115.00.
6. Clear the field. Read the hint message. Then type `abc`. The hint stays and the app does not crash.
7. Type `0`. Tip and total are 0.00. This is a valid input.
8. Try the challenge: split the total three ways.

## Full code

```kotlin title="lib/main.dart"
import 'package:flutter/material.dart';

void main() {
  runApp(const TipApp());
}

class TipApp extends StatelessWidget {
  const TipApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Tip Calculator',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(seedColor: Colors.teal),
        useMaterial3: true,
      ),
      home: const TipCalculatorPage(),
    );
  }
}

class TipCalculatorPage extends StatefulWidget {
  const TipCalculatorPage({super.key});

  @override
  State<TipCalculatorPage> createState() => _TipCalculatorPageState();
}

class _TipCalculatorPageState extends State<TipCalculatorPage> {
  final _billController = TextEditingController(text: '50');
  double _tipPercent = 15;

  @override
  void dispose() {
    _billController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final bill = double.tryParse(_billController.text.trim());
    final isValid = bill != null && bill >= 0;
    final tip = isValid ? bill * _tipPercent / 100 : 0.0;
    final total = isValid ? bill + tip : 0.0;

    return Scaffold(
      appBar: AppBar(title: const Text('Tip Calculator')),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(24),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            TextField(
              controller: _billController,
              keyboardType: const TextInputType.numberWithOptions(decimal: true),
              decoration: const InputDecoration(
                labelText: 'Bill amount',
                prefixText: '\$ ',
                border: OutlineInputBorder(),
              ),
              onChanged: (_) => setState(() {}),
            ),
            const SizedBox(height: 24),
            Text(
              'Tip: ${_tipPercent.round()}%',
              style: const TextStyle(fontSize: 18, fontWeight: FontWeight.w600),
            ),
            Slider(
              value: _tipPercent,
              min: 0,
              max: 30,
              divisions: 6,
              label: '${_tipPercent.round()}%',
              onChanged: (value) => setState(() => _tipPercent = value),
            ),
            const SizedBox(height: 16),
            if (!isValid)
              const Text(
                'Enter a bill amount to see the tip.',
                style: TextStyle(color: Colors.grey, fontSize: 16),
              )
            else ...[
              _ResultRow(label: 'Tip', amount: tip),
              const SizedBox(height: 8),
              _ResultRow(label: 'Total', amount: total, emphasize: true),
            ],
          ],
        ),
      ),
    );
  }
}

class _ResultRow extends StatelessWidget {
  const _ResultRow({
    required this.label,
    required this.amount,
    this.emphasize = false,
  });

  final String label;
  final double amount;
  final bool emphasize;

  @override
  Widget build(BuildContext context) {
    return Row(
      mainAxisAlignment: MainAxisAlignment.spaceBetween,
      children: [
        Text(label, style: const TextStyle(fontSize: 18)),
        Text(
          '\$${amount.toStringAsFixed(2)}',
          style: TextStyle(
            fontSize: emphasize ? 28 : 20,
            fontWeight: emphasize ? FontWeight.bold : FontWeight.w500,
          ),
        ),
      ],
    );
  }
}
```

## How the code works

| Part | Explanation |
| --- | --- |
| `_billController = TextEditingController(text: '50')` | Starts the field with 50. The text is a string. |
| `double.tryParse(...)` | Returns a number or `null`. The app never crashes on bad text. |
| `isValid` | True only when the bill is a number and not negative. |
| `onChanged: (_) => setState(() {})` | On every keystroke, rebuild. `build()` re-reads the text and recomputes tip and total. |
| `Slider` | `divisions: 6` gives whole steps: 0, 5, 10, 15, 20, 25, 30. |
| `if (!isValid) ... else ...[ ... ]` | Collection-if picks between a hint and the result rows. |
| `_ResultRow` | A private reusable widget for one label-and-amount line. `emphasize` has a default value. |
| `toStringAsFixed(2)` | Formats a double with two decimals, such as `7.50`. |

:::tip Why pass an empty callback to `setState`?

In this app the bill text is the state: it lives in the controller. Calling an empty `setState` tells Flutter to rebuild, and `build()` reads the new text. It is a simple and safe pattern for derived values.

:::

## Expected output

- An app bar titled **Tip Calculator**.
- A bill field with a `$` prefix, a tip slider labeled **Tip: 15%**, and two result rows.
- With the default bill of 50 and 15%: **Tip $7.50** and **Total $57.50** in bold, large text.
- Dragging the slider to 30% shows **Tip $15.00** and **Total $65.00**.
- Clearing the field shows **Enter a bill amount to see the tip.** and no amounts.

## Checkpoints

Check each item before you continue:

- ✓ Typing a bill updates the results on every keystroke.
- ✓ Moving the slider updates the percent, tip, and total.
- ✓ Empty and non-number input shows the hint and does not crash.
- ✓ `0` shows `$0.00` and is treated as valid.
- ✓ `_ResultRow` is used twice, and the controller is disposed.

## Common problems and fixes

| Symptom | Cause | Fix |
| --- | --- | --- |
| `type 'Null' is not a subtype of type 'double'` | You used `double.parse` on empty text. | Use `double.tryParse` and a null check. |
| Results do not change while typing | Missing `onChanged: (_) => setState(() {})`. | Add it to the `TextField`. |
| The slider jumps by 2.5 | `divisions` is missing. | Set `divisions: 6` for steps of 5. |
| Keyboard covers the results | The column is not scrollable. | Keep the body inside `SingleChildScrollView`. |
| `setState` error on the slider | You call `setState` but the state does not change. | Change a field inside it: `setState(() => _tipPercent = value)`. |

## Challenge

Do at least one:

1. Split the total three ways between people with a `Row`: show each person's share, formatted to two decimals.
2. Add `%` chips for 10, 15, 20, and 25 that set `_tipPercent` when tapped.
3. Round the tip up to the nearest whole peso or dollar with `.ceilToDouble()` and show the rounded total.
4. Show a small warning color on the total when the total is more than 100.

:::info Submitting the code-along

Keep the project folder and one screenshot for your journal. In the project, build your own version: see [Milestone 3](/docs/course/week03/project).

:::

Next: [Project: StudyTrack Focus Tracker →](/docs/course/week03/project)
