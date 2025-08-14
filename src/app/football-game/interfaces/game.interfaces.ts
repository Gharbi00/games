export interface GameAsset {
  name: string;
  url: string;
  visible?: boolean;
  clickable?: boolean;
  x?: number;
  y?: number;
}

export interface GameDisplaySettings {
  backgroundColor: string | boolean;
  fontColorLoading: string;
  touchColor: string;
  fontColorLoadingError: string;
  touchMeColor: string;
  fontColorMenu: string;
  scoreColor: string;
  scoreBestColor: string;
}

export interface Touch {
  x: number;
  y: number;
  startX?: number;
  startY?: number;
  touched?: boolean;
}

export interface Mouse {
  x: number;
  y: number;
  width: number;
  height: number;
  dir: boolean | string;
  pageX?: number;
  pageY?: number;
}

export interface Sprite {
  x: number;
  y: number;
  width: number;
  height: number;
  name: string;
  file: any;
  type: string;
  frame: number;
  frameMaxTime: number;
  frameTime: number;
  rotation: number;
  angle: number;
  centerX: number;
  centerY: number;
  shadowOffsetX: number;
  shadowOffsetY: number;
  visible?: boolean;
  clickable?: boolean;
  render?: () => void;
  update?: () => void;
}

export interface Sound {
  audio: HTMLAudioElement;
  played: boolean;
  action: boolean;
  playLoop: () => void;
  play: () => void;
  stop: () => void;
}

export interface GameStateInfo {
  loaded: boolean;
  started: boolean;
  paused: boolean;
  gameOver: boolean;
  state: 'loading' | 'menu' | 'playing' | 'paused' | 'gameOver';
}

export interface LanguageData {
  [key: string]: {
    [key: string]: string;
  };
}

export interface PhysicsBody {
  position: { x: number; y: number };
  velocity: { x: number; y: number };
  angle: number;
  label: string;
}

export interface PhysicsConfig {
  gravity: number;
  wallSize: number;
  ballRadius: number;
  ballFriction: number;
  ballRestitution: number;
}

export interface InputEvent {
  type: 'mouse' | 'touch';
  x: number;
  y: number;
  isPressed: boolean;
  target?: string;
}

export interface GameConfig {
  baseWidth: number;
  baseHeight: number;
  maxFPS: number;
  gameTitle: string;
  localStoragePrefix: string;
  nameFont: string;
  wallSize: number;
  physics: PhysicsConfig;
}
