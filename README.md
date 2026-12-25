# Starfall Archipelago — Keeper of Nine Beacons

[![make.fun](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/xfeihaiwux/starfall-openworld/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/xfeihaiwux/starfall-openworld/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)


A complete open-world browser game in one static file. No build, no dependencies, no external requests.

## Play
Open `game/index.html` in any modern browser (desktop or mobile).

- **Move:** WASD / arrows / on-screen joystick · **Run:** Shift
- **Attack:** Space / ATK · **Interact:** E / USE · **Map:** M
- Explore a 3600×2600 world across 5 biomes (Ember Coast, Verdant Vale, Mistwood, Frostmere, Sunspire Desert), 6 named places, a river, roads, 650 trees, NPC dialogue, and a day/night cycle with stars.
- **Quest:** collect star shards (60 scattered + slime drops), defeat 42 slimes, level up, and relight all **9 beacons** (2 shards each) to save the archipelago.
- HUD with health, level, shards, biome name, quest tracker and live minimap (★ = beacon). Progress auto-saves to localStorage.

## Check
`node main.ts` runs the deterministic world model self-check (seeded generation, bounds, 6 places / 9 beacons / 5 biomes, shard economy). `window.__starfall` exposes world state in the browser for inspection.

Built for make.fun "Make the best open world game" ($175, closes 2026-12-27 08:00 CST per bounty listing checked 2026-12-25). Free entry; not submitted by agent — submission awaits user confirmation + wallet signature.
