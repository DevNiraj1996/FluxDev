import { Module } from "@nestjs/common";
import { BullModule } from "@nestjs/bull";
import { UsersModule } from "../users/users.module";
import { DatabaseModule } from "../database/database.module";
import { MessagingController } from "./messaging.controller";
import { MessagingService } from "./messaging.service";
import { MessagingGateway } from "./gateways/messaging.gateway";
import { ReadReceiptProcessor } from "./jobs/read-receipt.processor";
import { TypingBroadcastProcessor } from "./jobs/typing-broadcast.processor";
import { RateLimiterService } from "../common/services/rate-limiter.service";
import { redisProviders } from "../common/providers/redis.providers";
import { QUEUES, getQueuesConfig } from "../common/config/bull.config";

@Module({
  imports: [
    UsersModule,
    DatabaseModule,
    BullModule.registerQueue(
      { name: QUEUES.READ_RECEIPTS },
      { name: QUEUES.TYPING_BROADCAST },
      { name: QUEUES.CONVERSATION_UPDATE },
    ),
  ],
  controllers: [MessagingController],
  providers: [
    MessagingService,
    MessagingGateway,
    ReadReceiptProcessor,
    TypingBroadcastProcessor,
    RateLimiterService,
    ...redisProviders,
  ],
  exports: [MessagingService],
})
export class MessagingModule {}