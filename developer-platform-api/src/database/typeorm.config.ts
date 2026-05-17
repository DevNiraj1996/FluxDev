import { DataSourceOptions } from 'typeorm';
import * as dotenv from 'dotenv';
import {
  User,
  DeveloperProfile,
  Project,
  Conversation,
  Message,
  Theme,
  Resume,
} from './entities';

const isTsNodeRuntime = Boolean((process as any)[Symbol.for('ts-node.register.instance')]);

export type TypeOrmEnv = {
  NODE_ENV?: string;
  DATABASE_URL?: string;
  DATABASE_HOST?: string;
  DATABASE_PORT?: string;
  DATABASE_USER?: string;
  DATABASE_PASSWORD?: string;
  DATABASE_NAME?: string;
  TYPEORM_SYNCHRONIZE?: string;
  TYPEORM_LOGGING?: string;
};

export const buildTypeOrmConfig = (env: TypeOrmEnv): DataSourceOptions => {
  const isProduction = env.NODE_ENV === 'production';

  // Parse DATABASE_URL if available, otherwise use individual vars
  let dbConfig: Record<string, unknown> = {};

  if (env.DATABASE_URL) {
    // Parse PostgreSQL URL: postgresql://user:password@host:port/database
    const url = new URL(env.DATABASE_URL);
    dbConfig = {
      host: url.hostname,
      port: parseInt(url.port || '5432', 10),
      username: url.username,
      password: url.password,
      database: url.pathname.slice(1), // Remove leading /
    };
  } else {
    dbConfig = {
      host: env.DATABASE_HOST || 'localhost',
      port: parseInt(env.DATABASE_PORT || '5432', 10),
      username: env.DATABASE_USER || 'postgres',
      password: env.DATABASE_PASSWORD || 'postgres',
      database: env.DATABASE_NAME || 'developer_platform',
    };
  }

  return {
    type: 'postgres',
    ...dbConfig,
    entities: [
      User,
      DeveloperProfile,
      Project,
      Conversation,
      Message,
      Theme,
      Resume,
    ],
    migrations: isTsNodeRuntime
      ? ['src/database/migrations/*.ts']
      : ['dist/src/database/migrations/*.js'],
    subscribers: [],
    synchronize: !isProduction && env.TYPEORM_SYNCHRONIZE === 'true',
    logging: env.TYPEORM_LOGGING === 'true',
    ssl: isProduction ? { rejectUnauthorized: false } : false,
  };
};

// Keep env loading for TypeORM CLI usage (migration scripts),
// but app runtime now uses ConfigService via forRootAsync.
dotenv.config({ path: '.env.local' });
dotenv.config({ path: '.env' });

const config: DataSourceOptions = buildTypeOrmConfig(process.env);
export default config;
