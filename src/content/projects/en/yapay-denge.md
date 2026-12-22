---
title: "YapayDenge"
description: "Graduation project serious game in Unity using Gemini API (RAG) and Depth-2 nested JSON decision trees to model economic, environmental, and societal trade-offs."
pubDate: 2026-06-11
category: game
status: released
role: "Developer"
techStack:
  - Unity
  - C#
  - Gemini API
  - RAG
  - JSON
repoUrl: "https://github.com/Ciaodar/YapayDenge"
cover: "/images/projects/yapay-denge.webp"
featured: true
order: 2
lang: en
slugKey: yapay-denge
---

YapayDenge (Artificial Balance) is a country-management serious game built as my Computer Engineering graduation project. Players keep three pillars (Economy, Environment, and Society) between 0 and 100 without letting any pillar collapse or letting their combined score exceed 170.

## Architecture

- **`GenAIService`**: Calls Google Gemini API with structured prompt rules, retry handling, and timeout guards.
- **Depth-2 nested JSON decision trees**: Instead of blocking on an API request after every click, each generation returns a 2-level tree. While the player resolves the current branch, the next tree can be requested using accumulated context clues.
- **`JsonToSoConverter` & pruning**: Parses nested JSON safely into Unity `ScriptableObject` cards and prunes unselected branches in memory, with offline fallbacks when network calls fail.
- **Ground Truth grounding**: Prompts reference structured economic, environmental, and societal datasets so dilemmas stay anchored to realistic trade-offs.
