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
\n## Coin economy and Night Shop\nCoins are saved locally in the browser. Reaching the elevator banks the current floor reward: **15 coins per floor + 10 coins per carried shard**. Dying banks half of the unbanked run reward.\n\n| Shop item | Price | Effect |\n|---|---:|---|\n| Medkit | 80 coins | Instantly restore 35 health |\n| Battery Cell | 60 coins | Restore 45 flashlight battery |\n| Reinforced Suit | 250 coins | +20 maximum health each run |\n| Long-Life Battery | 200 coins | 25% slower flashlight drain |\n| Sprint Training | 180 coins | 15% faster sprint |\n| Shard Magnet | 300 coins | Collect shards from twice the distance |\n| Lucky Charm | 400 coins | One extra shard per floor |\n| Tactical Flashlight | 350 coins | Reserved upgrade slot in this prototype; stronger beam planned |\n\nDaily challenge: reach floor 5 and bank the reward to earn **120 bonus coins** once per calendar day. The current prototype saves wallet, owned perks, daily completion and best floor in local browser storage; this is not yet a server-backed account wallet and can differ across devices/browsers.\n\n## Random encounters\nFloors can roll Blackout, Blood Moon, Echo Hall or Greedy Floor events. The Watcher freezes when directly watched, the Runner pursues more aggressively, and The Guest hesitates unpredictably.\n