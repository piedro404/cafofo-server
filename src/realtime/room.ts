import type { Player } from '@/modules/player/player';
import { nextPosition, type Bounds, type Position } from '@/modules/player/player.movement';
import type { Direction } from '@/protocol';

export class Room {
  private readonly players = new Map<string, Player>();

  constructor(
    private readonly bounds: Bounds,
    private readonly spawn: Position,
  ) {}

  join(id: string, name: string): Player {
    const player: Player = {
      id,
      name,
      x: this.spawn.x,
      y: this.spawn.y,
      facing: 'down',
    };
    this.players.set(id, player);
    return player;
  }

  leave(id: string): boolean {
    return this.players.delete(id);
  }

  move(id: string, direction: Direction): Player | undefined {
    const player = this.players.get(id);
    if (!player) return undefined;

    const step = nextPosition({ x: player.x, y: player.y }, direction, this.bounds);
    player.x = step.x;
    player.y = step.y;
    player.facing = direction;
    return player;
  }

  turn(id: string, direction: Direction): Player | undefined {
    const player = this.players.get(id);
    if (!player) return undefined;

    player.facing = direction;
    return player;
  }

  list(): Player[] {
    return Array.from(this.players.values());
  }

  getPlayer(id: string): Player | undefined {
    return this.players.get(id);
  }
}
