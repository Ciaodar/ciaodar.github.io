---
title: "Active Ragdoll Physics and Dive Economics in SkyDrop Courier"
description: "Why I avoided FreezeRotation for a hybrid Active Ragdoll in Unity, paired it with ballistic Elytra gliding, and solved yo-yo score farming with 0.75x slice decay."
pubDate: 2026-12-14
tags:
  - Unity
  - Physics
  - Active Ragdoll
  - Game Design
draft: false
lang: en
slugKey: skydrop-courier-active-ragdoll-and-dive-economics
---

In most vertical platformers like *Only Up!*, falling is pure punishment. For **SkyDrop Courier**, I wanted players to treat a slip (or a deliberate leap off a 600-meter beam) as the start of a gliding risk-reward sequence instead of an instant alt-F4 moment. That created two interesting engineering problems: keeping a physical ragdoll fun to steer, and stopping players from farming points off the same ledge.

## 1. Hybrid Active Ragdoll Without `FreezeRotation`

Locking `RigidbodyConstraints.FreezeRotation` makes climbing predictable, but it kills physical comedy the second a player clips a girder with a giant box strapped to their back.

Instead, the courier runs completely unconstrained (`RigidbodyConstraints.None`):

- A **hover-spring raycast** on the pelvis paired with a frictionless physics material prevents the capsule from snagging on ledges during slopes.
- A single shortest-arc **Quaternion Upright PD stabilizer** applies corrective torque (`ForceMode.Acceleration`) to keep the rig upright during normal traversal, and drops spring stiffness to zero during hard crashes so the character genuinely tumbles.
- On landing from a crash, recovery waits until bounce finishes and ground contact holds for `0.85s` (ramping torque back in during the last `0.40s`), with a `5.0s` airborne safety timeout so nobody gets stuck upside down forever.

The result keeps the responsiveness of a platformer while preserving *Party Animals*-style limb wobble and shove physics.

## 2. One-Curve Ballistic Gliding

Players unlock a cardboard glider from drone shops rather than spawning with it. While gliding, there are no separate "dive" and "flare" buttons; pitch alone drives a single ballistic model. Looking down accelerates airspeed; pulling up converts speed back into altitude until airspeed drops below `7.5 m/s`, at which point the wing stalls into true freefall instead of artificially hovering forward.

## 3. Stopping Yo-Yo Score Farming

Once falling awards currency ("Tips"), the first exploit playtesters find is obvious: climb 10 meters, jump down, collect tips, repeat forever.

The fix is simple math. The tower is divided into 1-meter altitude slices (`sliceResolutionMeters`), each starting at `1.0` (100% yield). Every time a player banks tip score from passing through a slice, that slice's remaining yield decays by `0.75x`:

```text
1st pass: 1.000
2nd pass: 0.750
3rd pass: 0.5625
4th pass: 0.4219
```

You never get punished for an honest fall, and players are naturally pushed higher to reach fresh, full-yield slices, especially when combined with altitude multipliers and catch-up bonuses for trailing racers.
