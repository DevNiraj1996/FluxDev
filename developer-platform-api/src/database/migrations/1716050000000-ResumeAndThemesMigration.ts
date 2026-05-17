import { MigrationInterface, QueryRunner } from 'typeorm';

export class ResumeAndThemesMigration1716050000000 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "users" ADD COLUMN IF NOT EXISTS "publicSlug" varchar(255)`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX IF NOT EXISTS "IDX_users_publicSlug" ON "users" ("publicSlug")`,
    );

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "themes" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        "key" varchar(40) NOT NULL UNIQUE,
        "name" varchar(60) NOT NULL,
        "primaryColor" varchar(16) NOT NULL,
        "accentColor" varchar(16) NOT NULL,
        "backgroundColor" varchar(16) NOT NULL,
        "isActive" boolean NOT NULL DEFAULT true,
        "createdAt" timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
        "updatedAt" timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP
      )
    `);
    await queryRunner.query(
      `CREATE INDEX IF NOT EXISTS "IDX_themes_isActive" ON "themes" ("isActive")`,
    );

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "resumes" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        "ownerId" uuid NOT NULL UNIQUE,
        "selectedThemeId" uuid NULL,
        "personalInfo" jsonb NULL,
        "educationEntries" jsonb NOT NULL DEFAULT '[]'::jsonb,
        "experienceEntries" jsonb NOT NULL DEFAULT '[]'::jsonb,
        "isPublished" boolean NOT NULL DEFAULT false,
        "completedStep" smallint NOT NULL DEFAULT 0,
        "createdAt" timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
        "updatedAt" timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
        CONSTRAINT "FK_resumes_ownerId" FOREIGN KEY ("ownerId") REFERENCES "users"("id") ON DELETE CASCADE,
        CONSTRAINT "FK_resumes_selectedThemeId" FOREIGN KEY ("selectedThemeId") REFERENCES "themes"("id") ON DELETE SET NULL
      )
    `);
    await queryRunner.query(
      `CREATE INDEX IF NOT EXISTS "IDX_resumes_isPublished" ON "resumes" ("isPublished")`,
    );
    await queryRunner.query(
      `CREATE INDEX IF NOT EXISTS "IDX_resumes_selectedThemeId" ON "resumes" ("selectedThemeId")`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP INDEX IF EXISTS "IDX_resumes_selectedThemeId"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "IDX_resumes_isPublished"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "resumes"`);

    await queryRunner.query(`DROP INDEX IF EXISTS "IDX_themes_isActive"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "themes"`);

    await queryRunner.query(`DROP INDEX IF EXISTS "IDX_users_publicSlug"`);
    await queryRunner.query(`ALTER TABLE "users" DROP COLUMN IF EXISTS "publicSlug"`);
  }
}
