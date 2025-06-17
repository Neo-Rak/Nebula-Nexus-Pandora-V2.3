import Phaser from 'phaser';
import { GalaxyEngine, GalaxyData } from '../engines/GalaxyEngine';
import { KenneyAudio } from '../kenneyAssets'; // Import KenneyAudio

// Event Structure
interface CosmicEventData {
  id: string;
  eventType: string; // e.g., 'SUPERNOVA', 'ANOMALY_DETECTED', 'SPACE_RACE_BEGINS'
  description: string;
  duration?: number; // How long the notification shows, or how long event lasts
  locationHint?: { x: number, y: number }; // Optional, for future map indicators
}

export default class UniverseScene extends Phaser.Scene {
  private galaxies: GalaxyData[] = []; // Store galaxies data
  private hoverGraphics?: Phaser.GameObjects.Graphics; // For hover effect

  // Event properties
  private timeSinceLastEvent: number = 0;
  private eventInterval: number = 30000; // milliseconds (e.g., 30 seconds)

  private activeEventNotification?: Phaser.GameObjects.Text;
  private notificationTimer?: Phaser.Time.TimerEvent;

  constructor() {
    super({ key: 'UniverseScene' });
  }

  /**
   * Initializes the scene, primarily logging received data.
   * @param data - Any data passed to this scene when it is started.
   */
  init(data: any) {
    console.log('UniverseScene init:', data);
  }

  /**
   * Creates the scene's content and interactive elements.
   * Sets up the background, generates galaxies, renders them,
   * makes galaxies interactive for transitioning to PlanetScene,
   * adds UI elements (time slider, Codex button, Tech Tree button, quests),
   * and starts background music.
   */
  create() {
    this.cameras.main.setBackgroundColor('#000033'); // Dark blue for space

    this.timeSinceLastEvent = 0; // Initialize event timer

    // Active Scene Text - Moved before galaxy interaction logic
    const activeSceneText = this.add.text(10, 10, 'UniverseScene Active', { color: '#ffffff', fontSize: '16px' });
    activeSceneText.setDepth(100); // Ensure it's on top of everything

    const { width, height } = this.scale;

    // Generate galaxies
    const galaxyCount = 50;
    const seed = 'pandora-alpha';
    this.galaxies = GalaxyEngine.generate(seed, galaxyCount, width, height); // Store for interaction

    // Render static galaxies
    GalaxyEngine.render(this, this.galaxies);

    console.log('UniverseScene: Galaxies generated and rendered.');

    // Add interactive zones for galaxies
    this.galaxies.forEach((galaxy, index) => {
      const zone = this.add.zone(galaxy.x, galaxy.y, galaxy.radius * 2, galaxy.radius * 2);
      // Set the hit area to be a circle. The x,y of the Circle are relative to the zone's origin (its center).
      zone.setInteractive(new Phaser.Geom.Circle(0, 0, galaxy.radius), Phaser.Geom.Circle.Contains);

      zone.on('pointerdown', () => {
        this.sound.play(KenneyAudio.UI_CLICK.key, { volume: 0.7 }); // Play SFX
        console.log(`UniverseScene: Clicked on galaxy ${index}. Transitioning to PlanetScene.`);
        const planetData = {
          planetId: `G${index}_P${Math.floor(Math.random()*3)+1}`, // GalaxyIndex_PlanetIndex
          size: { w: 15 + Math.floor(Math.random() * 11), h: 15 + Math.floor(Math.random() * 11) }, // size 15-25
          habitable: Math.random() > 0.3, // 70% chance
          mysticLevel: Math.random(), // 0 to 1
          // seed: `${seed}_galaxy${index}` // Seed for planet generation consistency
        };
        this.scene.start('PlanetScene', planetData);
      });

      zone.on('pointerover', () => {
        if (!this.hoverGraphics) {
          this.hoverGraphics = this.add.graphics({ lineStyle: { width: 2, color: 0xffffff, alpha: 0.8 } });
          this.hoverGraphics.setDepth(5); // Ensure it's above rendered galaxies but below main UI
        }
        this.hoverGraphics.clear();
        this.hoverGraphics.strokeCircle(galaxy.x, galaxy.y, galaxy.radius + 3); // Slightly larger circle for hover
      });

      zone.on('pointerout', () => {
        if (this.hoverGraphics) {
          this.hoverGraphics.clear();
        }
      });
    });

    // UI Elements - Ensure they are added after galaxy zones or manage depth carefully
    // const { width, height } = this.scale; // Already defined above

    // Time Slider Placeholder
    this.add.text(width - 220, 30, 'Time Slider:', { fontSize: '16px', color: '#ffffff' }).setOrigin(0, 0.5);
    const timeSliderGraphics = this.add.graphics();
    timeSliderGraphics.fillStyle(0x555555, 1); // Track color
    timeSliderGraphics.fillRect(width - 220, 50, 180, 10); // Track
    timeSliderGraphics.fillStyle(0xffffff, 1); // Thumb color
    timeSliderGraphics.fillRect(width - 220 + (180 * 0.5) - 5 , 45, 10, 20); // Thumb (centered)
    this.add.text(width - 220, 70, '0.1x', { fontSize: '12px', color: '#ffffff' });
    this.add.text(width - 220 + 180, 70, '100x', { fontSize: '12px', color: '#ffffff' }).setOrigin(1,0);


    // Codex Button Placeholder
    const codexButtonX = width - 100;
    const codexButtonY = height - 50;
    // Remove old graphics:
    // const codexButtonGraphics = this.add.graphics();
    // codexButtonGraphics.fillStyle(0xdddddd, 1);
    // codexButtonGraphics.fillRoundedRect(codexButtonX - 60, codexButtonY - 25, 120, 50, 10);
    // Old text: this.add.text(codexButtonX, codexButtonY, 'CODEX', { ... })

    const codexButton = this.add.text(codexButtonX, codexButtonY, 'CODEX', {
        fontSize: '24px',
        fontStyle: 'bold',
        color: '#111111',
        backgroundColor: '#dddddd',
        padding: { x: 20, y: 10 },
        // fontFamily: 'Kenney Blocks', // If using custom font
    })
    .setOrigin(0.5)
    .setInteractive({ useHandCursor: true })
    .on('pointerdown', () => {
        this.sound.play(KenneyAudio.UI_CLICK.key, { volume: 0.7 }); // Play SFX
        console.log('UniverseScene: Codex button clicked. Transitioning to CodexScene.');
        this.scene.start('CodexScene');
    })
    .on('pointerover', () => {
        codexButton.setBackgroundColor('#ffffff');
        codexButton.setColor('#000000');
    })
    .on('pointerout', () => {
        codexButton.setBackgroundColor('#dddddd');
        codexButton.setColor('#111111');
    });
    codexButton.setScrollFactor(0).setDepth(50);

    // Tech Tree Button
    const techTreeButtonX = width - 280; // Positioned to the left of the Codex button
    const techTreeButtonY = height - 50; // Same Y as Codex button

    const techTreeButton = this.add.text(techTreeButtonX, techTreeButtonY, 'TECH', {
        fontSize: '24px',
        fontStyle: 'bold',
        color: '#111111',
        backgroundColor: '#add8e6', // Light blue color
        padding: { x: 20, y: 10 },
        // fontFamily: 'Kenney Blocks',
    })
    .setOrigin(0.5)
    .setInteractive({ useHandCursor: true })
    .on('pointerdown', () => {
        this.sound.play(KenneyAudio.UI_CLICK.key, { volume: 0.7 }); // Play SFX
        console.log('UniverseScene: Tech Tree button clicked. Transitioning to TechTreeScene.');
        this.scene.start('TechTreeScene');
    })
    .on('pointerover', () => {
        techTreeButton.setBackgroundColor('#cceeff'); // Lighter blue on hover
        techTreeButton.setColor('#000000');
    })
    .on('pointerout', () => {
        techTreeButton.setBackgroundColor('#add8e6');
        techTreeButton.setColor('#111111');
    });
    techTreeButton.setScrollFactor(0).setDepth(50);


    // Quests Placeholder
    this.add.text(30, height - 100, 'Quests:\n- Explore the cosmos\n- Find the legendary space llama', {
        fontSize: '16px',
        color: '#ffffff',
        align: 'left',
        wordWrap: { width: 300 }
    }).setOrigin(0, 1); // Align to bottom-left for quests text

    // Active Scene Text - moved down to ensure it's on top of other UI elements if needed.
    // this.add.text(10, 10, 'UniverseScene Active', { color: '#ffffff', fontSize: '16px' });
    // The 'UniverseScene Active' text is now at the top of create() and has high depth.

    console.log('UniverseScene: Basic UI elements added.');

    // Play background music if not already playing
    // Check if sound is decoded and ready, or handle it via an event if necessary
    // For simplicity, we assume it will be ready after a short delay or by the time create() finishes.
    if (!this.sound.get(KenneyAudio.MUSIC_AMBIENT_SPACE.key)?.isPlaying) {
        this.sound.play(KenneyAudio.MUSIC_AMBIENT_SPACE.key, {
            loop: true,
            volume: 0.3 // Adjust volume as needed
        });
        console.log('UniverseScene: Playing background music.');
    }
  }

  /**
   * Called every frame. Manages time-based cosmic event triggering.
   * @param time - The current time.
   * @param delta - The delta time in ms since the last frame.
   */
  update(time: number, delta: number) {
    // Event triggering logic
    this.timeSinceLastEvent += delta;

    if (this.timeSinceLastEvent > this.eventInterval) {
      this.timeSinceLastEvent = 0; // Reset timer
      // Add a random factor so it's not always exactly on interval
      if (Math.random() < 0.5) { // 50% chance to trigger after interval is met
        this.triggerRandomCosmicEvent();
      }
    }
    // console.log('UniverseScene update:', time, delta);
  }

  /**
   * Triggers a random cosmic event from a predefined list.
   * It constructs the event data and then calls to display it.
   */
  private triggerRandomCosmicEvent(): void {
    const eventTypes = [
      { type: 'SUPERNOVA_WARNING', desc: 'Energy readings indicate an imminent supernova in sector Gamma-7!' },
      { type: 'ANOMALY_DETECTED', desc: 'Unusual spacetime distortion detected near the Kepler Nebula.' },
      { type: 'TRADE_CARAVAN_SPOTTED', desc: 'A rare Xylar trade caravan has been spotted. They might have unique artefacts!' },
      { type: 'PIRATE_ACTIVITY_INCREASE', desc: 'Increased pirate activity reported in the Orion Spur. Travel with caution!'}
    ];
    const randomChoice = eventTypes[Math.floor(Math.random() * eventTypes.length)];

    const eventData: CosmicEventData = {
      id: `event_${new Date().getTime()}`, // Simple unique ID
      eventType: randomChoice.type,
      description: randomChoice.desc,
      duration: 5000 // ms for notification to show
    };

    console.log(`Cosmic Event Triggered: ${eventData.eventType} - ${eventData.description}`);
    this.displayEventNotification(eventData);
  }

  /**
   * Displays a cosmic event notification on the screen for a limited duration.
   * Manages clearing old notifications and timers.
   * @param eventData - The data for the cosmic event to display.
   */
  private displayEventNotification(eventData: CosmicEventData): void {
    // Clear any existing notification and its timer
    if (this.activeEventNotification) {
      this.activeEventNotification.destroy();
      this.activeEventNotification = undefined;
    }
    if (this.notificationTimer) {
      this.notificationTimer.remove(false);
      this.notificationTimer = undefined;
    }

    const { width } = this.cameras.main;
    this.activeEventNotification = this.add.text(
      width / 2,
      70, // Position below main title/top UI
      `EVENT: ${eventData.description}`,
      {
        fontSize: '18px',
        color: '#FFD700', // Gold color for events
        backgroundColor: 'rgba(0,0,0,0.7)',
        padding: { x: 15, y: 8 },
        wordWrap: { width: width * 0.7 },
        align: 'center'
      }
    )
    .setOrigin(0.5, 0.5)
    .setScrollFactor(0)
    .setDepth(200); // Ensure it's on top of most things

    // Set a timer to remove the notification
    this.notificationTimer = this.time.delayedCall(eventData.duration || 5000, () => {
      if (this.activeEventNotification) {
        this.activeEventNotification.destroy();
        this.activeEventNotification = undefined;
      }
      this.notificationTimer = undefined; // Clear the timer reference
    });
  }
}
