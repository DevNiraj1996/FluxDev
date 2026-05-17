import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Req,
  UseGuards,
} from "@nestjs/common";
import {
  ApiBearerAuth,
  ApiForbiddenResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from "@nestjs/swagger";
import type { Request } from "express";
import { JwtAuthGuard } from "../auth/jwt.guard";
import { Roles } from "../auth/roles.decorator";
import { RolesGuard } from "../auth/roles.guard";
import { CreateConversationDto } from "./dto/create-conversation.dto";
import { SendMessageDto } from "./dto/send-message.dto";
import { MessagingService } from "./messaging.service";

type RequestUser = {
  id: string;
  role: "developer" | "recruiter" | "admin";
};

@ApiTags("Messaging")
@ApiBearerAuth()
@Controller("messaging")
@UseGuards(JwtAuthGuard, RolesGuard)
export class MessagingController {
  constructor(private readonly messagingService: MessagingService) {}

  @Post("conversations")
  @Roles("recruiter", "admin")
  @ApiOperation({ summary: "Create or reuse a conversation" })
  @ApiOkResponse({ description: "Conversation created or found" })
  @ApiUnauthorizedResponse({ description: "Missing or invalid token" })
  @ApiForbiddenResponse({ description: "Insufficient role privileges" })
  createConversation(
    @Req() request: Request & { user: RequestUser },
    @Body() dto: CreateConversationDto,
  ) {
    return this.messagingService.createConversation(request.user, dto);
  }

  @Get("conversations")
  @Roles("developer", "recruiter", "admin")
  @ApiOperation({ summary: "List conversations for current user" })
  @ApiOkResponse({ description: "Conversation list" })
  @ApiUnauthorizedResponse({ description: "Missing or invalid token" })
  @ApiForbiddenResponse({ description: "Insufficient role privileges" })
  listConversations(@Req() request: Request & { user: RequestUser }) {
    return this.messagingService.listConversations(request.user);
  }

  @Get("conversations/:conversationId/messages")
  @Roles("developer", "recruiter", "admin")
  @ApiOperation({ summary: "List messages in a conversation" })
  @ApiOkResponse({ description: "Message list" })
  @ApiUnauthorizedResponse({ description: "Missing or invalid token" })
  @ApiForbiddenResponse({ description: "Insufficient role privileges" })
  listMessages(
    @Req() request: Request & { user: RequestUser },
    @Param("conversationId") conversationId: string,
  ) {
    return this.messagingService.listMessages(request.user, conversationId);
  }

  @Post("conversations/:conversationId/messages")
  @Roles("developer", "recruiter", "admin")
  @ApiOperation({ summary: "Send a message in a conversation" })
  @ApiOkResponse({ description: "Message sent" })
  @ApiUnauthorizedResponse({ description: "Missing or invalid token" })
  @ApiForbiddenResponse({ description: "Insufficient role privileges" })
  sendMessage(
    @Req() request: Request & { user: RequestUser },
    @Param("conversationId") conversationId: string,
    @Body() dto: SendMessageDto,
  ) {
    return this.messagingService.sendMessage(request.user, conversationId, dto);
  }
}