import { createServer } from 'node:http';
import { env } from '@/config/env';
import { logger } from '@/config/logger';
import { SPAWN, WORLD_HEIGHT, WORLD_WIDTH } from '@/config/world';
import { attachRealtime } from '@/realtime/gateway';
import { Room } from '@/realtime/room';

const server = createServer((req, res) => {
  if (req.url === '/health') {
    res
      .writeHead(200, { 'Content-Type': 'application/json' })
      .end(JSON.stringify({ status: 'ok' }));
    return;
  }
  res.writeHead(404).end();
});

const room = new Room({ width: WORLD_WIDTH, height: WORLD_HEIGHT }, SPAWN);

attachRealtime(server, room);

server.listen(env.PORT, () => {
  logger.info(
    { port: env.PORT, world: `${WORLD_WIDTH}x${WORLD_HEIGHT}` },
    'cafofo-server is alive',
  );
});
