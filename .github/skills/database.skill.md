# Database Management Skill - TypeORM Operations

## Overview
This skill provides automated assistance for common TypeORM database operations including migrations, seeds, schema validation, and database reset. Use this skill to streamline database management tasks without manual SQL.

## Prerequisites
- NestJS app with TypeORM configured in `src/database/`
- PostgreSQL database available
- Environment variables set: `DATABASE_HOST`, `DATABASE_PORT`, `DATABASE_USER`, `DATABASE_PASSWORD`, `DATABASE_NAME`

---

## Common Tasks & Commands

### 1. **Generate Migration from Schema Changes**
When you modify entities (add/remove properties, change relationships), generate a migration:

```bash
npm run db:migrate:generate
```

**What it does:**
- Compares current TypeORM entities with the database schema
- Generates a migration file in `src/database/migrations/`
- Outputs the migration name (e.g., `migration1715123456789.ts`)

**Next step:** Review the generated migration file and run it with:
```bash
npm run db:migrate:run
```

---

### 2. **Run Pending Migrations**
Execute all migrations that haven't been run yet:

```bash
npm run db:migrate:run
```

**What it does:**
- Connects to PostgreSQL database
- Runs migrations in order (by timestamp)
- Logs success/failure for each migration
- Creates `typeorm_migrations` table if not exists to track migration history

**When to use:** After pulling changes, after generating a new migration, or during fresh database setup.

---

### 3. **Revert Last Migration**
Undo the most recent migration:

```bash
npm run db:migrate:revert
```

**What it does:**
- Reverts the UP migration to DOWN
- Removes migration row from `typeorm_migrations` table
- Useful for fixing mistakes or testing rollback logic

⚠️ **Warning:** Only reverts the last migration. For multiple reverts, run multiple times.

---

### 4. **Seed Database with Test Data**
Populate fresh database with test users, projects, conversations, and messages:

```bash
npm run db:seed
```

**What it does:**
- Connects to database
- Clears all existing data (in dependency order)
- Creates 3 test users: developer, recruiter, admin
- Creates developer profile with skills
- Creates 3 sample projects
- Creates 1 conversation with 4 sample messages
- Logs progress with ✓ checkmarks

**Test credentials after seeding:**
```
developer@example.com / DevelopPassword123!
recruiter@example.com / RecruiterPassword123!
admin@example.com / AdminPassword123!
```

---

### 5. **Reset Database Fresh**
Complete database reset: revert migrations, run them, and reseed:

```bash
npm run db:reset
```

**What it does:**
```
1. Revert all migrations
2. Run migrations again
3. Seed fresh data
```

⚠️ **Destructive:** Deletes all data. Ensure backups exist before running on production.

---

### 6. **Validate Database Schema**
Verify TypeORM entities match PostgreSQL schema:

```bash
npm run db:validate
```

**What it does:**
- Connects to database
- Lists all entities and their columns
- Shows column types, constraints (nullable, unique, primary)
- Validates connection and entity definitions

Sample output:
```
✓ Database connection established

✓ Found 5 entities:
  - users
    - id: uuid, primary (required)
    - email: varchar, unique (required)
    - name: varchar (required)
    - ...
  - projects
    - id: uuid, primary (required)
    - ownerId: uuid (required)
    ...
```

---

## Workflow: Adding a New Entity & Migrating

### Step 1: Create Entity Class
Create a new file in `src/database/entities/` with TypeORM decorators:

```typescript
// src/database/entities/skill.entity.ts
import { Entity, PrimaryGeneratedColumn, Column, ManyToMany, JoinTable } from 'typeorm';
import { DeveloperProfile } from './developer-profile.entity';

@Entity('skills')
export class Skill {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 100, unique: true })
  name: string;

  @ManyToMany(() => DeveloperProfile, profile => profile.skills)
  @JoinTable({ name: 'developer_skills' })
  developers: DeveloperProfile[];
}
```

### Step 2: Register Entity
Add to `src/database/database.module.ts`:

```typescript
@Module({
  imports: [
    TypeOrmModule.forRoot(typeormConfig),
    TypeOrmModule.forFeature([User, DeveloperProfile, Project, Conversation, Message, Skill]), // Add Skill here
  ],
  // ...
})
```

Also export in `src/database/entities/index.ts`:
```typescript
export { Skill } from './skill.entity';
```

### Step 3: Generate Migration
```bash
npm run db:migrate:generate
```
A file like `src/database/migrations/1715123456789-CreateSkill.ts` will be created.

### Step 4: Review Migration
Open the generated file and review DDL (CREATE TABLE statements):
- Verify column names and types match entity
- Check constraints (unique, not null, foreign keys)

### Step 5: Run Migration
```bash
npm run db:migrate:run
```

### Step 6: Create Repository (Optional)
If the entity needs database queries, create a repository in `src/database/repositories/skill.repository.ts`:

```typescript
import { Injectable } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { Skill } from '../entities';

@Injectable()
export class SkillRepository extends Repository<Skill> {
  constructor(private readonly dataSource: DataSource) {
    super(Skill, dataSource.createEntityManager());
  }

  async findByName(name: string): Promise<Skill | null> {
    return this.findOne({ where: { name } });
  }

  async createSkill(name: string): Promise<Skill> {
    const skill = this.create({ name });
    return this.save(skill);
  }
}
```

Export from `src/database/repositories/index.ts` and add to `DatabaseModule` providers.

### Step 7: Update Services
Inject the new repository into any service that needs it and use query methods.

---

## Workflow: Modifying an Existing Entity

### Example: Add `phone` field to User entity

1. **Edit entity:**
```typescript
// src/database/entities/user.entity.ts
@Column({ type: 'varchar', length: 20, nullable: true })
phone: string;
```

2. **Generate migration:**
```bash
npm run db:migrate:generate
```
TypeORM detects the new column and generates ALTER TABLE.

3. **Review and run:**
```bash
npm run db:migrate:run
```

4. **Validate schema:**
```bash
npm run db:validate
```

---

## Troubleshooting

### Error: "Database connection refused"
**Solution:** Verify PostgreSQL is running and `.env` has correct credentials:
```
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_USER=postgres
DATABASE_PASSWORD=your_password
DATABASE_NAME=developer_platform
```

### Error: "Migration not found"
**Solution:** Ensure migrations exist in `src/database/migrations/` and TypeORM config points to the correct path.

### Error: "Table already exists"
**Solution:** Migration attempted to create table that exists. This happens when re-running migrations. Check `typeorm_migrations` table:
```bash
# Check migrations table (requires manual SQL access)
SELECT * FROM typeorm_migrations;
```

### Schema validation shows incorrect columns
**Solution:** Manually verify database:
1. Connect to PostgreSQL
2. Run: `\d table_name` (in psql)
3. Compare with entity definition
4. If out of sync, generate & run migration to fix

---

## Files & Locations

| File | Purpose |
|------|---------|
| `src/database/entities/*.entity.ts` | TypeORM entity definitions |
| `src/database/repositories/*.repository.ts` | Data access layer queries |
| `src/database/migrations/` | Generated migration files (version controlled) |
| `src/database/seeds/` | Seed data and seed runner |
| `src/database/database.module.ts` | TypeORM configuration module |
| `src/database/typeorm.config.ts` | TypeORM connection config |
| `package.json | Database scripts (db:migrate:*, db:seed, db:validate) |

---

## Best Practices

1. **Always backup before reset:** `db:reset` deletes all data
2. **Review migrations before running:** Check generated SQL matches your intent
3. **Version control migrations:** Commit `.ts` migration files to git
4. **Use seed data for testing:** Keep `seed-runner.ts` up-to-date with test scenarios
5. **Validate after changes:** Run `db:validate` to confirm schema matches entities
6. **Revert & re-run during development:** If schema needs tweaking:
   ```bash
   npm run db:migrate:revert
   npm run db:migrate:generate
   npm run db:migrate:run
   ```

---

## Environment Variables

Configure in `.env` or `.env.local`:

```env
# Database Connection
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_USER=postgres
DATABASE_PASSWORD=postgres
DATABASE_NAME=developer_platform

# TypeORM Options (optional)
NODE_ENV=development
TYPEORM_SYNCHRONIZE=false  # Set to true ONLY for dev to auto-create tables (not recommended for migrations)
TYPEORM_LOGGING=false      # Set to true to see generated SQL
```

---

## Quick Reference

| Task | Command | Result |
|------|---------|--------|
| Generate migration | `npm run db:migrate:generate` | Creates `.ts` file in `src/database/migrations/` |
| Run migration | `npm run db:migrate:run` | Applies pending migrations to DB |
| Revert migration | `npm run db:migrate:revert` | Undoes last migration |
| Seed database | `npm run db:seed` | Populates test data (destructive) |
| Reset everything | `npm run db:reset` | Revert + run + seed (destructive) |
| Validate schema | `npm run db:validate` | Shows entities and columns |

