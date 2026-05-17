import { Injectable } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { Resume } from '../entities';

@Injectable()
export class ResumeRepository extends Repository<Resume> {
  constructor(private readonly dataSource: DataSource) {
    super(Resume, dataSource.createEntityManager());
  }

  async findByOwnerId(ownerId: string): Promise<Resume | null> {
    return this.findOne({
      where: { ownerId },
      relations: ['owner', 'selectedTheme'],
    });
  }

  async findPublishedBySlug(publicSlug: string): Promise<Resume | null> {
    return this.createQueryBuilder('resume')
      .leftJoinAndSelect('resume.owner', 'owner')
      .leftJoinAndSelect('resume.selectedTheme', 'selectedTheme')
      .where('owner.publicSlug = :publicSlug', { publicSlug })
      .andWhere('resume.isPublished = :isPublished', { isPublished: true })
      .getOne();
  }

  async upsertByOwnerId(
    ownerId: string,
    data: Partial<Resume>,
  ): Promise<Resume> {
    const existing = await this.findOne({ where: { ownerId } });

    if (existing) {
      await this.update(existing.id, data as any);
      const updated = await this.findByOwnerId(ownerId);
      return updated!;
    }

    const created = this.create({
      ownerId,
      personalInfo: null,
      educationEntries: [],
      experienceEntries: [],
      selectedThemeId: null,
      isPublished: false,
      completedStep: 0,
      ...data,
    });

    return this.save(created);
  }
}
