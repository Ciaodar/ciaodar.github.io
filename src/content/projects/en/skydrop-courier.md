---
title: "SkyDrop Courier"
description: "3D vertical multiplayer platformer in Unity URP built around hybrid Active Ragdoll physics, ballistic Elytra gliding, and a risk-reward dive economy."
pubDate: 2026-12-10
category: game
status: in-development
role: "Lead Developer & Designer"
techStack:
  - Unity URP
  - C#
  - Active Ragdoll
  - UI Toolkit
  - HLSL
featured: true
order: 1
lang: en
slugKey: skydrop-courier
---

SkyDrop Courier flips the usual vertical-platformer loop: falling is not just a reset, it is how you earn currency. Players climb modular 25-meter tower chunks carrying an oversized cargo box, open a glider during drops to thread tip spheres and helipads, then spend tips at drone shops on the way back up.

## Key Engineering Systems

- **Root-stabilized hybrid Active Ragdoll**: Characters run without `FreezeRotation`. A spring-damper pelvis raycast paired with a Quaternion Upright PD stabilizer keeps the courier balanced while still allowing physical stumbling, ledge grabs, and knockback.
- **Ballistic Elytra glide physics**: One pitch-driven flight model handles acceleration during dives and deceleration on climbs, transitioning cleanly into freefall when airspeed drops below stall threshold.
- **Anti-farming dive economy**: Tower altitude is split into 1-meter slices. Each time a player scores from a slice, its remaining yield decays by `0.75x`, discouraging repeated short-hop farming while rewarding taller jumps.
- **See-through TPS camera & culling**: Custom `UrpLitSeeThrough` shader cutouts handle close occluders, while further walls pull the camera forward with hysteresis so it does not jitter on beams.
- **Pure-code UI Toolkit**: Menus, run presets, and the minimal dive HUD are constructed directly in C# without heavy UXML templates.

The repository is currently private while core physics tuning and multiplayer transport continue.
