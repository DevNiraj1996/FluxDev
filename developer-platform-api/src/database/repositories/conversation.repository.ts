import { Injectable } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { Conversation } from '../entities';

@Injectable()
export class ConversationRepository extends Repository<Conversation> {
  constructor(private readonly dataSource: DataSource) {
    super(Conversation, dataSource.createEntityManager());
  }

  async findById(id: string): Promise<Conversation | null> {
    return this.findOne({
      where: { id },
      relations: ['recruiter', 'developer', 'messages'],
    });
  }

  async findBetweenUsers(recruiterId: string, developerId: string): Promise<Conversation | null> {
    return this.findOne({
      where: { recruiterId, developerId },
      relations: ['recruiter', 'developer', 'messages'],
    });
  }

  async findByRecruiterId(recruiterId: string, skip: number = 0, take: number = 20) {
    const [items, total] = await this.findAndCount({
      where: { recruiterId },
      relations: ['recruiter', 'developer'],
      skip,
      take,
      order: { lastMessageAt: 'DESC', updatedAt: 'DESC' },
    });
    return { items, total } as const;
  }

  async findByDeveloperId(developerId: string, skip: number = 0, take: number = 20) {
    const [items, total] = await this.findAndCount({
      where: { developerId },
      relations: ['recruiter', 'developer'],
      skip,
      take,
      order: { lastMessageAt: 'DESC', updatedAt: 'DESC' },
    });
    return { items, total } as const;
  }

  async findByUserId(userId: string, skip: number = 0, take: number = 20) {
    const [items, total] = await this.findAndCount({
      where: [{ recruiterId: userId }, { developerId: userId }],
      relations: ['recruiter', 'developer'],
      skip,
      take,
      order: { lastMessageAt: 'DESC', updatedAt: 'DESC' },
    });
    return { items, total } as const;
  }

  async createConversation(data: {
    recruiterId: string;
    developerId: string;
  }): Promise<Conversation> {
    const conversation = this.create(data);
    return this.save(conversation);
  }

  async updateLastMessage(
    conversationId: string,
    preview: string,
  ): Promise<Conversation> {
    await this.update(conversationId, {
      lastMessagePreview: preview,
      lastMessageAt: new Date(),
    });
    const updated = await this.findById(conversationId);
    return updated!;
  }

  async deleteConversation(id: string): Promise<boolean> {
    const result = await this.delete(id);
    return (result.affected || 0) > 0;
  }
}
