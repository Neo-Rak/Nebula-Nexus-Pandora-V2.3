import 'phaser'
import MainScene from './scenes/mainScene'
import PreloadScene from './scenes/preloadScene'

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
  scene: [PreloadScene, MainScene],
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
