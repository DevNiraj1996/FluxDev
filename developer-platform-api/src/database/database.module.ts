import { Global, Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import {
  User,
  DeveloperProfile,
  Project,
  Conversation,
  Message,
  Theme,
  Resume,
} from './entities';
import {
  UserRepository,
  DeveloperProfileRepository,
  ProjectRepository,
  ConversationRepository,
  MessageRepository,
  ThemeRepository,
  ResumeRepository,
} from './repositories';
import { buildTypeOrmConfig } from './typeorm.config';

@Global()
@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) =>
        buildTypeOrmConfig({
          NODE_ENV: configService.get<string>('NODE_ENV'),
          DATABASE_URL: configService.get<string>('DATABASE_URL'),
          DATABASE_HOST: configService.get<string>('DATABASE_HOST'),
          DATABASE_PORT: configService.get<string>('DATABASE_PORT'),
          DATABASE_USER: configService.get<string>('DATABASE_USER'),
          DATABASE_PASSWORD: configService.get<string>('DATABASE_PASSWORD'),
          DATABASE_NAME: configService.get<string>('DATABASE_NAME'),
          TYPEORM_SYNCHRONIZE: configService.get<string>('TYPEORM_SYNCHRONIZE'),
          TYPEORM_LOGGING: configService.get<string>('TYPEORM_LOGGING'),
        }),
    }),
    TypeOrmModule.forFeature([
      User,
      DeveloperProfile,
      Project,
      Conversation,
      Message,
      Theme,
      Resume,
    ]),
  ],
  providers: [
    UserRepository,
    DeveloperProfileRepository,
    ProjectRepository,
    ConversationRepository,
    MessageRepository,
    ThemeRepository,
    ResumeRepository,
  ],
  exports: [
    TypeOrmModule,
    UserRepository,
    DeveloperProfileRepository,
    ProjectRepository,
    ConversationRepository,
    MessageRepository,
    ThemeRepository,
    ResumeRepository,
  ],
})
export class DatabaseModule {}
