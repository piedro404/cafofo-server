import type { PlayerState } from '@/protocol';
import type { Player } from './player';

export function toPlayerState(player: Player): PlayerState {
  return {
    id: player.id,
    name: player.name,
    x: player.x,
    y: player.y,
    facing: player.facing,
  };
}
