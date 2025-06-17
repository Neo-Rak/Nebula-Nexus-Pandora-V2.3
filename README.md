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

## Progressive Web App (PWA)

This project is configured as a Progressive Web App.
*   The ServiceWorker is enabled and configured for production builds to allow offline play.
*   The `manifest.json` in `/pwa/` is configured for "Nebula Nexus Pandora", including icons, theme colors, and display settings for "Add to Home screen" functionality.

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
The underlying template was based on [Phaser 3 TypeScript Starter Template](https://github.com/yandeu/phaser-project-template) by Yannick Deubel, also under MIT License.
Kenney assets used are typically under CC0 or similar permissive licenses. Please verify specific asset licenses if redistributing.
```
