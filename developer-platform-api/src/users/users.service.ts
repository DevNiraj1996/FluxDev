import { ConflictException, Injectable } from "@nestjs/common";
import { UserRepository } from "../database/repositories";
import { UserRole } from "../database/entities";
import type { UserRole as UserRoleType } from "./user.types";

type CreateUserInput = {
  name: string;
  email: string;
  passwordHash: string;
  role: UserRoleType;
};

type SearchDevelopersInput = {
  q?: string;
  name?: string;
  email?: string;
  limit?: number;
  offset?: number;
  sortBy?: "createdAt" | "name";
  sortOrder?: "asc" | "desc";
};

@Injectable()
export class UsersService {
  constructor(private readonly userRepository: UserRepository) {}

  async findByEmail(email: string) {
    return this.userRepository.findByEmail(email.toLowerCase());
  }

  async findById(id: string) {
    return this.userRepository.findById(id);
  }

  async updateBasicProfile(id: string, data: { name?: string }) {
    const updatePayload: { name?: string } = {};

    if (data.name !== undefined) {
      updatePayload.name = data.name;
    }

    if (Object.keys(updatePayload).length === 0) {
      const user = await this.findById(id);
      return user;
    }

    return this.userRepository.updateUser(id, updatePayload);
  }

  async create(input: CreateUserInput) {
    try {
      const existingUser = await this.userRepository.findByEmail(input.email.toLowerCase());
      if (existingUser) {
        throw new ConflictException("An account with this email already exists.");
      }

      return await this.userRepository.createUser({
        name: input.name,
        email: input.email.toLowerCase(),
        passwordHash: input.passwordHash,
        role: input.role as UserRole,
      });
    } catch (error) {
      if (error instanceof ConflictException) {
        throw error;
      }
      throw error;
    }
  }

  async searchDevelopers(input: SearchDevelopersInput) {
    const limit = input.limit ?? 20;
    const offset = input.offset ?? 0;
    const sortBy = input.sortBy ?? "createdAt";
    const sortOrder = (input.sortOrder ?? "desc") as "asc" | "desc";

    // Get all developers and filter/sort in memory
    const [allDevelopers] = await this.userRepository.findByRole(UserRole.DEVELOPER, 0, 10000);

    let filtered = allDevelopers;

    if (input.q) {
      const q = input.q.toLowerCase();
      filtered = filtered.filter(
        (user: any) =>
          user.name.toLowerCase().includes(q) ||
          user.email.toLowerCase().includes(q)
      );
    }

    if (input.name) {
      const name = input.name.toLowerCase();
      filtered = filtered.filter((user: any) =>
        user.name.toLowerCase().includes(name)
      );
    }

    if (input.email) {
      const email = input.email.toLowerCase();
      filtered = filtered.filter((user: any) =>
        user.email.toLowerCase().includes(email)
      );
    }

    // Sort
    filtered.sort((a: any, b: any) => {
      let compareValue = 0;
      if (sortBy === "name") {
        compareValue = a.name.localeCompare(b.name);
      } else {
        compareValue =
          new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      }

      return sortOrder === "desc" ? -compareValue : compareValue;
    });

    // Apply pagination
    const items = filtered.slice(offset, offset + limit);

    return { items, total: filtered.length, limit, offset };
  }

  async getRoleCounts() {
    const [developers] = await this.userRepository.findByRole(UserRole.DEVELOPER, 0, 10000);
    const [recruiters] = await this.userRepository.findByRole(UserRole.RECRUITER, 0, 10000);
    const [admins] = await this.userRepository.findByRole(UserRole.ADMIN, 0, 10000);

    const developer = developers.length;
    const recruiter = recruiters.length;
    const admin = admins.length;
    const total = developer + recruiter + admin;

    return { developer, recruiter, admin, total };
  }
}
