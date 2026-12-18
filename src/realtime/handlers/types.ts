import type { WebSocket } from 'ws';
import type { ClientMessage } from '@/protocol';
import type { Room } from '@/realtime/room';
import type { Transport } from '@/realtime/transport';

// Per-connection state. playerId is null until the client says hello.
export type Session = {
  playerId: string | null;
};

export type HandlerContext = {
  socket: WebSocket;
  session: Session;
  room: Room;
  transport: Transport;
};

export type Handler<T extends ClientMessage> = (ctx: HandlerContext, message: T) => void;
