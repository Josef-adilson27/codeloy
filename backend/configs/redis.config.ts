import { registerAs } from '@nestjs/config';

export default registerAs('redis', () => ({
  host: process.env.REDIS_HOST,
  port: process.env.REDIS_PORT,
  password: process.env.REDIS_PASSWORD,
  db: process.env.REDIS_DB,
  keyPrefix: process.env.REDIS_KEY_PREFIX,
  retryDelay: process.env.REDIS_RETRY_DELAY,
  retryAttempts: process.env.REDIS_RETRY_ATTEMPTS
}));
