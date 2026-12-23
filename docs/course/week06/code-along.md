---
title: "Code-along: Quote of the Day"
sidebar_label: "Code-along"
---

*Week 06 · Middle of Week · Code-along*

Build a complete app that shows a random quote from a public API and a button to get a new one. It handles loading, error, and retry. This is the same screen pattern as StudyTrack's Resources screen, scaled down to one item.

## What you will build

- A `Quote` model with a `fromJson` factory.
- A `fetchQuote()` function that calls `https://dummyjson.com/quotes/random`.
- A screen with a `FutureBuilder<Quote>`, a **New quote** button, and a **Retry** button on error.
- A history list of the last five quotes shown below the current one.

## Concepts used

- `http.get`, `statusCode`, `jsonDecode`, `fromJson`.
- `FutureBuilder<T>` with waiting, error, and data states.
- Creating a `Future` in `initState`, and replacing it in `setState`.
- `ListView` inside a `Column` with `Expanded`.

## Steps

1. Create a practice project: `flutter create quote_app`, then `cd quote_app`.
2. Run `flutter pub add http`.
3. Add the internet permission to `android/app/src/main/AndroidManifest.xml` (see Activity 2).
4. Replace `lib/main.dart` with the full code below.
5. Run the app. A spinner appears, then a random quote.
6. Tap the floating refresh button several times. Each tap loads a new quote and adds the previous one to the history (up to five).
7. Open the emulator's network settings and turn off Wi-Fi and mobile data. Tap refresh. The error state shows with **Retry**. Turn the network on and tap **Retry**.
8. Try the challenge: show a loading label with the app bar title.

## Full code

```kotlin title="lib/main.dart"
import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;

void main() {
  runApp(const QuoteApp());
}

class Quote {
  const Quote({required this.text, required this.author});

  factory Quote.fromJson(Map<String, dynamic> json) {
    return Quote(
      text: json['quote'] as String,
      author: json['author'] as String,
    );
  }

  final String text;
  final String author;
}

Future<Quote> fetchQuote() async {
  final response =
      await http.get(Uri.parse('https://dummyjson.com/quotes/random'));
  if (response.statusCode != 200) {
    throw Exception('Request failed: ${response.statusCode}');
  }
  return Quote.fromJson(jsonDecode(response.body) as Map<String, dynamic>);
}

class QuoteApp extends StatelessWidget {
  const QuoteApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Quote of the Day',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(seedColor: Colors.deepOrange),
        useMaterial3: true,
      ),
      home: const QuotePage(),
    );
  }
}

class QuotePage extends StatefulWidget {
  const QuotePage({super.key});

  @override
  State<QuotePage> createState() => _QuotePageState();
}

class _QuotePageState extends State<QuotePage> {
  late Future<Quote> _quoteFuture;
  final List<Quote> _history = [];
  Quote? _current;

  @override
  void initState() {
    super.initState();
    _quoteFuture = fetchQuote();
  }

  void _loadNewQuote() {
    if (_current != null) {
      setState(() {
        _history.insert(0, _current!);
        if (_history.length > 5) {
          _history.removeLast();
        }
      });
    }
    setState(() {
      _current = null;
      _quoteFuture = fetchQuote();
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Quote of the Day')),
      body: FutureBuilder<Quote>(
        future: _quoteFuture,
        builder: (context, snapshot) {
          if (snapshot.connectionState == ConnectionState.waiting) {
            return const Center(child: CircularProgressIndicator());
          }
          if (snapshot.hasError) {
            return Center(
              child: Padding(
                padding: const EdgeInsets.all(24),
                child: Column(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    const Icon(Icons.cloud_off, size: 48, color: Colors.grey),
                    const SizedBox(height: 12),
                    const Text('Could not load a quote.'),
                    const SizedBox(height: 4),
                    Text(
                      '${snapshot.error}',
                      textAlign: TextAlign.center,
                      style: const TextStyle(fontSize: 12, color: Colors.grey),
                    ),
                    const SizedBox(height: 16),
                    ElevatedButton.icon(
                      onPressed: _loadNewQuote,
                      icon: const Icon(Icons.refresh),
                      label: const Text('Retry'),
                    ),
                  ],
                ),
              ),
            );
          }
          final quote = snapshot.data!;
          _current = quote; // remember for history on the next load
          return ListView(
            padding: const EdgeInsets.all(16),
            children: [
              Card(
                child: Padding(
                  padding: const EdgeInsets.all(24),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      const Icon(Icons.format_quote,
                          size: 40, color: Colors.deepOrange),
                      const SizedBox(height: 8),
                      Text(
                        quote.text,
                        style: const TextStyle(
                          fontSize: 20,
                          height: 1.4,
                          fontWeight: FontWeight.w500,
                        ),
                      ),
                      const SizedBox(height: 12),
                      Align(
                        alignment: Alignment.centerRight,
                        child: Text(
                          '— ${quote.author}',
                          style: const TextStyle(color: Colors.grey),
                        ),
                      ),
                    ],
                  ),
                ),
              ),
              if (_history.isNotEmpty) ...[
                const SizedBox(height: 24),
                const Text(
                  'Recent quotes',
                  style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold),
                ),
                const SizedBox(height: 8),
                for (final old in _history)
                  ListTile(
                    dense: true,
                    leading: const Icon(Icons.history, size: 20),
                    title: Text(
                      old.text,
                      maxLines: 2,
                      overflow: TextOverflow.ellipsis,
                    ),
                    subtitle: Text(old.author),
                  ),
              ],
            ],
          );
        },
      ),
      floatingActionButton: FloatingActionButton.extended(
        onPressed: _loadNewQuote,
        icon: const Icon(Icons.refresh),
        label: const Text('New quote'),
      ),
    );
  }
}
```

## How the code works

| Part | Explanation |
| --- | --- |
| `Quote.fromJson` | Maps `quote` and `author` from the JSON map to typed fields. |
| `fetchQuote` | Sends the GET request, checks `200`, and returns a `Quote`. A failure throws, which `FutureBuilder` turns into `hasError`. |
| `_quoteFuture` | A `late` field created in `initState` and replaced on every reload. |
| `_loadNewQuote` | Saves the current quote into `_history` (max 5), clears `_current`, and assigns a new future inside `setState`. `FutureBuilder` immediately shows the spinner again. |
| `snapshot.connectionState == ConnectionState.waiting` | Spinner state. |
| `snapshot.hasError` | Error state with the error text and a Retry button. |
| `_current = quote` | Records the loaded quote so the next refresh can add it to history. |
| `ListView` in the body | The whole page scrolls, including history, so no overflow at the bottom. |

:::tip History and rebuilds

`_current = quote` runs inside `builder`. Assigning a plain field there is safe because it does not call `setState`. Calling `setState` inside `builder` would be an error. Keep side effects out of `builder` when they need a rebuild.

:::

## Expected output

- An app bar **Quote of the Day**, a spinner, then a card with a large quote, an orange quote icon, and the author on the right.
- A **New quote** button at the bottom right. Each tap loads a new quote and moves the old one into **Recent quotes**.
- After six new quotes, the history shows five items.
- With the network off, the error state shows a cloud-off icon, **Could not load a quote.**, and **Retry**.

## Checkpoints

Check each item before you continue:

- ✓ Loading, data, and error states each show the correct widget.
- ✓ **New quote** loads a fresh quote every time.
- ✓ History keeps at most five quotes and does not duplicate the current one.
- ✓ No crash with the network off; **Retry** works after the network returns.
- ✓ The `Future` is created in `initState` and replaced inside `setState`.

## Common problems and fixes

| Symptom | Cause | Fix |
| --- | --- | --- |
| `setState() called during build` | Calling `setState` inside the `FutureBuilder` builder. | Do not call `setState` in `builder`; use `_loadNewQuote` from a button. |
| The quote never changes | Reusing the same `Future` without assigning a new one. | Assign `_quoteFuture = fetchQuote()` inside `setState`. |
| Error text is too long and overflows | The error string takes many lines. | Wrap in `SingleChildScrollView` or limit lines with `maxLines` and `overflow`. |
| `_current` is null so history skips the first quote | The first quote is only stored after the first successful load. | Expected: history starts on the second load. |
| History shows the same quote twice | You add `_current` twice or add the new quote to history too. | Add only the previous quote, once, in `_loadNewQuote`. |

## Challenge

Do at least one:

1. Add a **Copy** button on the card that uses `Clipboard.setData` from `package:flutter/services.dart` to copy the quote text. Show a SnackBar.
2. Save the history in state so that a **Clear history** button removes all entries with `setState`.
3. Add a search field that filters the history by text.
4. Show a **Loading...** line next to the app bar title while waiting, using a `bool _loading` you set in `_loadNewQuote`.

:::info Submitting the code-along

Keep the project folder and screenshots of the quote, the history, and the error state for your journal. In the project, build your own version: see [Milestone 6](/docs/course/week06/project).

:::

Next: [Project: StudyTrack Study Resources →](/docs/course/week06/project)
