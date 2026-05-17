import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { CreateConversationDto } from "./dto/create-conversation.dto";
import { SendMessageDto } from "./dto/send-message.dto";
import { UsersService } from "../users/users.service";
import { ConversationRepository, MessageRepository } from "../database/repositories";
import { UserRole } from "../database/entities";
import type { UserRole as UserRoleType } from "../users/user.types";

type AuthUser = {
  id: string;
  role: UserRoleType;
};

@Injectable()
export class MessagingService {
  constructor(
    private readonly usersService: UsersService,
    private readonly conversationRepository: ConversationRepository,
    private readonly messageRepository: MessageRepository,
  ) {}

  async createConversation(requestUser: AuthUser, dto: CreateConversationDto) {
    const recruiterId =
      requestUser.role === "admin" ? (dto.recruiterId ?? requestUser.id) : requestUser.id;

    const recruiter = await this.usersService.findById(recruiterId);
    if (!recruiter || recruiter.role !== "recruiter") {
      throw new BadRequestException("Recruiter account not found for this conversation.");
    }

    const developer = await this.usersService.findById(dto.developerId);
    if (!developer || developer.role !== "developer") {
      throw new BadRequestException("Developer account not found for this conversation.");
    }

    const existing = await this.conversationRepository.findBetweenUsers(
      recruiterId,
      dto.developerId,
    );

    if (existing) {
      return this.toConversationResponse(existing, recruiter, developer);
    }

    const conversation = await this.conversationRepository.createConversation({
      recruiterId,
      developerId: dto.developerId,
    });

    return this.toConversationResponse(conversation, recruiter, developer);
  }

  async listConversations(requestUser: AuthUser) {
    let conversations;

    if (requestUser.role === "admin") {
      const result = await this.conversationRepository.findByUserId(requestUser.id);
      conversations = result.items;
    } else if (requestUser.role === "recruiter") {
      const result = await this.conversationRepository.findByRecruiterId(requestUser.id);
      conversations = result.items;
    } else {
      const result = await this.conversationRepository.findByDeveloperId(requestUser.id);
      conversations = result.items;
    }

    const items = await Promise.all(
      conversations.map(async (conversation: any) => {
        const recruiter = await this.usersService.findById(conversation.recruiterId);
        const developer = await this.usersService.findById(conversation.developerId);
        return this.toConversationResponse(conversation, recruiter, developer);
      }),
    );

    return {
      items,
      total: items.length,
    };
  }

  async listMessages(requestUser: AuthUser, conversationId: string) {
    const conversation = await this.getAccessibleConversation(requestUser, conversationId);
    const result = await this.messageRepository.findByConversationId(conversationId, 0, 1000);
    
    return {
      items: result.items,
      total: result.total,
    };
  }

  async sendMessage(
    requestUser: AuthUser,
    conversationId: string,
    dto: SendMessageDto,
  ) {
    const conversation = await this.getAccessibleConversation(requestUser, conversationId);

    const message = await this.messageRepository.createMessage({
      conversationId: conversation.id,
      senderId: requestUser.id,
      senderRole: requestUser.role as UserRole,
      body: dto.body.trim(),
    });

    const preview = dto.body.trim().slice(0, 120);
    await this.conversationRepository.updateLastMessage(conversation.id, preview);

    return message;
  }

  private async getAccessibleConversation(requestUser: AuthUser, conversationId: string) {
    const conversation = await this.conversationRepository.findById(conversationId);

    if (!conversation) {
      throw new NotFoundException("Conversation not found.");
    }

    const canAccess =
      requestUser.role === "admin" ||
      conversation.recruiterId === requestUser.id ||
      conversation.developerId === requestUser.id;

    if (!canAccess) {
      throw new ForbiddenException("You do not have access to this conversation.");
    }

    return conversation;
  }

  private toConversationResponse(
    conversation: any,
    recruiter: any,
    developer: any,
  ) {
    return {
      id: conversation.id,
      recruiter: recruiter
        ? { id: recruiter.id, name: recruiter.name, email: recruiter.email }
        : null,
      developer: developer
        ? { id: developer.id, name: developer.name, email: developer.email }
        : null,
      createdAt: conversation.createdAt,
      updatedAt: conversation.updatedAt,
      lastMessagePreview: conversation.lastMessagePreview,
      lastMessageAt: conversation.lastMessageAt,
    };
  }

  async getAnalyticsSummary() {
    const allConversations = await this.conversationRepository.find();
    
    let messagesTotal = 0;
    for (const conversation of allConversations) {
      const count = await this.messageRepository.countByConversationId(conversation.id);
      messagesTotal += count;
    }

    return {
      conversationsTotal: allConversations.length,
      messagesTotal,
    };
  }

  /**
   * Create a message (used by WebSocket gateway)
   */
  async createMessage(
    senderId: string,
    conversationId: string,
    body: string,
    senderRole: UserRoleType,
  ) {
    const message = await this.messageRepository.createMessage({
      conversationId,
      senderId,
      senderRole: senderRole as UserRole,
      body: body.trim(),
    });

    const preview = body.trim().slice(0, 120);
    await this.conversationRepository.updateLastMessage(conversationId, preview);

    return message;
  }

  /**
   * Mark a batch of messages as read
   */
  async markMessageBatchAsRead(
    messageIds: string[],
    userId: string,
  ): Promise<number> {
    if (!messageIds || messageIds.length === 0) {
      return 0;
    }

    // Use typeorm query builder for batch update
    const result = await this.messageRepository
      .createQueryBuilder('message')
      .update()
      .set({
        isRead: true,
        readAt: new Date(),
      })
      .whereInIds(messageIds)
      .execute();

    return result.affected || 0;
  }

  /**
   * Queue a read receipt job
   * Used by WebSocket gateway to defer read receipt processing
   */
  async queueReadReceipt(userId: string, messageId: string): Promise<void> {
    // This will be implemented when Bull is integrated into messaging module
    // For now, mark as read immediately
    const message = await this.messageRepository.findById(messageId);
    if (message && !message.isRead) {
      await this.messageRepository
        .createQueryBuilder('message')
        .update()
        .set({ isRead: true, readAt: new Date() })
        .where('id = :id', { id: messageId })
        .execute();
    }
  }

  /**
   * Broadcast read receipts via Redis pub/sub
   * Called by Bull job processor after batch update
   */
  async broadcastReadReceipts(
    messageIds: string[],
    userId: string,
  ): Promise<void> {
    // Broadcast implementation will be integrated with WebSocket gateway
    // The gateway will listen on Redis channels and emit to connected sockets
  }
}
