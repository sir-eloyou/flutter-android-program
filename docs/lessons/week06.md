---
title: "Module 06: Data, JSON, and APIs"
sidebar_label: "Module 06: Data, JSON, and APIs"
---

*MOB 210 · Full Instructional Module · Week 06*

**Lesson title:** Data, JSON, and APIs: Getting Information from the Internet

**Project link:** This module prepares you for [Milestone 6: StudyTrack Study Resources](/docs/course/week06/project). Practice with [Activity 1](/docs/course/week06/prepare-1), [Activity 2](/docs/course/week06/prepare-2), [Quiz](/docs/course/week06/check-understanding), and the [Quote of the Day code-along](/docs/course/week06/code-along).

## Learning objectives

By the end of this module you can:

- ✓ Explain what a `Future` is and why async code keeps the screen responsive.
- ✓ Write an `async` function and `await` a `Future`.
- ✓ Add the `http` package and request data from a public API.
- ✓ Check the status code and handle errors with `try` and `catch`.
- ✓ Decode JSON with `jsonDecode` and turn one map into a model with `fromJson`.
- ✓ Show loading, data, error, and empty states with a `FutureBuilder`.
- ✓ Add the internet permission to the app's main `AndroidManifest.xml`.

## Introduction and motivation

Your tasks and subjects live inside the app. What if StudyTrack could also show study resources written by other people? Those resources live on a server, not on your phone.

This week you learn how an app asks a server for data and how it waits without freezing. This is the skill that separates a local demo from a real app. Weather, news, social feeds, and maps all use the same steps you learn here.

## Real-world connection

Think about **ordering food for delivery**.

- You place an order and receive a **receipt number**. The food is not here yet. The receipt is a **`Future`**: a promise of a value that arrives later.
- You can still talk, watch TV, or set the table while you wait. Your phone does not freeze. That is **async** work.
- The restaurant may say "order received" and send the food later. You **`await`** the delivery.
- The food arrives in a sealed bag. Inside are containers with labels. **JSON** is the bag. Each container is a field, and **`fromJson`** opens the bag and puts the food on a plate you recognize.
- The restaurant might be closed or the road flooded. You need a plan for that. That plan is **`try` / `catch`** and an error screen with a **Retry** button.

## Concept discussion

### Concept 1: `Future`, `async`, and `await`

**Level 1: Beginner explanation.** Some jobs take time: downloading data, reading a file, waiting for a timer. Dart does not stop the whole app while it waits. It gives you a placeholder called a `Future`. Later, the real value fills the placeholder.

**Level 2: Technical explanation.** A `Future<T>` is an object that represents a value of type `T` that may not exist yet. It is either completed with a value or completed with an error. An `async` function runs synchronously until it reaches an `await`, then returns a `Future` to its caller. `await` pauses that function until the future completes, without blocking the UI thread. Wrap the wait in `try` / `catch` to handle errors. After any `await`, check `if (!mounted) return;` before you touch UI state.

**Level 3: Practical implementation.**

```kotlin title="A small async function"
Future<String> fetchGreeting() async {
  await Future.delayed(const Duration(seconds: 2));
  return 'Hello from the server';
}

void _load() async {
  final greeting = await fetchGreeting();
  if (!mounted) return;
  setState(() {
    _message = greeting;
  });
}
```

The `Future.delayed` stands in for a network call in practice code. It waits two seconds, then returns a value.

### Concept 2: HTTP requests with the `http` package

**Level 1: Beginner explanation.** An API is a door on a server. You knock with an address, and the server answers with data or with an error code. The `http` package is your hand for knocking.

**Level 2: Technical explanation.** `http.get(Uri.parse(url))` sends an HTTP GET request and returns `Future<http.Response>`. The `Response` has `statusCode` and `body`. A status code of `200` means success. `404` means not found. `500` or other `5xx` codes mean a server problem. Throw an `Exception` for any code other than `200`, so the UI can show its error state. Wrap the request in `try` / `catch` because the phone may have no network, and `http.get` can throw a `SocketException` or `ClientException`.

**Level 3: Practical implementation.** Add the package with `flutter pub add http`. Import it with `as http` so the name does not clash with other names. For a release app, add the internet permission to `android/app/src/main/AndroidManifest.xml`.

```xml title="android/app/src/main/AndroidManifest.xml (top part)"
<manifest xmlns:android="http://schemas.android.com/apk/res/android">
    <uses-permission android:name="android.permission.INTERNET"/>
    <application
        android:label="StudyTrack"
        ...
```

```kotlin title="The request"
import 'dart:convert';
import 'package:http/http.dart' as http;

Future<List<Resource>> loadResources() async {
  final response = await http.get(
    Uri.parse('https://dummyjson.com/posts?limit=10'),
  );
  if (response.statusCode != 200) {
    throw Exception('Server returned ${response.statusCode}');
  }
  final data = jsonDecode(response.body) as Map<String, dynamic>;
  final posts = data['posts'] as List<dynamic>;
  return posts
      .map((post) => Resource.fromJson(post as Map<String, dynamic>))
      .toList();
}
```

### Concept 3: JSON and `fromJson`

**Level 1: Beginner explanation.** The server sends text, not Dart objects. JSON is a way to write data with curly braces and labels, like a form. `jsonDecode` turns that text into Dart maps and lists. `fromJson` picks the fields you need and makes a real object.

**Level 2: Technical explanation.** JSON supports objects, arrays, strings, numbers, booleans, and `null`. `jsonDecode` returns `dynamic`: a `Map<String, dynamic>` for an object and a `List<dynamic>` for an array. You cast the parts you expect. A `factory Resource.fromJson(Map<String, dynamic> json)` reads each key with the right type, for example `json['id'] as int`. A missing or wrong-typed key throws at runtime, so check the real API response first.

**Level 3: Practical implementation.** Look at a small sample of the `dummyjson.com/posts` response:

```json title="Sample response"
{
  "posts": [
    {
      "id": 1,
      "title": "His mother had always taught him",
      "body": "His mother had always taught him not to...",
      "userId": 9,
      "tags": ["history", "american", "crime"]
    }
  ],
  "total": 251,
  "skip": 0,
  "limit": 10
}
```

The model reads only what the screen needs:

```kotlin title="The resource model"
class Resource {
  const Resource({required this.id, required this.title, required this.body});

  final int id;
  final String title;
  final String body;

  factory Resource.fromJson(Map<String, dynamic> json) {
    return Resource(
      id: json['id'] as int,
      title: json['title'] as String,
      body: json['body'] as String,
    );
  }
}
```

### Concept 4: `FutureBuilder` and the four UI states

**Level 1: Beginner explanation.** A screen that loads data has four possible looks: **loading**, **error**, **empty**, and **data**. `FutureBuilder` picks the right one for you. It watches a future and rebuilds when the future finishes.

**Level 2: Technical explanation.** `FutureBuilder<T>` takes a `future` and a `builder(context, snapshot)`. The `snapshot` has `connectionState` and `hasError`. While the future is running, `connectionState` is `ConnectionState.waiting`. When it finishes with a value, `snapshot.hasData` is `true` and `snapshot.data` is the value. On failure, `snapshot.hasError` is `true`. Create the future once, in `initState`, not inside `build()`, or every rebuild starts a new request.

**Level 3: Practical implementation.**

```kotlin title="FutureBuilder skeleton"
FutureBuilder<List<Resource>>(
  future: _resourcesFuture,
  builder: (context, snapshot) {
    if (snapshot.connectionState == ConnectionState.waiting) {
      return const Center(child: CircularProgressIndicator());
    }
    if (snapshot.hasError) {
      return Center(
        child: Column(
          children: [
            const Text('Could not load resources.'),
            FilledButton(onPressed: _refresh, child: const Text('Retry')),
          ],
        ),
      );
    }
    final resources = snapshot.data ?? const <Resource>[];
    if (resources.isEmpty) {
      return const Center(child: Text('No resources found.'));
    }
    return ListView.builder(
      itemCount: resources.length,
      itemBuilder: (context, index) => ListTile(title: Text(resources[index].title)),
    );
  },
)
```

## Technical definitions

| Term | Definition |
| --- | --- |
| `Future<T>` | A value of type `T` that arrives later, or an error. |
| `async` | Marks a function that can use `await` and returns a `Future`. |
| `await` | Pauses an `async` function until a future completes. |
| API | An address on a server that returns data or performs an action. |
| HTTP GET | A request that asks for data from a server. |
| Status code | A number in the response: `200` is success, `404` is not found, `5xx` is a server error. |
| JSON | A text format for objects, arrays, strings, numbers, booleans, and `null`. |
| `jsonDecode` | Turns JSON text into Dart maps and lists. |
| `fromJson` | A factory that turns one decoded map into a typed object. |
| `try` / `catch` | Runs code that may fail and handles the error. |
| `FutureBuilder` | A widget that rebuilds for the waiting, error, and data states of a future. |
| `ConnectionState` | The status of the future: `none`, `waiting`, `done`, or `active`. |
| `INTERNET` permission | The Android permission that lets an app use the network. |

## Visual illustration

The full data path from server to screen:

```plaintext
dummyjson.com/posts
        │  HTTP GET
        ▼
   http.get(...) ──► Future<Response>  (waiting...)
        │
        ▼
   Response  (statusCode: 200, body: JSON text)
        │
        ▼
   jsonDecode(body) ──► Map<String, dynamic>
        │                 { "posts": [ {...}, {...} ], "total": 251 }
        ▼
   data['posts'] ──► List<dynamic>
        │
        ▼
   posts.map(Resource.fromJson) ──► List<Resource>
        │
        ▼
   FutureBuilder snapshot.data ──► ListView of ListTiles
```

The four screen states:

```plaintext
   waiting            error               empty              data
┌───────────┐    ┌──────────────┐    ┌──────────────┐   ┌──────────────┐
│    ◌      │    │  no wifi     │    │  No resources│   │ • Resource 1 │
│  spinner  │    │  Could not...│    │  found.      │   │ • Resource 2 │
│           │    │  [ Retry ]   │    │              │   │ • Resource 3 │
└───────────┘    └──────────────┘    └──────────────┘   └──────────────┘
```

## Step-by-step example

1. Create a practice app: `flutter create api_demo`, then run `cd api_demo`.
2. Add the package: `flutter pub add http`. Flutter updates `pubspec.yaml` and `pubspec.lock`.
3. Open `android/app/src/main/AndroidManifest.xml` and add the `INTERNET` permission line before the `<application>` tag.
4. Replace `lib/main.dart` with the code below.
5. Run the app on the emulator with the network on. You see a spinner, then a list of 10 posts.
6. Tap the refresh icon in the app bar. The spinner shows again and the list reloads.
7. Turn off the emulator network: open the extended controls, then set the phone's mobile data and Wi-Fi off.
8. Tap refresh. The app shows the error message and a **Retry** button. It does not crash.
9. Turn the network back on and tap **Retry**. The list returns.

```plaintext title="Terminal commands"
flutter create api_demo
cd api_demo
flutter pub add http
flutter run
```

## Programming demonstration

```kotlin title="lib/main.dart"
import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;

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
      home: const ResourcesScreen(),
    );
  }
}

class Resource {
  const Resource({required this.id, required this.title, required this.body});

  final int id;
  final String title;
  final String body;

  factory Resource.fromJson(Map<String, dynamic> json) {
    return Resource(
      id: json['id'] as int,
      title: json['title'] as String,
      body: json['body'] as String,
    );
  }
}

class ResourcesScreen extends StatefulWidget {
  const ResourcesScreen({super.key});

  @override
  State<ResourcesScreen> createState() => _ResourcesScreenState();
}

class _ResourcesScreenState extends State<ResourcesScreen> {
  late Future<List<Resource>> _resourcesFuture;

  @override
  void initState() {
    super.initState();
    _resourcesFuture = _loadResources();
  }

  Future<List<Resource>> _loadResources() async {
    try {
      final response = await http.get(
        Uri.parse('https://dummyjson.com/posts?limit=10'),
      );
      if (response.statusCode != 200) {
        throw Exception('Server returned ${response.statusCode}');
      }
      final data = jsonDecode(response.body) as Map<String, dynamic>;
      final posts = data['posts'] as List<dynamic>;
      return posts
          .map((post) => Resource.fromJson(post as Map<String, dynamic>))
          .toList();
    } catch (error) {
      throw Exception('Could not load resources: $error');
    }
  }

  void _refresh() {
    setState(() {
      _resourcesFuture = _loadResources();
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Study Resources'),
        actions: [
          IconButton(
            onPressed: _refresh,
            icon: const Icon(Icons.refresh),
            tooltip: 'Refresh',
          ),
        ],
      ),
      body: FutureBuilder<List<Resource>>(
        future: _resourcesFuture,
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
                    const Icon(Icons.wifi_off, size: 48),
                    const SizedBox(height: 12),
                    const Text(
                      'Could not load resources. Check your connection and try again.',
                      textAlign: TextAlign.center,
                    ),
                    const SizedBox(height: 12),
                    FilledButton(
                      onPressed: _refresh,
                      child: const Text('Retry'),
                    ),
                  ],
                ),
              ),
            );
          }
          final resources = snapshot.data ?? const <Resource>[];
          if (resources.isEmpty) {
            return const Center(child: Text('No resources found.'));
          }
          return ListView.separated(
            itemCount: resources.length,
            separatorBuilder: (context, index) => const Divider(height: 1),
            itemBuilder: (context, index) {
              final resource = resources[index];
              return ListTile(
                leading: const Icon(Icons.article_outlined),
                title: Text(
                  resource.title,
                  maxLines: 2,
                  overflow: TextOverflow.ellipsis,
                ),
                subtitle: Text(
                  resource.body,
                  maxLines: 2,
                  overflow: TextOverflow.ellipsis,
                ),
              );
            },
          );
        },
      ),
    );
  }
}
```

## Code explanation

| Line or part | What it does |
| --- | --- |
| `import 'dart:convert';` | Gives you `jsonDecode` and `jsonEncode`. |
| `import 'package:http/http.dart' as http;` | Loads the package. `as http` gives every name the `http.` prefix. |
| `class Resource` | The model for one post. It keeps only the fields the screen needs. |
| `factory Resource.fromJson(Map<String, dynamic> json)` | A factory constructor. It builds a `Resource` from a decoded map. |
| `json['id'] as int` | Reads the `id` key and casts it to `int`. The cast fails early if the server sends a different type. |
| `late Future<List<Resource>> _resourcesFuture;` | A field that is set once, in `initState`. `late` means "I will assign it before I use it." |
| `initState()` | Runs once when the screen is created. Start the first request here. |
| `_loadResources()` | The async function. It sends the request, checks the status, decodes, and maps to models. |
| `throw Exception('Server returned ...')` | Turns a bad status code into an error so the `FutureBuilder` can show the error state. |
| `catch (error) { throw Exception(...); }` | Catches network errors and rethrows a clear message. The future completes with an error. |
| `_refresh()` | Replaces the future inside `setState`, so the `FutureBuilder` starts again. |
| `FutureBuilder<List<Resource>>(future: ..., builder: ...)` | Watches the future and rebuilds for each state. |
| `if (snapshot.connectionState == ConnectionState.waiting)` | The loading state. Show a spinner. |
| `if (snapshot.hasError)` | The error state. Show a message and a **Retry** button. |
| `snapshot.data ?? const <Resource>[]` | The data, or an empty list if it is `null`. |
| `if (resources.isEmpty)` | The empty state. A successful request can still return zero items. |
| `TextOverflow.ellipsis` with `maxLines: 2` | Cuts long text with `...` so rows stay even. |

**Why the future lives in a field.** If you write `future: _loadResources()` inside `build()`, every rebuild sends a new request. That happens on rotation, on a keyboard change, and on every `setState`. Keep the future in `initState` and replace it only when the user asks to refresh.

## Sample program output

- Top bar: **Study Resources** with a refresh icon at the right.
- At first, a circle spinner in the center of the screen.
- After the request finishes, 10 rows. Each row has an article icon, a post title of one or two lines, and a short preview of the body.
- With the network off, after refresh: a wifi-off icon, the message **Could not load resources. Check your connection and try again.**, and a **Retry** button.
- Tapping **Retry** with the network on shows the spinner, then the list again.

## Guided learning activity

| Step | Task | Check you can do it |
| --- | --- | --- |
| 1 | Run the demo and open `https://dummyjson.com/posts?limit=10` in a browser. | Find the `posts` list, one `id`, one `title`, and one `body`. |
| 2 | Change the URL to `?limit=3`. | Press `r` and see three rows. |
| 3 | Remove `if (response.statusCode != 200) throw ...` and change the URL to `https://dummyjson.com/nothing`. | Read the error state. Explain why the status check matters. |
| 4 | Move `_resourcesFuture = _loadResources();` from `initState` into `build()` as `future: _loadResources()`. | Add a debug `print` in `_loadResources`. Tap refresh and watch how many requests run. Put it back in `initState`. |
| 5 | Add `maxLines: 1` to the subtitle. | Press `r` and compare the row height. |
| 6 | Tap a row and show a `SnackBar` with the resource title. | Use `onTap` on the `ListTile`. |
| 7 | Turn the network off and tap **Retry** twice. | The app stays on the error screen and does not crash. |

## Independent learning activity

Build a **resource list with details** on your own.

1. Start from the demo code.
2. Tapping a resource opens a detail screen. Pass the `Resource` through the constructor, and show the full title and the full body on the detail screen.
3. Add a second line on each list row: `'Post #${resource.id}'`.
4. Add a **Load more** option: when the list is short, ignore it. The goal here is to show you can change the request, for example `limit=20`.
5. Show a short `SnackBar` after a successful refresh: `'Resources updated.'`.
6. **Predict-the-output challenge:** what does `jsonDecode('{"id": 1}')['id']` return as a Dart value? What does `json['title'] as String` do when the key is missing? Write your answers before you test.
7. **Debugging challenge:** remove `as Map<String, dynamic>` from the line that reads `data` and keep `final data = jsonDecode(response.body);`. Read the analyzer message and fix it.
8. **Challenge:** write a `toJson()` method on `Resource` that returns a `Map<String, dynamic>` with the same three fields.

**Success check:**

- ✓ The spinner shows while the request runs.
- ✓ The list shows 10 or more items with title and body preview.
- ✓ With the network off, the app shows an error message and a **Retry** button.
- ✓ The app does not crash when the request fails.
- ✓ The future is created once in `initState` and replaced only on refresh.

## Real-world application

**The problem.** StudyTrack should show study resources from a public API. The app must handle slow networks, no network, and empty results without crashing.

**How Flutter solves it.** `http.get` starts the request. `jsonDecode` and `fromJson` turn the text into typed `Resource` objects. `FutureBuilder` chooses between the loading, error, empty, and data views. A **Retry** button starts a new request.

**Real apps that use the same pattern.** News feeds, weather apps, online stores, and social media apps all show a loading state, a list of items, and an error state with a retry action. This is the standard pattern for remote data in mobile apps.

## Common errors and troubleshooting

| Symptom | Cause | Fix |
| --- | --- | --- |
| `SocketException: Failed host lookup` | The emulator has no network, or the URL has a typo. | Check the emulator network and the URL. Catch the error and show the retry screen. |
| `ClientException` on a real phone in release mode | The `INTERNET` permission is missing from the main manifest. | Add `<uses-permission android:name="android.permission.INTERNET"/>` to `android/app/src/main/AndroidManifest.xml`. |
| `type '_Map<String, dynamic>' is not a subtype of type 'List<dynamic>'` | The code treats the response as a list, but `dummyjson.com/posts` returns an object with a `posts` key. | Read `data['posts'] as List<dynamic>`. |
| `type 'Null' is not a subtype of type 'String'` in `fromJson` | The key is missing or spelled differently. | Check the exact key name in the API response. |
| The request runs many times | The future was created inside `build()`. | Create it in `initState` and replace it only on refresh. |
| `setState() called after dispose()` in an async method | The screen closed while the request was still running. | Check `if (!mounted) return;` after every `await`. |
| The spinner never ends | The `await` is missing, or an error is swallowed. | Make sure the function is `async` and the request is awaited. Check the debug console. |
| `The getter 'posts' isn't defined for the type 'Map<String, dynamic>'` | `data['posts']` was written as `data.posts`. | Maps use brackets with string keys. |
| Text overflows the row | Long titles do not wrap or cut. | Add `maxLines` and `overflow: TextOverflow.ellipsis`. |

## Assessment and evaluation

### Part A: Multiple choice

1. What is a `Future<T>`?
   - A. A list of items from a server.
   - B. A value of type `T` that arrives later.
   - C. A widget that shows data.
   - D. A package for HTTP.
2. Which status code means a successful GET request?
   - A. `200`
   - B. `301`
   - C. `404`
   - D. `500`
3. Which function turns JSON text into Dart maps and lists?
   - A. `jsonEncode`
   - B. `jsonDecode`
   - C. `fromJson`
   - D. `toString`
4. Where should you create the future for a `FutureBuilder` that loads once?
   - A. Inside `build()`
   - B. Inside `initState()`
   - C. Inside `dispose()`
   - D. Inside the `AppBar`

### Part B: Identification

5. The keyword that pauses an `async` function until a future completes.
6. The method that sends an HTTP GET request with the `http` package.
7. The factory that turns a decoded map into a typed `Resource`.
8. The Android manifest line that allows network access.

### Part C: True or False

9. An `await` freezes the whole app until the future completes. `True` or `False`
10. `FutureBuilder` can show a loading state, an error state, and a data state. `True` or `False`
11. A successful request can return an empty list. `True` or `False`
12. `jsonDecode` returns a typed `Resource` object directly. `True` or `False`

### Part D: Predict the output

13. Look at the sample JSON in the lesson. What is the value of `data['total']`, and what is the type of `data['posts']` after `jsonDecode`?
14. A `FutureBuilder` receives a future that throws an error. What is `snapshot.hasError`, and what is `snapshot.connectionState` when the error arrives?

### Part E: Debugging exercises

15. Find and fix the bug:

```kotlin
final data = jsonDecode(response.body) as Map<String, dynamic>;
final posts = data['posts'] as List<dynamic>;
return posts.map((post) => Resource.fromJson(post)).toList();
```

16. Find and fix the bug:

```kotlin
class _ResourcesScreenState extends State<ResourcesScreen> {
  @override
  Widget build(BuildContext context) {
    return FutureBuilder<List<Resource>>(
      future: _loadResources(),
      builder: (context, snapshot) {
        ...
      },
    );
  }
}
```

### Part F: Practical activity

17. Write an async function `loadFirstPost()` that requests `https://dummyjson.com/posts/1`, checks the status code, decodes the JSON, and returns a `Resource`. Then show it in a `FutureBuilder` with a spinner, an error message with **Retry**, and a data view that shows the title and body.

### Answer key

| Item | Answer | Why |
| --- | --- | --- |
| 1 | B | A future is a placeholder for a later value or error. |
| 2 | A | `200` means OK. |
| 3 | B | `jsonDecode` turns text into maps and lists. |
| 4 | B | Creating it in `initState` runs it once. |
| 5 | `await` | It waits without blocking the UI. |
| 6 | `http.get` | It returns `Future<http.Response>`. |
| 7 | `fromJson` | It maps fields from the decoded map. |
| 8 | `<uses-permission android:name="android.permission.INTERNET"/>` | It gives the release app network access. |
| 9 | False | Only the current `async` function pauses. The UI stays responsive. |
| 10 | True | The `snapshot` reports waiting, error, and data. |
| 11 | True | For example, a search with no matches. |
| 12 | False | It returns `Map<String, dynamic>`, `List<dynamic>`, or a primitive. You build the model. |
| 13 | `total` is `251` (an `int`). `data['posts']` is a `List<dynamic>` of maps. | JSON arrays decode to `List<dynamic>`. |
| 14 | `hasError` is `true`. `connectionState` is `ConnectionState.done`. | The future finished, but with an error. |
| 15 | Cast each item: `Resource.fromJson(post as Map<String, dynamic>)`. | Each `post` is `dynamic` and must be cast before it is passed as a map. |
| 16 | Move `_loadResources()` into `initState` and store it in a field; pass that field to `future`. | Creating the future in `build()` sends a new request on every rebuild. |
| 17 | Sample answer below. | It must check the status, decode, and show all three states. |

Sample answer for item 17:

```kotlin
Future<Resource> loadFirstPost() async {
  final response = await http.get(Uri.parse('https://dummyjson.com/posts/1'));
  if (response.statusCode != 200) {
    throw Exception('Server returned ${response.statusCode}');
  }
  final data = jsonDecode(response.body) as Map<String, dynamic>;
  return Resource.fromJson(data);
}

// Inside the State class:
late Future<Resource> _resourceFuture;

@override
void initState() {
  super.initState();
  _resourceFuture = loadFirstPost();
}

void _retry() {
  setState(() {
    _resourceFuture = loadFirstPost();
  });
}

// In build():
FutureBuilder<Resource>(
  future: _resourceFuture,
  builder: (context, snapshot) {
    if (snapshot.connectionState == ConnectionState.waiting) {
      return const Center(child: CircularProgressIndicator());
    }
    if (snapshot.hasError) {
      return Center(
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            const Text('Could not load the post.'),
            FilledButton(onPressed: _retry, child: const Text('Retry')),
          ],
        ),
      );
    }
    final resource = snapshot.data!;
    return Padding(
      padding: const EdgeInsets.all(16),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(resource.title, style: const TextStyle(fontSize: 20, fontWeight: FontWeight.bold)),
          const SizedBox(height: 8),
          Text(resource.body),
        ],
      ),
    );
  },
)
```

**Scoring guide:** Part A 4 points, Part B 4 points, Part C 4 points, Part D 2 points, Part E 4 points, Part F 6 points. Total: 24 points. For Part F, check that the request is awaited, the status is checked, and the error state has a working **Retry**.

## Lesson summary

- A `Future<T>` is a value that arrives later. `async` and `await` let you wait for it without freezing the app.
- The `http` package sends requests. Check `response.statusCode == 200` before you use the body.
- `jsonDecode` turns text into maps and lists. `fromJson` turns one map into a model.
- Create the future once in `initState`. Replace it only when the user refreshes or retries.
- `FutureBuilder` shows the waiting, error, and data views. Add an empty state when the list is empty.
- Add the `INTERNET` permission to the main `AndroidManifest.xml` so release builds can use the network.

## Reflection questions

1. Explain the food delivery analogy for `Future`, `async`, and `await`. Which part is the receipt number?
2. Why must the future be created in `initState` and not in `build()`?
3. The API failed and the app showed the error screen. How does a **Retry** button help the user?
4. A status code is `200`, but the list is empty. Which state should the user see, and why?
5. What did you check in the JSON response before you wrote `fromJson`? Why is that step important?

Next module: [Module 07: Local Storage and Publishing →](/docs/lessons/week07)
