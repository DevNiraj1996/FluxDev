import { Logger } from '@nestjs/common';
import * as redis from 'redis';

/**
 * Redis Configuration for:
 * - Socket.io adapter (multi-server broadcast)
 * - Message caching
 * - Rate limiting (sliding windows)
 * - Bull job queues
 */

const logger = new Logger('RedisConfig');

export type RedisClient = ReturnType<typeof redis.createClient>;

/**
 * Get Redis connection URL from environment
 */
export function getRedisUrl(): string {
  return process.env.REDIS_URL || 'redis://localhost:6379';
}

/**
 * Create and connect a Redis client
 */
export async function createRedisClient(): Promise<RedisClient> {
  const redisUrl = getRedisUrl();
  const client = redis.createClient({ url: redisUrl });

  client.on('error', (err) => logger.error(`Redis client error: ${err}`));
  client.on('connected', () => logger.log('Redis client connected'));
  client.on('reconnecting', () => logger.warn('Redis client reconnecting'));

  await client.connect();
  return client;
}

/**
 * Redis cache configuration for cacheable operations
 */
export const redisCacheConfig = {
  // Profile cache TTL: 1 hour
  PROFILE_TTL: 3600,

  // Conversation summary cache TTL: 15 minutes
  CONVERSATION_TTL: 900,

  // Search results cache TTL: 5 minutes (keyed by filter hash)
  SEARCH_TTL: 300,

  // User online status cache TTL: 5 minutes
  PRESENCE_TTL: 300,

  // Rate limiting window: 1 hour (3600 seconds)
  RATE_LIMIT_WINDOW: 3600,

  // Rate limit thresholds
  RATE_LIMITS: {
    messages_per_hour: parseInt(process.env.RATE_LIMIT_MESSAGES_PER_HOUR || '100', 10),
    search_per_hour: parseInt(process.env.RATE_LIMIT_SEARCH_PER_HOUR || '1000', 10),
    typing_per_second: 1, // Throttle typing events
  },
};

/**
 * Redis key prefixes for namespacing
 */
export const redisKeyPrefixes = {
  // Cache keys
  profile: (userId: string) => `profile:${userId}`,
  conversation: (conversationId: string) => `conversation:${conversationId}`,
  search: (hash: string) => `search:${hash}`,

  // Rate limiting keys
  messageRateLimit: (userId: string) => `ratelimit:messages:${userId}`,
  searchRateLimit: (userId: string) => `ratelimit:search:${userId}`,
  typingRateLimit: (socketId: string) => `ratelimit:typing:${socketId}`,

  // WebSocket connection tracking
  userConnections: (userId: string) => `connections:${userId}`,
  userPresence: (userId: string) => `presence:${userId}`,

  // Typing indicators
  typing: (conversationId: string) => `typing:${conversationId}`,

  // Read receipt batching
  readReceiptBatch: (userId: string) => `read_receipt_batch:${userId}`,
};
