import { toPlayerState } from '@/modules/player/player.resource';
import { PROTOCOL_VERSION, type HelloMessage } from '@/protocol';
import type { Handler } from './types';

export const helloHandler: Handler<HelloMessage> = (ctx, message) => {
  if (!ctx.session.playerId) {
    ctx.transport.send(ctx.socket, {
      type: 'error',
      message: 'You must be logged in to send a hello message.',
    });
    return;
  }

  if (message.version !== PROTOCOL_VERSION) {
    ctx.transport.send(ctx.socket, {
      type: 'error',
      message: `Protocol version mismatch. Expected ${PROTOCOL_VERSION}, but got ${message.version}.`,
    });
    return;
  }

  const player = ctx.room.join(ctx.session.playerId, message.name);
  ctx.transport.add(ctx.session.playerId, ctx.socket);
  ctx.transport.send(ctx.socket, {
    type: 'welcome',
    selfId: player.id,
    players: ctx.room.list().map(toPlayerState),
  });

  ctx.transport.broadcast(
    {
      type: 'join',
      player: toPlayerState(player),
    },
    ctx.session.playerId,
  );
};
