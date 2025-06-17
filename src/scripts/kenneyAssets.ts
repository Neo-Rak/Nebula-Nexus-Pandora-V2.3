// src/scripts/kenneyAssets.ts
export const KenneyParticles = {
  STAR_TINY: {
    key: 'particle_star_tiny',
    // Path relative to index.html (which is in src/)
    path: 'assets/simple-space/PNG/Default/star_tiny.png'
  },
  SMOKE_WHITE: {
    key: 'particle_smoke_white',
    path: 'assets/smoke-particles/PNG/White puff/fx_smoke_01.png'
  }
  // Add more as needed, e.g., UI assets, other particles
};

export const KenneyFonts = {
  KENNEY_BLOCKS: {
    key: 'Kenney Blocks', // This should match the font-family name in CSS
    path: 'assets/fonts/Kenney Blocks.ttf', // Path for reference and @font-face src, relative to index.html
  }
};

export const KenneyIsoTiles = {
  GRASS_BLOCK: {
    key: 'iso_grass_block',
    path: 'assets/isometric-blocks/PNG/Platformer tiles/platformerTile_01.png'
  },
  WATER_BLOCK: {
    key: 'iso_water_block',
    path: 'assets/isometric-blocks/PNG/Platformer tiles/platformerTile_33.png'
  }
  // Add more specific biome tiles later if needed
};

export const KenneyAudio = {
  UI_CLICK: {
    key: 'sfx_ui_click',
    path: 'assets/space-shooter-redux/Bonus/sfx_twoTone.ogg'
  },
  MUSIC_AMBIENT_SPACE: { // Using sfx_laser1 as a placeholder for music
    key: 'music_ambient_placeholder', // Renamed key to reflect it's a placeholder
    path: 'assets/space-shooter-redux/Bonus/sfx_laser1.ogg'
  }
};

// Potentially more categories like KenneyUI, KenneyTiles etc.
