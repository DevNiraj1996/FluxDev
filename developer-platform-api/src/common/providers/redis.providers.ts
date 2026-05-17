import { Provider } from '@nestjs/common';
import * as redis from 'redis';
import { getRedisUrl } from '../config/redis.config';

export const REDIS_CLIENT = 'REDIS_CLIENT';
export const REDIS_PUB_CLIENT = 'REDIS_PUB_CLIENT';

export type RedisClient = ReturnType<typeof redis.createClient>;

/**
 * Redis providers for dependency injection
 * Creates Redis clients for caching, pub/sub operations
 */
export const redisProviders: Provider[] = [
  {
    provide: REDIS_CLIENT,
    useFactory: async (): Promise<RedisClient> => {
      const redisUrl = getRedisUrl();
      const client = redis.createClient({ url: redisUrl });

      client.on('error', (err) => console.error('Redis client error:', err));
      await client.connect();
      console.log('Redis client connected');
      return client;
    },
  },
  {
    provide: REDIS_PUB_CLIENT,
    useFactory: async (): Promise<RedisClient> => {
      const redisUrl = getRedisUrl();
      const pubClient = redis.createClient({ url: redisUrl });

      pubClient.on('error', (err) => console.error('Redis pub client error:', err));
      await pubClient.connect();
      console.log('Redis pub client connected');
      return pubClient;
    },
  },
];
