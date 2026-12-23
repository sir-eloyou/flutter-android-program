---
title: "Code-along: Two-Screen Contact App"
sidebar_label: "Code-along"
---

*Week 04 · Middle of Week · Code-along*

Build a complete two-screen contact app. The home screen lists contacts. Tapping a contact opens a detail screen that receives the whole `Contact` object. This is the same pattern as the StudyTrack subjects list and subject detail screen.

## What you will build

- A `Contact` model class and a list of three contacts.
- A home screen with a `ListView` of `ListTile` rows.
- A detail screen that receives a `Contact` and shows its phone and email.
- A **Call** button on the detail screen that shows a `SnackBar` with the phone number.

## Concepts used

- `Navigator.push`, `MaterialPageRoute`, `Navigator.pop`.
- Passing an object through a constructor.
- `ListView` with `ListTile` and `onTap`.
- `CircleAvatar`, `Icon`, `ScaffoldMessenger`.

## Steps

1. Create a practice project: `flutter create contact_app`, then `cd contact_app`.
2. Open `lib/main.dart` and replace the whole file with the full code below.
3. Run the app. You should see three contacts with avatars and subtitles.
4. Tap **Maria Santos**. The detail screen opens with her name in the app bar.
5. Tap the back arrow. You return to the list at the same scroll position.
6. Open another contact and tap **Call**. A SnackBar shows the phone number.
7. Add a fourth contact to the list and hot restart. Open it from the list.
8. Try the challenge: return a favorite flag from the detail screen.

## Full code

```kotlin title="lib/main.dart"
import 'package:flutter/material.dart';

void main() {
  runApp(const ContactApp());
}

class Contact {
  const Contact({required this.name, required this.phone, required this.email});

  final String name;
  final String phone;
  final String email;

  String get initial => name.isEmpty ? '?' : name[0].toUpperCase();
}

const contacts = [
  Contact(name: 'Maria Santos', phone: '555-0101', email: 'maria@example.com'),
  Contact(name: 'Jose Reyes', phone: '555-0102', email: 'jose@example.com'),
  Contact(name: 'Ana Cruz', phone: '555-0103', email: 'ana@example.com'),
];

class ContactApp extends StatelessWidget {
  const ContactApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Contacts',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(seedColor: Colors.indigo),
        useMaterial3: true,
      ),
      home: const ContactsHomePage(),
    );
  }
}

class ContactsHomePage extends StatelessWidget {
  const ContactsHomePage({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Contacts')),
      body: ListView.separated(
        itemCount: contacts.length,
        separatorBuilder: (context, index) => const Divider(height: 1),
        itemBuilder: (context, index) {
          final contact = contacts[index];
          return ListTile(
            leading: CircleAvatar(child: Text(contact.initial)),
            title: Text(contact.name),
            subtitle: Text(contact.email),
            trailing: const Icon(Icons.chevron_right),
            onTap: () {
              Navigator.push(
                context,
                MaterialPageRoute(
                  builder: (context) => ContactDetailPage(contact: contact),
                ),
              );
            },
          );
        },
      ),
    );
  }
}

class ContactDetailPage extends StatelessWidget {
  const ContactDetailPage({super.key, required this.contact});

  final Contact contact;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text(contact.name)),
      body: ListView(
        padding: const EdgeInsets.all(24),
        children: [
          Center(
            child: CircleAvatar(
              radius: 40,
              child: Text(
                contact.initial,
                style: const TextStyle(fontSize: 30),
              ),
            ),
          ),
          const SizedBox(height: 16),
          Center(
            child: Text(
              contact.name,
              style: const TextStyle(fontSize: 22, fontWeight: FontWeight.bold),
            ),
          ),
          const SizedBox(height: 24),
          Card(
            child: Column(
              children: [
                ListTile(
                  leading: const Icon(Icons.phone),
                  title: const Text('Phone'),
                  subtitle: Text(contact.phone),
                ),
                const Divider(height: 1),
                ListTile(
                  leading: const Icon(Icons.email),
                  title: const Text('Email'),
                  subtitle: Text(contact.email),
                ),
              ],
            ),
          ),
          const SizedBox(height: 24),
          FilledButton.icon(
            icon: const Icon(Icons.call),
            label: Text('Call ${contact.name.split(' ').first}'),
            onPressed: () {
              ScaffoldMessenger.of(context).showSnackBar(
                SnackBar(content: Text('Calling ${contact.phone}...')),
              );
            },
          ),
        ],
      ),
    );
  }
}
```

## How the code works

| Part | Explanation |
| --- | --- |
| `Contact` | A small model class with `final` fields and an `initial` getter. The getter handles an empty name safely. |
| `contacts` | A top-level `const` list of sample data. Later weeks replace this with data from state or an API. |
| `ListView.separated` | Builds only the visible rows and puts a divider between them. |
| `onTap` in `ListTile` | Runs when the row is tapped. It pushes `ContactDetailPage` with the `contact` object. |
| `ContactDetailPage(contact: contact)` | Sends the whole object. The detail screen reads `contact.name`, `contact.phone`, and `contact.email`. |
| `ScaffoldMessenger.of(context).showSnackBar(...)` | Shows a short message at the bottom of the screen. |
| `contact.name.split(' ').first` | Takes the first word of the name for the button label. |

:::tip Pass the object, not the index

`ContactDetailPage(contact: contact)` is safer than passing the index and looking the contact up in the list again. If the list changes, the detail screen still shows the right contact. Use this rule in your project too.

:::

## Expected output

- An app bar titled **Contacts** and a list of three rows with circular avatars, names, emails, and chevrons.
- Tapping a row opens a screen with the contact's name in the app bar, a large avatar, the name, and cards for phone and email.
- Tapping **Call Maria** shows **Calling 555-0101...** at the bottom for a few seconds.
- Back returns to the list, and the list is not rebuilt from scratch.

## Checkpoints

Check each item before you continue:

- ✓ Every contact opens its own detail screen with the correct data.
- ✓ The detail screen shows the contact's name, phone, and email.
- ✓ The Call button shows the right number in the SnackBar.
- ✓ The back arrow works and returns to the list.
- ✓ The detail screen receives a `Contact`, not an `int` index.

## Common problems and fixes

| Symptom | Cause | Fix |
| --- | --- | --- |
| `RangeError (index): Invalid value` | You passed an index and then changed the list. | Pass the object through the constructor instead. |
| Detail screen shows the wrong person | The builder captures a loop variable incorrectly. | Store `final contact = contacts[index];` before the `onTap` closure. |
| SnackBar does not appear | You used `Scaffold.of(context)` from the wrong context. | Use `ScaffoldMessenger.of(context)`. |
| `Contact` fields cannot be changed | They are `final`. | Pass a new object, or keep state on the screen that owns it. |
| Back arrow missing on the detail screen | The detail screen is set as `home` instead of pushed. | Keep the home screen as `home` and push the detail screen. |

## Challenge

Do at least one:

1. Add a favorite star in the app bar of the detail screen. When tapped, pop `true` to the home screen and show a star next to that contact. You need to convert the home page to a `StatefulWidget` and store a `Set<String>` of favorite names.
2. Add a search field above the list that filters contacts by name as you type.
3. Group the list by the first letter of the name, with a small header row for each letter.

:::info Submitting the code-along

Keep the project folder and one screenshot of each screen for your journal. In the project, build your own version: see [Milestone 4](/docs/course/week04/project).

:::

Next: [Project: StudyTrack Multiple Screens →](/docs/course/week04/project)
