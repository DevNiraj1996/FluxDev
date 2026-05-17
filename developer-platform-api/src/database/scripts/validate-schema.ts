import 'reflect-metadata';
import { DataSource } from 'typeorm';
import typeormConfig from '../typeorm.config';
import {
  User,
  DeveloperProfile,
  Project,
  Conversation,
  Message,
} from '../entities';

async function validateSchema() {
  const appDataSource = new DataSource({
    ...typeormConfig,
    entities: [User, DeveloperProfile, Project, Conversation, Message],
  } as any);

  try {
    await appDataSource.initialize();
    console.log('✓ Database connection established');

    // Get all entities
    const entities = appDataSource.entityMetadatas;
    console.log(`\n✓ Found ${entities.length} entities:`);

    for (const entity of entities) {
      console.log(`  - ${entity.tableName}`);
      const columns = entity.columns;
      for (const column of columns) {
        const constraint = column.isNullable ? 'nullable' : 'required';
        const unique = (column as any).isUnique ? ', unique' : '';
        const primary = column.isPrimary ? ', primary' : '';
        console.log(`    - ${column.propertyName}: ${column.type}${unique}${primary} (${constraint})`);
      }
    }

    console.log('\n✓ Schema validation passed!');
  } catch (error) {
    const err = error as any;
    console.error('✗ Schema validation failed:', err.message);
    process.exit(1);
  } finally {
    await appDataSource.destroy();
  }
}

validateSchema();
