// src/scripts/engines/PlanetEngine.ts
import Phaser from 'phaser'; // Added for Phaser.Scene and RenderTexture
import { KenneyIsoTiles } from '../kenneyAssets'; // Import asset keys
// BiomeType, PlanetMap, TileData are already in this file

export type BiomeType = 'WATER_DEEP' | 'WATER_SHALLOW' | 'BEACH' | 'GRASSLAND' | 'FOREST' | 'MOUNTAIN_LOW' | 'MOUNTAIN_HIGH' | 'SNOW';

export interface TileData {
  altitude: number;
  humidity: number;
  biome: BiomeType;
  // Add more properties later, e.g., resource, structure, variant
}

// Using a 2D array of TileData for the map
export type PlanetMap = TileData[][];

export class PlanetEngine {
  /**
   * Creates 2D arrays for altitude and humidity using simple random values.
   * Perlin noise will be a future enhancement.
   * @param seed - Seed for procedural generation (currently not used by random generation).
   * @param width - The width of the noise maps to generate.
   * @param height - The height of the noise maps to generate.
   * @param scale - Scale factor for noise (currently not used by random generation).
   * @returns An object containing two 2D number arrays: `altMap` (altitude) and `humMap` (humidity).
   */
  public static createNoiseMaps(
    seed: string, // Not used yet, for future Perlin noise
    width: number,
    height: number,
    scale: number // Not used yet, for future Perlin noise
  ): { altMap: number[][]; humMap: number[][] } {
    console.log(`PlanetEngine: Creating noise maps for ${width}x${height} planet. Seed: ${seed}, Scale: ${scale}`);
    const altMap: number[][] = [];
    const humMap: number[][] = [];

    for (let y = 0; y < height; y++) {
      altMap[y] = [];
      humMap[y] = [];
      for (let x = 0; x < width; x++) {
        altMap[y][x] = Math.random(); // Simple random value between 0 and 1
        humMap[y][x] = Math.random(); // Simple random value between 0 and 1
      }
    }
    return { altMap, humMap };
  }

  /**
   * Classifies a biome type based on given altitude and humidity values.
   * This method uses a simplified set of rules to determine the biome.
   * @param altitude - The altitude value (typically between 0 and 1).
   * @param humidity - The humidity value (typically between 0 and 1).
   * @returns The determined BiomeType string.
   */
  public static classifyBiome(altitude: number, humidity: number): BiomeType {
    if (altitude < 0.2) return 'WATER_DEEP';
    if (altitude < 0.3) return 'WATER_SHALLOW';
    if (altitude < 0.35) return 'BEACH';

    if (altitude < 0.6) {
      if (humidity < 0.3) return 'GRASSLAND'; // Drier lowlands
      if (humidity < 0.7) return 'GRASSLAND'; // Changed from FOREST for more grassland
      return 'FOREST';       // Wetter lowlands
    }
    if (altitude < 0.8) {
      if (humidity < 0.5) return 'MOUNTAIN_LOW';
      return 'FOREST'; // Forests on lower mountains if humid
    }
    if (altitude < 0.9) return 'MOUNTAIN_HIGH';
    return 'SNOW';
  }

  /**
   * Generates the planet's tile map data.
   * It first creates noise maps for altitude and humidity, then classifies
   * each tile into a biome based on these values.
   * @param seed - The seed for procedural generation.
   * @param width - The width of the planet map in tiles.
   * @param height - The height of the planet map in tiles.
   * @param scale - Optional scale factor for noise generation (default is 1).
   * @returns A 2D array (PlanetMap) representing the planet's tile data.
   */
  public static generate(
    seed: string,
    width: number,
    height: number,
    scale: number = 1 // Default scale if not provided
  ): PlanetMap {
    const { altMap, humMap } = this.createNoiseMaps(seed, width, height, scale);
    const tileMap: PlanetMap = [];

    for (let y = 0; y < height; y++) {
      tileMap[y] = [];
      for (let x = 0; x < width; x++) {
        const altitude = altMap[y][x];
        const humidity = humMap[y][x];
        const biome = this.classifyBiome(altitude, humidity);
        tileMap[y][x] = {
          altitude,
          humidity,
          biome
        };
      }
    }
    console.log(`PlanetEngine: Generated ${width}x${height} planet map data.`);
    return tileMap;
  }

  /**
   * Renders the planet map isometrically onto a Phaser RenderTexture.
   * Uses preloaded isometric tile assets defined in `KenneyIsoTiles`.
   * The rendering calculates isometric positions for each tile and draws the appropriate
   * tile image based on its biome type.
   * @param scene - The Phaser.Scene context to create the RenderTexture and draw on.
   * @param tileMap - The PlanetMap data (2D array of TileData) to render.
   * @param tileWidth - The width of a single isometric tile's base diamond (default 64).
   * @param tileHeight - The height of a single isometric tile's base diamond (default 32).
   * @returns A Phaser.GameObjects.RenderTexture containing the rendered isometric map.
   */
  public static renderIso(
    scene: Phaser.Scene,
    tileMap: PlanetMap,
    // Define tile dimensions - these depend on the assets used
    tileWidth: number = 64, // Width of the base diamond of the tile
    tileHeight: number = 32 // Height of the base diamond of the tile
  ): Phaser.GameObjects.RenderTexture {
    const mapHeight = tileMap.length; // mapHeight is number of rows (y-dimension)
    const mapWidth = mapHeight > 0 ? tileMap[0].length : 0; // mapWidth is number of columns (x-dimension)


    if (mapWidth === 0 || mapHeight === 0) {
      console.warn('PlanetEngine: Tilemap is empty, creating 1x1 RenderTexture.');
      // Create an empty render texture if map is empty
      return scene.add.renderTexture(0, 0, 1, 1);
    }

    // Calculate the full render texture size
    // Total width: (mapWidth + mapHeight) * tileWidth / 2
    // Total height: (mapWidth + mapHeight) * tileHeight / 2
    // Add some padding or offset for origin
    const rtWidth = (mapWidth + mapHeight) * tileWidth / 2;
    // Add extra height for tiles that stick up visually (e.g. blocks vs flat tiles)
    // and for the second part of the last row of tiles.
    const rtHeight = (mapWidth + mapHeight) * tileHeight / 2 + tileHeight; // Adjusted for potentially taller assets

    // Create a RenderTexture. Position it at 0,0 for now; it can be moved later.
    const rt = scene.add.renderTexture(0, 0, Math.max(1,rtWidth), Math.max(1,rtHeight));

    const tileWidthHalf = tileWidth / 2;
    const tileHeightHalf = tileHeight / 2;

    // Offset to ensure all tiles are drawn within the RenderTexture positive coordinates
    // The cartesian (0,0) tile's iso top point will be at (originX, originY)
    const originX = (mapHeight -1) * tileWidthHalf;
    const originY = tileHeight; // Initial vertical offset for the first tile's top point.

    console.log(`PlanetEngine: Rendering ${mapWidth}x${mapHeight} isometric map. RT size: ${rtWidth}x${rtHeight}. Origin: ${originX},${originY}`);

    for (let y = 0; y < mapHeight; y++) {
      for (let x = 0; x < mapWidth; x++) {
        const tile: TileData = tileMap[y][x];

        // Calculate isometric position
        const isoX = originX + (x - y) * tileWidthHalf;
        const isoY = originY + (x + y) * tileHeightHalf;

        let tileKey: string;
        switch (tile.biome) {
          case 'WATER_DEEP':
          case 'WATER_SHALLOW':
            tileKey = KenneyIsoTiles.WATER_BLOCK.key;
            break;
          case 'GRASSLAND':
          case 'BEACH': // Could use a sand tile later
          case 'FOREST': // Using grass for forest for now
          case 'MOUNTAIN_LOW': // Using grass for low mountains for now
          case 'MOUNTAIN_HIGH': // Using grass for high mountains for now
          case 'SNOW': // Using grass for snow for now
          default:
            tileKey = KenneyIsoTiles.GRASS_BLOCK.key;
            break;
        }

        const texture = scene.textures.get(tileKey);
        if (!texture || texture.key === '__MISSING') {
          console.warn(`Texture not found for key: ${tileKey}`);
          continue;
        }
        const imageWidth = texture.getSourceImage().width;
        const imageHeight = texture.getSourceImage().height;

        // Draw the tile. The (isoX, isoY) is the top point of the diamond.
        // We draw the image such that its visual base aligns with this logical grid point.
        // For many Kenney isometric assets, the image is taller than the logical diamond height.
        // The registration point is often bottom-center of the visual block.
        // To draw at isoX, isoY (top of diamond):
        // Draw X: isoX - (imageWidth / 2)
        // Draw Y: isoY - (imageHeight - tileHeight) <- if tileHeight is the logical diamond height
        // The prompt used isoY, which would place the image's top-left at (isoX - imageWidth / 2, isoY).
        // This means isoY is the top of the image, not the top of the diamond.
        // Let's stick to the prompt's original calculation for drawing point for now:
        rt.draw(tileKey, isoX - imageWidth / 2, isoY);
      }
    }
    console.log('PlanetEngine: Isometric map rendering complete.');
    return rt;
  }
}
