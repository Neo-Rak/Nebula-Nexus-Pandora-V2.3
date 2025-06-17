// src/scripts/scenes/TechTreeScene.ts
import Phaser from 'phaser';
import { TechTree, TechNode } from '../systems/TechTree';
import { KenneyAudio } from '../kenneyAssets'; // Import KenneyAudio

export default class TechTreeScene extends Phaser.Scene {
  private techNodesGfx: Phaser.GameObjects.Group; // To hold graphics for nodes

  constructor() {
    super({ key: 'TechTreeScene' });
  }

  /**
   * Creates the Tech Tree scene.
   * Sets up the background, title, retrieves technology data,
   * and renders the visual representation of the tech tree including nodes and dependency lines.
   * Also adds a button to return to the UniverseScene and makes tech nodes interactive.
   */
  create() {
    this.cameras.main.setBackgroundColor('#333344'); // Dark purple-ish background
    const { width, height } = this.cameras.main;

    // Title
    this.add.text(width / 2, 40, 'Cosmic Technologies', {
      fontSize: '32px', color: '#ffffff', fontStyle: 'bold'
    }).setOrigin(0.5).setScrollFactor(0); // Title should also be fixed

    // Retrieve tech nodes
    const allTechs = TechTree.getAllTechs();
    this.techNodesGfx = this.add.group(); // Group for easy management

    // Graphics for lines
    const lineGraphics = this.add.graphics({ lineStyle: { width: 2, color: 0x555566 } });
    // Note: lineGraphics itself won't be added to techNodesGfx unless we want to clear it with the group

    // Draw dependency lines first (so they are behind nodes)
    allTechs.forEach(tech => {
      if (tech.ui) {
        tech.requirements.forEach(reqId => {
          const requiredTech = TechTree.getTech(reqId); // Use getTech to get a single node
          if (requiredTech && requiredTech.ui) { // Check requiredTech and requiredTech.ui
            // Assuming nodeWidth/Height from below for better centering of lines
            const nodeWidth = 200;
            const nodeHeight = 100;
            if (tech.ui) { // Add explicit check
              lineGraphics.strokeLineShape(new Phaser.Geom.Line(
                tech.ui.x + nodeWidth / 2,
                tech.ui.y + nodeHeight / 2,
                requiredTech.ui.x + nodeWidth / 2,
                requiredTech.ui.y + nodeHeight / 2
              ));
            }
          }
        });
      }
    });


    // Display tech nodes
    allTechs.forEach(tech => {
      if (!tech.ui) {
        console.warn(`TechNode ${tech.id} is missing UI coordinates.`);
        return;
      }

      const nodeX = tech.ui.x;
      const nodeY = tech.ui.y;
      const nodeWidth = 200; // Arbitrary width for the node box
      const nodeHeight = 100; // Arbitrary height

      // Updated styling logic
      let statusTextKey = 'Locked';
      let nameColor = '#aaaaaa';
      let bgColor = 0xaa5555;
      let borderColor = 0x888888;

      if (tech.isUnlocked) {
          statusTextKey = 'Unlocked';
          nameColor = '#ffffff';
          bgColor = 0x55aa55; // Green
          borderColor = 0xffffff;
      } else if (TechTree.canUnlock(tech.id)) {
          statusTextKey = 'Available';
          nameColor = '#ffffaa'; // Yellowish for available
          bgColor = 0xaaaa55;   // Yellowish-brown
          borderColor = 0xFFFFaa;
      }
      const statusText = statusTextKey; // statusText was already correct

      // Node background box
      const bgRect = this.add.rectangle(nodeX, nodeY, nodeWidth, nodeHeight, bgColor, 0.7)
        .setOrigin(0, 0)
        .setInteractive({ useHandCursor: true })
        .on('pointerdown', () => {
          this.handleTechNodeClick(tech.id);
        });
      this.techNodesGfx.add(bgRect);

      // Node border
      const borderGraphics = this.add.graphics();
      borderGraphics.lineStyle(2, borderColor, 1);
      borderGraphics.strokeRect(nodeX, nodeY, nodeWidth, nodeHeight);
      this.techNodesGfx.add(borderGraphics);


      // Tech Name
      const nameText = this.add.text(nodeX + 10, nodeY + 10, tech.name, { // Renamed
        fontSize: '16px', color: nameColor, fontStyle: 'bold',
        wordWrap: { width: nodeWidth - 20 }
      });
      this.techNodesGfx.add(nameText);

      // Tech Description
      const descriptionText = this.add.text(nodeX + 10, nodeY + 35, tech.description, { // Renamed
        fontSize: '12px', color: '#dddddd',
        wordWrap: { width: nodeWidth - 20 },
        // maxLines: 2
      });
      this.techNodesGfx.add(descriptionText);

      // Tech Status
      const status = this.add.text(nodeX + nodeWidth - 10, nodeY + nodeHeight - 10, statusText, {
        fontSize: '12px', color: nameColor, fontStyle: 'italic'
      }).setOrigin(1, 1);
      this.techNodesGfx.add(status);

      // Requirements Text (optional, can get cluttered)
      if (tech.requirements.length > 0) {
        const reqLabel = this.add.text(nodeX + 10, nodeY + nodeHeight - 25, `Req: ${tech.requirements.join(', ')}`, {
            fontSize: '10px', color: '#bbbbbb', wordWrap: { width: nodeWidth - 20 }
        }).setOrigin(0, 1);
        this.techNodesGfx.add(reqLabel);
      }
    });

    // Return to Universe Button
    const returnButton = this.add.text(width - 100, height - 40, 'Back to Universe', {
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
    returnButton.setScrollFactor(0);

    // For debugging, reset tech tree on scene entry (optional)
    // TechTree.resetTechTree();
    // console.log("TechTreeScene: Tech tree reset for fresh view.");
  }

  /**
   * Handles click events on a technology node.
   * If the tech is not unlocked, it attempts to unlock it via `TechTree.unlockTech()`.
   * Displays temporary messages for feedback (already unlocked, requirements not met, success).
   * Restarts the scene on successful unlock to refresh the display.
   * @param techId - The ID of the technology node that was clicked.
   */
  private handleTechNodeClick(techId: string): void {
    this.sound.play(KenneyAudio.UI_CLICK.key, { volume: 0.7 }); // Play SFX for tech node click

    const tech = TechTree.getTech(techId);
    if (!tech) {
      console.error(`TechTreeScene: Clicked on non-existent tech with ID: ${techId}`);
      return;
    }

    // Use tech.ui.x and tech.ui.y for positioning the temporary message
    // Ensure ui coordinates exist before trying to use them
    const messageX = tech.ui ? tech.ui.x + 100 : this.cameras.main.width / 2;
    const messageY = tech.ui ? tech.ui.y : this.cameras.main.height / 2;


    if (tech.isUnlocked) {
      console.log(`TechTreeScene: ${tech.name} is already unlocked.`);
      this.showTemporaryMessage(`${tech.name} is already unlocked.`, messageX, messageY);
      return;
    }

    // Attempt to unlock. canUnlock is checked within unlockTech.
    // unlockTech will use the static TechTree.treeData to check and update.
    const unlocked = TechTree.unlockTech(techId);

    if (unlocked) {
      console.log(`TechTreeScene: Successfully unlocked ${tech.name}.`);
      // Refresh the scene to show updated state
      this.scene.restart();
    } else {
      // If not unlocked, it means either requirements not met, or it was already unlocked (checked above)
      // or some other issue. TechTree.unlockTech logs the specific reason.
      this.showTemporaryMessage(`Requirements not met for ${tech.name}.`, messageX, messageY);
    }
  }

  /**
   * Displays a temporary message on the screen, typically near a clicked tech node.
   * The message automatically disappears after a short duration.
   * @param message - The text content of the message to display.
   * @param x - The x-coordinate for the message's center.
   * @param y - The y-coordinate for the message's bottom (message appears above this point).
   */
  private showTemporaryMessage(message: string, x: number, y: number): void {
    const msgText = this.add.text(x, y - 20, message, { // Display slightly above the node's y
      fontSize: '12px',
      color: '#ffdddd',
      backgroundColor: 'rgba(0,0,0,0.8)', // Darker background for better contrast
      padding: {x: 8, y: 4}, // Increased padding
      align: 'center'
    }).setOrigin(0.5, 1); // Origin to bottom-center of text, so it appears above y-20

    this.time.delayedCall(2000, () => {
      if (msgText && msgText.scene) { // Check if text object still exists and is part of a scene
           msgText.destroy();
      }
    });
  }
}
