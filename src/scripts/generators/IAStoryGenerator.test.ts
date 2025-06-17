// src/scripts/generators/IAStoryGenerator.test.ts
import { IAStoryGenerator, PlanetState, StoryData } from './IAStoryGenerator';

describe('IAStoryGenerator', () => {
  beforeEach(() => {
    IAStoryGenerator.clearStories(); // Clear stories before each test
  });

  describe('buildPrompt', () => {
    it('should build a prompt string correctly', () => {
      const planetState: PlanetState = { id: 'TestPlanet', dominantBiome: 'Forest' };
      const context = 'exploration';
      const phase = 'Golden Age';
      const prompt = IAStoryGenerator.buildPrompt(planetState, context, phase);
      expect(prompt).toContain('TestPlanet');
      expect(prompt).toContain('Forest');
      expect(prompt).toContain('exploration');
      expect(prompt).toContain('Golden Age');
    });
     it('should handle undefined dominantBiome in prompt', () => {
      const planetState: PlanetState = { id: 'NoBiomePlanet' };
      const prompt = IAStoryGenerator.buildPrompt(planetState, 'discovery', 'early');
      expect(prompt).toContain('dominant biome: varied');
    });
  });

  describe('request', () => {
    it('should return placeholder story details', () => {
      const planetState: PlanetState = { id: 'TestPlanet', dominantBiome: 'Desert' };
      const context = 'ruins';
      const phase = 'Forgotten Era';
      const storyDetails = IAStoryGenerator.request('Test prompt', planetState, context, phase);

      expect(storyDetails.title).toBe('The Legend of TestPlanet');
      expect(storyDetails.content).toContain('TestPlanet');
      expect(storyDetails.content).toContain('Desert');
      expect(storyDetails.content).toContain('Forgotten Era');
      expect(storyDetails.content).toContain('ruins');
      expect(storyDetails.artefactName).toBeDefined();
      expect(storyDetails.bestiaryEntry).toBeDefined();
    });
  });

  describe('store and retrieve stories', () => {
    it('should store and allow retrieval of stories', () => {
      const planetState: PlanetState = { id: 'ArchivePlanet', dominantBiome: 'Crystal' };
      const storyDetails = IAStoryGenerator.request('Prompt', planetState, 'archival', 'ancient');
      const storyId = IAStoryGenerator.store(planetState.id, storyDetails);

      expect(storyId).toBeDefined();
      const retrievedStory = IAStoryGenerator.getStoryById(storyId);
      expect(retrievedStory).toBeDefined();
      expect(retrievedStory?.id).toBe(storyId);
      expect(retrievedStory?.title).toBe(storyDetails.title);
      expect(retrievedStory?.planetId).toBe(planetState.id);

      const allStories = IAStoryGenerator.getAllStories();
      expect(allStories.length).toBe(1);
      expect(allStories[0].id).toBe(storyId);
    });

    it('should prune stories if exceeding max limit (20)', () => {
        const planetState: PlanetState = { id: 'TestPlanet', dominantBiome: 'TestBiome' };
        for(let i = 0; i < 25; i++) {
            const details = IAStoryGenerator.request(`P${i}`, planetState, `C${i}`, `Phase${i}`);
            IAStoryGenerator.store(planetState.id, details);
        }
        const allStories = IAStoryGenerator.getAllStories();
        expect(allStories.length).toBe(20); // Max limit
        // The first 5 stories should be pruned. S6 should be the first.
        expect(allStories[0].id).toBe('S6');
    });
  });
});
