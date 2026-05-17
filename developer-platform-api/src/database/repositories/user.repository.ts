import { Injectable } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { User, UserRole } from '../entities';

@Injectable()
export class UserRepository extends Repository<User> {
  constructor(private readonly dataSource: DataSource) {
    super(User, dataSource.createEntityManager());
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.findOne({ where: { email } });
  }

  async findById(id: string): Promise<User | null> {
    return this.findOne({ where: { id } });
  }

  async findByPublicSlug(publicSlug: string): Promise<User | null> {
    return this.findOne({ where: { publicSlug } });
  }

  async findByRole(role: UserRole, skip: number = 0, take: number = 10) {
    const [items, total] = await this.findAndCount({
      where: { role },
      skip,
      take,
      order: { createdAt: 'DESC' },
    });
    return [items, total] as const;
  }

  async findDevelopers(skip: number = 0, take: number = 10) {
    return this.findByRole(UserRole.DEVELOPER, skip, take);
  }

  async findAllRecruirers() {
    return this.find({
      where: { role: UserRole.RECRUITER },
    });
  }

  async createUser(data: {
    name: string;
    email: string;
    passwordHash: string;
    role: UserRole;
  }): Promise<User> {
    const user = this.create(data);
    return this.save(user);
  }

  async updateUser(id: string, data: Partial<User>): Promise<User> {
    await this.update(id, data as any);
    const updated = await this.findOne({ where: { id } });
    return updated!;
  }

  async deleteUser(id: string): Promise<boolean> {
    const result = await this.delete(id);
    return (result.affected || 0) > 0;
  }
}
