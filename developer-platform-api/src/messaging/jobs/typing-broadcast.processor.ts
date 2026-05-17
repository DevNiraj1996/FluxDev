import { Processor, Process, InjectQueue } from '@nestjs/bull';
import { Logger } from '@nestjs/common';
import { Job, Queue } from 'bull';
import { QUEUES } from '../../common/config/bull.config';

/**
 * Bull Processor for typing indicators
 * Deduplicates typing events (if multiple events queued in short time, only broadcast one)
 */
@Processor(QUEUES.TYPING_BROADCAST)
export class TypingBroadcastProcessor {
  private readonly logger = new Logger('TypingBroadcastProcessor');
  private recentTyping = new Map<string, { timestamp: number; count: number }>();

  constructor(
    @InjectQueue(QUEUES.TYPING_BROADCAST)
    private readonly typingQueue: Queue,
  ) {
    // Clean up stale dedup records every 10 seconds
    setInterval(() => {
      const now = Date.now();
      for (const [key, value] of this.recentTyping.entries()) {
        if (now - value.timestamp > 10000) {
          this.recentTyping.delete(key);
        }
      }
    }, 10000);
  }

  @Process()
  async handle(job: Job) {
    const { recipientId, senderId, conversationId, type } = job.data;
    const dedupeKey = `${conversationId}:${senderId}:${recipientId}:${type}`;

    try {
      const existing = this.recentTyping.get(dedupeKey);

      // Deduplicate: if we've broadcast this in last 500ms, skip
      if (existing && Date.now() - existing.timestamp < 500) {
        this.logger.debug(`Skipped duplicate typing event: ${dedupeKey}`);
        return { success: true, deduplicated: true };
      }

      // Track this broadcast
      this.recentTyping.set(dedupeKey, {
        timestamp: Date.now(),
        count: (existing?.count || 0) + 1,
      });

      this.logger.debug(
        `Typing event processed: ${senderId} → ${recipientId} (${type})`,
      );

      return { success: true, deduplicated: false };
    } catch (error) {
      const err = error as Error;
      this.logger.error(`Error processing typing broadcast: ${err.message}`);
      throw error;
    }
  }
}
