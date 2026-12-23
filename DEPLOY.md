# Deploy the PWA wrapper to GitHub Pages

This folder is a self-contained GitHub Pages site (like EDA_Sys): `index.html`
(entrance + iframe of the Apps Script app), `manifest.webmanifest`, `sw.js`,
`eda-emblem.png`, `icon-192.png`, `icon-512.png`. It contains **no secrets** —
the Apps Script URL is the public web-app URL; all data stays behind the
Apps Script deployment.

## Before publishing

1. In the Apps Script project (`الأكثر سحبا`): `clasp push`, then
   **Deploy ▸ Manage deployments ▸ New deployment (Web app)** and copy the
   `/exec` URL.
2. Paste that URL in `index.html` in place of `PASTE_YOUR_DEPLOYMENT_URL`
   (the iframe `src`).

## Option A — GitHub CLI (after installing it once)

```powershell
winget install GitHub.cli
gh auth login
cd "C:\Users\HFCS\Desktop\الأكثر سحبا\pwa"
git init -b main
git add -A
git commit -m "الأكثر سحبا - فرع الفيوم PWA wrapper"
gh repo create akthar-sahba-fayoum-pwa --public --source=. --remote=origin --push
gh api repos/{owner}/akthar-sahba-fayoum-pwa/pages -X POST -f source.branch=main -f source.path=/
```

## Option B — GitHub Desktop / web upload

1. Create a new **public** repository (e.g. `akthar-sahba-fayoum-pwa`).
2. Upload the contents of this `pwa` folder to the repo root
   (`index.html`, `manifest.webmanifest`, `sw.js`, the PNG icons).
3. Repo **Settings ▸ Pages ▸ Deploy from a branch ▸ main / (root) ▸ Save**.

## Test URL & mobile PWA check

Your site will be at `https://<your-user>.github.io/akthar-sahba-fayoum-pwa/`.
Open it on the phone: the entrance plays, the app loads inside, the browser tab
shows the EDA favicon, and Chrome/Android should offer **Install app** (manifest +
service worker). iPhone: Share ▸ Add to Home Screen.

Note: the first load still depends on Apps Script speed for data; the wrapper
itself (entrance/favicon/manifest/SW) is static and instant. If you change any
shell file here, bump the `CACHE` version in `sw.js` and push again.
