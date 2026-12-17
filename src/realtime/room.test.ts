import { beforeEach, describe, expect, it } from 'vitest';
import { Room } from './room';

describe('Room', () => {
  let room: Room;

  beforeEach(() => {
    room = new Room({ width: 5, height: 5 }, { x: 2, y: 2 });
  });

  it('adds a player at the spawn point, facing down', () => {
    const player = room.join('p1', 'Pedro');

    expect(player).toEqual({ id: 'p1', name: 'Pedro', x: 2, y: 2, facing: 'down' });
    expect(room.list()).toHaveLength(1);
  });

  it('replaces the player when the id is already in the room', () => {
    room.join('p1', 'Pedro');
    const player = room.join('p1', 'Alice');

    expect(player).toEqual({ id: 'p1', name: 'Alice', x: 2, y: 2, facing: 'down' });
    expect(room.list()).toHaveLength(1);
  });

  it('removes a player from the room and returns true', () => {
    room.join('p1', 'Pedro');
    const left = room.leave('p1');

    expect(left).toBe(true);
    expect(room.list()).toHaveLength(0);
  });

  it('leave returns false for an unknown id', () => {
    room.join('p1', 'Pedro');
    const left = room.leave('p2');

    expect(left).toBe(false);
    expect(room.list()).toHaveLength(1);
  });

  it('moves a player in the room', () => {
    room.join('p1', 'Pedro');
    const movedPlayer = room.move('p1', 'up');

    expect(movedPlayer).toEqual({ id: 'p1', name: 'Pedro', x: 2, y: 1, facing: 'up' });
  });

  it('returns undefined when moving an unknown player', () => {
    const movedPlayer = room.move('p2', 'up');

    expect(movedPlayer).toBeUndefined();
  });

  it('moving against the edge keeps the position but changes facing', () => {
    const edgeRoom = new Room({ width: 5, height: 5 }, { x: 2, y: 0 });
    edgeRoom.join('p1', 'Pedro');
    const movedPlayer = edgeRoom.move('p1', 'up');

    expect(movedPlayer).toEqual({ id: 'p1', name: 'Pedro', x: 2, y: 0, facing: 'up' });
  });

  it('turn changes the facing and keeps the position', () => {
    room.join('p1', 'Pedro');
    const turnedPlayer = room.turn('p1', 'left');

    expect(turnedPlayer).toEqual({ id: 'p1', name: 'Pedro', x: 2, y: 2, facing: 'left' });
  });

  it('turn returns undefined for an unknown id', () => {
    const turnedPlayer = room.turn('p2', 'left');

    expect(turnedPlayer).toBeUndefined();
  });

  it('list returns every player in the room', () => {
    room.join('p1', 'Pedro');
    room.join('p2', 'Alice');

    expect(room.list()).toEqual([
      { id: 'p1', name: 'Pedro', x: 2, y: 2, facing: 'down' },
      { id: 'p2', name: 'Alice', x: 2, y: 2, facing: 'down' },
    ]);
  });
});
