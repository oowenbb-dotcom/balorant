# Balorant — Breach Protocol

An original browser-based 3D tactical arena. This project is independent and is not affiliated with or endorsed by Riot Games. Characters, abilities, weapons, map geometry, interface, and visual design are original.

## Run

Serve `index.html` from a local HTTP server in a modern WebGL browser. Three.js, PeerJS, and fonts load from CDNs, so internet access is required. No build step is needed.

## Match flow and agents

Start the 5v5 queue or host a friend room. The lobby waits up to 30 seconds for humans, then fills open team slots with AI bots. Before each round, the agent select screen lets you choose and lock one of four original agents:

- **Vex — Duelist:** Q Blink (short reposition), E Arc Bolt (nearby burst).
- **Luma — Sentinel:** Q Field Mend (restore health), E team-anchor burst.
- **Rift — Controller:** Q Phase Dash, E wider gravity/slow burst.
- **Sol — Initiator:** Q Flare, E Recon Pulse.

Q (or Shift) and E activate the selected kit. Agent selection reappears before every round.

## Controls

- **WASD** move, **mouse** aim, **left click** fire
- **Q / Shift** agent Q ability; **E** agent E ability
- **R** reload; **F** hold to plant the pulse core at the marked site
- **Esc** pause and release the pointer

The rifle and agents are procedural 3D models. Reload animates the magazine, weapon tilt, slide, and chambering; movement uses camera bob and character limb animation. Effects, lighting, and ragdoll-like debris are generated in-browser. Multiplayer rooms use peer-to-peer WebRTC through PeerJS and are a prototype, not a dedicated matchmaking or authoritative production service.
