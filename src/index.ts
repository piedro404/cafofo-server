import { env } from '@/config/env.js';
import { logger } from '@/config/logger.js';
import { WORLD_HEIGHT, WORLD_WIDTH } from '@/config/world.js';

logger.info(
  { env: env.NODE_ENV, port: env.PORT, world: `${WORLD_WIDTH}x${WORLD_HEIGHT}` },
  'cafofo-server is alive',
);
