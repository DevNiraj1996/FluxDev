import { Injectable } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { DeveloperProfile } from '../entities';

@Injectable()
export class DeveloperProfileRepository extends Repository<DeveloperProfile> {
  constructor(private readonly dataSource: DataSource) {
    super(DeveloperProfile, dataSource.createEntityManager());
  }

  async findByUserId(userId: string): Promise<DeveloperProfile | null> {
    return this.findOne({
      where: { userId },
      relations: ['user'],
    });
  }

  async findOrCreateByUserId(userId: string): Promise<DeveloperProfile> {
    let profile = await this.findByUserId(userId);
    if (!profile) {
      profile = this.create({ userId });
      profile = await this.save(profile);
    }
    return profile;
  }

  async updateProfile(userId: string, data: Partial<DeveloperProfile>): Promise<DeveloperProfile> {
    await this.update({ userId }, data as any);
    const updated = await this.findByUserId(userId);
    return updated!;
  }

  async deleteProfile(userId: string): Promise<boolean> {
    const result = await this.delete({ userId });
    return (result.affected || 0) > 0;
  }

  async addSkill(userId: string, skill: string): Promise<DeveloperProfile> {
    const profile = await this.findByUserId(userId);
    if (profile) {
      const skills = profile.skills || [];
      if (!skills.includes(skill)) {
        skills.push(skill);
        await this.update({ userId }, { skills } as any);
      }
    }
    const updated = await this.findByUserId(userId);
    return updated!;
  }

  async removeSkill(userId: string, skill: string): Promise<DeveloperProfile> {
    const profile = await this.findByUserId(userId);
    if (profile) {
      const skills = (profile.skills || []).filter((s) => s !== skill);
      await this.update({ userId }, { skills } as any);
    }
    const updated = await this.findByUserId(userId);
    return updated!;
  }
}
