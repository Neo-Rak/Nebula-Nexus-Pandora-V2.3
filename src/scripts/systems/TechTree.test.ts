// src/scripts/systems/TechTree.test.ts
import { TechTree } from './TechTree';

describe('TechTree', () => {
  beforeEach(() => {
    // Reset the tech tree state before each test to ensure independence
    TechTree.resetTechTree();
  });

  describe('getTech', () => {
    it('should return a known tech', () => {
      const tech = TechTree.getTech('galaxy_scanner_mk1');
      expect(tech).toBeDefined();
      expect(tech?.id).toBe('galaxy_scanner_mk1');
    });

    it('should return undefined for an unknown tech', () => {
      expect(TechTree.getTech('unknown_tech')).toBeUndefined();
    });
  });

  describe('canUnlock & unlockTech', () => {
    it('should allow unlocking a tech if requirements are met', () => {
      // galaxy_scanner_mk1 is unlocked by default after reset
      expect(TechTree.getTech('galaxy_scanner_mk1')?.isUnlocked).toBe(true);

      const techToUnlock = 'improved_time_warp'; // Requires galaxy_scanner_mk1
      expect(TechTree.canUnlock(techToUnlock)).toBe(true);
      expect(TechTree.unlockTech(techToUnlock)).toBe(true);
      expect(TechTree.getTech(techToUnlock)?.isUnlocked).toBe(true);
    });

    it('should not allow unlocking a tech if requirements are not met', () => {
      const techToUnlock = 'advanced_story_insights'; // Requires codex_analyzer_alpha and improved_time_warp
      expect(TechTree.canUnlock(techToUnlock)).toBe(false);
      expect(TechTree.unlockTech(techToUnlock)).toBe(false);
      expect(TechTree.getTech(techToUnlock)?.isUnlocked).toBe(false);
    });

    it('should not allow unlocking an already unlocked tech', () => {
      expect(TechTree.canUnlock('galaxy_scanner_mk1')).toBe(false); // Already unlocked
      expect(TechTree.unlockTech('galaxy_scanner_mk1')).toBe(false);
    });

    it('should handle complex dependencies for unlocking', () => {
        // Unlock prerequisites for 'advanced_story_insights'
        TechTree.unlockTech('improved_time_warp'); // Depends on galaxy_scanner_mk1 (unlocked by default)
        TechTree.unlockTech('codex_analyzer_alpha'); // Depends on galaxy_scanner_mk1 (unlocked by default)

        expect(TechTree.getTech('improved_time_warp')?.isUnlocked).toBe(true);
        expect(TechTree.getTech('codex_analyzer_alpha')?.isUnlocked).toBe(true);

        const targetTech = 'advanced_story_insights';
        expect(TechTree.canUnlock(targetTech)).toBe(true);
        expect(TechTree.unlockTech(targetTech)).toBe(true);
        expect(TechTree.getTech(targetTech)?.isUnlocked).toBe(true);
    });
  });
});
