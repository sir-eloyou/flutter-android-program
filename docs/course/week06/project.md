---
title: "Project: StudyTrack Study Resources (Milestone 6)"
sidebar_label: "Project"
---

*Week 06 · End of Week · Milestone 6 of 7*

## Project brief

StudyTrack now gets live content from the internet. Add a **Study Resources** screen that loads study posts from a public API and lets the student read one in detail.

Use the endpoint `https://dummyjson.com/posts`. It returns a JSON object with a `posts` list. Each post has fields such as `id`, `title`, `body`, `tags`, `reactions`, and `userId`. You show the `title` and a short preview in the list, and the full `body` and tags on the detail screen. Read the actual response in a browser first and confirm the field names.

The screen must behave well in all four states: loading, loaded, error, and no network. A student must be able to reach it from the home screen.

## What you will demonstrate

- A `Resource` model with a `fromJson` factory and a `fetchResources()` service function.
- Async state with `FutureBuilder` or explicit state fields, including loading and error.
- A Retry button and a Refresh action.
- A detail screen that receives the `Resource` object.
- No crash when the network is off or the server returns an error.

## Requirements and acceptance criteria

| # | Requirement | Acceptance criteria |
| --- | --- | --- |
| 1 | A `Resource` model. | In `lib/models/resource.dart`, with at least `id`, `title`, `body`, and `tags`. A `fromJson` factory maps them with safe types and defaults. |
| 2 | A service function fetches the list. | In `lib/services/api_service.dart`, `fetchResources()` calls `https://dummyjson.com/posts`, checks `statusCode != 200`, and returns `Future<List<Resource>>` with at least 10 items. |
| 3 | A loading state. | A spinner shows while the request is in progress. |
| 4 | A list of at least 10 resources. | Each row shows the title and a short preview (two lines, ending with three dots if longer). |
| 5 | An error state with Retry. | With the network off, the screen shows a message such as **Could not load resources.**, the error text in small type, and a **Retry** button that starts a new request. |
| 6 | A detail screen. | Tapping a resource opens a detail screen that receives the `Resource` object and shows the title, the full body, the tags, and the reactions count. |
| 7 | Refresh works. | A Refresh icon in the app bar (or pull-to-refresh) loads the data again and shows the loading state again. |
| 8 | No network does not crash. | With the network off, the app shows the error state on the Resources screen; the rest of StudyTrack still works. |
| 9 | Resources is reachable from home. | An app bar icon, a button, or a card on the home screen opens the Resources screen. |
| 10 | Internet permission is set. | `<uses-permission android:name="android.permission.INTERNET"/>` is in `android/app/src/main/AndroidManifest.xml`. |
| 11 | `flutter analyze` shows no errors. | `flutter analyze` reports no errors. |

## Suggested plan

1. **Keep a copy.** Zip or copy `studytrack` from Milestone 5.
2. **Add the package and permission.** Run `flutter pub add http`. Add the internet permission line to the main manifest.
3. **Read the API in a browser.** Open `https://dummyjson.com/posts` and check the keys: the outer object has `posts` (a list), and each post has `id`, `title`, `body`, `tags` (a list of strings), `reactions` (an object with `likes` and `dislikes`), and `userId`.
4. **Create the model.** `lib/models/resource.dart`:
   - fields: `final int id; final String title; final String body; final List<String> tags; final int likes;`
   - `fromJson`: `tags: (json['tags'] as List<dynamic>? ?? []).map((t) => t.toString()).toList()`
   - `likes: ((json['reactions'] as Map<String, dynamic>?)?['likes'] as int?) ?? 0`
5. **Create the service.** `lib/services/api_service.dart` with `fetchResources()`: request, status check, decode, `(data['posts'] as List<dynamic>)`, map with `Resource.fromJson`, `limit` to 20 if you like. Keep the URL in one place.
6. **Create the screen.** `lib/screens/resources_screen.dart`: `StatefulWidget` with `late Future<List<Resource>> _future` created in `initState`; a `_reload()` method that assigns a new future inside `setState`.
7. **Build the states.** Use a `FutureBuilder<List<Resource>>` or explicit `_loading`, `_error`, `_resources` fields. Whichever you choose, show spinner, error with Retry, or list.
8. **Build the list.** `ListView.separated` of `ListTile`s with a leading icon, title, two-line preview, and `onTap` pushing the detail screen with the resource.
9. **Build the detail screen.** `lib/screens/resource_detail_screen.dart`: takes `Resource resource`; shows title, tags as `Chip`s in a `Wrap`, body text, and a likes line. Make the body scrollable.
10. **Add Refresh.** An `IconButton(icon: Icon(Icons.refresh))` in the Resources app bar that calls `_reload`.
11. **Connect from home.** Add an `IconButton` or a `ListTile` on the home or dashboard screen that pushes `ResourcesScreen`.
12. **Test all states.** Load normally; turn off the network and Retry; turn the network on and Retry; refresh; open a detail screen and go back; rotate for overflow.
13. **Run `flutter analyze` and take screenshots** of the loading state, the list, the detail screen, and the error state.

### Model sketch

```kotlin title="lib/models/resource.dart"
class Resource {
  const Resource({
    required this.id,
    required this.title,
    required this.body,
    required this.tags,
    required this.likes,
  });

  factory Resource.fromJson(Map<String, dynamic> json) {
    final tags = json['tags'] as List<dynamic>? ?? [];
    final reactions = json['reactions'] as Map<String, dynamic>?;
    return Resource(
      id: json['id'] as int,
      title: json['title'] as String? ?? 'Untitled',
      body: json['body'] as String? ?? '',
      tags: tags.map((t) => t.toString()).toList(),
      likes: (reactions?['likes'] as int?) ?? 0,
    );
  }

  final int id;
  final String title;
  final String body;
  final List<String> tags;
  final int likes;
}
```

### Service sketch

```kotlin title="lib/services/api_service.dart"
import 'dart:convert';
import 'package:http/http.dart' as http;
import '../models/resource.dart';

const _postsUrl = 'https://dummyjson.com/posts';

Future<List<Resource>> fetchResources() async {
  final response = await http.get(Uri.parse(_postsUrl));
  if (response.statusCode != 200) {
    throw Exception('Request failed: ${response.statusCode}');
  }
  final data = jsonDecode(response.body) as Map<String, dynamic>;
  final posts = data['posts'] as List<dynamic>? ?? [];
  return posts
      .map((post) => Resource.fromJson(post as Map<String, dynamic>))
      .toList();
}
```

## Rubric

| Criterion | Weight | Excellent | Needs work |
| --- | --- | --- | --- |
| Model and `fromJson` are correct | 20% | All fields typed with safe defaults; tags and reactions handled; no crash on missing fields. | Wrong types, missing fields, or crashes on optional data. |
| List, loading, and error states | 30% | Spinner, list of 10+ with 2-line previews, and error message with Retry all work. | One state is missing, or the list is empty. |
| Detail screen receives the right item | 20% | The detail screen takes a `Resource` and shows title, body, tags, and likes. | Uses an index, or misses fields. |
| Refresh, retry, and no-network behavior | 15% | Refresh reloads; Retry works after the network returns; no crash offline. | Hangs, crashes, or a stuck spinner. |
| Reachability and code quality | 15% | Reachable from home; service separated from UI; analyzer clean. | Screens unreachable, or logic buried in `build()`. |

## Edge cases to test

- Network off on first open: error state shows, Retry works once the network returns.
- Network turned off during a refresh: error state shows instead of a frozen spinner.
- A post with an empty body or no tags: the detail screen still displays cleanly.
- A very long title in the list: it wraps to two lines with three dots and the row does not overflow.
- Rapid taps on Refresh: each tap starts a new request and the final state matches the last response.

## Submission

Submit in this order:

1. `lib/models/resource.dart`, `lib/services/api_service.dart`, the two screen files, and the changed home file.
2. Four screenshots: the loading state, the list, a detail screen, and the error state (with the network off).
3. One short paragraph: how a resource travels from the API to the list to the detail screen, and how you tested the error state.

:::note Before you submit

Run `flutter analyze` and test the app on the emulator. Fix every error, then take your screenshots. Check the screenshots against every acceptance criterion in the table above.

:::

## Self-review checklist

- ✓ `Resource` model with a `fromJson` factory and safe defaults.
- ✓ `fetchResources()` checks the status code and handles the `posts` key.
- ✓ Loading, list, error, Retry, and Refresh all work.
- ✓ Detail screen receives the object and shows title, body, tags, and likes.
- ✓ Resources opens from home, and the internet permission is in the main manifest.
- ✓ Offline test passes with no crash; `flutter analyze` is clean.
- ✓ Four screenshots are ready.

## Where this goes next

In Week 07 you finish StudyTrack: save subjects, tasks, and settings on the device, polish the UI, fix analyzer issues, and build a release APK for the final submission. Keep a zip copy of Milestone 6 before you start.

Next: [Week 06 Reflection →](/docs/course/week06/ponder)
