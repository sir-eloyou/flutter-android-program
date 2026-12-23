---
title: "Learning Activity 1: Async and Futures"
sidebar_label: "Activity 1"
---

*Week 06 · Middle of Week · Learning Activity 1*

**Project link:** StudyTrack must wait for a network response and still let the user scroll and tap. This activity teaches `Future`, `async`, `await`, `initState`, and the `mounted` check that [Milestone 6](/docs/course/week06/project) needs.

Write a function that waits for a result, then update the screen when the result is ready.

## Learning objectives

By the end of this activity you can:

- ✓ Mark a function `async` and wait with `await`.
- ✓ Write a function that returns a `Future<T>`.
- ✓ Start async work in `initState` rather than in `build()`.
- ✓ Show a loading spinner while you wait.
- ✓ Check `mounted` before you call `setState` after an `await`.
- ✓ Explain the difference between a `Future` and a `Stream` in simple terms.

## Concept: why async exists

Some work takes time: a network request, reading a file, a timer. If the app stopped and waited, the screen would freeze. Dart instead uses **asynchronous** code:

- A function that will finish later returns a `Future<T>`. The `T` is the type of the value it will produce.
- `await` pauses **only the async function** until the `Future` completes. The UI keeps running.
- Code after `await` runs later, as a callback in effect.

```kotlin title="A Future and an async function"
Future<String> fetchMessage() async {
  await Future.delayed(const Duration(seconds: 2)); // pretend network
  return 'Data is ready!';
}

Future<void> load() async {
  print('Loading...');          // runs now
  final text = await fetchMessage(); // pauses this function only
  print(text);                 // runs about 2 seconds later
}
```

| Term | Meaning |
| --- | --- |
| `Future<T>` | A container for a value of type `T` that arrives later. It can also fail with an error. |
| `async` | Marks a function as asynchronous. Inside it you can use `await`, and it always returns a `Future`. |
| `await` | Waits for a `Future` inside an `async` function and gives you its value. If the `Future` fails, `await` throws the error. |
| `Future.delayed` | Creates a `Future` that completes after a time. Useful for practice. |
| `try` / `catch` | Handles an error from `await`: `try { await ... } catch (e) { ... }`. |

A `Stream<T>` is like a `Future` that produces many values over time, for example a stream of chat messages. This course uses `Future` only.

## Concept: where to start async work

Do not start a network call inside `build()`. `build()` runs many times, and each call would start a new request.

| Place | Use it for |
| --- | --- |
| `initState()` | Loading data when the screen first opens. |
| Button `onPressed` | Refreshing, retrying, submitting. |
| `FutureBuilder(future: ...)` | Passing a `Future` created once (in `initState` or as a field) to a widget that builds each state. |

`initState` runs once when the State object is created. Call `super.initState()` first. You cannot use `await` in `initState` itself, so call an `async` method without `await`: `_load();`.

## Concept: the `mounted` check

After an `await`, the user may have left the screen. The State object is then disposed, and calling `setState` throws an error. The fix is one line:

```kotlin title="Guard after await"
Future<void> _load() async {
  final text = await fetchMessage();
  if (!mounted) return; // the screen is gone; stop here
  setState(() {
    _message = text;
  });
}
```

`mounted` is true while the State object is in the widget tree. Check it after **every** `await` before you use `context` or call `setState`.

## Concept: try / catch

Network calls can fail. Wrap the `await` in `try`/`catch` to show a message instead of a red error screen:

```kotlin title="Handle a failed request"
try {
  final data = await fetchMessage();
  if (!mounted) return;
  setState(() => _message = data);
} catch (error) {
  if (!mounted) return;
  setState(() => _message = 'Could not load: $error');
}
```

In Activity 2 and the project, you will put the error into a state field and show a Retry button.

:::tip Key idea

`await` pauses only the async function. The UI keeps running. Code after `await` runs later, when the Future completes. Check `mounted` before you touch the screen after that pause.

:::

## Steps

1. Create a practice project: `flutter create async_demo`, then `cd async_demo`.
2. Open `lib/main.dart` and replace the whole file with the full code below.
3. Run the app. You see a spinner for 2 seconds, then **Data is ready!**. Try to scroll or tap during the wait: the UI is not frozen.
4. Change the delay to 5 seconds so you can watch the loading state longer.
5. Tap **Load again**. The spinner shows again while the old text is replaced.
6. Remove the `mounted` check from `_load`. Then tap **Load again** and press the back button during the 5-second wait. Watch the console for the `setState() called after dispose()` error. Put the check back.
7. Change `fetchMessage` to throw an error (`throw Exception('Offline');`) and see the `catch` path. Undo it.

### Full code

```kotlin title="lib/main.dart"
import 'package:flutter/material.dart';

Future<String> fetchMessage() async {
  await Future.delayed(const Duration(seconds: 2));
  return 'Data is ready!';
}

void main() => runApp(const MaterialApp(
      debugShowCheckedModeBanner: false,
      home: MessagePage(),
    ));

class MessagePage extends StatefulWidget {
  const MessagePage({super.key});

  @override
  State<MessagePage> createState() => _MessagePageState();
}

class _MessagePageState extends State<MessagePage> {
  String? _message; // null means "still loading"
  String? _error;

  @override
  void initState() {
    super.initState();
    _load();
  }

  Future<void> _load() async {
    setState(() {
      _message = null;
      _error = null;
    });
    try {
      final text = await fetchMessage();
      if (!mounted) return;
      setState(() => _message = text);
    } catch (error) {
      if (!mounted) return;
      setState(() => _error = 'Could not load data: $error');
    }
  }

  @override
  Widget build(BuildContext context) {
    final loading = _message == null && _error == null;
    return Scaffold(
      appBar: AppBar(title: const Text('Async Demo')),
      body: Center(
        child: Padding(
          padding: const EdgeInsets.all(24),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              if (loading)
                const CircularProgressIndicator()
              else if (_error != null)
                Text(
                  _error!,
                  textAlign: TextAlign.center,
                  style: const TextStyle(color: Colors.red),
                )
              else
                Text(
                  _message!,
                  textAlign: TextAlign.center,
                  style: const TextStyle(fontSize: 22),
                ),
              const SizedBox(height: 24),
              ElevatedButton.icon(
                onPressed: loading ? null : _load,
                icon: const Icon(Icons.refresh),
                label: const Text('Load again'),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
```

## Expected output

- An app bar **Async Demo** and a centered spinner for 2 seconds on first open.
- Then **Data is ready!** in large text and an enabled **Load again** button.
- Tapping **Load again** shows the spinner again while the button is disabled, then the text returns.
- If you remove `mounted` and leave during the wait, the console shows a `setState() called after dispose()` error.

## Checkpoints

Check each item before you continue:

- ✓ The spinner shows while the `Future` is pending, and the UI stays responsive.
- ✓ The result text appears after the delay.
- ✓ The initial load starts in `initState`, not in `build`.
- ✓ Tapping the button again reloads and shows the loading state again.
- ✓ Every `setState` after an `await` comes after `if (!mounted) return;`.

## Common problems and fixes

| Symptom | Cause | Fix |
| --- | --- | --- |
| Spinner never stops | The `Future` never completes, or you never call `setState` after the `await`. | Check the `await`, and call `setState` with the result. |
| `setState() or markNeedsBuild() called during build` | `_load()` or `setState` called synchronously from `build()`. | Call `_load()` from `initState` or a button handler. |
| `setState() called after dispose()` | The screen closed during the wait. | Add `if (!mounted) return;` after every `await`. |
| Two spinners or two requests on open | `_load()` called from both `initState` and `build()`. | Start it once, in `initState` only. |
| `The argument type 'Future<void> Function()' can't be assigned...` | You passed `_load` with wrong parentheses somewhere, or used it where a `void Function()` is expected and it is fine. | Pass `_load` without `()`; this error usually means you wrote `_load()`. |

## Practice

Do at least three of these:

1. Show a countdown or progress text while waiting: **Loading... please wait**.
2. Make `fetchMessage` fail on the second call, and confirm the error message shows with a Retry button.
3. Add a second `Future<String>` and load both with `Future.wait([...])`, then show both results.
4. Create the `Future` as a field in `initState` and pass it to a `FutureBuilder` instead of using `_message`. Compare the code length and explain the tradeoff.

## Key takeaways

- A `Future<T>` is a value that arrives later; `await` waits inside an `async` function without freezing the UI.
- Start loading in `initState` or a button handler, never in `build()`.
- Always check `if (!mounted) return;` after an `await` before `setState` or `context`.
- Wrap `await` in `try`/`catch` and show a human message on failure.

Next: [Learning Activity 2: Fetching Data from an API →](/docs/course/week06/prepare-2)
