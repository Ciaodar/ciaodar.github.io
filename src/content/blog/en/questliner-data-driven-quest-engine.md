---
title: "Building a Data-Driven XML Quest Engine for Bannerlord"
description: "How Questliner Framework separates reusable C# conditions, actions, and target resolvers from pure XML story packs with dynamic tokens and EN/TR parity."
pubDate: 2026-12-05
tags:
  - Bannerlord
  - C#
  - XML
  - Modding
draft: false
lang: en
slugKey: questliner-data-driven-quest-engine
---

Writing a quest mod for Mount & Blade II: Bannerlord usually means subclassing `CampaignBehaviorBase`, hardcoding dialogue branches, wiring save-state sync by hand, and recompiling a DLL every time you tweak a line of dialogue. After building *Sell Me Slave*, *Just Give Up Man!*, and *Not a Noble*, I wanted to stop copying quest boilerplate for every new narrative idea.

That led to **Questliner Framework**, an engine layer that keeps C# strictly generic while story modules ship pure XML and localization tables.

## The Boundary: Engine vs. Narrative

The single rule that keeps the codebase maintainable is hard separation:

- **`Questliner.Framework` (C#)** owns only reusable primitives: `ConditionEvaluator`, `ActionExecutor`, and `TargetResolverService`. No quest name, faction name, or character ID is allowed inside `.cs` files.
- **Content packs** (like *Scavenger Pigeons*) live entirely in `ModuleData/Questlines/*.xml` plus language XML files under `EN/` and `TR/`.

Whenever a story needs behavior the engine cannot express yet, we add a generic primitive to the framework rather than sneaking a special-case branch into C#.

## Dynamic Tokens Instead of Hardcoded NPCs

Bannerlord campaigns diverge fast: lords die, settlements change hands, and wars shift borders. Hardcoding a hero ID breaks half the saves that install your mod.

Questliner resolves references at runtime through alias resolvers (`TargetResolverService`) and injects them into dialogue and journal text via dynamic tokens such as `{Alias_Link}` and `{Alias_Name}`. If a lord is dead or a town belongs to a hostile kingdom, the resolver selects a valid candidate that matches the quest's constraints without crashing the campaign.

## Keeping EN and TR Strings in Lockstep

Because I publish mods for both international and Turkish players, broken or missing translation keys are one of the fastest ways to make a mod feel unfinished. Every pack maintains 1:1 parity between English and Turkish `{=str_id}` entries, checked before packaging.

## What Worked (and What Stayed Hard)

Separating data from code immediately paid off when iterating on *Scavenger Pigeons*: story edits take seconds instead of full rebuilds, and modpack authors can inspect quests as plain XML. The hardest part remains save-game compatibility when a quest schema changes mid-playthrough, so keeping XML schemas additive and validating deserialization early matters more than clever abstractions.
