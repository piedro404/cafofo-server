import type { WebSocket } from 'ws';
import type { ServerMessage } from '@/protocol';

export class Transport {
  private readonly sockets = new Map<string, WebSocket>();

  add(playerId: string, socket: WebSocket): void {
    this.sockets.set(playerId, socket);
  }

  remove(playerId: string): void {
    this.sockets.delete(playerId);
  }

  send(socket: WebSocket, message: ServerMessage): void {
    if (socket.readyState === socket.OPEN) {
      socket.send(JSON.stringify(message));
    }
  }

  broadcast(message: ServerMessage, exceptPlayerId?: string): void {
    for (const [playerId, socket] of this.sockets) {
      if (playerId !== exceptPlayerId) {
        this.send(socket, message);
      }
    }
  }
}
