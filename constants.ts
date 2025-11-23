import { CameraId, AnimatronicType } from './types';

export const PROMPTS = {
  OFFICE: `First-person view of a cluttered security guard office at night. 1990s retro technology. 
  A metal desk with a small fan, scattered papers, and a soda cup. 
  Two dark open doorways on the far left and right. 
  Cables hanging from the ceiling. 
  Atmosphere: Dark, claustrophobic, gritty, horror, low key lighting, 3d render style, grainy CCTV texture.`,

  ROOM_BASE: `Security camera feed of a horror pizza restaurant. 
  Grainy, low quality, night vision green tint, scanlines. 
  Empty, eerie, abandoned atmosphere. 
  Style: Photorealistic 3D render, VHS quality.`,

  ANIMATRONIC_BASE: `Full body character portrait of a horror animatronic robot. 
  Withered fur, glowing eyes, menacing stance. 
  Spotlight lighting against a pure black background. 
  Style: 3D render, hyper-detailed horror.`,
};

export const ROOM_DESCRIPTIONS: Record<string, string> = {
  [CameraId.CAM1]: "A show stage with red curtains. Empty microphone stand.",
  [CameraId.CAM2]: "A large dining area with rows of party tables and party hats. Chequered floor.",
  [CameraId.CAM3]: "A dark hallway with checkered flooring stretching into darkness. Posters on wall.",
  [CameraId.CAM4]: "A narrow corridor with papers pasted on the walls. Wires hanging.",
  [CameraId.CAM5]: "Backstage room filled with spare animatronic parts and heads on shelves. Creepy.",
  [CameraId.CAM6]: "A cramped supply closet with shelves of cleaning supplies and a broom.",
  [CameraId.CAM7]: "A messy industrial kitchen with pots, pans, and tiled walls. Audio only usually but show visual here.",
  [CameraId.CAM8]: "A blind corner view looking just outside the office door.",
};

export const ANIMATRONIC_DESCRIPTIONS: Record<string, string> = {
  [AnimatronicType.FREDDY]: "Brown bear animatronic with a top hat and bowtie.",
  [AnimatronicType.BONNIE]: "Purple bunny animatronic with long ears and a red guitar.",
  [AnimatronicType.CHICA]: "Yellow chicken animatronic with a bib that says 'LET'S EAT'.",
};

export const INITIAL_POWER = 100;
export const HOUR_LENGTH_MS = 45000; // 45 seconds per game hour
export const POWER_DRAIN_RATE_MS = 3000; // Base drain rate