---
title: "Building CC_Fihrist for My Father: What My First Real Client Taught Me"
description: "Why asking a non-technical user for a requirements list never works, choosing an offline-only Android stack, and shipping a tool with zero revision requests."
pubDate: 2026-12-21
tags:
  - Android
  - Kotlin
  - Product
  - Devlog
draft: false
lang: en
slugKey: cc-fihrist-first-b2b-lesson
---

Building **CC_Fihrist** for my father turned out to be my first real B2B experience. There was no formal contract or sprint board, just one actual user who needed a faster way to look up case records, clients, and court files during a busy workday.

Before writing a single line of Kotlin, I ran straight into the oldest trap in software engineering.

## Asking for "Requirements" Doesn't Work

In university classes, projects start with a clean requirements document. So my first instinct was to sit down and ask my father what features he wanted. That went nowhere.

A non-technical user does not think in data models, filter predicates, or CRUD screens. Asking them for a requirements list feels like asking someone to design the engine before they can buy a car. Every time I framed a question in software terms, the answer got vaguer.

Things only clicked when I stopped asking for specs and started interviewing him like a reporter. Instead of "what fields should a case entity have?", I asked how he actually looks up a file when someone calls him on the phone, what information he has in front of him at that moment, and where his existing spreadsheets break down. Watching how he works gave me more concrete requirements in twenty minutes than an hour of abstract planning.

## Picking the Boring, Sufficient Stack

Once the workflow was clear, the technical decision became obvious: this did not need a backend, a login screen, a cloud subscription, or a cross-platform web portal.

My father uses an Android phone and already had records in spreadsheet format. An **offline-first Android app** was completely sufficient:

- **Kotlin + Jetpack Compose** for a clean, fast native UI.
- **Room DB** with a dedicated `CaseQueryBuilder` so multi-criteria search works instantly without internet access.
- **CSV import and local backup** (`BackupManager`) so he could bring his existing records in and keep copies safely under his own control.

Choosing a minimal stack removed every source of ongoing maintenance: no server bills, no expired tokens, no sync conflicts.

## The Easy Part Was Writing the Code

Once the requirements were real and the architecture was right-sized, actually building the app was the easiest phase of the whole project.

We went through **three debugging iterations** after putting the APK on his phone, catching real-world edge cases around search flow, CSV formatting, and everyday usage. After that third pass, I handed over the final build. Since delivery, there has not been a single revision request.

That quiet silence after shipping is probably the best metric I have gotten on any project so far.
