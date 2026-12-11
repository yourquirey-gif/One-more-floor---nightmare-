# ONE MORE FLOOR — NIGHTMARE

A browser-based 3D first-person horror survival prototype built with Three.js.

## Play locally
Open this project through a static web server (for example VS Code Live Server). The game loads Three.js from jsDelivr, so an internet connection is required.

## Controls
- **WASD** — move
- **Mouse** — look around
- **Shift** — sprint
- **Space** — jump
- **F** — flashlight
- **E** — enter the elevator when close
- **Mobile** — left joystick, drag to look, and on-screen action buttons

## Current prototype features
- 3D first-person hotel corridor
- Main menu / lobby with best-floor and wallet summary
- First-run interactive tutorial, with skip and replay
- Health, flashlight battery, stamina and shard pickups
- Three monster behaviour variants: Watcher, Runner and The Guest
- Random floor events: Blackout, Blood Moon, Echo Hall and Greedy Floor
- Elevator progression and temporary shard upgrades
- Persistent local coin wallet and Night Shop
- Daily challenge and best-floor record
- Mobile touch controls

## Night Shop prices
| Item | Price | Effect |
|---|---:|---|
| Medkit | 80 coins | Restore 35 health |
| Battery Cell | 60 coins | Restore 45 flashlight battery |
| Reinforced Suit | 250 coins | +20 maximum health |
| Long-Life Battery | 200 coins | 25% slower flashlight drain |
| Sprint Training | 180 coins | 15% faster sprint |
| Shard Magnet | 300 coins | Collect shards from farther away |
| Lucky Charm | 400 coins | One extra shard per floor |
| Tactical Flashlight | 350 coins | Stronger flashlight beam |

Coins and owned perks are stored in this browser's localStorage. This is not an online account wallet and does not sync between devices. Clearing browser data may reset local progress.

## GitHub Pages deployment
A GitHub Actions workflow is included at `.github/workflows/deploy.yml`.
1. Open the repository's **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. Open **Actions**, select **Deploy game to GitHub Pages**, and run it if the automatic push workflow has not already started.
4. When the workflow succeeds, the game will be available at:
   `https://yourquirey-gif.github.io/One-more-floor---nightmare-/`

## Known limitations
This remains a prototype and has not yet completed full browser/device QA. It does not currently include real online multiplayer, cloud accounts, anti-cheat, CrazyGames/Poki SDK integration, full room procedural generation, or a finished collision/stealth system.


Startup recovery: the game now tries three independent Three.js CDNs and uses a low-power WebGL renderer configuration for wider browser compatibility. If graphics initialization is unavailable, the error panel explains the browser-side requirement.
