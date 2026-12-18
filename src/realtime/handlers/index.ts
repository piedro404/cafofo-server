import type { ClientMessage } from '@/protocol';
import { helloHandler } from './hello.handler';
import { moveHandler } from './move.handler';
import { turnHandler } from './turn.handler';
import type { Handler, HandlerContext } from './types';

type HandlerMap = {
  [K in ClientMessage['type']]: Handler<Extract<ClientMessage, { type: K }>>;
};

const handlers: HandlerMap = {
  hello: helloHandler,
  move: moveHandler,
  turn: turnHandler,
};

export function dispatch(ctx: HandlerContext, message: ClientMessage): void {
  const handler = handlers[message.type] as Handler<typeof message>;
  handler(ctx, message);
}
