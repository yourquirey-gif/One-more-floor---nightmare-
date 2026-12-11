# ONE MORE FLOOR — NIGHTMARE

A browser-based 3D first-person horror survival prototype built with Three.js.

## Play
Open `index.html` in a modern browser with an internet connection (Three.js is loaded from jsDelivr). For local development, use a static server such as VS Code Live Server or `npx serve .`.

## Controls
- **WASD** — move
- **Mouse** — look around (click the game to capture the mouse)
- **Shift** — sprint (uses stamina)
- **F** — flashlight on/off
- **E** — enter the elevator when close
- **Space** — jump
- **Mobile** — left joystick to move, drag the game view to look, buttons for run/flashlight/use

## Core loop
Explore a dark hotel corridor, collect glowing shards, avoid the creature, reach the elevator, buy one-time upgrades, and descend. Each floor increases the creature's speed and environmental pressure. Your best floor is tracked during the run.

## Current build
This is the first playable prototype: procedural corridor dressing, first-person controls, mobile touch controls, flashlight battery, sprint stamina, health, shard pickups, pursuing monster, elevator progression, upgrade choices, and restart flow.

## Roadmap
1. Improve collision and add room-by-room floor layouts.
2. Add distinct monster behaviours, hiding spots, audio cues and randomized events.
3. Add persistent best-run/upgrade saves and daily challenges.
4. Add accessibility, graphics settings, performance presets and platform SDK adapters.
5. Add real online co-op only after the single-player loop is stable.

No multiplayer, platform SDK, or cloud save is claimed in this prototype yet.
