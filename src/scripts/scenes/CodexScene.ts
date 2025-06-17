// src/scripts/scenes/CodexScene.ts
import Phaser from 'phaser';
import { IAStoryGenerator, StoryData } from '../generators/IAStoryGenerator';
import { KenneyAudio } from '../kenneyAssets'; // Import KenneyAudio

export default class CodexScene extends Phaser.Scene {
  private stories: StoryData[] = [];
  private listStartY: number = 100;
  private listItemHeight: number = 44; // Changed
  private selectedStoryId?: string;
  private isViewingStoryDetail: boolean = false;

  // To hold elements that change between list and detail view
  private dynamicContentElements: Phaser.GameObjects.GameObject[] = [];

  constructor() {
    super({ key: 'CodexScene' });
  }

  /**
   * Initializes the scene. Can receive data, e.g., a storyId to directly display.
   * Sets up flags for whether to start in detail view.
   * @param data - Optional data object, may contain `storyId` to jump to a specific story.
   */
  init(data: any) {
    console.log('CodexScene init, data:', data);
    this.selectedStoryId = data?.storyId;
    this.isViewingStoryDetail = !!data?.storyId; // True if storyId is provided
  }

  /**
   * Creates the Codex scene layout.
   * Sets up persistent UI (title, back button) and then either renders
   * the story list or a detailed story view based on init data.
   */
  create() {
    this.cameras.main.setBackgroundColor('#222222');
    const { width, height } = this.cameras.main;

    // --- Persistent UI Elements ---
    this.add.text(width / 2, 40, 'Codex Universal', {
      fontSize: '32px', color: '#ffffff', fontStyle: 'bold'
    }).setOrigin(0.5);

    const returnButton = this.add.text(width - 120, height - 40, 'Back to Universe', {
      fontSize: '18px', color: '#000000', backgroundColor: '#dddddd', padding: { x: 12, y: 8 } // Changed
    })
    .setOrigin(0.5, 0.5)
    .setInteractive({ useHandCursor: true })
    .on('pointerdown', () => {
        this.sound.play(KenneyAudio.UI_CLICK.key, { volume: 0.7 }); // Play SFX
        this.scene.start('UniverseScene');
    })
    .on('pointerover', () => returnButton.setStyle({ backgroundColor: '#ffffff' }))
    .on('pointerout', () => returnButton.setStyle({ backgroundColor: '#dddddd' }));
    // returnButton.setFontFamily('Kenney Blocks');

    // --- Dynamic Content Area ---
    this.stories = IAStoryGenerator.getAllStories().reverse(); // Load stories

    if (this.isViewingStoryDetail && this.selectedStoryId) {
      this.renderDetailView(this.selectedStoryId);
    } else {
      this.renderStoryList();
    }
  }

  /**
   * Clears all game objects currently stored in `this.dynamicContentElements`.
   * This is used to switch between list and detail views.
   */
  private clearDynamicContent(): void {
    this.dynamicContentElements.forEach(el => el.destroy());
    this.dynamicContentElements = [];
  }

  /**
   * Renders the list of collected stories.
   * Clears previous dynamic content and displays each story title as an interactive item.
   * If no stories are found, displays a "No stories collected" message.
   */
  private renderStoryList(): void {
    this.clearDynamicContent();
    this.isViewingStoryDetail = false;

    const { width, height } = this.cameras.main;

    if (this.stories.length === 0) {
      const noStoriesText = this.add.text(width / 2, height / 2, 'No stories collected yet.', {
        fontSize: '20px', color: '#aaaaaa'
      }).setOrigin(0.5);
      this.dynamicContentElements.push(noStoriesText);
      return;
    }

    this.stories.forEach((story, index) => {
      const yPos = this.listStartY + (index * this.listItemHeight);
      const titleText = this.add.text(50, yPos, `${story.title} (Planet: ${story.planetId})`, {
        fontSize: '22px', color: '#eeeeee', // Changed
      })
      .setInteractive({ useHandCursor: true })
      .on('pointerdown', () => {
        this.sound.play(KenneyAudio.UI_CLICK.key, { volume: 0.7 }); // Play SFX
        this.renderDetailView(story.id);
      })
      .on('pointerover', () => titleText.setStyle({ color: '#00ff00', fontStyle: 'italic' }))
      .on('pointerout', () => titleText.setStyle({ color: '#eeeeee', fontStyle: 'normal' }));
      this.dynamicContentElements.push(titleText);
    });
  }

  /**
   * Renders the detailed view for a specific story.
   * Clears previous dynamic content and displays the story's title, content,
   * metadata, artefact info, bestiary entry, and a "Back to List" button.
   * If the story is not found, displays an error message.
   * @param storyId - The ID of the story to display.
   */
  private renderDetailView(storyId: string): void {
    this.clearDynamicContent();
    this.isViewingStoryDetail = true;
    this.selectedStoryId = storyId;

    const story = IAStoryGenerator.getStoryById(storyId);
    const { width, height } = this.cameras.main;
    const margin = 50;
    const contentWidth = width - margin * 2;

    if (!story) {
      console.error(`CodexScene: Story with ID ${storyId} not found.`);
      const errorText = this.add.text(width / 2, height / 2, `Story not found: ${storyId}`, {
        fontSize: '20px', color: '#ff6666'
      }).setOrigin(0.5);
      this.dynamicContentElements.push(errorText);
      // Add a button to go back to list
      const backToListOnErrorButton = this.add.text(width / 2, height / 2 + 50, 'Back to List', {
        fontSize: '20px', color: '#000000', backgroundColor: '#cccccc', padding: { x: 15, y: 10 } // Changed
      })
      .setOrigin(0.5)
      .setInteractive({ useHandCursor: true })
      .on('pointerdown', () => {
        this.sound.play(KenneyAudio.UI_CLICK.key, { volume: 0.7 }); // Play SFX
        this.renderStoryList();
      });
      this.dynamicContentElements.push(backToListOnErrorButton);
      return;
    }

    // Title
    const title = this.add.text(width / 2, margin, story.title, {
      fontSize: '28px', color: '#ffffff', fontStyle: 'bold', wordWrap: { width: contentWidth }, align: 'center'
    }).setOrigin(0.5, 0);
    this.dynamicContentElements.push(title);

    // Meta Info (Planet ID, Context, Phase)
    const metaTextContent = `Planet: ${story.planetId} | Context: ${story.context || 'N/A'} | Phase: ${story.phase || 'N/A'}`;
    const meta = this.add.text(margin, margin + 40, metaTextContent, { // Displayed below title
      fontSize: '14px', color: '#cccccc', fontStyle: 'italic', wordWrap: {width: contentWidth}
    }).setOrigin(0,0);
    this.dynamicContentElements.push(meta);

    // Content
    const content = this.add.text(margin, meta.y + meta.height + 20, story.content, {
      fontSize: '18px', color: '#dddddd', wordWrap: { width: contentWidth }, lineSpacing: 6
    }).setOrigin(0, 0);
    this.dynamicContentElements.push(content);

    // Artefact Info
    const artefactInfo = `Artefact: ${story.artefactName || 'None'}\nDescription: ${story.artefactDescription || 'N/A'}`;
    const artefact = this.add.text(margin, content.y + content.height + 20, artefactInfo, {
      fontSize: '16px', color: '#aaccaa', wordWrap: { width: contentWidth }, lineSpacing: 3
    }).setOrigin(0, 0);
    this.dynamicContentElements.push(artefact);

    // Bestiary Info
    const bestiaryInfo = `Bestiary Encounter: ${story.bestiaryEntry || 'None'}`;
    const bestiary = this.add.text(margin, artefact.y + artefact.height + 10, bestiaryInfo, {
      fontSize: '16px', color: '#aaaacc', wordWrap: { width: contentWidth }
    }).setOrigin(0, 0);
    this.dynamicContentElements.push(bestiary);

    // Back to List Button
    const backButton = this.add.text(width / 2, height - 80, 'Back to Story List', { // Raised Y to avoid overlap with main back button
      fontSize: '20px', color: '#000000', backgroundColor: '#cccccc', padding: { x: 15, y: 10 } // Changed
    })
    .setOrigin(0.5, 0.5)
    .setInteractive({ useHandCursor: true })
    .on('pointerdown', () => {
      this.sound.play(KenneyAudio.UI_CLICK.key, { volume: 0.7 }); // Play SFX
      this.selectedStoryId = undefined;
      this.renderStoryList();
    })
    .on('pointerover', () => backButton.setStyle({ backgroundColor: '#ffffff' }))
    .on('pointerout', () => backButton.setStyle({ backgroundColor: '#cccccc' }));
    this.dynamicContentElements.push(backButton);
  }
}
