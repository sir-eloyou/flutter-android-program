---
title: "Software Development | Support"
sidebar_label: "Support"
---

## Official documentation

- **[Flutter documentation](https://docs.flutter.dev)**: Guides, tutorials, and answers to common questions.
- **[Dart documentation](https://dart.dev/guides)**: The language, the core libraries, and tools.
- **[Stack Overflow: Flutter](https://stackoverflow.com/questions/tagged/flutter)**: Ask and search questions with the flutter tag.
- **[Flutter GitHub issues](https://github.com/flutter/flutter/issues)**: Report a bug or check if a bug is already known.
- **[Android Developers](https://developer.android.com)**: Emulator, SDK, and device help.
- **[pub.dev](https://pub.dev)**: Read the docs and changelog for any package.

## When something goes wrong

1. **Read the full error.** Read the first line, the file, and the line number. The first error is usually the real one.
2. **Search the exact message.** Remove your file paths and variable names before you search.
3. **Check the official page.** The docs usually show the exact pattern for your Flutter version.
4. **Ask a classmate or your instructor.** Bring the error, the code, and what you already tried.
5. **Write the fix in your journal.** Next time, the same error takes one minute.

## Common errors and where to look

| Error | First place to check |
| --- | --- |
| `No Material widget found` | `MaterialApp` is not the root of your widget tree. |
| Yellow and black overflow stripes | An `Expanded` or `SingleChildScrollView` is missing. |
| Count changes but screen does not | A state field changed without `setState`. |
| `setState() called after dispose()` | Add `if (!mounted) return;` after every `await`. |
| `No devices found` | Start the emulator or authorize the phone. |
| `MissingPluginException` | Stop and rerun after adding a package; hot reload is not enough. |
| `Could not load` in the app | Test the API URL in a browser and check the emulator network. |

## Course help

- [Tools](/docs/student/tools) – install and set up your tools.
- [Resources](/docs/student/resources) – official guides by topic.
- [AI Policy](/docs/student/ai-policy) – how to use AI in this course.
- [Project Track](/docs/course/project-track) – the project brief and rules.

## Ask for help the smart way

When you ask a question, include:

- What you are trying to do, and which milestone or activity it is for.
- The exact error text or a screenshot of the error screen.
- The relevant code (a few lines, not the whole project).
- What you already tried and what changed.
