import { ProjectStatus } from '../entities';

export interface ProjectSeedData {
  ownerId: string;
  title: string;
  description: string;
  githubUrl: string;
  liveUrl: string;
  status: ProjectStatus;
}

export function createProjectSeeds(developerUserId: string): ProjectSeedData[] {
  return [
    {
      ownerId: developerUserId,
      title: 'E-Commerce Platform',
      description:
        'Full-stack e-commerce platform built with Node.js and React. Includes product catalog, shopping cart, and payment integration.',
      githubUrl: 'https://github.com/developer/ecommerce',
      liveUrl: 'https://ecommerce-demo.com',
      status: ProjectStatus.PUBLISHED,
    },
    {
      ownerId: developerUserId,
      title: 'Task Management App',
      description:
        'Collaborative task management application with real-time updates, team workspaces, and project tracking.',
      githubUrl: 'https://github.com/developer/taskapp',
      liveUrl: 'https://taskapp-demo.com',
      status: ProjectStatus.PUBLISHED,
    },
    {
      ownerId: developerUserId,
      title: 'AI Chat Interface',
      description:
        'Interactive chat application with AI integration. Features include conversation history, custom themes, and export functionality.',
      githubUrl: 'https://github.com/developer/aichat',
      liveUrl: 'https://aichat-demo.com',
      status: ProjectStatus.DRAFT,
    },
  ];
}
