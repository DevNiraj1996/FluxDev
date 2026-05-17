import {
  WebSocketGateway,
  SubscribeMessage,
  OnGatewayInit,
  OnGatewayConnection,
  OnGatewayDisconnect,
  MessageBody,
  ConnectedSocket,
} from '@nestjs/websockets';
import { Logger, Injectable, Inject } from '@nestjs/common';
import { Server, Socket } from 'socket.io';
import { MessagingService } from '../messaging.service';
import { RateLimiterService } from '../../common/services/rate-limiter.service';
import { REDIS_CLIENT } from '../../common/providers/redis.providers';
import * as jwt from 'jsonwebtoken';

export type RedisClient = ReturnType<typeof import('redis').createClient>;

/**
 * WebSocket Gateway for real-time messaging
 * Handles: messages, typing indicators, read receipts, presence tracking
 * 
 * Note: Redis adapter can be added later for multi-server support
 */

@Injectable()
@WebSocketGateway({
  namespace: '/messaging',
  cors: {
    origin: (process.env.FRONTEND_ORIGIN || 'http://localhost:3001,http://localhost:3002,http://localhost:3003')
      .split(',')
      .map((origin) => origin.trim())
      .filter(Boolean),
    credentials: true,
  },
  transports: ['websocket', 'polling'],
})
export class MessagingGateway
  implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect
{
  private server!: Server;
  private readonly logger = new Logger('MessagingGateway');
  private userConnections = new Map<string, Set<string>>();

  constructor(
    private readonly messagingService: MessagingService,
    private readonly rateLimiter: RateLimiterService,
    @Inject(REDIS_CLIENT) private readonly redisClient: RedisClient,
  ) {}

  /**
   * Initialize the gateway
   */
  afterInit(server: Server) {
    this.server = server;
    this.logger.log('WebSocket Gateway initialized');
  }

  /**
   * Handle new WebSocket connection
   */
  async handleConnection(socket: Socket) {
    try {
      const token = socket.handshake.auth.token;
      if (!token) {
        this.logger.warn(`Connection rejected: no token (${socket.id})`);
        socket.disconnect(true);
        return;
      }

      const jwtSecret = process.env.JWT_SECRET || 'dev-local-secret';
      const decoded = jwt.verify(token, jwtSecret) as any;
      const userId = decoded.sub;

      if (!userId) {
        this.logger.warn(`Connection rejected: invalid token (${socket.id})`);
        socket.disconnect(true);
        return;
      }

      socket.data.userId = userId;
      socket.data.userRole = decoded.role;

      if (!this.userConnections.has(userId)) {
        this.userConnections.set(userId, new Set());
      }
      this.userConnections.get(userId)!.add(socket.id);
      socket.join(`user:${userId}`);

      this.logger.log(`User ${userId} connected (${socket.id})`);
    } catch (error) {
      const err = error as Error;
      this.logger.error(`Connection error: ${err.message}`);
      socket.disconnect(true);
    }
  }

  /**
   * Handle WebSocket disconnection
   */
  async handleDisconnect(socket: Socket) {
    const userId = socket.data.userId;
    if (!userId) return;

    try {
      const userSockets = this.userConnections.get(userId);
      if (userSockets) {
        userSockets.delete(socket.id);
        if (userSockets.size === 0) {
          this.userConnections.delete(userId);
        }
      }
      this.logger.log(`User ${userId} disconnected (${socket.id})`);
    } catch (error) {
      const err = error as Error;
      this.logger.error(`Disconnect error: ${err.message}`);
    }
  }

  /**
   * Send a message to a recipient
   */
  @SubscribeMessage('sendMessage')
  async handleSendMessage(
    @ConnectedSocket() socket: Socket,
    @MessageBody()
    payload: {
      recipientId: string;
      conversationId: string;
      body: string;
    },
  ) {
    const senderId = socket.data.userId;
    const senderRole = socket.data.userRole;

    try {
      const isAllowed = await this.rateLimiter.checkRateLimit(
        senderId,
        'message',
        100,
        3600,
      );

      if (!isAllowed) {
        socket.emit('error', {
          message: 'Rate limit exceeded',
        });
        return;
      }

      if (payload.recipientId === senderId) {
        socket.emit('error', { message: 'Cannot send to yourself' });
        return;
      }

      const message = await this.messagingService.createMessage(
        senderId,
        payload.conversationId,
        payload.body,
        senderRole,
      );

      socket.emit('messageSent', {
        messageId: message.id,
        createdAt: message.createdAt,
      });

      this.server.to(`user:${payload.recipientId}`).emit('receiveMessage', {
        messageId: message.id,
        conversationId: payload.conversationId,
        senderId,
        body: payload.body,
        createdAt: message.createdAt,
      });

      this.logger.log(`Message sent: ${senderId} → ${payload.recipientId}`);
    } catch (error) {
      const err = error as Error;
      this.logger.error(`Send message error: ${err.message}`);
      socket.emit('error', { message: 'Failed to send message' });
    }
  }

  /**
   * Typing indicator: start
   */
  @SubscribeMessage('typingStart')
  async handleTypingStart(
    @ConnectedSocket() socket: Socket,
    @MessageBody()
    payload: {
      conversationId: string;
      recipientId: string;
    },
  ) {
    const senderId = socket.data.userId;

    try {
      const isAllowed = await this.rateLimiter.checkRateLimit(
        socket.id,
        'typing',
        1,
        1,
      );

      if (!isAllowed) return;

      this.server.to(`user:${payload.recipientId}`).emit('typingStart', {
        conversationId: payload.conversationId,
        senderId,
      });
    } catch (error) {
      const err = error as Error;
      this.logger.error(`Typing error: ${err.message}`);
    }
  }

  /**
   * Typing indicator: stop
   */
  @SubscribeMessage('typingStop')
  handleTypingStop(
    @ConnectedSocket() socket: Socket,
    @MessageBody()
    payload: {
      conversationId: string;
      recipientId: string;
    },
  ) {
    const senderId = socket.data.userId;

    this.server.to(`user:${payload.recipientId}`).emit('typingStop', {
      conversationId: payload.conversationId,
      senderId,
    });
  }

  /**
   * Mark message as read
   */
  @SubscribeMessage('messageRead')
  async handleMessageRead(
    @ConnectedSocket() socket: Socket,
    @MessageBody()
    payload: {
      messageId: string;
      conversationId: string;
      senderId: string;
    },
  ) {
    const userId = socket.data.userId;

    try {
      await this.messagingService.queueReadReceipt(userId, payload.messageId);

      this.server.to(`user:${payload.senderId}`).emit('messageRead', {
        messageId: payload.messageId,
        conversationId: payload.conversationId,
        readBy: userId,
        readAt: new Date(),
      });
    } catch (error) {
      const err = error as Error;
      this.logger.error(`Mark read error: ${err.message}`);
    }
  }

  /**
   * Get active connection count (for monitoring)
   */
  getActiveConnectionCount(): number {
    let total = 0;
    this.userConnections.forEach((sockets) => {
      total += sockets.size;
    });
    return total;
  }
}
