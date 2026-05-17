import { Injectable } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { Message, UserRole } from '../entities';

@Injectable()
export class MessageRepository extends Repository<Message> {
  constructor(private readonly dataSource: DataSource) {
    super(Message, dataSource.createEntityManager());
  }

  async findById(id: string): Promise<Message | null> {
    return this.findOne({
      where: { id },
      relations: ['sender', 'conversation'],
    });
  }

  async findByConversationId(
    conversationId: string,
    skip: number = 0,
    take: number = 50,
  ) {
    const [items, total] = await this.findAndCount({
      where: { conversationId },
      relations: ['sender'],
      skip,
      take,
      order: { createdAt: 'ASC' },
    });
    return { items, total } as const;
  }

  async findLatestByConversationId(conversationId: string, limit: number = 1) {
    return this.find({
      where: { conversationId },
      relations: ['sender'],
      order: { createdAt: 'DESC' },
      take: limit,
    });
  }

  async findBySenderId(
    senderId: string,
    skip: number = 0,
    take: number = 50,
  ) {
    const [items, total] = await this.findAndCount({
      where: { senderId },
      relations: ['conversation'],
      skip,
      take,
      order: { createdAt: 'DESC' },
    });
    return { items, total } as const;
  }

  async createMessage(data: {
    conversationId: string;
    senderId: string;
    senderRole: UserRole;
    body: string;
  }): Promise<Message> {
    const message = this.create(data);
    return this.save(message);
  }

  async countByConversationId(conversationId: string): Promise<number> {
    return this.count({ where: { conversationId } });
  }

  async deleteMessage(id: string): Promise<boolean> {
    const result = await this.delete(id);
    return (result.affected || 0) > 0;
  }

  async deleteByConversationId(conversationId: string): Promise<number> {
    const result = await this.delete({ conversationId });
    return result.affected || 0;
  }
}
