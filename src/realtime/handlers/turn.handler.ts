import type { TurnMessage } from '@/protocol';
import type { Handler } from './types';

export const turnHandler: Handler<TurnMessage> = (ctx, message) => {
  if (!ctx.session.playerId) {
    ctx.transport.send(ctx.socket, {
      type: 'error',
      message: 'Say hello first before sending a turn message.',
    });
    return;
  }

  const player = ctx.room.turn(ctx.session.playerId, message.direction);
  if (!player) {
    ctx.transport.send(ctx.socket, {
      type: 'error',
      message: 'Failed to turn player.',
    });
    return;
  }

  ctx.transport.broadcast(
    {
      type: 'turn',
      id: player.id,
      facing: player.facing,
    },
    ctx.session.playerId,
  );
};
