# Balorant — Breach Protocol

Balorant is an original browser-based tactical round-game prototype. It is an independent project and is not affiliated with or endorsed by Riot Games. Its characters, weapons, maps, art direction, and game content are original.

## GitHub Pages

This is a static site split into maintainable files: `index.html`, `styles.css`, and `src/game.js`. Enable GitHub Pages for the repository's `main` branch (root), then open the published site. No build step is required. The browser loads Three.js and fonts from CDNs, so internet access and WebGL support are required.

## Round flow

1. Pick one of four original agents before each round: Vex, Luma, Rift, or Sol.
2. Buy during the preparation phase: rifle, burst carbine, armor, ammunition, and ability charges. Spend credits earned from round outcomes and eliminations.
3. Attackers breach one of two sites and hold **F** to plant. Defenders stop the plant, eliminate the attacking squad, or hold **F** near the planted core to disarm it.
4. Attackers win by eliminating defenders, or by planting and surviving until detonation. Defenders win by eliminating attackers before the plant, defusing, or surviving the round timer.
5. Teams swap sides after round 12. First to 13 wins. Unrated draws at 12–12; Competitive uses overtime with a two-round lead.

## Controls

- **WASD** move, **mouse** aim, **left click** fire
- **Q / E** use your selected agent kit, **R** reload
- **F** hold at a site to plant/defuse, **Shift** walk
- **1–4** quick-buy first four shop items; **Esc** release pointer lock

Matches currently fill both 5-player teams with local AI opponents/teammates. Online multiplayer room synchronization is not implemented in this round-flow refactor; the prototype runs locally in the browser.
