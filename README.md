# الأكثر سحبا — Pharmacy Traceability · Fayoum Branch

> **PharmaTrace** — an installable progressive web app (PWA) for the
> **Egyptian Drug Authority | Fayoum Branch**, tracking high-volume / most-
> deducted pharmacy submissions with a branded, offline-friendly shell.

- **Live site:** [abdelmaksoud-ph.github.io/PharmaTrace/](https://abdelmaksoud-ph.github.io/PharmaTrace/)
- **© 2026 EDA Fayoum — Mostafa S. Abd El-Maksoud — All rights reserved.**

## About this repository

This repository publishes the **PWA shell** — the installable wrapper users
open on their phones and desktops. It is a small, static project that:

- shows a branded **entrance screen** (EDA emblem + title) while the app
  loads,
- embeds the live application in a secure frame,
- provides an **app manifest** (installable / add-to-home-screen) and a
  **service worker** so the shell loads instantly and works in poor
  connectivity.

The application itself (data, accounts, archives) lives on Google Apps
Script and is **not** part of this repository — the shell always loads it
live, so nothing sensitive is cached or stored here.

## Repository structure

```
.
├── pwa/                          # The PWA shell (served by GitHub Pages)
│   ├── index.html               #   Entrance screen + application frame
│   ├── manifest.webmanifest     #   Installable-app manifest (name, icons, theme)
│   ├── sw.js                    #   Service worker: caches the shell only
│   ├── eda-emblem.png           #   EDA emblem / apple-touch icon
│   ├── icon-192.png            #   PWA icon (192px)
│   └── icon-512.png            #   PWA icon (512px)
└── README.md
```

> GitHub Pages is configured to serve this site from the **`pwa/`** folder
> of the `main` branch (Settings → Pages → Deploy from a branch → Folder:
> `pwa`). Keep the shell files in that folder; their paths are relative, so
> they work unchanged there.

## How it works

1. The shell (entrance screen) renders instantly from cache when available.
2. The embedded application loads in the background; the entrance fades the
   moment the app signals it is ready.
3. On subsequent visits the shell is served from the service-worker cache
   (stale-while-revalidate), giving an instant launch even offline.

## Publishing

Push to `main` and GitHub Pages deploys automatically from the `pwa/`
folder. No build step is required.

## License

Proprietary. © 2026 Egyptian Drug Authority | Fayoum Branch — All rights
reserved. No redistribution or reuse without permission.
