import { Injectable, Inject, Logger } from '@nestjs/common';
import * as redis from 'redis';
import { REDIS_CLIENT } from '../providers/redis.providers';
import { redisCacheConfig, redisKeyPrefixes } from '../config/redis.config';

export type RedisClient = ReturnType<typeof redis.createClient>;

/**
 * Rate Limiter Service
 * Implements sliding window rate limiting using Redis counters
 * Supports: message sending, API searches, typing events
 */
@Injectable()
export class RateLimiterService {
  private readonly logger = new Logger('RateLimiterService');

  constructor(
    @Inject(REDIS_CLIENT) private readonly redisClient: RedisClient,
  ) {}

  /**
   * Check if an action is allowed within rate limit
   */
  async checkRateLimit(
    userId: string,
    action: 'message' | 'search' | 'typing',
    limit: number,
    windowSeconds: number,
  ): Promise<boolean> {
    const key = this.getKey(userId, action);
    const now = Math.floor(Date.now() / 1000);

    try {
      // Get current count within window
      const results = await this.redisClient.zRangeByScore(
        key,
        now - windowSeconds,
        now,
      );

      const count = results ? results.length : 0;

      if (count < limit) {
        // Allow and add timestamp
        const memberName = `${now}-${Math.random()}`;
        await this.redisClient.zAdd(key, { score: now, value: memberName });
        await this.redisClient.expire(key, windowSeconds + 60);
        return true;
      } else {
        this.logger.warn(
          `Rate limit exceeded for ${userId} (${action}): ${count}/${limit}`,
        );
        return false;
      }
    } catch (error) {
      const err = error as Error;
      this.logger.error(`Rate limit check error: ${err.message}`);
      return true; // Default to allow if Redis fails
    }
  }

  /**
   * Get rate limit status for a user
   */
  async getRateLimitStatus(
    userId: string,
    action: 'message' | 'search' | 'typing',
    windowSeconds: number,
  ): Promise<number> {
    const key = this.getKey(userId, action);
    const now = Math.floor(Date.now() / 1000);

    try {
      const results = await this.redisClient.zRangeByScore(
        key,
        now - windowSeconds,
        now,
      );
      return results ? results.length : 0;
    } catch (error) {
      const err = error as Error;
      this.logger.error(`Get rate limit status error: ${err.message}`);
      return 0;
    }
  }

  /**
   * Reset rate limit for a user (admin only)
   */
  async resetRateLimit(
    userId: string,
    action: 'message' | 'search' | 'typing',
  ): Promise<void> {
    const key = this.getKey(userId, action);

    try {
      await this.redisClient.del(key);
      this.logger.log(`Rate limit reset for ${userId} (${action})`);
    } catch (error) {
      const err = error as Error;
      this.logger.error(`Reset rate limit error: ${err.message}`);
      throw error;
    }
  }

  /**
   * Private method to get Redis key for a given action
   */
  private getKey(userId: string, action: string): string {
    switch (action) {
      case 'message':
        return redisKeyPrefixes.messageRateLimit(userId);
      case 'search':
        return redisKeyPrefixes.searchRateLimit(userId);
      case 'typing':
        return redisKeyPrefixes.typingRateLimit(userId);
      default:
        return `ratelimit:${action}:${userId}`;
    }
  }
}
