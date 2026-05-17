import { BullModule } from '@nestjs/bull';
import { getRedisUrl } from './redis.config';

/**
 * Bull Queue Configuration for async jobs:
 * - Read receipt batching
 * - Typing event deduplication
 * - Conversation summary updates
 */

export const QUEUES = {
  READ_RECEIPTS: 'read-receipts',
  TYPING_BROADCAST: 'typing-broadcast',
  CONVERSATION_UPDATE: 'conversation-update',
};

/**
 * Bull module configuration for all job queues
 * Connects to Redis for job persistence and processing
 */
export function getBullModuleConfig() {
  const redisUrl = getRedisUrl();

  return BullModule.forRoot({
    redis: redisUrl,
    defaultJobOptions: {
      // Retry failed jobs twice
      attempts: 3,
      backoff: {
        type: 'exponential',
        delay: 2000,
      },
      // Remove job after completion (successful or max retries)
      removeOnComplete: {
        age: 3600, // Remove after 1 hour
      },
      removeOnFail: {
        age: 86400, // Keep failed jobs for 24 hours for debugging
      },
    },
  });
}

/**
 * Individual queue configurations
 */
export function getQueuesConfig() {
  const redisUrl = getRedisUrl();

  return [
    BullModule.registerQueue({
      name: QUEUES.READ_RECEIPTS,
      redis: redisUrl,
      defaultJobOptions: {
        // Batch read receipts together
        delay: 5000, // Wait 5 seconds before processing
        timeout: 10000,
      },
    }),
    BullModule.registerQueue({
      name: QUEUES.TYPING_BROADCAST,
      redis: redisUrl,
      defaultJobOptions: {
        delay: 500, // Slight delay for deduplication
        timeout: 5000,
      },
    }),
    BullModule.registerQueue({
      name: QUEUES.CONVERSATION_UPDATE,
      redis: redisUrl,
      defaultJobOptions: {
        delay: 1000,
        timeout: 15000,
      },
    }),
  ];
}
