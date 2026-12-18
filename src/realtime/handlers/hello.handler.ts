import { toPlayerState } from '@/modules/player/player.resource';
import { PROTOCOL_VERSION, type HelloMessage } from '@/protocol';
import type { Handler } from './types';
import { randomUUID } from 'node:crypto';

export const helloHandler: Handler<HelloMessage> = (ctx, message) => {
  if (ctx.session.playerId) {
    ctx.transport.send(ctx.socket, {
      type: 'error',
      message: 'You are already connected to the room.',
    });
    return;
  }

  if (message.version !== PROTOCOL_VERSION) {
    ctx.transport.send(ctx.socket, {
      type: 'error',
      message: `Protocol version mismatch. Expected ${PROTOCOL_VERSION}, but got ${message.version}.`,
    });
    ctx.socket.close();
    return;
  }

  const player = ctx.room.join(randomUUID(), message.name);
  ctx.session.playerId = player.id;
  ctx.transport.add(player.id, ctx.socket);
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
    player.id,
  );
};
