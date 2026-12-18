# Legends of Eldoria

A responsive, interactive fantasy RPG interface prototype built with React, TypeScript, Vite and Lucide icons.

## Included screens

- Overview dashboard with realm activity, quests and character summary
- Character sheet with attributes and equipment loadout
- Inventory with category filters and equip/unequip interactions
- Quest journal with accept-quest interactions
- Stylized regional map with selectable locations

The prototype uses local demo data only. No backend, accounts, payments or persistent player data are connected.

## Run locally

```bash
npm install
npm run dev
```

Create a production build:

```bash
npm run build
npm run preview
```

## Deployment

GitHub Actions builds the Vite app and publishes `dist/` to GitHub Pages whenever a commit is pushed to `main`.

Repository settings must have **Pages → Build and deployment → Source: GitHub Actions** selected.

Live URL: https://rijonbd.github.io/legends-of-eldoria/
