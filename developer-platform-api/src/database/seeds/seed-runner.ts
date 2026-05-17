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

async function runSeeds() {
  const appDataSource = new DataSource({
    ...typeormConfig,
    entities: [User, DeveloperProfile, Project, Conversation, Message],
  } as any);

  try {
    await appDataSource.initialize();
    console.log('Database connection initialized');

    const userRepository = appDataSource.getRepository(User).extend(
      UserRepository.prototype,
    ) as unknown as UserRepository;
    const developerProfileRepository = appDataSource
      .getRepository(DeveloperProfile)
      .extend(DeveloperProfileRepository.prototype) as unknown as DeveloperProfileRepository;
    const projectRepository = appDataSource
      .getRepository(Project)
      .extend(ProjectRepository.prototype) as unknown as ProjectRepository;
    const conversationRepository = appDataSource
      .getRepository(Conversation)
      .extend(ConversationRepository.prototype) as unknown as ConversationRepository;
    const messageRepository = appDataSource
      .getRepository(Message)
      .extend(MessageRepository.prototype) as unknown as MessageRepository;

    // Clear existing data
    console.log('Clearing existing data...');
    await messageRepository.delete({});
    await conversationRepository.delete({});
    await projectRepository.delete({});
    await developerProfileRepository.delete({});
    await userRepository.delete({});

    // Seed users
    console.log('Seeding users...');
    const hashedUsers = await hashPasswords(USER_SEED_DATA);
    const users = await Promise.all(
      hashedUsers.map((user) =>
        userRepository.createUser({
          name: user.name,
          email: user.email,
          passwordHash: user.passwordHash,
          role: user.role,
        }),
      ),
    );
    console.log(`✓ Created ${users.length} users`);

    // Seed developer profiles
    const developerUser = users.find((u) => u.email === 'developer@example.com');
    if (developerUser) {
      console.log('Seeding developer profile...');
      const profileData = createDeveloperProfileSeeds(developerUser.id);
      await developerProfileRepository.updateProfile(developerUser.id, profileData);
      console.log('✓ Developer profile created');
    }

    // Seed projects
    if (developerUser) {
      console.log('Seeding projects...');
      const projectSeeds = createProjectSeeds(developerUser.id);
      await Promise.all(
        projectSeeds.map((project) => projectRepository.createProject(project)),
      );
      console.log(`✓ Created ${projectSeeds.length} projects`);
    }

    // Seed conversations and messages
    const recruiterUser = users.find((u) => u.email === 'recruiter@example.com');
    if (recruiterUser && developerUser) {
      console.log('Seeding conversations and messages...');
      const conversationData = createConversationSeeds(
        recruiterUser.id,
        developerUser.id,
      );
      const conversation = await conversationRepository.createConversation(
        conversationData,
      );

      const messageSeeds = createMessageSeeds(
        conversation.id,
        recruiterUser.id,
        developerUser.id,
      );
      await Promise.all(
        messageSeeds.map((message) => messageRepository.createMessage(message)),
      );

      // Update conversation with last message info
      await conversationRepository.updateLastMessage(
        conversation.id,
        messageSeeds[messageSeeds.length - 1].body,
      );
      console.log(`✓ Created conversation with ${messageSeeds.length} messages`);
    }

    console.log('\n✅ Database seeding completed successfully!');
  } catch (error) {
    console.error('❌ Error during database seeding:', error);
    process.exit(1);
  } finally {
    await appDataSource.destroy();
  }
}

runSeeds();
