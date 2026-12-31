// Asset path manifest. Files live under /public/assets and are generated
// via PixelLab AI. Components degrade gracefully if a file is missing.
//
// All paths are prefixed with the deploy base path (e.g. "/PixelWeddingPage"
// on GitHub Pages) so they resolve correctly when the site is served from a
// subfolder. Locally NEXT_PUBLIC_BASE_PATH is empty, so paths stay at root.
const bp = process.env.NEXT_PUBLIC_BASE_PATH || "";
const a = (p: string) => `${bp}${p}`;

export const props = {
  tree: a("/assets/props/tree.png"),
  lamp: a("/assets/props/lamp.png"),
  bench: a("/assets/props/bench.png"),
  cottage: a("/assets/props/cottage.png"),
  palm: a("/assets/props/palm.png"),
  arch: a("/assets/props/arch.png"),
  bush: a("/assets/props/bush.png"),
  cafe: a("/assets/props/cafe.png"),
  cafeTable: a("/assets/props/cafe-table.png"),
  umbrella: a("/assets/props/umbrella.png"),
  ring: a("/assets/props/ring.png"),
  bouquet: a("/assets/props/bouquet.png"),
  minimap: a("/assets/props/minimap.png"),
  cloud: a("/assets/props/cloud.png"),
  // Chapter-specific scenery.
  izakaya: a("/assets/props/izakaya.png"), // restaurante japonês (Cap. II)
  sushiTable: a("/assets/props/sushi-table.png"),
  chalet: a("/assets/props/chalet.png"), // Campos do Jordão (Cap. IV)
  pine: a("/assets/props/pine.png"),
  firepit: a("/assets/props/firepit.png"),
};

export const characters = {
  // Side profile (facing right) — used for the walking journey.
  groom: a("/assets/characters/groom.png"),
  bride: a("/assets/characters/bride.png"),
  // Front-facing — used for the standing hero pose.
  groomFront: a("/assets/characters/groom-south.png"),
  brideFront: a("/assets/characters/bride-south.png"),
  // Friends who introduced the couple (Cap. I).
  felipe: a("/assets/characters/felipe.png"),
  mariana: a("/assets/characters/mariana.png"),
};

export const tiles = {
  grass: a("/assets/tiles/grass.png"),
  sand: a("/assets/tiles/sand.png"),
  cobblestone: a("/assets/tiles/cobblestone.png"),
};

export const audio = {
  ambient: a("/audio/ambient.mp3"),
};
