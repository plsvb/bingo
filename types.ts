export enum GameState {
  WELCOME = 'WELCOME',
  SETUP_PLAYERS = 'SETUP_PLAYERS',
  SETUP_SCENARIO = 'SETUP_SCENARIO',
  SETUP_CUSTOM = 'SETUP_CUSTOM',
  CUSTOMIZE = 'CUSTOMIZE',
  PLAYING = 'PLAYING',
  WON = 'WON'
}

export interface BingoTile {
  id: number;
  text: string;
  isMarked: boolean;
  isFreeSpace: boolean;
}

export interface Player {
  id: string;
  name: string;
  tiles: BingoTile[];
  winningLines: number[][];
}

export interface PresetTheme {
  id: string;
  title: string;
  description: string;
  items: string[];
}

export type WinLine = number[]; // Array of indices constituting a win