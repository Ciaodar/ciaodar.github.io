---
title: "Questliner Framework"
description: "Data-driven XML quest engine for Mount & Blade II: Bannerlord separating reusable C# conditions, actions, and target resolvers from story packs."
pubDate: 2026-11-29
game: bannerlord
loaders:
  - C#
  - XML Engine
  - Harmony
downloads: "55"
endorsements: 1
repoUrl: "https://github.com/Ciaodar/QuestlinerFramework"
modUrl: "https://www.nexusmods.com/mountandblade2bannerlord/mods/14612"
cover: "/images/mods/questliner-framework.png"
featured: true
order: 5
lang: en
slugKey: questliner-framework
---

Questliner Framework lets Bannerlord mod authors author multi-stage branching questlines entirely in XML without writing custom C# campaigns for every story.

- **Clean engine boundary**: Generic `ConditionEvaluator`, `ActionExecutor`, and `TargetResolverService` live in `Questliner.Framework` while story modules ship pure XML and localization tables.
- **Dynamic tokens**: Character and settlement aliases resolve dynamically at runtime (`{Alias_Link}`, `{Alias_Name}`) rather than hardcoding specific campaign heroes.
- **Localization parity**: Enforces 1:1 EN/TR string ID coverage across narrative packs.
