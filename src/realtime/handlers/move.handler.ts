import type { MoveMessage } from '@/protocol';
import type { Handler } from './types';

export const moveHandler: Handler<MoveMessage> = (ctx, message) => {
  if (!ctx.session.playerId) {
    ctx.transport.send(ctx.socket, {
      type: 'error',
      message: 'Say hello first before sending a move message.',
    });
    return;
  }

  const player = ctx.room.move(ctx.session.playerId, message.direction);
  if (!player) {
    ctx.transport.send(ctx.socket, {
      type: 'error',
      message: 'Failed to move player.',
    });
    return;
  }

  ctx.transport.broadcast(
    {
      type: 'move',
      id: player.id,
      x: player.x,
      y: player.y,
      facing: player.facing,
    },
    ctx.session.playerId,
  );
};
