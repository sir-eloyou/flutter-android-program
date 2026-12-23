---
title: "Learning Activity 2: Fetching Data from an API"
sidebar_label: "Activity 2"
---

*Week 06 · Middle of Week · Learning Activity 2*

**Project link:** StudyTrack's Resources screen loads a list of resources from a public API, converts each one into a model, and shows loading and error states. This activity teaches the package, the JSON decoding, the model factory, and the `FutureBuilder` pattern you need for [Milestone 6](/docs/course/week06/project).

Get one record from a public test API and show it on the screen.

## Learning objectives

By the end of this activity you can:

- ✓ Add a package with `flutter pub add http` and import it.
- ✓ Send a GET request and check `statusCode`.
- ✓ Decode JSON text with `jsonDecode` and cast it to a map.
- ✓ Write a `fromJson` factory in a model class.
- ✓ Show loading, error, and data states with `FutureBuilder`.
- ✓ Add the internet permission to the main `AndroidManifest.xml`.

## Concept: the `http` package

Dart can make network calls with the `http` package. Add it to your project:

```plaintext
flutter pub add http
```

This edits `pubspec.yaml` and downloads the package. Then import it with a prefix so you can see where it comes from:

```kotlin title="Imports for a network request"
import 'dart:convert';
import 'package:http/http.dart' as http;
```

`dart:convert` gives you `jsonDecode` and `jsonEncode`. The `as http` prefix means every call reads `http.get(...)`, which is easy to spot.

```kotlin title="A GET request"
Future<Todo> fetchTodo() async {
  final response = await http
      .get(Uri.parse('https://jsonplaceholder.typicode.com/todos/1'));
  if (response.statusCode != 200) {
    throw Exception('Request failed: ${response.statusCode}');
  }
  return Todo.fromJson(jsonDecode(response.body) as Map<String, dynamic>);
}
```

| Part | Meaning |
| --- | --- |
| `Uri.parse(url)` | Turns the URL string into a `Uri` object. |
| `await http.get(uri)` | Sends the request and waits for a `Response`. |
| `response.statusCode` | The HTTP status: `200` means OK; `404` means not found; `500` means server error. |
| `response.body` | The response text, usually JSON. |
| `jsonDecode(response.body)` | Turns the text into Dart values: maps, lists, strings, numbers, booleans, null. |
| `as Map<String, dynamic>` | Tells Dart the decoded value is a map. A top-level JSON object decodes to this type. For a list response, the type is `List<dynamic>`. |
| `throw Exception(...)` | Makes the `Future` fail, so the error state can handle it. |

## Concept: JSON to a model

JSON text is untyped. Your app wants typed objects with named fields. The bridge is a `fromJson` factory:

```kotlin title="Model with a fromJson factory"
class Todo {
  Todo({required this.id, required this.title, required this.done});

  factory Todo.fromJson(Map<String, dynamic> json) {
    return Todo(
      id: json['id'] as int,
      title: json['title'] as String,
      done: json['completed'] as bool,
    );
  }

  final int id;
  final String title;
  final bool done;
}
```

Steps for a list response:

1. Open the endpoint in a browser first and read the shape of the JSON. For example `https://jsonplaceholder.typicode.com/todos` starts with `[` and ends with `]`, which means a JSON array. For `https://dummyjson.com/posts`, the response is an object with a `posts` list inside: `{"posts": [...], "total": 150, ...}`.
2. Decode: `final data = jsonDecode(response.body);`.
3. Get the list: `final list = data as List<dynamic>;` or `data['posts'] as List<dynamic>`.
4. Map each item: `return list.map((item) => Todo.fromJson(item as Map<String, dynamic>)).toList();`.

Be careful with types: a JSON number can decode as `int` or `double`. Use `as int` for whole numbers, and `(json['x'] as num).toDouble()` if either is possible. If a field can be missing, use a safe default: `json['tags'] as List<dynamic>? ?? []`.

## Concept: `FutureBuilder`

`FutureBuilder<T>` takes a `Future<T>` and rebuilds as that future changes state:

```kotlin title="FutureBuilder with three states"
FutureBuilder<Todo>(
  future: _todoFuture,
  builder: (context, snapshot) {
    if (snapshot.connectionState == ConnectionState.waiting) {
      return const Center(child: CircularProgressIndicator());
    }
    if (snapshot.hasError) {
      return Center(child: Text('Error: ${snapshot.error}'));
    }
    final todo = snapshot.data!;
    return ListTile(
      title: Text(todo.title),
      trailing: Icon(todo.done ? Icons.check : Icons.close),
    );
  },
)
```

| `snapshot` property | Meaning |
| --- | --- |
| `connectionState` | `waiting` while the future runs; `done` when it finishes. |
| `hasError` / `error` | True and the error object when the future failed. |
| `hasData` / `data` | True and the value when the future completed normally. |

Important: create the `Future` **once** (in `initState` or as a `late` field), not inline in `build()`. A future created in `build()` restarts on every rebuild.

To reload, assign a new future inside `setState`:

```kotlin title="Reload with a new Future"
void _reload() {
  setState(() {
    _todoFuture = fetchTodo();
  });
}
```

## Concept: internet permission on Android

A debug Flutter app can access the internet, but a **release** build needs an explicit permission. Add this line to `android/app/src/main/AndroidManifest.xml`, directly under the `<manifest ...>` tag and before `<application>`:

```xml title="android/app/src/main/AndroidManifest.xml"
<uses-permission android:name="android.permission.INTERNET"/>
```

Do it now so Week 07's release build works.

:::tip Key idea

JSON text becomes Dart data in two steps: `jsonDecode` turns the text into maps and lists. `fromJson` turns one map into a typed object you can use safely.

:::

## Steps

1. Create a practice project: `flutter create api_demo`, then `cd api_demo`.
2. Open `https://jsonplaceholder.typicode.com/todos/1` in a browser and read the JSON fields: `userId`, `id`, `title`, `completed`.
3. Run `flutter pub add http` in the project folder.
4. Create `lib/todo_api.dart` with the code below.
5. Replace `lib/main.dart` with the `FutureBuilder` screen below.
6. Run the app. You should see a spinner, then **delectus aut autem** with a close icon (the sample is not completed).
7. Turn off the emulator's network (on the emulator, open the extended controls and disable Wi-Fi and mobile data, or use Airplane mode). Hot restart. You should see the error message, not a crash. Turn the network back on.
8. Add a **Retry** button that sets a new future inside `setState`.
9. Add the internet permission to `android/app/src/main/AndroidManifest.xml`.

### `lib/todo_api.dart`

```kotlin title="lib/todo_api.dart"
import 'dart:convert';
import 'package:http/http.dart' as http;

class Todo {
  Todo({required this.id, required this.title, required this.done});

  factory Todo.fromJson(Map<String, dynamic> json) {
    return Todo(
      id: json['id'] as int,
      title: json['title'] as String,
      done: json['completed'] as bool,
    );
  }

  final int id;
  final String title;
  final bool done;
}

Future<Todo> fetchTodo() async {
  final response = await http
      .get(Uri.parse('https://jsonplaceholder.typicode.com/todos/1'));
  if (response.statusCode != 200) {
    throw Exception('Request failed: ${response.statusCode}');
  }
  return Todo.fromJson(jsonDecode(response.body) as Map<String, dynamic>);
}
```

### `lib/main.dart`

```kotlin title="lib/main.dart"
import 'package:flutter/material.dart';
import 'todo_api.dart';

void main() => runApp(const MaterialApp(
      debugShowCheckedModeBanner: false,
      home: TodoPage(),
    ));

class TodoPage extends StatefulWidget {
  const TodoPage({super.key});

  @override
  State<TodoPage> createState() => _TodoPageState();
}

class _TodoPageState extends State<TodoPage> {
  late Future<Todo> _todoFuture;

  @override
  void initState() {
    super.initState();
    _todoFuture = fetchTodo();
  }

  void _retry() {
    setState(() {
      _todoFuture = fetchTodo();
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('API Demo')),
      body: FutureBuilder<Todo>(
        future: _todoFuture,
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
                    const Text(
                      'Could not load the data.',
                      style: TextStyle(fontWeight: FontWeight.w600),
                    ),
                    const SizedBox(height: 4),
                    Text(
                      '${snapshot.error}',
                      textAlign: TextAlign.center,
                      style: const TextStyle(color: Colors.grey, fontSize: 12),
                    ),
                    const SizedBox(height: 16),
                    ElevatedButton.icon(
                      onPressed: _retry,
                      icon: const Icon(Icons.refresh),
                      label: const Text('Retry'),
                    ),
                  ],
                ),
              ),
            );
          }
          final todo = snapshot.data!;
          return ListTile(
            leading: Icon(todo.done ? Icons.check_circle : Icons.radio_button_unchecked),
            title: Text(todo.title),
            subtitle: Text('Todo #${todo.id}'),
          );
        },
      ),
    );
  }
}
```

## Expected output

- On first open: a spinner in the center, then one row with **delectus aut autem** and **Todo #1**.
- With the network off and the app restarted: a cloud-off icon, **Could not load the data.**, the error text, and a **Retry** button. No crash.
- Turning the network on and tapping **Retry** loads the item.

## Checkpoints

Check each item before you continue:

- ✓ `http` is in `pubspec.yaml` dependencies and imported with `as http`.
- ✓ The request checks `statusCode != 200` and throws.
- ✓ `Todo.fromJson` maps every field with the correct type.
- ✓ The `Future` is created in `initState`, not in `build()`.
- ✓ Loading, data, and error states all show the right widget.
- ✓ The internet permission is in the main `AndroidManifest.xml`.

## Common problems and fixes

| Symptom | Cause | Fix |
| --- | --- | --- |
| `ClientException: Failed host lookup` | No network, or emulator has no internet. | Test the endpoint in the emulator browser; turn the network on. |
| `type '_Map<String, dynamic>' is not a subtype of type 'List<dynamic>'` | The endpoint returns an object, not a list. | Use `data['posts'] as List<dynamic>` or the key the endpoint uses. |
| `type 'Null' is not a subtype of type 'String'` | A JSON key is missing or spelled wrong. | Open the endpoint in a browser, check the key case, and use a default: `json['x'] as String? ?? ''`. |
| `type 'int' is not a subtype of type 'double'` | JSON gives a whole number where the model wants a double. | Use `(json['x'] as num).toDouble()`. |
| Spinner restarts and data flickers | The `Future` is created inside `build()`. | Create it once in `initState`. |
| Release build has no network | Missing internet permission in the main manifest. | Add `<uses-permission android:name="android.permission.INTERNET"/>`. |

## Practice

Do at least three of these:

1. Fetch the full list from `https://jsonplaceholder.typicode.com/todos` (a JSON array) and show it with `ListView.builder`. Show only the first 10 items.
2. Fetch `https://dummyjson.com/posts` and print the keys of the first map with `debugPrint`. Find the list key and the fields of one post.
3. Add a pull-to-refresh with `RefreshIndicator` instead of the Retry button.
4. Show a different message for a `404` status: **Resource not found**, with the status shown small.

## Key takeaways

- `http.get(Uri.parse(url))` returns a `Response`; check `statusCode` before you read `body`.
- `jsonDecode` turns text into maps and lists; `fromJson` turns a map into a typed model.
- `FutureBuilder` handles waiting, error, and data states from one `Future`.
- Create the `Future` once in `initState`; create a new one inside `setState` to reload.
- Add the internet permission to the main manifest for release builds.

Next: [Quiz: Data, JSON, and APIs →](/docs/course/week06/check-understanding)
