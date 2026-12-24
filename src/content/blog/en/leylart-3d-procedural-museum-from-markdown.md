---
title: "LeylART 3D Gallery: Generating a Procedural Museum from Markdown Folders"
description: "Architecture notes on building an embeddable Three.js and React Three Fiber 3D art gallery for my mother's paintings, driven by an Artifacts folder and automatic aspect-ratio layout."
pubDate: 2026-12-24
tags:
  - Three.js
  - React Three Fiber
  - WebGL
  - Architecture
  - Devlog
draft: false
lang: en
slugKey: leylart-3d-procedural-museum-from-markdown
embedUrl: "https://leylart.netlify.app/3d/"
embedTitle: "LeylART 3D Art Gallery"
---

I built a 3D art gallery for my mother's painting portfolio ([LeylART](https://leylart.netlify.app/)) using Three.js, React Three Fiber, TypeScript, and Vite. You can walk through the live gallery right above this paragraph: WASD and pointer-lock mouse look on desktop, or the on-screen joystick and touch drag on phones and tablets.

Just like [CC_Fihrist](/blog/cc-fihrist-first-b2b-lesson), which I wrote for my father, the main constraint here had little to do with rendering. Adding new work for a non-technical family member should not require opening a code editor or editing 3D coordinates by hand.

## Separating Content from the Scene: The `Artifacts/` Folder

Every piece of museum content lives inside the WebGL space itself: the artist biography, exhibition index, painting stories, wall placards, audio narration buttons, and contact wall.

Even though the presentation is 3D, adding a new painting only takes dropping files into `Artifacts/`:

- The painting image.
- A `story.md` file with the piece's details and story.
- An optional audio narration track.

A build script measures each artwork's aspect ratio automatically and scales the procedural museum architecture to fit the total count (currently 21 pieces). That avoids two common headaches: nobody has to position frames manually in 3D space, and paintings with different proportions hang naturally instead of getting stretched to match a fixed frame.

## Desktop and Touch Navigation

In browser-based 3D galleries, mobile controls are often treated as an afterthought. WASD with pointer-lock feels natural on a laptop, yet a touch device gets stuck immediately without a separate control model.

The gallery handles both from the start:

- Desktop uses WASD movement and pointer-lock mouse look.
- Phones and tablets get an on-screen joystick paired with touch drag camera controls.

The embedded frame above includes `allow="fullscreen; pointer-lock"`, so readers can explore the space directly inside this post or switch to the standalone view via "Open standalone".

## Built to Be Embedded, Not Just Opened Alone

Hosting a Three.js demo on its own URL is straightforward. Dropping it cleanly into a main portfolio site or inside a blog post comes down to three small decisions:

- Relative asset paths keep bundles working regardless of the hosting subpath or domain.
- `?artifact=<slug>` deep-linking jumps directly to a specific artwork.
- `window.postMessage` selection events let the gallery communicate with whatever host page embeds it.

With those in place, the exact same build works as a standalone exhibition and as an embedded `<iframe>` view inside the main [LeylART](https://leylart.netlify.app/) site or right here on my portfolio.

You can check the project overview on the [LeylART 3D Gallery page](/projects/leylart-3d) or browse the source code in the [ArtistPortfolio3D repository on GitHub](https://github.com/Ciaodar/ArtistPortfolio3D).
