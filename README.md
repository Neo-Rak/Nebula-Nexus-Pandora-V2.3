# Nebula Nexus Pandora

<h4 align="center">A PWA cosmic simulation game built with Phaser 3 and TypeScript. Explore galaxies, discover procedurally generated narratives, and manage the fate of your universe.</h4>

<p align="center">
  <a href="https://opensource.org/licenses/MIT" title="License: MIT" >
    <img src="https://img.shields.io/badge/License-MIT-greenbright.svg?style=flat-square">
  </a>
  <!-- Add other relevant badges if desired -->
</p>

<p align="center">
  <a href="#gameplay-overview">Gameplay Overview</a> •
  <a href="#key-features">Key Features</a> •
  <a href="#how-to-use">How To Use</a> •
  <a href="#progressive-web-app-pwa">PWA</a> •
  <a href="#license">License</a>
</p>

---

## Gameplay Overview

**Nebula Nexus Pandora** is a procedurally generated cosmic simulation game where the player takes on the role of a **Gardien** (Guardian). As an observer and influencer of a simulated universe, the player can:

*   **Explore** vast galaxies and land on individual planets, viewed isometrically.
*   **Discover** unique civilizations, generated myths, legends, and bestiary entries through an AI-driven narrative system.
*   **Manage** the flow of time, accelerating or decelerating cosmic events.
*   **Collect** stories, artefacts, and creature data in a universal Codex.
*   **Unlock** new abilities and tools through a technology tree.
*   **Experience** both sandbox exploration and guided objectives/challenges.

The game alternates between sandbox freedom and engaging ludic objectives, aiming to keep players invested in their unique cosmic journey from the birth to the collapse of their universe.

## Key Features

*   **Procedural Universe:** Galaxies, planets, and narratives generated for unique playthroughs.
*   **IA-Driven Storytelling:** An (emulated) AI generates lore, myths, and descriptions for discoveries.
*   **Dynamic Time Control:** Influence the speed of cosmic and planetary evolution.
*   **Codex System:** Collect and review all discovered narratives, artefacts, and bestiary entries.
*   **Technology Tree:** Unlock new abilities and tools to enhance exploration and interaction.
*   **Multiple Game Scenes:** Seamless transitions between universe view, planet view, codex, and tech tree.
*   **PWA Ready:** Installable with offline support for play-anywhere convenience.
*   Built with **Phaser 3**, **TypeScript**, and **Webpack**.
*   Utilizes **Kenney Assets** for a cohesive visual style.

### 🔢 État des composants essentiels (sur base README + contexte donné)

| Composant                        | Statut     | Commentaire                                                              |
| -------------------------------- | ---------- | ------------------------------------------------------------------------ |
| Phaser 3 + TS + Webpack          | ✅ En place | Starter fonctionnel et structure de projet claire.                       |
| Vue Univers (Galaxie)            | ✅ En place | `UniverseScene.ts` et `GalaxyEngine.ts` fonctionnels. Génération simple. |
| Vue Planète isométrique          | ✅ En place | `PlanetScene.ts` et `PlanetEngine.ts` avec rendu iso. Assets basiques.   |
| IA Narration (Gemini)            | 🟡 Partiel  | `IAStoryGenerator.ts` existe mais utilise du contenu codé en dur (pas de vraie IA). |
| Codex                            | ✅ En place | `CodexScene.ts` fonctionnel, affiche les histoires générées.             |
| Arbre Technologique              | ✅ En place | `TechTreeScene.ts` et `TechTree.ts` fonctionnels.                        |
| Génération Procédurale (planète) | ✅ En place | `PlanetEngine.ts` génère données (altitude, biome) avec `Math.random()`. |
| Génération Procédurale (galaxie) | ✅ En place | `GalaxyEngine.ts` génère données (position, couleur) avec `Math.random()`.|
| Intégration assets Kenney        | 🟡 Partiel  | `kenneyAssets.ts` définit les assets. Utilisation basique dans le rendu.  |
| PWA (manifest, SW)               | ✅ En place | Fichiers `manifest.json` et `sw.js` présents et configurés.              |

## Preview

[A screenshot of Nebula Nexus Pandora will be added here when available.]

## How To Use

To clone and run this project, you'll need [Git](https://git-scm.com) and [Node.js](https://nodejs.org/en/download/) (which comes with [npm](http://npmjs.com)) installed on your computer.

```bash
# Clone this repository (replace with actual repository URL)
$ git clone https://github.com/your-username/nebula-nexus-pandora-v2.git nebula-nexus-pandora

# Go into the repository
$ cd nebula-nexus-pandora

# Install dependencies
$ npm install

# Start the local development server (usually on port 8080)
$ npm run dev
# Or if 'start' is the dev script: $ npm start

# Build for production (outputs to /dist folder)
$ npm run build

# Serve the production build locally
$ npm run serve # If serve script is configured, e.g., using 'serve' package
```

### Directory Structure Highlights

*   **/src/scripts/**: Contains all TypeScript game logic.
    *   `game.ts`: Main Phaser game configuration.
    *   `scenes/`: Individual game states (UniverseScene, PlanetScene, CodexScene, TechTreeScene, PreloadScene).
    *   `engines/`: Core generation logic (GalaxyEngine, PlanetEngine).
    *   `generators/`: Narrative content generation (IAStoryGenerator).
    *   `systems/`: System-level logic (TechTree, Asset Management in `kenneyAssets.ts`).
    *   `objects/`: Reusable game objects (not extensively used yet beyond template defaults).
*   **/src/assets/**: Static game assets (images, audio, fonts), including many Kenney asset packs.
*   **/pwa/**: PWA specific files like `manifest.json` and `sw.js`.

### Arborescence du Projet (`src/`)

```
src/
├── assets/
│   ├── alien-ufo/             # Assets for alien UFOs (PNG, Spritesheets, Vector)
│   ├── backround-elements/    # Background elements (PNG, Spritesheets, Vector)
│   ├── fonts/                 # Font files (e.g., Kenney Blocks.ttf)
│   ├── img/                   # General images (e.g., phaser-logo.png)
│   ├── isometric-blocks/      # Isometric block assets (PNG, Spritesheets, Vector)
│   ├── on-screen-controls/    # On-screen control assets (Sprites, Spritesheets, Vector)
│   ├── pixel-ui/              # Pixel UI assets (9-Slice, Spritesheet)
│   ├── planets/               # Planet part assets (Parts, Planets)
│   ├── platformer-art-extended-enemies/ # Extended platformer enemies (Alien sprites, Enemy sprites, Spritesheets)
│   ├── platformer-bricks/     # Platformer brick assets (PNG, Tilesheet, Vector)
│   ├── platformer-characters/ # Platformer character assets (PNG, Vector)
│   ├── simple-space/          # Simple space assets (PNG, Spritesheet, Tilesheet, Vector)
│   ├── smoke-particles/       # Smoke particle assets (PNG)
│   ├── space-shooter-redux/   # Space shooter assets (Backgrounds, Bonus, PNG, Spritesheet, Vector)
│   └── tiny-town/             # Tiny town assets (Tilemap, Tiles)
├── favicon.ico
├── index.html                 # Main HTML entry point
├── scripts/
│   ├── engines/
│   │   ├── GalaxyEngine.ts
│   │   ├── PlanetEngine.test.ts
│   │   └── PlanetEngine.ts
│   ├── game.ts                # Main Phaser game configuration and startup
│   ├── generators/
│   │   ├── IAStoryGenerator.test.ts
│   │   └── IAStoryGenerator.ts
│   ├── kenneyAssets.ts        # Definitions and paths for Kenney assets
│   ├── objects/
│   │   ├── fpsText.ts
│   │   └── phaserLogo.ts
│   ├── scenes/
│   │   ├── CodexScene.ts
│   │   ├── PlanetScene.ts
│   │   ├── TechTreeScene.ts
│   │   ├── UniverseScene.ts
│   │   ├── mainScene.ts       # Main game scene (template default, might be extended)
│   │   └── preloadScene.ts    # Scene for preloading assets
│   └── systems/
│       ├── TechTree.test.ts
│       └── TechTree.ts
└── style.css                  # Main stylesheet
```

## Progressive Web App (PWA)

This project is configured as a Progressive Web App.
*   The ServiceWorker is enabled and configured for production builds to allow offline play.
*   The `manifest.json` in `/pwa/` is configured for "Nebula Nexus Pandora", including icons, theme colors, and display settings for "Add to Home screen" functionality.

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
The underlying template was based on [Phaser 3 TypeScript Starter Template](https://github.com/yandeu/phaser-project-template) by Yannick Deubel, also under MIT License.
Kenney assets used are typically under CC0 or similar permissive licenses. Please verify specific asset licenses if redistributing.
```
