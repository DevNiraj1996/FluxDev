import { UserRole } from '../entities';

export interface ConversationSeedData {
  recruiterId: string;
  developerId: string;
}

export interface MessageSeedData {
  conversationId: string;
  senderId: string;
  senderRole: UserRole;
  body: string;
}

export function createConversationSeeds(
  recruiterUserId: string,
  developerUserId: string,
): ConversationSeedData {
  return {
    recruiterId: recruiterUserId,
    developerId: developerUserId,
  };
}

export function createMessageSeeds(
  conversationId: string,
  recruiterUserId: string,
  developerUserId: string,
): MessageSeedData[] {
  return [
    {
      conversationId,
      senderId: recruiterUserId,
      senderRole: UserRole.RECRUITER,
      body: 'Hi! I was impressed with your portfolio. Are you interested in discussing opportunities?',
    },
    {
      conversationId,
      senderId: developerUserId,
      senderRole: UserRole.DEVELOPER,
      body: 'Thank you! I am definitely interested. Tell me more about the role.',
    },
    {
      conversationId,
      senderId: recruiterUserId,
      senderRole: UserRole.RECRUITER,
      body: 'We are building a scalable platform and need experienced developers. Can you discuss your tech stack?',
    },
    {
      conversationId,
      senderId: developerUserId,
      senderRole: UserRole.DEVELOPER,
      body: 'I specialize in TypeScript, Node.js, React, and PostgreSQL. Looking forward to learning more about your project!',
    },
  ];
}
