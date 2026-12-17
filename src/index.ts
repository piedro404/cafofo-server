import { env } from '@/config/env';
import { logger } from '@/config/logger';
import { WORLD_HEIGHT, WORLD_WIDTH } from '@/config/world';

logger.info(
  { env: env.NODE_ENV, port: env.PORT, world: `${WORLD_WIDTH}x${WORLD_HEIGHT}` },
  'cafofo-server is alive',
);
