# Avadhoot Savle — Beyond the Interface

The current portfolio lives in `site/`. A cinematic space observatory combines a procedural black-hole opening scene, a real Three.js workstation, data-driven trophies, a computer terminal, and interactive desk objects. A five-chapter scroll-driven story moves the camera from coding curiosity through full-stack development, hackathon wins, cybersecurity, and the next chapter. Native scrolling controls the camera in both directions. A free-exploration toggle restores orbit controls, camera presets, lighting, and expanded viewing. Optional audio is opt-in.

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
- `site/desk.js`: 3D models, camera tours, and object interactions
- `site/space-effects.js`: observatory stars, black hole, and warp effect
- `site/story.js`: pinned chapter timeline, native-scroll progress, and story/exploration mode
- `site/hero.js`: interactive opening scene, lensing control, and opt-in audio
- `site/wins.js`: hackathon records (confirmed finishes: 1st, 1st, 2nd, 2nd)
- `site/vendor/`: pinned Three.js modules and license

The previous React source remains in `src/` for reference and is not part of the active build. Earlier portfolio versions also remain in Git history.

## Add a hackathon win

Edit `site/wins.js` and append a record with a unique `id`, a `title`, numeric `place`, and optional `college` and `date`. The desk creates a matching trophy, arranges additional display rows, and updates the win count, selection buttons, terminal response, and detail panels. No 3D model edits are needed. Leave unknown college names and dates empty rather than inventing them.

## Edit the scroll story

Chapter text lives in `site/index.html` (`.story-chapter`). Camera poses and chapter-specific computer screens live in `site/desk.js` (`storyPoses`, `storyScreens`). The timeline in `site/story.js` uses five chapters; its camera transitions are scroll-driven, reversible, and eased. Reduced-motion preferences remove interpolated travel.
