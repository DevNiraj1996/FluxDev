import { DataSource } from 'typeorm';
import { buildTypeOrmConfig } from './typeorm.config';

const appDataSource = new DataSource(buildTypeOrmConfig(process.env));

export default appDataSource;
