import type { Direction } from '@/protocol';

export type Position = { x: number; y: number };
export type Bounds = { width: number; height: number };

const STEPS: Record<Direction, Position> = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 },
};

export function nextPosition(from: Position, direction: Direction, bounds: Bounds): Position {
  const step = STEPS[direction];
  return {
    x: Math.max(0, Math.min(bounds.width - 1, from.x + step.x)),
    y: Math.max(0, Math.min(bounds.height - 1, from.y + step.y)),
  };
}
