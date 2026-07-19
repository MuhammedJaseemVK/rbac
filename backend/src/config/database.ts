import mongoose from 'mongoose';
import { env } from './env.js';
import { logger } from '../infrastructure/logger.js';

export const connectDatabase = async (): Promise<void> => {
  await mongoose.connect(env.mongoUri);
  logger.info('Connected to MongoDB');
};

export const disconnectDatabase = async (): Promise<void> => {
  await mongoose.disconnect();
};
