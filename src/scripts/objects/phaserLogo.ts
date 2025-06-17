export default class PhaserLogo extends Phaser.Physics.Matter.Sprite {
  constructor(scene, x, y) {
    super(scene.matter.world, x, y, 'phaser-logo')
    scene.add.existing(this)

    // Matter.js specific properties
    this.setBounce(0.6)
    // setFixedRotation() // Prevents sprite from rotating due to collisions
    // setFriction(0.1) // Example: set friction

    // Interaction
    this.setInteractive()
      .on('pointerdown', () => {
        this.setVelocityY(-10) // Adjusted velocity for Matter.js
      })

    // World bounds collision is handled by the scene in Matter.js
    // scene.matter.world.setBounds(0, 0, scene.cameras.main.width, scene.cameras.main.height, 32, true, true, false, true);
    // This line should be in the scene's create method, not here.
    // We'll need to ensure the scene configures world bounds.
  }
}
