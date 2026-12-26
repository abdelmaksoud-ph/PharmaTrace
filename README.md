#-most سحبا — Pharmacy Traceability · Fayoum Branch

> **PharmaTrace** — an installable progressive web app (PWA) for the
> **Egyptian Drug Authority | Fayoum Branch**.

- **Live site:** [abdelmaksoud-ph.github.io/PharmaTrace/](https://abdelmaksoud-ph.github.io/PharmaTrace/)
- **© 2026 EDA Fayoum — Mostafa S. Abd El-Maksoud — All rights reserved.**

## About this repository

This repository publishes the **PWA shell** — the installable wrapper users
open on their phones and desktops. It is a small, static project that:

- shows a branded **entrance screen** (EDA emblem + title) while the app loads,
- embeds the live application in a secure frame,
- provides an **app manifest** (installable / add-to-home-screen) and a
  **service worker** so the shell loads instantly and works offline.

The application itself (data, accounts, archives) lives on Google Apps
Script and is **not** part of this repository — the shell always loads it
live, so nothing sensitive is cached or stored here.

## Repository structure

```
.
├── index.html               # PWA shell: entrance screen + application frame
├── manifest.webmanifest     # Installable-app manifest (name, icons, theme)
├── sw.js                    # Service worker: caches the shell only
├── eda-emblem.png           # EDA emblem / apple-touch icon
├── icon-192.png            # PWA icon (192px)
├── icon-512.png            # PWA icon (512px)
├── .nojekyll               # Disable Jekyll (serves index.html directly)
└── README.md
```

## Publishing

Push to `main` and GitHub Pages deploys automatically. No build step is
required.

## License

Proprietary. © 2026 Egyptian Drug Authority | Fayoum Branch — All rights
reserved. No redistribution or reuse without permission.
