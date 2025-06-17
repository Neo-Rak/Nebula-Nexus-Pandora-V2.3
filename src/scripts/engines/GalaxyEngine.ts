import Phaser from 'phaser';

export interface GalaxyData {
  x: number;
  y: number;
  radius: number;
  color: number;
  // particleType?: string; // For later use with particle emitters
}

export class GalaxyEngine {
  /**
   * Generates a specified number of galaxies within given dimensions.
   * Each galaxy has a random position, radius, and color.
   * The seed parameter is for future use with more complex generation algorithms.
   * @param seed - A seed string for procedural generation (currently not used).
   * @param count - The number of galaxies to generate.
   * @param width - The maximum x-coordinate for galaxy positions.
   * @param height - The maximum y-coordinate for galaxy positions.
   * @returns An array of GalaxyData objects.
   */
  public static generate(seed: string, count: number, width: number, height: number): GalaxyData[] {
    const galaxies: GalaxyData[] = [];
    // Seed isn't used yet for this placeholder version, but good to have in signature
    console.log(`GalaxyEngine: Generating ${count} galaxies with seed: ${seed}`);
    for (let i = 0; i < count; i++) {
      galaxies.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: 10 + Math.random() * 20, // Random radius between 10 and 30
        color: Math.random() * 0xffffff // Random color
      });
    }
    return galaxies;
  }

  /**
   * Renders the provided galaxies onto the given Phaser scene.
   * Each galaxy is drawn as a simple colored circle using a single Graphics object.
   * @param scene - The Phaser.Scene to render the galaxies on.
   * @param galaxies - An array of GalaxyData objects to render.
   */
  public static render(scene: Phaser.Scene, galaxies: GalaxyData[]): void {
    const graphics = scene.add.graphics();
    galaxies.forEach(galaxy => {
      graphics.fillStyle(galaxy.color, 1);
      graphics.fillCircle(galaxy.x, galaxy.y, galaxy.radius);
      // Later, we can add more complex rendering, e.g., particle emitters
      // if (galaxy.particleType) {
      //   const emitter = scene.add.particles(galaxy.x, galaxy.y, galaxy.particleType, {
      //     speed: 20,
      //     scale: { start: 0.05, end: 0 },
      //     blendMode: 'ADD'
      //   });
      //   emitter.explode(50);
      // }
    });
    console.log(`GalaxyEngine: Rendered ${galaxies.length} galaxies.`);
  }
}
