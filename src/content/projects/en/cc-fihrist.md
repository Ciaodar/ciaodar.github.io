---
title: "CC_Fihrist"
description: "Offline-first Android case directory built with Kotlin, Jetpack Compose, and Room DB featuring dynamic filtering, CSV import, and local backups."
pubDate: 2026-12-18
category: app
status: released
role: "Solo Developer"
techStack:
  - Kotlin
  - Jetpack Compose
  - Room DB
  - Android
cover: "/images/projects/cc-fihrist.webp"
featured: true
order: 4
lang: en
slugKey: cc-fihrist
---

CC_Fihrist is an offline-first Android application built to store, search, filter, and back up structured case records without relying on a remote server.

## Highlights

- **Local persistence**: Built with Room Database (`CaseDao`, `TagDao`) and dynamic query building (`CaseQueryBuilder`) for fast multi-criteria filtering.
- **CSV import & backups**: Dedicated import dialog and `BackupManager` make moving or safeguarding records straightforward.
- **Modern Android UI**: Written in Kotlin with Jetpack Compose, Material components, and custom frequency comboboxes.
