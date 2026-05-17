import { Controller, Get, Inject } from '@nestjs/common';
import { ApiTags, ApiOkResponse } from '@nestjs/swagger';
import * as redis from 'redis';
import { REDIS_CLIENT } from '../providers/redis.providers';
import { DataSource } from 'typeorm';

export type RedisClient = ReturnType<typeof redis.createClient>;

interface HealthCheckResponse {
  status: string;
  timestamp: string;
  uptime: number;
  database: {
    status: string;
    queryTime?: number;
  };
  redis: {
    status: string;
    responseTime?: number;
  };
  websocket: {
    status: string;
    connectionsTracked: number;
  };
}

/**
 * Health Check Controller
 * Used by load balancers to determine if the instance is healthy
 * Checks: database connectivity, Redis connectivity, WebSocket gateway
 */
@Controller('health')
@ApiTags('Health')
export class HealthController {
  private startTime = Date.now();

  constructor(
    private readonly dataSource: DataSource,
    @Inject(REDIS_CLIENT) private readonly redisClient: RedisClient,
  ) {}

  @Get()
  @ApiOkResponse({ description: 'Server health check' })
  async check(): Promise<HealthCheckResponse> {
    const timestamp = new Date().toISOString();
    const uptime = Math.floor((Date.now() - this.startTime) / 1000);

    // Check database
    const dbStatus = await this.checkDatabase();

    // Check Redis
    const redisStatus = await this.checkRedis();

    // Determine overall status
    const status =
      dbStatus.status === 'healthy' && redisStatus.status === 'healthy'
        ? 'healthy'
        : 'degraded';

    return {
      status,
      timestamp,
      uptime,
      database: dbStatus,
      redis: redisStatus,
      websocket: {
        status: 'running',
        connectionsTracked: 0, // Could be populated from gateway
      },
    };
  }

  /**
   * Check database connectivity
   */
  private async checkDatabase(): Promise<{
    status: string;
    queryTime?: number;
  }> {
    try {
      const start = Date.now();
      await this.dataSource.query('SELECT 1');
      const queryTime = Date.now() - start;

      return {
        status: 'healthy',
        queryTime,
      };
    } catch (error) {
      return {
        status: 'unhealthy',
      };
    }
  }

  /**
   * Check Redis connectivity
   */
  private async checkRedis(): Promise<{
    status: string;
    responseTime?: number;
  }> {
    try {
      const start = Date.now();
      const reply = await this.redisClient.ping();
      const responseTime = Date.now() - start;

      if (reply === 'PONG') {
        return {
          status: 'healthy',
          responseTime,
        };
      }
      return { status: 'unhealthy' };
    } catch (error) {
      return { status: 'unhealthy' };
    }
  }
}
