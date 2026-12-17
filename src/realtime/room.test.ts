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

  it('joining with an id that is already in the room', () => {
    room.join('p1', 'Pedro');
    const player = room.join('p1', 'Alice');

    expect(player).toEqual({ id: 'p1', name: 'Alice', x: 2, y: 2, facing: 'down' });
    expect(room.list()).toHaveLength(1);
  });

  it('removes a player from the room', () => {
    room.join('p1', 'Pedro');
    room.leave('p1');

    expect(room.list()).toHaveLength(0);
  });

  it('leave returns false for an unknown id', () => {
    room.join('p1', 'Pedro');
    room.leave('p2');

    expect(room.list()).toHaveLength(1);
  });

  it('moves a player in the room', () => {
    room.join('p1', 'Pedro');
    const movedPlayer = room.move('p1', 'up');

    expect(movedPlayer).toEqual({ id: 'p1', name: 'Pedro', x: 2, y: 1, facing: 'down' });
  });

  it('returns undefined when moving an unknown player', () => {
    const movedPlayer = room.move('p2', 'up');

    expect(movedPlayer).toBeUndefined();
  });

  it('moving against the edge keeps the position but changes facing', () => {
    room.join('p1', 'Pedro');
    room.move('p1', 'up');
    room.move('p1', 'up');
    const movedPlayer = room.move('p1', 'up');

    expect(movedPlayer).toEqual({ id: 'p1', name: 'Pedro', x: 2, y: 0, facing: 'down' });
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
