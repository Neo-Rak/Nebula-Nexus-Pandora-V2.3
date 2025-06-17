import 'phaser'
import UniverseScene from './scenes/UniverseScene';
import PreloadScene from './scenes/preloadScene';
import PlanetScene from './scenes/PlanetScene';
import CodexScene from './scenes/CodexScene';
import TechTreeScene from './scenes/TechTreeScene';

const DEFAULT_WIDTH = 1280
const DEFAULT_HEIGHT = 720

const config = {
  type: Phaser.AUTO,
  backgroundColor: '#ffffff',
  scale: {
    parent: 'phaser-game',
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
    width: DEFAULT_WIDTH,
    height: DEFAULT_HEIGHT
  },
  scene: [PreloadScene, UniverseScene, PlanetScene, CodexScene, TechTreeScene],
  physics: {
    default: 'matter',
    matter: {
      debug: true, // Enable debug for Matter.js
      gravity: { y: 0.5 }, // Adjust gravity for Matter.js
      enableSleep: true // Optional: performance optimization
    }
  }
}

window.addEventListener('load', () => {
  const game = new Phaser.Game(config)
})
