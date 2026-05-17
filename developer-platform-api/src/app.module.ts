import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { BullModule } from "@nestjs/bull";
import { AdminModule } from "./admin/admin.module";
import { AuthModule } from "./auth/auth.module";
import { MessagingModule } from "./messaging/messaging.module";
import { PortfolioModule } from "./portfolio/portfolio.module";
import { DatabaseModule } from "./database/database.module";
import { RecruiterModule } from "./recruiter/recruiter.module";
import { UsersModule } from "./users/users.module";
import { ThemesModule } from "./themes/themes.module";
import { CommonModule } from "./common/common.module";
import { getRedisUrl } from "./common/config/redis.config";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: [".env.local", ".env"],
    }),
    BullModule.forRoot({
      redis: getRedisUrl(),
      defaultJobOptions: {
        attempts: 3,
        backoff: {
          type: 'exponential',
          delay: 2000,
        },
        removeOnComplete: {
          age: 3600,
        },
        removeOnFail: {
          age: 86400,
        },
      },
    }),
    CommonModule,
    DatabaseModule,
    AdminModule,
    AuthModule,
    MessagingModule,
    PortfolioModule,
    RecruiterModule,
    UsersModule,
    ThemesModule,
  ],
})
export class AppModule {}
