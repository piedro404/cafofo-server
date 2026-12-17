import { describe, expect, it } from 'vitest';
import { nextPosition } from './player.movement';

const bounds = { width: 5, height: 5 };

describe('nextPosition', () => {
  it('moves one tile to the right', () => {
    const from = { x: 2, y: 2 };
    const direction = 'right';
    const result = nextPosition(from, direction, bounds);
    expect(result).toEqual({ x: 3, y: 2 });
  });

  it('moves one tile to the left', () => {
    const from = { x: 2, y: 2 };
    const direction = 'left';
    const result = nextPosition(from, direction, bounds);
    expect(result).toEqual({ x: 1, y: 2 });
  });

  it('moves one tile up', () => {
    const from = { x: 2, y: 2 };
    const direction = 'up';
    const result = nextPosition(from, direction, bounds);
    expect(result).toEqual({ x: 2, y: 1 });
  });

  it('moves one tile down', () => {
    const from = { x: 2, y: 2 };
    const direction = 'down';
    const result = nextPosition(from, direction, bounds);
    expect(result).toEqual({ x: 2, y: 3 });
  });

  it('does not nextPosition outside the bounds when moving up', () => {
    const from = { x: 0, y: 0 };
    const direction = 'up';
    const result = nextPosition(from, direction, bounds);
    expect(result).toEqual({ x: 0, y: 0 });
  });

  it('does not nextPosition outside the bounds when moving right', () => {
    const from = { x: 4, y: 2 };
    const direction = 'right';
    const result = nextPosition(from, direction, bounds);
    expect(result).toEqual({ x: 4, y: 2 });
  });

  it('does not nextPosition outside the bounds when moving down', () => {
    const from = { x: 2, y: 4 };
    const direction = 'down';
    const result = nextPosition(from, direction, bounds);
    expect(result).toEqual({ x: 2, y: 4 });
  });

  it('does not nextPosition outside the bounds when moving left', () => {
    const from = { x: 0, y: 2 };
    const direction = 'left';
    const result = nextPosition(from, direction, bounds);
    expect(result).toEqual({ x: 0, y: 2 });
  });

  it('does not change the original position object', () => {
    const from = { x: 2, y: 2 };

    const result = nextPosition(from, 'right', bounds);

    expect(from).toEqual({ x: 2, y: 2 }); 
    expect(result).not.toBe(from); 
  });
});
