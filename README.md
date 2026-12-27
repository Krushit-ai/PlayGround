# Spider-Man: Web of the Symbiote

A complete, playable 3D web-swinging action game built with **Three.js** and **Vite**. Everything — the city, hero, enemies, textures, effects and audio — is generated procedurally at runtime, so there are no external game assets to download.

Five symbiote hives are corrupting a neon-soaked Manhattan at dusk. Swing across the skyline, destroy the drones guarding each hive, purge all five hives and bring down the **Carnage Titan** in Central Park.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production bundle in dist/
npm run preview    # serve the production build
```

## Controls

| Action | Desktop | Touch |
| --- | --- | --- |
| Move / steer | `W` `A` `S` `D` / arrow keys | Left joystick |
| Web-swing | Hold **LMB** or **Space**, release to launch | Hold **SWING** |
| Web-strike | **F** / **J** / **RMB** (auto-targets in range) | **STRIKE** |
| Jump / wall leap | **Space** | **JUMP** |
| Dash | **Shift** | **DASH** |
| Climb | Walk into a wall, `W` / `S` | Push stick up / down while clinging |
| Camera | Mouse (pointer lock) | Drag the view |
| Pause / Mute | `P` / `Esc` · `M` | HUD buttons |

## How to play

- **Hives (5):** each hive is protected by three drones and a shield. Web-strike the drones (they orbit the hive and shoot back), then hit the exposed core twice to purge the hive (+25 HP, score, and a new respawn point).
- **Carnage Titan:** appears in Central Park after the last hive falls. Stay mobile — it closes distance for a claw swipe, fans out projectile volleys, and enrages at half health with faster attacks and more projectiles. Land 12 web-strikes to finish the fight.
- **Scoring:** chaining takedowns builds a combo multiplier (up to ×3.25). The mission ends with a time bonus and an S/A/B/C rank based on clear time and times taken down.
- **Traversal tips:** hold swing to pendulum across the canyons, release at the top of the arc to launch, dash in mid-air once per jump, and run/leap straight up building walls.

## Highlights

- Procedural Manhattan: six avenues, merged facade batches, instanced rooftop props, traffic, shop signs, Central Park and a distant skyline.
- Procedurally animated Spider-Man hero, symbiote hives, drones, projectiles and the two-phase Carnage Titan.
- Web-line rope physics with anchoring, reeling and launch boosts, plus wall-crawling and wall-jumps.
- Web-strike targeting with a cinematic tween, hit-stop camera kicks, particles and a combo HUD.
- Fully synthesized WebAudio soundtrack/effects (no audio files).
- Adaptive render quality: resolution and shadows step down automatically on slow GPUs / software renderers.
- Responsive desktop and touch UI with safe-area-aware mobile controls.

## Screenshots

Verified in headless Chromium (SwiftShader software rendering, so frame rate is not representative of real GPUs):

| File | Scene |
| --- | --- |
| `screenshots/01-menu.png` | Title screen |
| `screenshots/02-gameplay-start.png` | Spawn rooftop at mission start |
| `screenshots/03-swing.png` | Web-swinging across the skyline |
| `screenshots/04-hive-approach.png` | Approaching a shielded hive |
| `screenshots/05-hive-strike.png` | Mid web-strike on a drone |
| `screenshots/06-hive-destroyed.png` | Hive purged |
| `screenshots/07-boss-emerges.png` | Carnage Titan rises in Central Park |
| `screenshots/08-boss-fight.png` | Boss fight with boss health bar |
| `screenshots/09-boss-phase2.png` | Enraged phase two projectile volley |
| `screenshots/10-boss-explosion.png` | Final blow |
| `screenshots/11-victory.png` | Victory screen and rank |
| `screenshots/12-pause.png` | Pause overlay |
| `screenshots/13-mobile-menu.png` … `16-mobile-pause.png` | 390×844 touch layout and controls |
| `screenshots/auto/city-street.png`, `city-skyline.png`, `city-park.png` | Automated smoke-test city captures (street canyon, skyline, Central Park) |

---

<!-- omgithub:readme:start -->
## 🚀 Build, play, and remix with OMGithub

**Created using [OMGithub.com](https://go.ondev.store/).**

[![OMGithub](https://img.shields.io/badge/OMGithub-Open%20project-orange?style=for-the-badge)](https://go.ondev.store/Krushit-ai/PlayGround)
[![GitHub](https://img.shields.io/badge/GitHub-Source-181717?logo=github&style=for-the-badge)](https://github.com/Krushit-ai/PlayGround)

- 🎮 [Open the project](https://go.ondev.store/Krushit-ai/PlayGround).
- ✨ [Remix this project](https://go.ondev.store/Krushit-ai/PlayGround?remix=1).
- 💻 [Explore the source](https://github.com/Krushit-ai/PlayGround).
- 🛠️ [Check build runs](https://github.com/Krushit-ai/PlayGround/actions).
- 🐛 [Report an issue](https://github.com/Krushit-ai/PlayGround/issues).
- 👤 [Explore the creator's projects](https://go.ondev.store/Krushit-ai).
- 🌍 [Create with OMGithub](https://go.ondev.store/).
<!-- omgithub:readme:end -->
