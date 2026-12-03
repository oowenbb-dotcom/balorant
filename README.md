# Balorant — Breach Protocol

Balorant is an original browser-based tactical game prototype, independent of and not affiliated with Riot Games. Its characters, weapons, maps, meshes, visual design, and sound effects are original. The art aims for a polished, stylized tactical-shooter feel without copying proprietary game assets.

## GitHub Pages

The static site is split into `index.html`, `styles.css`, `src/game.js`, and `src/models.js`. Publish from the `main` branch root in GitHub Pages. No build step is required. Three.js and fonts are loaded from CDNs; a modern browser with WebGL and internet access is required.

## Visuals

- Original, procedural agent meshes with armor, visor, backpack, weapon, health indicator, and animated limbs.
- A detailed first-person rifle mesh with receiver, handguard, barrel, sight, magazine, slide, muzzle flash, firing recoil, and a timed reload animation.
- A custom tactical arena with two sites, cover lanes, concrete walls, glass panels, trim, site markers, lighting, fog, shadows, and a minimap.
- Local sound synthesis and simple physics-driven elimination debris.

These are runtime-created 3D models rather than downloaded proprietary assets. To use higher-detail artist-made meshes later, replace the procedural builders in `src/models.js` with properly licensed GLB/GLTF assets.

## Match loop

Choose an original agent before each round, buy equipment during preparation, then play attacker versus defender rounds. Attackers plant the pulse core at either marked site. Defenders can stop the plant, eliminate attackers before the plant, defuse the planted core, or win when the round timer expires. Teams switch sides after round 12. First to 13 wins; Unrated draws at 12–12 and Competitive uses a two-round overtime lead.

## Controls

- **WASD** move, **mouse** aim, **left click** fire
- **Q / E** use agent abilities, **R** reload
- **F** hold at a site to plant or defuse, **Shift** walk
- **1–4** quick-buy the first four items

The current match uses local AI teammates and opponents. It is a visual/gameplay prototype, not a production online service.
