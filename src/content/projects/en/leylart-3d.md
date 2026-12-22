---
title: "LeylART 3D Gallery (ArtistPortfolio3D)"
description: "Procedural Three.js and React Three Fiber 3D art gallery built for my mother's paintings, driven entirely by Markdown files with interactive wall placards and optional audio narration."
pubDate: 2026-12-22
category: app
status: released
role: "Solo Developer"
techStack:
  - Three.js
  - React Three Fiber
  - TypeScript
  - Vite
  - Markdown
repoUrl: "https://github.com/Ciaodar/ArtistPortfolio3D"
liveUrl: "https://leylart.netlify.app/3d/"
embedUrl: "https://leylart.netlify.app/3d/"
embedTitle: "LeylART 3D Sanat Galerisi"
cover: "/images/projects/leylart-3d.webp"
featured: false
order: 5
lang: en
slugKey: leylart-3d
---

Built for my mother's art portfolio ([LeylART](https://leylart.netlify.app/)), this is a full-screen procedural 3D museum where the artist biography, exhibition index, painting stories, audio narration buttons, and contact wall all live directly inside the 3D WebGL space.

## Highlights

- **Zero-code content pipeline**: Adding a painting only requires dropping an image, a `story.md` file, and an optional narration audio track into `Artifacts/`. A build script measures each artwork's aspect ratio automatically and scales the museum layout to fit all 21 pieces.
- **Desktop and touch navigation**: Supports WASD + pointer-lock mouse look on desktop alongside an on-screen joystick and touch drag controls on phones and tablets.
- **Embeddable architecture**: Built with relative asset paths, `?artifact=<slug>` deep-linking, and `window.postMessage` selection events so the gallery drops cleanly into the main portfolio or any iframe host.
