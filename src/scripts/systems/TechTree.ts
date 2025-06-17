// src/scripts/systems/TechTree.ts

export interface TechNode {
  id: string;
  name: string;
  description: string;
  cost: number; // Placeholder for now, could be various resource types later
  unlocks: string[]; // IDs of techs this node might unlock directly
  isUnlocked: boolean;
  requirements: string[]; // IDs of other TechNodes required to unlock this one
  // Optional: x, y for positioning in a visual tree
  ui?: { x: number, y: number, icon?: string };
}

// Using a Record (like a dictionary or map) for easier lookup by ID
export type TechTreeData = Record<string, TechNode>;

export class TechTree {
  // Static data for the tech tree
  private static treeData: TechTreeData = {
    'galaxy_scanner_mk1': {
      id: 'galaxy_scanner_mk1',
      name: 'Galaxy Scanner Mk1',
      description: 'Basic scanner to identify points of interest in nearby galaxies.',
      cost: 10, // Example cost
      unlocks: ['improved_time_warp', 'codex_analyzer_alpha'], // Explicitly listing what it helps unlock
      isUnlocked: true, // Start with a basic tech unlocked
      requirements: [],
      ui: { x: 50, y: 100 }
    },
    'improved_time_warp': {
      id: 'improved_time_warp',
      name: 'Improved Time Warp',
      description: 'Allows finer control over temporal speeds and short bursts of high acceleration.',
      cost: 25,
      unlocks: ['advanced_story_insights'],
      isUnlocked: false,
      requirements: ['galaxy_scanner_mk1'], // Requires Mk1 scanner
      ui: { x: 250, y: 50 } // Adjusted y
    },
    'codex_analyzer_alpha': {
      id: 'codex_analyzer_alpha',
      name: 'Codex Analyzer Alpha',
      description: 'Initial AI algorithms to help decipher and categorize collected Codex entries.',
      cost: 15,
      unlocks: ['advanced_story_insights'],
      isUnlocked: false,
      requirements: ['galaxy_scanner_mk1'],
      ui: { x: 250, y: 150 } // Adjusted y
    },
    'advanced_story_insights': {
        id: 'advanced_story_insights',
        name: 'Advanced Story Insights',
        description: 'Unlocks deeper understanding of narratives, potentially revealing hidden clues.',
        cost: 30,
        unlocks: [],
        isUnlocked: false,
        requirements: ['codex_analyzer_alpha', 'improved_time_warp'],
        ui: { x: 450, y: 100 } // Adjusted x and y
    },
    // Add more sample techs as desired
  };

  /**
   * Retrieves a copy of a specific technology node by its ID.
   * @param id - The unique identifier of the technology to retrieve.
   * @returns A copy of the TechNode object if found, otherwise undefined.
   */
  public static getTech(id: string): TechNode | undefined {
    return this.treeData[id] ? { ...this.treeData[id] } : undefined; // Return a copy
  }

  /**
   * Retrieves copies of all technology nodes in the tree.
   * @returns An array of TechNode objects.
   */
  public static getAllTechs(): TechNode[] {
    return Object.values(this.treeData).map(node => ({ ...node })); // Return copies
  }

  /**
   * Checks if a specific technology can be unlocked.
   * A technology can be unlocked if it exists, is not already unlocked,
   * and all its prerequisite technologies are unlocked. Cost is currently ignored.
   * @param id - The unique identifier of the technology to check.
   * @returns True if the technology can be unlocked, false otherwise.
   */
  public static canUnlock(id: string): boolean {
    const tech = this.treeData[id];
    if (!tech || tech.isUnlocked) {
      return false; // Does not exist or already unlocked
    }

    // Check requirements
    for (const reqId of tech.requirements) {
      const requiredTech = this.treeData[reqId];
      if (!requiredTech || !requiredTech.isUnlocked) {
        return false; // A requirement is not met
      }
    }
    return true; // All requirements met
  }

  /**
   * Attempts to unlock a specific technology.
   * If the technology meets all unlock criteria (exists, not already unlocked, requirements met),
   * its `isUnlocked` status is set to true.
   * @param id - The unique identifier of the technology to unlock.
   * @returns True if the technology was successfully unlocked, false otherwise.
   */
  public static unlockTech(id: string): boolean {
    // We need to check the actual data, not a copy
    const techNode = this.treeData[id];
    if (!techNode) {
      console.log(`TechTree: Technology "${id}" does not exist.`);
      return false;
    }
    if (techNode.isUnlocked) {
      console.log(`TechTree: Technology "${techNode.name}" is already unlocked.`);
      return false;
    }

    if (this.canUnlock(id)) { // canUnlock internally checks treeData
      techNode.isUnlocked = true; // Modify the actual static data
      console.log(`TechTree: Technology "${techNode.name}" unlocked!`);
      // Here, you might trigger an event or callback
      return true;
    }

    console.log(`TechTree: Cannot unlock technology "${techNode.name}". Requirements not met.`);
    return false;
  }

  /**
   * Resets the `isUnlocked` status of all technologies in the tree to their default initial state.
   * Typically, this means only the starting techs (those with no requirements) are marked as unlocked,
   * though the current implementation specifically sets 'galaxy_scanner_mk1' as the only initially unlocked tech.
   * Useful for testing or starting a new game.
   */
  public static resetTechTree(): void {
    for (const id in this.treeData) {
      // Reset 'isUnlocked' based on whether it has requirements or not
      // Or more simply, only keep the initial 'galaxy_scanner_mk1' unlocked
      if (id === 'galaxy_scanner_mk1') {
        this.treeData[id].isUnlocked = true;
      } else {
        this.treeData[id].isUnlocked = false;
      }
    }
    console.log('TechTree: Tech tree progress has been reset.');
  }
}
