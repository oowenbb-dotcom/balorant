# Balorant — Breach Protocol

An original browser-based 3D tactical arena prototype. Balorant is an independent project and is not affiliated with or endorsed by Riot Games. Its characters, weapons, map, interface, and visual design are original and do not use Valorant's proprietary assets or branding.

## Run locally

Serve `index.html` from a local HTTP server and open it in a modern browser with WebGL enabled. The page loads Three.js, PeerJS, and fonts from CDNs, so internet access is required. No build step is required.

## 5v5 lobby

- **Start 5v5 Queue** starts a local match lobby. After 30 seconds, AI bots fill every remaining slot to make two five-player teams.
- **Host Friend Lobby** creates a PeerJS room. Share the displayed room code; friends can enter it in the join field. The host stays authoritative and needs to remain connected.
- Players are assigned to the smaller team when they join. Lobby rosters show human and bot slots. Ten human players start the match early.
- PeerJS/WebRTC is peer-to-peer networking, not dedicated matchmaking. Publicly accessible PeerJS signaling and networks that allow WebRTC are required. This prototype is not a production anti-cheat or ranked game service.

## Controls

- **WASD** move, **mouse** aim, **left click** fire
- **Shift / Q** dash, **E** pulse, **R** reload
- **Esc** toggles pause / pointer-lock release

Character movement, weapon recoil, muzzle flash, footsteps/bob, procedural arena lighting, hit effects, and simple physics debris are implemented in-browser. All names, models, sounds, and arena geometry are original.
