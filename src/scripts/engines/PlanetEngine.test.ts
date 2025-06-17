// src/scripts/engines/PlanetEngine.test.ts
import { PlanetEngine, BiomeType } from './PlanetEngine';

describe('PlanetEngine.classifyBiome', () => {
  it('should classify deep water correctly', () => {
    expect(PlanetEngine.classifyBiome(0.1, 0.5)).toBe<BiomeType>('WATER_DEEP');
  });

  it('should classify shallow water correctly', () => {
    expect(PlanetEngine.classifyBiome(0.25, 0.5)).toBe<BiomeType>('WATER_SHALLOW');
  });

  it('should classify beach correctly', () => {
    expect(PlanetEngine.classifyBiome(0.32, 0.5)).toBe<BiomeType>('BEACH');
  });

  it('should classify grassland correctly (low altitude, low humidity)', () => {
    expect(PlanetEngine.classifyBiome(0.4, 0.2)).toBe<BiomeType>('GRASSLAND');
  });

  it('should classify grassland correctly (low altitude, mid humidity)', () => {
    // Based on current logic: if (humidity < 0.7) return 'GRASSLAND';
    expect(PlanetEngine.classifyBiome(0.4, 0.6)).toBe<BiomeType>('GRASSLAND');
  });

  it('should classify forest correctly (low altitude, high humidity)', () => {
    expect(PlanetEngine.classifyBiome(0.4, 0.8)).toBe<BiomeType>('FOREST');
  });

  it('should classify low mountain correctly (mid altitude, low humidity)', () => {
    expect(PlanetEngine.classifyBiome(0.7, 0.4)).toBe<BiomeType>('MOUNTAIN_LOW');
  });

  it('should classify forest on lower mountains (mid altitude, high humidity)', () => {
    expect(PlanetEngine.classifyBiome(0.7, 0.6)).toBe<BiomeType>('FOREST');
  });

  it('should classify high mountain correctly', () => {
    expect(PlanetEngine.classifyBiome(0.85, 0.5)).toBe<BiomeType>('MOUNTAIN_HIGH');
  });

  it('should classify snow correctly', () => {
    expect(PlanetEngine.classifyBiome(0.95, 0.5)).toBe<BiomeType>('SNOW');
  });
});
