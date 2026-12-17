# Umamusume: Pretty Derby (Global) — Grandmasters Training Guide

A lightweight, static web app for **Grandmasters: Legacies Immortal** covering **34 Global trainees**, **English / Bahasa Indonesia (`EN ⇄ ID`)** language toggle, SSR/SR/R support card alternatives with **0LB–MLB** filtering, **Recommended Parents** (Uniques, Blue/Red/White sparks), **Target Stats & Year-by-Year Training Strategy**, **Important & Optional (Leftover SP) Skills** with icons, **Recommended Optional Races (Outside Goal Races)**, **Champions Meeting vs. Team Trials** mode notes, and a mobile-friendly collapsible Uma selector.

## Hosting on GitHub Pages

All static files ready for GitHub Pages are inside the `docs/` folder (including `.nojekyll` and all local `assets/` with relative paths so subpath URLs like `https://<username>.github.io/<repo>/` work out of the box).

### Option A — Push the entire project repo (Recommended)
```bash
git init
git add .
git commit -m "Initial commit: Grandmasters Training Guide"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```
Then on GitHub: **Settings → Pages → Source: Deploy from a branch → Branch: `main`, Folder: `/docs` → Save**.

### Option B — Upload only the `docs/` contents
Create a new GitHub repository, upload everything inside `docs/` to the repository root, and enable **Settings → Pages → Branch: `main`, Folder: `/ (root)`**.

## Updating Later
After editing any web files, run:
```bash
npm run sync-pages
```
to refresh `docs/` (and `npm run sync-www` + `npx cap copy android` for Android builds).

## License & Disclaimer
* **Source Code:** Licensed under the [MIT License](LICENSE). You are free to use, modify, and share the code.
* **Game Assets:** *Umamusume: Pretty Derby* and all associated character names, portraits, support card artwork, and skill icons are the property of **Cygames, Inc.** This is an unofficial, non-commercial fan project and is not affiliated with or endorsed by Cygames.
* **External References & Logos:** Guide data references and site logos belong to their respective owners (GameTora, Umamusu Wiki, Uma Guide, UmaMusume DB, r/UmaMusume, GameWith, Game8, BlueStacks) and are linked strictly for attribution and convenience.

