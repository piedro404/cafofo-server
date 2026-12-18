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

  wss.on('connection', (socket) => {
    const ctx: HandlerContext = { socket, session: { playerId: null }, room, transport };

    socket.on('message', (raw) => {
      const message = parseClientMessage(raw);
      if (!message) {
        transport.send(socket, { type: 'error', message: 'Invalid message.' });
        return;
      }
      if (!ctx.session.playerId && message.type !== 'hello') {
        transport.send(socket, { type: 'error', message: 'Say hello first.' });
        return;
      }
      dispatch(ctx, message);
    });

    socket.on('close', () => {
      const { playerId } = ctx.session;
      if (!playerId) return;

      transport.remove(playerId);
      if (room.leave(playerId)) {
        transport.broadcast({ type: 'leave', id: playerId });
      }
    });

    socket.on('error', (error) => logger.warn({ error }, 'socket error'));
  });
}
