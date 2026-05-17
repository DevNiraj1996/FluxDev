import { MigrationInterface, QueryRunner } from 'typeorm';

/**
 * Database Migration: Add Indexes for Production Scalability
 *
 * Adds composite indexes on frequently queried fields to optimize performance
 * for 1M+ users:
 * - conversations(recruiterId, developerId) UNIQUE
 * - messages(conversationId, createdAt DESC)
 * - messages(senderId, isRead)
 * - users(role, createdAt)
 */
export class AddProductionIndexes1715942400000 implements MigrationInterface {
  name = 'AddProductionIndexes1715942400000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    // Conversations unique index
    await queryRunner.query(
      `CREATE UNIQUE INDEX "idx_conversations_recruiter_developer" ON "conversations" ("recruiter_id", "developer_id") WHERE "recruiter_id" IS NOT NULL AND "developer_id" IS NOT NULL`,
    );

    // Messages indexes
    await queryRunner.query(
      `CREATE INDEX "idx_messages_conversation_created_at" ON "messages" ("conversation_id", "created_at" DESC)`,
    );

    await queryRunner.query(
      `CREATE INDEX "idx_messages_sender_is_read" ON "messages" ("sender_id", "is_read")`,
    );

    await queryRunner.query(
      `CREATE INDEX "idx_messages_conversation_is_read" ON "messages" ("conversation_id", "is_read")`,
    );

    // Users indexes
    await queryRunner.query(
      `CREATE INDEX "idx_users_role_created_at" ON "users" ("role", "created_at" DESC)`,
    );

    // Developer profile indexes
    await queryRunner.query(
      `CREATE INDEX "idx_developer_profile_user_id" ON "developer_profile" ("user_id")`,
    );

    // Additional indexes for common queries
    await queryRunner.query(
      `CREATE INDEX "idx_messages_sender_created_at" ON "messages" ("sender_id", "created_at" DESC)`,
    );

    await queryRunner.query(
      `CREATE INDEX "idx_conversations_recruiter_id" ON "conversations" ("recruiter_id")`,
    );

    await queryRunner.query(
      `CREATE INDEX "idx_conversations_developer_id" ON "conversations" ("developer_id")`,
    );

    // Portfolio projects indexes
    await queryRunner.query(
      `CREATE INDEX "idx_portfolio_user_id" ON "portfolio_project" ("user_id")`,
    );

    await queryRunner.query(
      `CREATE INDEX "idx_portfolio_status" ON "portfolio_project" ("status")`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // Drop all indexes
    await queryRunner.query(
      `DROP INDEX IF EXISTS "idx_conversations_recruiter_developer"`,
    );
    await queryRunner.query(
      `DROP INDEX IF EXISTS "idx_messages_conversation_created_at"`,
    );
    await queryRunner.query(
      `DROP INDEX IF EXISTS "idx_messages_sender_is_read"`,
    );
    await queryRunner.query(
      `DROP INDEX IF EXISTS "idx_messages_conversation_is_read"`,
    );
    await queryRunner.query(
      `DROP INDEX IF EXISTS "idx_users_role_created_at"`,
    );
    await queryRunner.query(
      `DROP INDEX IF EXISTS "idx_developer_profile_user_id"`,
    );
    await queryRunner.query(
      `DROP INDEX IF EXISTS "idx_messages_sender_created_at"`,
    );
    await queryRunner.query(
      `DROP INDEX IF EXISTS "idx_conversations_recruiter_id"`,
    );
    await queryRunner.query(
      `DROP INDEX IF EXISTS "idx_conversations_developer_id"`,
    );
    await queryRunner.query(
      `DROP INDEX IF EXISTS "idx_portfolio_user_id"`,
    );
    await queryRunner.query(
      `DROP INDEX IF EXISTS "idx_portfolio_status"`,
    );
  }
}
