import {
  createParamDecorator,
  ExecutionContext,
  Injectable,
  CanActivate,
  UnauthorizedException,
} from '@nestjs/common';
import { Socket } from 'socket.io';

/**
 * Custom decorator to extract authenticated socket from WebSocket context
 * Usage: @AuthSocket() socket: Socket
 */
export const AuthSocket = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) => {
    const socket: Socket = ctx.switchToWs().getClient();
    if (!socket.data.userId) {
      throw new UnauthorizedException('Socket not authenticated');
    }
    return socket;
  },
);

/**
 * Custom decorator to extract authenticated user info from WebSocket context
 * Usage: @AuthUser() user: { userId: string; role: string }
 */
export const AuthUser = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) => {
    const socket: Socket = ctx.switchToWs().getClient();
    if (!socket.data.userId) {
      throw new UnauthorizedException('Socket not authenticated');
    }
    return {
      userId: socket.data.userId,
      role: socket.data.userRole,
    };
  },
);
