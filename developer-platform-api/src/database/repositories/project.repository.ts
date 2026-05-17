import { Injectable } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { Project, ProjectStatus } from '../entities';

@Injectable()
export class ProjectRepository extends Repository<Project> {
  constructor(private readonly dataSource: DataSource) {
    super(Project, dataSource.createEntityManager());
  }

  async findById(id: string): Promise<Project | null> {
    return this.findOne({
      where: { id },
      relations: ['owner'],
    });
  }

  async findByOwnerId(ownerId: string, skip: number = 0, take: number = 20) {
    const [items, total] = await this.findAndCount({
      where: { ownerId },
      relations: ['owner'],
      skip,
      take,
      order: { updatedAt: 'DESC' },
    });
    return { items, total } as const;
  }

  async findPublishedByOwnerId(ownerId: string) {
    return this.find({
      where: { ownerId, status: ProjectStatus.PUBLISHED },
      relations: ['owner'],
      order: { updatedAt: 'DESC' },
    });
  }

  async findByStatus(status: ProjectStatus, skip: number = 0, take: number = 20) {
    const [items, total] = await this.findAndCount({
      where: { status },
      relations: ['owner'],
      skip,
      take,
      order: { updatedAt: 'DESC' },
    });
    return [items, total] as const;
  }

  async createProject(data: {
    ownerId: string;
    title: string;
    description: string;
    githubUrl: string;
    liveUrl: string;
    status?: ProjectStatus;
  }): Promise<Project> {
    const project = this.create(data);
    return this.save(project);
  }

  async updateProject(id: string, data: Partial<Project>): Promise<Project> {
    await this.update(id, data as any);
    const updated = await this.findById(id);
    return updated!;
  }

  async deleteProject(id: string): Promise<boolean> {
    const result = await this.delete(id);
    return (result.affected || 0) > 0;
  }

  async countByOwnerId(ownerId: string): Promise<number> {
    return this.count({ where: { ownerId } });
  }
}
