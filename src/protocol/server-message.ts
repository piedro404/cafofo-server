import type { PlayerState } from './player-state.js';

export type ServerMessage =
  | { type: 'welcome'; selfId: string; players: PlayerState[] }
  | { type: 'join'; player: PlayerState }
  | { type: 'move'; id: string; x: number; y: number }
  | { type: 'leave'; id: string }
  | { type: 'error'; message: string };
