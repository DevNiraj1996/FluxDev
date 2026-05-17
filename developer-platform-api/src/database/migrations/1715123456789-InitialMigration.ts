import { MigrationInterface, QueryRunner, Table, TableForeignKey, TableIndex } from "typeorm";

export class InitialMigration1715123456789 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    // Create ENUM types
    await queryRunner.query(`CREATE TYPE "public"."user_role_enum" AS ENUM('developer', 'recruiter', 'admin')`);
    await queryRunner.query(`CREATE TYPE "public"."project_status_enum" AS ENUM('draft', 'published')`);

    // Create users table
    await queryRunner.createTable(
      new Table({
        name: "users",
        columns: [
          {
            name: "id",
            type: "uuid",
            isPrimary: true,
            generationStrategy: "uuid",
            default: "gen_random_uuid()",
          },
          {
            name: "name",
            type: "varchar",
            length: "255",
          },
          {
            name: "email",
            type: "varchar",
            length: "255",
            isUnique: true,
          },
          {
            name: "passwordHash",
            type: "text",
          },
          {
            name: "role",
            type: "enum",
            enum: ["developer", "recruiter", "admin"],
            default: "'developer'",
          },
          {
            name: "createdAt",
            type: "timestamp",
            default: "CURRENT_TIMESTAMP",
          },
          {
            name: "updatedAt",
            type: "timestamp",
            default: "CURRENT_TIMESTAMP",
            onUpdate: "CURRENT_TIMESTAMP",
          },
        ],
        indices: [
          new TableIndex({ columnNames: ["email"], isUnique: true }),
          new TableIndex({ columnNames: ["role"] }),
        ],
      }),
      true
    );

    // Create developer_profiles table
    await queryRunner.createTable(
      new Table({
        name: "developer_profiles",
        columns: [
          {
            name: "id",
            type: "uuid",
            isPrimary: true,
            generationStrategy: "uuid",
            default: "gen_random_uuid()",
          },
          {
            name: "userId",
            type: "uuid",
            isUnique: true,
          },
          {
            name: "bio",
            type: "text",
            isNullable: true,
          },
          {
            name: "skills",
            type: "text",
            isNullable: true,
          },
          {
            name: "portfolio",
            type: "varchar",
            length: "255",
            isNullable: true,
          },
          {
            name: "linkedIn",
            type: "varchar",
            length: "255",
            isNullable: true,
          },
          {
            name: "github",
            type: "varchar",
            length: "255",
            isNullable: true,
          },
          {
            name: "createdAt",
            type: "timestamp",
            default: "CURRENT_TIMESTAMP",
          },
          {
            name: "updatedAt",
            type: "timestamp",
            default: "CURRENT_TIMESTAMP",
            onUpdate: "CURRENT_TIMESTAMP",
          },
        ],
        indices: [new TableIndex({ columnNames: ["userId"], isUnique: true })],
      }),
      true
    );

    await queryRunner.createForeignKey(
      "developer_profiles",
      new TableForeignKey({
        columnNames: ["userId"],
        referencedTableName: "users",
        referencedColumnNames: ["id"],
        onDelete: "CASCADE",
      })
    );

    // Create projects table
    await queryRunner.createTable(
      new Table({
        name: "projects",
        columns: [
          {
            name: "id",
            type: "uuid",
            isPrimary: true,
            generationStrategy: "uuid",
            default: "gen_random_uuid()",
          },
          {
            name: "ownerId",
            type: "uuid",
          },
          {
            name: "title",
            type: "varchar",
            length: "255",
          },
          {
            name: "description",
            type: "text",
          },
          {
            name: "githubUrl",
            type: "varchar",
            length: "500",
          },
          {
            name: "liveUrl",
            type: "varchar",
            length: "500",
          },
          {
            name: "status",
            type: "enum",
            enum: ["draft", "published"],
            default: "'draft'",
          },
          {
            name: "createdAt",
            type: "timestamp",
            default: "CURRENT_TIMESTAMP",
          },
          {
            name: "updatedAt",
            type: "timestamp",
            default: "CURRENT_TIMESTAMP",
            onUpdate: "CURRENT_TIMESTAMP",
          },
        ],
        indices: [
          new TableIndex({ columnNames: ["ownerId"] }),
          new TableIndex({ columnNames: ["status"] }),
        ],
      }),
      true
    );

    await queryRunner.createForeignKey(
      "projects",
      new TableForeignKey({
        columnNames: ["ownerId"],
        referencedTableName: "users",
        referencedColumnNames: ["id"],
        onDelete: "CASCADE",
      })
    );

    // Create conversations table
    await queryRunner.createTable(
      new Table({
        name: "conversations",
        columns: [
          {
            name: "id",
            type: "uuid",
            isPrimary: true,
            generationStrategy: "uuid",
            default: "gen_random_uuid()",
          },
          {
            name: "recruiterId",
            type: "uuid",
          },
          {
            name: "developerId",
            type: "uuid",
          },
          {
            name: "lastMessagePreview",
            type: "text",
            isNullable: true,
          },
          {
            name: "lastMessageAt",
            type: "timestamp",
            isNullable: true,
          },
          {
            name: "createdAt",
            type: "timestamp",
            default: "CURRENT_TIMESTAMP",
          },
          {
            name: "updatedAt",
            type: "timestamp",
            default: "CURRENT_TIMESTAMP",
            onUpdate: "CURRENT_TIMESTAMP",
          },
        ],
        indices: [
          new TableIndex({ columnNames: ["recruiterId"] }),
          new TableIndex({ columnNames: ["developerId"] }),
          new TableIndex({
            columnNames: ["recruiterId", "developerId"],
            isUnique: true,
          }),
        ],
      }),
      true
    );

    await queryRunner.createForeignKey(
      "conversations",
      new TableForeignKey({
        columnNames: ["recruiterId"],
        referencedTableName: "users",
        referencedColumnNames: ["id"],
        onDelete: "CASCADE",
      })
    );

    await queryRunner.createForeignKey(
      "conversations",
      new TableForeignKey({
        columnNames: ["developerId"],
        referencedTableName: "users",
        referencedColumnNames: ["id"],
        onDelete: "CASCADE",
      })
    );

    // Create messages table
    await queryRunner.createTable(
      new Table({
        name: "messages",
        columns: [
          {
            name: "id",
            type: "uuid",
            isPrimary: true,
            generationStrategy: "uuid",
            default: "gen_random_uuid()",
          },
          {
            name: "conversationId",
            type: "uuid",
          },
          {
            name: "senderId",
            type: "uuid",
          },
          {
            name: "senderRole",
            type: "enum",
            enum: ["developer", "recruiter", "admin"],
          },
          {
            name: "body",
            type: "text",
          },
          {
            name: "createdAt",
            type: "timestamp",
            default: "CURRENT_TIMESTAMP",
          },
        ],
        indices: [
          new TableIndex({ columnNames: ["conversationId"] }),
          new TableIndex({ columnNames: ["senderId"] }),
          new TableIndex({ columnNames: ["createdAt"] }),
        ],
      }),
      true
    );

    await queryRunner.createForeignKey(
      "messages",
      new TableForeignKey({
        columnNames: ["conversationId"],
        referencedTableName: "conversations",
        referencedColumnNames: ["id"],
        onDelete: "CASCADE",
      })
    );

    await queryRunner.createForeignKey(
      "messages",
      new TableForeignKey({
        columnNames: ["senderId"],
        referencedTableName: "users",
        referencedColumnNames: ["id"],
        onDelete: "CASCADE",
      })
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // Drop foreign keys
    await queryRunner.dropForeignKey("messages", "FK_senderId");
    await queryRunner.dropForeignKey("messages", "FK_conversationId");
    await queryRunner.dropForeignKey("conversations", "FK_developerId");
    await queryRunner.dropForeignKey("conversations", "FK_recruiterId");
    await queryRunner.dropForeignKey("projects", "FK_ownerId");
    await queryRunner.dropForeignKey("developer_profiles", "FK_userId");

    // Drop tables
    await queryRunner.dropTable("messages");
    await queryRunner.dropTable("conversations");
    await queryRunner.dropTable("projects");
    await queryRunner.dropTable("developer_profiles");
    await queryRunner.dropTable("users");

    // Drop ENUM types
    await queryRunner.query(`DROP TYPE "public"."project_status_enum"`);
    await queryRunner.query(`DROP TYPE "public"."user_role_enum"`);
  }
}
