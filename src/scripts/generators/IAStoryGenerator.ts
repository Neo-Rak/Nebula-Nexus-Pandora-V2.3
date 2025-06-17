// src/scripts/generators/IAStoryGenerator.ts

export interface PlanetState {
  id: string | number;
  dominantBiome?: string; // e.g., 'Forest', 'Desert'
  // Add other relevant planet characteristics later
}

export interface StoryData {
  id: string;
  title: string;
  content: string;
  planetId: string | number;
  context?: string; // e.g., 'Discovery', 'Ancient Ruin'
  phase?: string;   // e.g., 'Golden Age', 'Ruined'
  artefactName?: string;
  artefactDescription?: string;
  bestiaryEntry?: string;
  // bestiarySpriteKey?: string; // For later
}

export class IAStoryGenerator {
  private static stories: StoryData[] = [];
  private static nextStoryId: number = 1;

  /**
   * Builds a placeholder prompt string based on planet state, context, and phase.
   * This prompt is intended for an AI model but is currently used for console logging.
   * @param planetState - Object containing basic information about the planet (e.g., id, dominantBiome).
   * @param context - The narrative context for the story (e.g., 'general discovery', 'ancient ruin').
   * @param phase - The historical phase of the planet (e.g., 'Golden Age', 'Ruined').
   * @returns A string formatted as a prompt for story generation.
   */
  public static buildPrompt(
    planetState: PlanetState,
    context: string = 'general discovery',
    phase: string = 'unknown'
  ): string {
    const prompt = `Tell a story about planet ${planetState.id} (dominant biome: ${planetState.dominantBiome || 'varied'}). The context is ${context} during its ${phase} phase.`;
    console.log('IAStoryGenerator: Built prompt:', prompt);
    return prompt;
  }

  /**
   * Returns hardcoded placeholder story details based on the provided parameters.
   * This method emulates a response from an AI story generation service.
   * It includes a title, main content, and placeholder artefact and bestiary information.
   * @param prompt - The generated prompt string (currently logged but not directly used to alter output).
   * @param planetState - The state of the planet for which the story is generated.
   * @param context - The narrative context (e.g., 'discovery').
   * @param phase - The historical phase of the planet (e.g., 'Golden Age').
   * @returns An object containing details for the story, excluding 'id' and 'planetId'.
   */
  public static request(prompt: string, planetState: PlanetState, context: string, phase: string): Omit<StoryData, 'id' | 'planetId'> {
    // Simple parsing of planet details from prompt for variety, or use passed params
    const storyTitle = `The Legend of ${planetState.id}`;
    const storyContent =
      `On the planet ${planetState.id}, a world known for its ${planetState.dominantBiome || 'diverse landscapes'}, ` +
      `a tale is told from its ${phase} phase. It speaks of a time of ${context}. ` +
      `Many eons ago, during this period, the inhabitants often spoke of the legendary Cosmic MacGuffin. ` +
      `This story is but a fragment of a larger, lost epic.`;

    const artefactName = `Fragment of ${planetState.id}'s Past`;
    const artefactDescription = `A curious item hinting at the ${phase} phase of planet ${planetState.id}.`;
    const bestiaryEntry = `Creature from ${planetState.id} (${planetState.dominantBiome || 'anywhere'})`;

    console.log('IAStoryGenerator: Generated placeholder story for prompt:', prompt);
    return {
      title: storyTitle,
      content: storyContent,
      context: context,
      phase: phase,
      artefactName: artefactName,
      artefactDescription: artefactDescription,
      bestiaryEntry: bestiaryEntry
    };
  }

  /**
   * Stores the provided story details in an internal array.
   * Assigns a unique ID to the story and handles pruning if the story limit is exceeded.
   * @param planetId - The ID of the planet associated with this story.
   * @param storyDetails - An object containing the story's title, content, context, etc.
   * @returns The unique ID assigned to the newly stored story.
   */
  public static store(planetId: string | number, storyDetails: Omit<StoryData, 'id' | 'planetId'>): string {
    const newStory: StoryData = {
      id: `S${this.nextStoryId++}`,
      planetId: planetId,
      ...storyDetails
    };
    this.stories.push(newStory);
    console.log('IAStoryGenerator: Stored story:', newStory);
    // Limit stored stories for now to avoid unbounded growth in this simple array
    if (this.stories.length > 20) {
        this.stories.shift(); // Remove the oldest story
        console.log('IAStoryGenerator: Pruned oldest story. Current count:', this.stories.length);
    }
    return newStory.id;
  }

  /**
   * Retrieves a copy of all stories currently stored in the generator.
   * @returns An array of StoryData objects.
   */
  public static getAllStories(): StoryData[] {
    return [...this.stories]; // Return a copy
  }

  /**
   * Retrieves a specific story by its unique ID.
   * @param id - The ID of the story to retrieve.
   * @returns The StoryData object if found, otherwise undefined.
   */
  public static getStoryById(id: string): StoryData | undefined {
    return this.stories.find(story => story.id === id);
  }

  /**
   * Clears all stories from the internal storage and resets the ID counter.
   * Useful for testing or resetting game state.
   */
  public static clearStories(): void {
    this.stories = [];
    this.nextStoryId = 1;
    console.log('IAStoryGenerator: All stories cleared.');
  }
}
