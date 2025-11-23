export enum CameraId {
  CAM1 = 'Stage Room',
  CAM2 = 'Dining Area',
  CAM3 = 'West Hallway',
  CAM4 = 'East Hallway',
  CAM5 = 'Backstage',
  CAM6 = 'Supply Closet',
  CAM7 = 'Kitchen',
  CAM8 = 'Office Corner',
}

export enum AnimatronicType {
  FREDDY = 'Freddy',
  BONNIE = 'Bonnie',
  CHICA = 'Chica',
}

export enum GamePhase {
  SETUP = 'SETUP',
  GENERATING = 'GENERATING',
  PLAYING = 'PLAYING',
  GAMEOVER = 'GAMEOVER',
  WIN = 'WIN',
}

export interface GeneratedAssets {
  office: string | null;
  cameras: Record<string, string>; // Map CameraId to base64 image
  animatronics: Record<string, string>; // Map AnimatronicType to base64 image
}

export interface GameState {
  power: number; // 0-100
  time: number; // 0-6 (represents 12AM to 6AM)
  leftDoorClosed: boolean;
  rightDoorClosed: boolean;
  leftLightOn: boolean;
  rightLightOn: boolean;
  currentCamera: string;
  isCameraOpen: boolean;
  animatronics: {
    [key in AnimatronicType]: {
      location: string; // CameraId or 'OFFICE' or 'DOOR_LEFT' etc
      difficulty: number; // 1-20
    };
  };
}