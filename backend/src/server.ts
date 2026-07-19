import { createApp } from './app.js';
import { connectDatabase, disconnectDatabase } from './config/database.js';
import { env } from './config/env.js';
import { logger } from './infrastructure/logger.js';

const start = async (): Promise<void> => {
  await connectDatabase();
  const server = createApp().listen(env.port, () => logger.info(`API listening on port ${env.port}`));
  const shutdown = async (): Promise<void> => { server.close(async () => { await disconnectDatabase(); process.exit(0); }); };
  process.on('SIGTERM', shutdown); process.on('SIGINT', shutdown);
};
start().catch((error: unknown) => { logger.error('Unable to start server', { error }); process.exit(1); });
