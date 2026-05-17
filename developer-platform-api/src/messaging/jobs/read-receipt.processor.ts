import { Processor, Process, InjectQueue } from '@nestjs/bull';
import { Logger } from '@nestjs/common';
import { Job, Queue } from 'bull';
import { MessagingService } from '../messaging.service';
import { QUEUES } from '../../common/config/bull.config';

/**
 * Bull Processor for batched read receipt updates
 * Collects read receipt events over a 5-second window and updates DB in bulk
 */
@Processor(QUEUES.READ_RECEIPTS)
export class ReadReceiptProcessor {
  private readonly logger = new Logger('ReadReceiptProcessor');

  constructor(
    private readonly messagingService: MessagingService,
    @InjectQueue(QUEUES.READ_RECEIPTS)
    private readonly readReceiptQueue: Queue,
  ) {}

  @Process()
  async handle(job: Job) {
    const { messageIds, userId } = job.data;

    try {
      if (!messageIds || messageIds.length === 0) {
        return { success: true, markedCount: 0 };
      }

      // Batch mark all messages as read in DB
      const count = await this.messagingService.markMessageBatchAsRead(
        messageIds,
        userId,
      );

      this.logger.log(
        `Marked ${count} messages as read for user ${userId}`,
      );

      return { success: true, markedCount: count };
    } catch (error) {
      const err = error as Error;
      this.logger.error(`Error processing read receipts: ${err.message}`);
      throw error; // Bull will retry based on config
    }
  }
}
