import * as bcrypt from 'bcryptjs';
import { UserRole } from '../entities';

interface UserSeedData {
  name: string;
  email: string;
  password: string;
  role: UserRole;
}

export const USER_SEED_DATA: UserSeedData[] = [
  {
    name: 'Developer User',
    email: 'developer@example.com',
    password: 'DevelopPassword123!',
    role: UserRole.DEVELOPER,
  },
  {
    name: 'Recruiter User',
    email: 'recruiter@example.com',
    password: 'RecruiterPassword123!',
    role: UserRole.RECRUITER,
  },
  {
    name: 'Admin User',
    email: 'admin@example.com',
    password: 'AdminPassword123!',
    role: UserRole.ADMIN,
  },
];

export async function hashPasswords(
  users: UserSeedData[],
): Promise<Array<UserSeedData & { passwordHash: string }>> {
  const saltRounds = 10;
  return Promise.all(
    users.map(async (user) => ({
      ...user,
      passwordHash: await bcrypt.hash(user.password, saltRounds),
    })),
  );
}
