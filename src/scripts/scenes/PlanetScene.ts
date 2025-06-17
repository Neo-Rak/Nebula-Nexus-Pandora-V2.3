// src/scripts/scenes/PlanetScene.ts
import Phaser from 'phaser';
import { PlanetEngine } from '../engines/PlanetEngine';
import { IAStoryGenerator, PlanetState, StoryData } from '../generators/IAStoryGenerator';
import { KenneyAudio } from '../kenneyAssets'; // Import KenneyAudio

interface PlanetData {
  planetId: string | number;
  size?: { w: number; h: number }; // Using w/h as per example, not width/height
  mysticLevel?: number;
  habitable?: boolean;
  // any other data expected from UniverseScene
}

export default class PlanetScene extends Phaser.Scene {
  private planetData: PlanetData | undefined;
  private planetNameText?: Phaser.GameObjects.Text;
  private storyDisplayGroup?: Phaser.GameObjects.Group;

  constructor() {
    super({ key: 'PlanetScene' });
  }

  /**
   * Initializes the scene with data passed from the calling scene (e.g., UniverseScene).
   * This data includes planet-specific details like ID, size, habitability, etc.
   * @param data - The planet data object.
   */
  init(data: PlanetData) {
    console.log('PlanetScene init. Received data:', data);
    this.planetData = data;
  }

  /**
   * Creates the visual elements of the PlanetScene.
   * This includes setting the background, displaying planet information,
   * generating and rendering the planet's isometric map using PlanetEngine,
   * and setting up UI elements like navigation buttons and story interaction.
   */
  create() {
    this.cameras.main.setBackgroundColor('#001500'); // Slightly darker green
    const { width, height } = this.cameras.main; // Use camera dimensions for UI

    // Planet Info Text (Top-left)
    const planetName = this.planetData?.planetId || 'Unknown Planet';
    if (this.planetNameText) this.planetNameText.destroy();
    this.planetNameText = this.add.text(20, 20, `Planet: ${planetName}`, {
        color: '#ffffff',
        fontSize: '16px',
        backgroundColor: 'rgba(0,0,0,0.7)',
        padding: { x: 5, y: 5 }
    }).setScrollFactor(0).setDepth(100);


    // Planet Generation
    const planetWidth = this.planetData?.size?.w || 20; // Smaller default (e.g., 20x20) for initial view
    const planetHeight = this.planetData?.size?.h || 20;
    // Use a combination of planetId and a fixed string for a more unique seed per planet
    const planetSeed = `planet_${this.planetData?.planetId || 'default'}_seed`;

    console.log(`PlanetScene: Generating ${planetWidth}x${planetHeight} map with seed: ${planetSeed}`);
    const tileMap = PlanetEngine.generate(planetSeed, planetWidth, planetHeight);

    if (tileMap && tileMap.length > 0 && tileMap[0] && tileMap[0].length > 0) {
      console.log('PlanetScene: Rendering isometric map...');
      const renderTexture = PlanetEngine.renderIso(this, tileMap);

      renderTexture.setPosition(
        this.cameras.main.centerX - renderTexture.width / 2,
        this.cameras.main.centerY - renderTexture.height / 2 + 30
      );
      console.log('PlanetScene: Planet map rendered and positioned.');
    } else {
      console.error('PlanetScene: Tilemap generation failed or resulted in an empty map.');
      if (this.planetNameText) this.planetNameText.setText(`Error generating map for ${planetName}.`);
    }

    // --- UI Elements ---

    // Return to Universe Button (Top-right)
    const returnButton = this.add.text(width - 100, 30, 'Back to Universe', {
        fontSize: '18px', // Changed
        color: '#000000',
        backgroundColor: '#dddddd',
        padding: { x: 12, y: 8 } // Changed
    })
    .setOrigin(0.5, 0.5)
    .setInteractive()
    .on('pointerdown', () => {
        this.sound.play(KenneyAudio.UI_CLICK.key, { volume: 0.7 }); // Play SFX
        console.log('PlanetScene: Returning to UniverseScene.');
        this.scene.start('UniverseScene');
    })
    .on('pointerover', () => returnButton.setStyle({ backgroundColor: '#ffffff' }))
    .on('pointerout', () => returnButton.setStyle({ backgroundColor: '#dddddd' }));
    returnButton.setScrollFactor(0).setDepth(100);

    // Local Time Slider Placeholder (Bottom-right)
    this.add.text(width - 220, height - 70, 'Local Time:', {
        fontSize: '16px', color: '#ffffff',
        backgroundColor: 'rgba(0,0,0,0.3)', // Added slight background for visibility
        padding: { x: 2, y: 2}
    })
        .setOrigin(0, 1).setScrollFactor(0).setDepth(100);
    const localTimeSliderGraphics = this.add.graphics().setScrollFactor(0).setDepth(100);
    localTimeSliderGraphics.fillStyle(0x555555, 1);
    localTimeSliderGraphics.fillRect(width - 220, height - 50, 180, 10); // Track (adjusted y for origin 0,1 on text)
    localTimeSliderGraphics.fillStyle(0xffffff, 1);
    localTimeSliderGraphics.fillRect(width - 220 + (180 * 0.5) - 5, height - 55, 10, 20); // Thumb (adjusted y)

    // IA Button (Bottom-left)
    const iaButton = this.add.text(50, height - 50, '[IA Gen]', {
        fontSize: '18px', // Changed
        color: '#000000',
        backgroundColor: '#aaddaa',
        padding: { x: 10, y: 8 } // Changed
    })
    .setOrigin(0, 1) // Align to bottom-left
    .setInteractive()
    .on('pointerdown', () => {
        this.sound.play(KenneyAudio.UI_CLICK.key, { volume: 0.7 }); // Play SFX
        // 1. Gather planetState
        const currentPlanetState: PlanetState = {
          id: this.planetData?.planetId || 'UnknownPlanet',
          dominantBiome: this.extractDominantBiome(),
        };
        const context = 'initial exploration'; // Placeholder context
        const phase = 'discovery'; // Placeholder phase

        // 2. Build Prompt
        const prompt = IAStoryGenerator.buildPrompt(currentPlanetState, context, phase);

        // 3. Request Story
        const storyDetails = IAStoryGenerator.request(prompt, currentPlanetState, context, phase);

        // 4. Store Story
        const storyId = IAStoryGenerator.store(currentPlanetState.id, storyDetails);
        console.log(`PlanetScene: Story generated and stored with ID: ${storyId}`);

        // 5. Display Story
        const fullStory = IAStoryGenerator.getStoryById(storyId);
        if (fullStory) {
          this.displayStory(fullStory);
        }
    })
    .on('pointerover', () => iaButton.setStyle({ backgroundColor: '#ccffcc' }))
    .on('pointerout', () => iaButton.setStyle({ backgroundColor: '#aaddaa' }));
    iaButton.setScrollFactor(0).setDepth(100);

    // Civilization Phase Indicators (Top-center)
    this.add.text(width / 2, 30, 'Phase: Primordial (Sample)', {
        fontSize: '16px',
        color: '#ffffff',
        backgroundColor: 'rgba(0,0,0,0.5)',
        padding: {x:5, y:5}
    })
    .setOrigin(0.5, 0.5)
    .setScrollFactor(0)
    .setDepth(100);

    console.log('PlanetScene: UI elements added.');
  }

  /**
   * Called every frame by Phaser. Currently used for placeholder logging.
   * @param time - The current time.
   * @param delta - The delta time in ms since the last frame.
   */
  update(time: number, delta: number) {
    // console.log('PlanetScene update:', time, delta);
  }

  /**
   * Placeholder method to determine the dominant biome of the planet.
   * In a real implementation, this would analyze generated tileMap data.
   * Currently, it uses the planet's mysticLevel (if available) or random selection.
   * @returns A string representing the dominant biome.
   */
  private extractDominantBiome(): string {
    // Placeholder: In a real implementation, analyze this.tileMap data (not available here yet)
    // For now, return a random or fixed biome associated with the planet.
    const biomes = ['Forest', 'Desert', 'Grassland', 'Volcanic', 'Icy', 'Oceanic', 'Swamp'];
    if (this.planetData && typeof this.planetData.mysticLevel === 'number') {
        // Ensure mysticLevel is within bounds for array indexing
        const index = Math.min(biomes.length - 1, Math.max(0, Math.floor(this.planetData.mysticLevel * biomes.length)));
        return biomes[index];
    }
    return biomes[Math.floor(Math.random() * biomes.length)];
  }

  /**
   * Displays a story modal overlay on the screen.
   * The modal includes the story's title, content, artefact details, and bestiary entry.
   * It also includes a close button and allows closing by clicking the background.
   * @param story - The StoryData object to display.
   */
  private displayStory(story: StoryData): void {
    this.closeStoryDisplay(); // Close any existing story

    const { width, height } = this.cameras.main;

    const bgWidth = width * 0.8;
    const bgHeight = height * 0.7;
    const bgX = (width - bgWidth) / 2;
    const bgY = (height - bgHeight) / 2;

    const storyBg = this.add.rectangle(bgX, bgY, bgWidth, bgHeight, 0x000000, 0.85)
      .setOrigin(0,0)
      .setScrollFactor(0)
      .setInteractive()
      .on('pointerdown', (pointer: Phaser.Input.Pointer, localX: number, localY: number, event: Phaser.Types.Input.EventData) => {
          this.sound.play(KenneyAudio.UI_CLICK.key, { volume: 0.7 }); // Play SFX
          this.closeStoryDisplay();
          event.stopPropagation();
      });

    const titleText = this.add.text(bgX + bgWidth / 2, bgY + 30, story.title, {
      fontSize: '24px', color: '#ffffff', wordWrap: { width: bgWidth - 40 }, align: 'center'
    }).setOrigin(0.5, 0.5).setScrollFactor(0);

    const contentText = this.add.text(bgX + 20, bgY + 80, story.content, {
      fontSize: '16px', color: '#eeeeee', wordWrap: { width: bgWidth - 40 }, lineSpacing: 5
    }).setScrollFactor(0);

    const artefactText = this.add.text(bgX + 20, bgY + bgHeight - 70, // Adjusted Y for more space
      `Artefact: ${story.artefactName || 'None'}\nDesc: ${story.artefactDescription || 'N/A'}`,
      { fontSize: '14px', color: '#aaccaa', wordWrap: {width: bgWidth - 40}, lineSpacing: 3 }
    ).setScrollFactor(0);

    const bestiaryText = this.add.text(bgX + 20, bgY + bgHeight - 35, // Adjusted Y
      `Bestiary: ${story.bestiaryEntry || 'None'}`,
      { fontSize: '14px', color: '#aaaacc', wordWrap: {width: bgWidth - 40}}
    ).setScrollFactor(0);

    const closeButton = this.add.text(bgX + bgWidth - 25, bgY + 25, 'X', { // Adjusted position
      fontSize: '24px', color: '#000000', backgroundColor: '#ffffff', padding: {x:8,y:5} // Made larger
    })
    .setOrigin(0.5, 0.5)
    .setScrollFactor(0)
    .setInteractive()
    .on('pointerdown', (pointer: Phaser.Input.Pointer, localX: number, localY: number, event: Phaser.Types.Input.EventData) => {
      this.sound.play(KenneyAudio.UI_CLICK.key, { volume: 0.7 }); // Play SFX
      this.closeStoryDisplay();
      event.stopPropagation();
    });

    this.storyDisplayGroup = this.add.group([storyBg, titleText, contentText, artefactText, bestiaryText, closeButton]);
    this.storyDisplayGroup.setDepth(200);
  }

  /**
   * Closes and destroys the currently displayed story modal.
   * If no story modal is active, this method does nothing.
   */
  private closeStoryDisplay(): void {
    if (this.storyDisplayGroup) {
      this.storyDisplayGroup.destroy(true); // true for children
      this.storyDisplayGroup = undefined;
    }
  }
}
