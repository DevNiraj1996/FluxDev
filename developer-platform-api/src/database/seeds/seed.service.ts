import { Injectable, Logger } from '@nestjs/common';
import { DataSource } from 'typeorm';
import {
  UserRepository,
  DeveloperProfileRepository,
  ProjectRepository,
  ConversationRepository,
  MessageRepository,
} from '../repositories';
import { USER_SEED_DATA, hashPasswords } from './user.seed';
import { createDeveloperProfileSeeds } from './developer-profile.seed';
import { createProjectSeeds } from './project.seed';
import { createConversationSeeds, createMessageSeeds } from './messaging.seed';

@Injectable()
export class SeedService {
  private readonly logger = new Logger(SeedService.name);

  constructor(
    private readonly dataSource: DataSource,
    private readonly userRepository: UserRepository,
    private readonly developerProfileRepository: DeveloperProfileRepository,
    private readonly projectRepository: ProjectRepository,
    private readonly conversationRepository: ConversationRepository,
    private readonly messageRepository: MessageRepository,
  ) {}

  async seed(fresh: boolean = false): Promise<void> {
    try {
      if (fresh) {
        this.logger.log('Clearing existing data...');
        await this.clearData();
      }

      this.logger.log('Starting database seed...');

      // Seed users
      this.logger.log('Seeding users...');
      const hashedUsers = await hashPasswords(USER_SEED_DATA);
      const users = await Promise.all(
        hashedUsers.map((user) =>
          this.userRepository.createUser({
            name: user.name,
            email: user.email,
            passwordHash: user.passwordHash,
            role: user.role,
          }),
        ),
      );
      this.logger.log(`Created ${users.length} users`);

      // Seed developer profiles
      const developerUser = users.find((u) => u.email === 'developer@example.com');
      if (developerUser) {
        this.logger.log('Seeding developer profile...');
        const profileData = createDeveloperProfileSeeds(developerUser.id);
        await this.developerProfileRepository.updateProfile(
          developerUser.id,
          profileData,
        );
        this.logger.log('Developer profile created');
      }

      // Seed projects
      if (developerUser) {
        this.logger.log('Seeding projects...');
        const projectSeeds = createProjectSeeds(developerUser.id);
        await Promise.all(
          projectSeeds.map((project) =>
            this.projectRepository.createProject(project),
          ),
        );
        this.logger.log(`Created ${projectSeeds.length} projects`);
      }

      // Seed conversations and messages
      const recruiterUser = users.find((u) => u.email === 'recruiter@example.com');
      if (recruiterUser && developerUser) {
        this.logger.log('Seeding conversations and messages...');
        const conversationData = createConversationSeeds(
          recruiterUser.id,
          developerUser.id,
        );
        const conversation = await this.conversationRepository.createConversation(
          conversationData,
        );

        const messageSeeds = createMessageSeeds(
          conversation.id,
          recruiterUser.id,
          developerUser.id,
        );
        await Promise.all(
          messageSeeds.map((message) =>
            this.messageRepository.createMessage(message),
          ),
        );

        // Update conversation with last message info
        await this.conversationRepository.updateLastMessage(
          conversation.id,
          messageSeeds[messageSeeds.length - 1].body,
        );
        this.logger.log(
          `Created conversation with ${messageSeeds.length} messages`,
        );
      }

      this.logger.log('Database seeding completed successfully!');
    } catch (error) {
      this.logger.error('Error during database seeding:', error);
      throw error;
    }
  }

  private async clearData(): Promise<void> {
    // Clear in reverse order of dependencies
    await this.messageRepository.delete({});
    await this.conversationRepository.delete({});
    await this.projectRepository.delete({});
    await this.developerProfileRepository.delete({});
    await this.userRepository.delete({});
    this.logger.log('All data cleared');
  }
}
