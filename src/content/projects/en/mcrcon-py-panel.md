---
title: "MCRcon Panel Pro"
description: "Cross-platform Python desktop RCON admin panel for Minecraft servers with non-blocking CustomTkinter UI and GitHub Actions executable builds."
pubDate: 2026-06-24
category: app
status: released
role: "Solo Developer"
techStack:
  - Python
  - CustomTkinter
  - PyInstaller
  - GitHub Actions
repoUrl: "https://github.com/Ciaodar/McrconPyPanel"
cover: "/images/projects/mcrcon-py-panel.webp"
order: 13
lang: en
slugKey: mcrcon-py-panel
---

A lightweight desktop tool for administering Minecraft servers over RCON without keeping a terminal open.

## Features

- Non-blocking CustomTkinter dark interface with command history navigation (`↑`).
- Automatic server-flavor detection (Vanilla / Paper / Bukkit) to hide unsupported commands like `/restart`.
- Quick admin actions (player pull, broadcast title, Bedrock event arena builder) and a 3-step guarded shutdown button.
- Automated executable packaging via PyInstaller and GitHub Actions CI/CD.
