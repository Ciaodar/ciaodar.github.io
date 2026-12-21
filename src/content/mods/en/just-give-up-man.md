---
title: "Just Give Up Man! (JGUM)"
description: "Dynamic surrender mod for Mount & Blade II: Bannerlord covering besieged settlements, hostile lords, and patrols with optional MCM bridge and EN/TR support."
pubDate: 2026-04-13
game: bannerlord
loaders:
  - C#
  - Harmony
  - MCM Bridge (Optional)
downloads: "9.3k"
endorsements: 82
repoUrl: "https://github.com/Ciaodar/JustGiveUpMan"
modUrl: "https://www.nexusmods.com/mountandblade2bannerlord/mods/10709"
cover: "/images/mods/just-give-up-man.jpg"
featured: true
order: 2
lang: en
slugKey: just-give-up-man
---

Just Give Up Man! removes repetitive mop-up fights in Bannerlord by letting overwhelmed garrisons, lords, and patrols evaluate surrender dynamically.

## Architecture & Features

- **Single-module optional bridge**: Ships `JGUM.dll` (core) and `JGUM.MCMBridge.dll` (optional). If MCM is absent, the mod falls back cleanly to JSON configuration without crashing.
- **Siege & starvation checks**: Besieged towns evaluate hunger and strength ratios and support proactive persuasion negotiations.
- **Multi-party aware encounters**: Hostile lords and patrols weigh power balance and personality traits before accepting or refusing surrender.
