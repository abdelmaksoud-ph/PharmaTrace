# الأكثر سحبا — Pharmacy Traceability · Fayoum Branch

> **PharmaTrace** — an installable progressive web app (PWA) for the
> **Egyptian Drug Authority | Fayoum Branch**.

- **© 2026 EDA Fayoum — Mostafa S. Abd El-Maksoud — All rights reserved.**

## About this repository

This repository publishes the **PWA shell** — the installable wrapper users
open on their phones and desktops. It is a small, static project that:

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

> **GitHub Pages:** Settings → Pages → **Deploy from a branch** → Source
> `main`, and in the **Folder** field type `pwa` (it is not listed in the
> dropdown — just type it) and save. The shell's paths are relative, so
> they work unchanged in that folder.
