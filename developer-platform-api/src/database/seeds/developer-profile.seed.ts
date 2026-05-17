export interface DeveloperProfileSeedData {
  userId: string;
  bio: string;
  skills: string[];
  portfolio?: string;
  linkedIn?: string;
  github?: string;
}

export function createDeveloperProfileSeeds(
  developerUserId: string,
): DeveloperProfileSeedData {
  return {
    userId: developerUserId,
    bio: 'Full-stack developer passionate about building scalable applications',
    skills: ['TypeScript', 'Node.js', 'React', 'PostgreSQL', 'NestJS'],
    portfolio: 'https://myportfolio.com',
    linkedIn: 'https://linkedin.com/in/developer',
    github: 'https://github.com/developer',
  };
}
