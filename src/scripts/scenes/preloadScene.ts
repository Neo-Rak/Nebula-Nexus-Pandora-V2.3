import { KenneyFonts, KenneyParticles, KenneyIsoTiles, KenneyAudio } from '../kenneyAssets';

export default class PreloadScene extends Phaser.Scene {
  constructor() {
    super({ key: 'PreloadScene' })
  }

  preload() {
    this.load.image('phaser-logo', 'assets/img/phaser-logo.png'); // Existing asset

    // Load particle assets
    this.load.image(KenneyParticles.STAR_TINY.key, KenneyParticles.STAR_TINY.path);
    this.load.image(KenneyParticles.SMOKE_WHITE.key, KenneyParticles.SMOKE_WHITE.path);
    console.log('Preloading particle assets...');

    // Load isometric tile assets
    this.load.image(KenneyIsoTiles.GRASS_BLOCK.key, KenneyIsoTiles.GRASS_BLOCK.path);
    this.load.image(KenneyIsoTiles.WATER_BLOCK.key, KenneyIsoTiles.WATER_BLOCK.path);
    console.log('Preloading isometric tile assets...');

    // Load audio assets
    this.load.audio(KenneyAudio.UI_CLICK.key, KenneyAudio.UI_CLICK.path);
    this.load.audio(KenneyAudio.MUSIC_AMBIENT_SPACE.key, KenneyAudio.MUSIC_AMBIENT_SPACE.path);
    console.log('Preloading audio assets...');

    console.log(`Font ${KenneyFonts.KENNEY_BLOCKS.key} should be available via CSS.`);
  }

  create() {
    this.scene.start('UniverseScene')

    /**
     * This is how you would dynamically import the mainScene class (with code splitting),
     * add the mainScene to the Scene Manager
     * and start the scene.
     * The name of the chunk would be 'mainScene.chunk.js
     * Find more about code splitting here: https://webpack.js.org/guides/code-splitting/
     */
    // let someCondition = true
    // if (someCondition)
    //   import(/* webpackChunkName: "mainScene" */ './mainScene').then(mainScene => {
    //     this.scene.add('MainScene', mainScene.default, true)
    //   })
    // else console.log('The mainScene class will not even be loaded by the browser')
  }
}
