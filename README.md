# Avadhoot Savle — Interactive 3D Portfolio

The current portfolio lives in `site/`. It includes a real Three.js desk with orbit and zoom controls, a computer terminal, interactive trophy, opening notebook, lamp toggle, and animated coffee steam.

## Run locally

Requires Node.js 18 or newer. The current static portfolio has no installation step; its Three.js modules are included locally.

```sh
npm run dev
```

Open http://localhost:4173/#desk.

## Build and deploy

```sh
npm run build
```

Deploy `dist/` to any static host. The Vercel configuration uses this build command and output directory.

## Edit

- `site/index.html`: portfolio content
- `site/style.css`: visual design
- `site/app.js`: page interactions
- `site/desk.js`: 3D models and object interactions
- `site/vendor/`: pinned Three.js modules and license

The previous React source remains in `src/` for reference and is not part of the active build. Earlier portfolio versions also remain in Git history.
