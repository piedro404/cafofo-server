import type { Server } from 'node:http';
import { WebSocketServer } from 'ws';
import { logger } from '@/config/logger';
import { dispatch } from './handlers';
import type { HandlerContext } from './handlers/types';
import { parseClientMessage } from './parse';
import type { Room } from './room';
import { Transport } from './transport';

const MAX_MESSAGE_BYTES = 4 * 1024;

export function attachRealtime(server: Server, room: Room): void {
  const wss = new WebSocketServer({ server, path: '/ws', maxPayload: MAX_MESSAGE_BYTES });
  const transport = new Transport();

  wss.on('connection', (socket, request) => {
    const ctx: HandlerContext = { socket, session: { playerId: null }, room, transport };

    socket.on('message', (raw) => {
      const message = parseClientMessage(raw);
      if (!message) {
        return;
      }
      dispatch(ctx, message);
    });

    socket.on('close', () => {
      if (ctx.session.playerId) {
        room.leave(ctx.session.playerId);
        transport.remove(ctx.session.playerId);
        transport.broadcast({ type: 'leave', id: ctx.session.playerId });
      }
    });

    socket.on('error', (error) => logger.warn({ error }, 'socket error'));
  });
}
