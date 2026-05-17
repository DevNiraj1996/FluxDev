import { Module, Global } from '@nestjs/common';
import { HealthController } from './controllers/health.controller';
import { RateLimiterService } from './services/rate-limiter.service';
import { RedisModule } from './modules/redis.module';

/**
 * Global Common Module
 * Provides shared services and controllers used across the application
 */
@Global()
@Module({
  imports: [RedisModule],
  controllers: [HealthController],
  providers: [RateLimiterService],
  exports: [RateLimiterService, RedisModule],
})
export class CommonModule {}
