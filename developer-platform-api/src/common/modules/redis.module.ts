import { Module, Global } from '@nestjs/common';
import { redisProviders } from '../providers/redis.providers';

/**
 * Global Redis Module
 * Provides Redis clients to all modules in the application
 */
@Global()
@Module({
  providers: redisProviders,
  exports: redisProviders,
})
export class RedisModule {}
