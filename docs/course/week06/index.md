---
title: "Week 06: Data, JSON, and APIs"
sidebar_label: "Overview"
---

*MOB 210 · Week 06*

In this week your app gets data from the internet. You learn how async code works in Dart, how to read JSON, and how to show loading, data, and error states. Then you add a **Study Resources** screen to StudyTrack that loads from a public API.

## Project milestone

**Milestone 6: StudyTrack Study Resources** ([full brief](/docs/course/week06/project))

Add a Resources screen to StudyTrack. It loads a list of at least 10 study resources from `https://dummyjson.com/posts`, shows a spinner while loading, and shows a clear error message with a Retry button when the request fails. Tapping a resource opens a detail screen. A Refresh button loads the data again, and the app does not crash without a network. You can reach Resources from the home screen.

## What you will learn

- ✓ Use `async`, `await`, and `Future` in Dart.
- ✓ Add a package with `flutter pub add http`.
- ✓ Request data with the `http` package and check the status code.
- ✓ Convert JSON text into a typed model with `jsonDecode` and `fromJson`.
- ✓ Show loading, data, and error states with a `FutureBuilder` or with explicit state.
- ✓ Give the release app internet access in `AndroidManifest.xml`.

## Concept map for the week

| Concept | Meaning in one sentence | Where you practice it |
| --- | --- | --- |
| `Future<T>` | A value that will exist later, such as a response from a server. | [Activity 1](/docs/course/week06/prepare-1) |
| `async` / `await` | Write code that waits for a `Future` without freezing the UI. | [Activity 1](/docs/course/week06/prepare-1) |
| `http.get` | Sends a GET request and returns a `Response`. | [Activity 2](/docs/course/week06/prepare-2) |
| `jsonDecode` | Turns JSON text into Dart maps and lists. | [Activity 2](/docs/course/week06/prepare-2) |
| `fromJson` | A factory that turns one decoded map into a typed object. | [Activity 2](/docs/course/week06/prepare-2) |
| `FutureBuilder` | A widget that rebuilds for the waiting, error, and data states of a `Future`. | [Activity 2](/docs/course/week06/prepare-2) |

## Weekly path

Work through the pages in this order. Each page takes about the time shown.

| Step | Page | Time | What you finish |
| --- | --- | --- | --- |
| 1 | [Activity 1: Async and Futures](/docs/course/week06/prepare-1) | 50 min | An app that waits for a result and shows a spinner |
| 2 | [Activity 2: Fetching Data from an API](/docs/course/week06/prepare-2) | 70 min | One record from a public API in a model |
| 3 | [Quiz: Data, JSON, and APIs](/docs/course/week06/check-understanding) | 15 min | 8 questions checked with explained answers |
| 4 | [Code-along: Quote of the Day](/docs/course/week06/code-along) | 60 min | A complete app that loads and refreshes a quote |
| 5 | [Project: StudyTrack Study Resources](/docs/course/week06/project) | 150 min | Milestone 6 submitted |
| 6 | [Reflection](/docs/course/week06/ponder) | 15 min | Journal entry for Week 06 |

## Getting Started

- MOB 210: [AI Policy](/docs/student/ai-policy)
- Setup: [Tools (Week 01 setup guide)](/docs/course/week01/setup)
- Project: continue in `studytrack` from Week 05. Keep your zip copy of Milestone 5.

## Middle of Week

W06 Learning Activities: Data, JSON, and APIs

- W06 Learning Activity 1: [Async and Futures](/docs/course/week06/prepare-1)
- W06 Learning Activity 2: [Fetching Data from an API](/docs/course/week06/prepare-2)

- W06 Quiz: [Data, JSON, and APIs](/docs/course/week06/check-understanding)
- W06 Code-along Activity: [Quote of the Day](/docs/course/week06/code-along)

## End of Week

- W06 Project: [StudyTrack Study Resources](/docs/course/week06/project)
- W06 [Reflection](/docs/course/week06/ponder)

## Success criteria

You are ready for Week 07 when:

- ✓ You can write an `async` function and `await` a `Future` without freezing the UI.
- ✓ You can decode JSON into a model with `fromJson` and explain each field type.
- ✓ Your app shows a spinner while loading, a list of items when loaded, and a message with Retry when it fails.
- ✓ Turning off the emulator's network does not crash your app.
- ✓ You added the internet permission to the main `AndroidManifest.xml`.
