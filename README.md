# Balorant — Breach Protocol

An original, browser-based 3D tactical arena prototype. Balorant is an independent project and is not affiliated with or endorsed by Riot Games or any other game publisher. Its characters, weapon names, map layout, interface, and visual design are original; it does not use another game's proprietary characters, maps, art, or branding.

## Run

Open `index.html` in a modern browser with WebGL enabled. The app is a static page and has no build step. It loads Three.js, PeerJS, and display fonts from public CDNs, so an internet connection is needed for those assets and online play. For local testing, serve the repository with any static HTTP server rather than opening the file directly.

## Controls

- **WASD** — move
- **Mouse** — look and aim
- **Left click** — fire
- **Shift / Q** — dash
- **E** — repulsor pulse
- **Hold F** — plant the pulse core at the marked site
- **R** — reload
- **Esc** — pause

## Multiplayer

Select **Host Co-op**, then share the displayed room code. A friend enters that code under **Join a Friend's Room**. The prototype uses peer-to-peer WebRTC through PeerJS; it does not include dedicated matchmaking or authoritative game servers, and the host needs to stay connected. Players may need a network that permits WebRTC connections.

Graphics use custom procedural geometry, real-time lighting and shadows, original arena geometry, first-person weapon modeling, and animated characters. Sound effects are synthesized in-browser; no downloaded game audio is used. Hit reactions use simple physics-driven debris rather than character-specific or proprietary ragdoll assets.
