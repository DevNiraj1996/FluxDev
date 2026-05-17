import { Body, Controller, Get, HttpCode, Post, Req, UseGuards } from "@nestjs/common";
import type { Request } from "express";
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiForbiddenResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from "@nestjs/swagger";
import { AuthService } from "./auth.service";
import { LoginDto } from "./dto/login.dto";
import { RegisterDto } from "./dto/register.dto";
import { JwtAuthGuard } from "./jwt.guard";
import { Roles } from "./roles.decorator";
import { RolesGuard } from "./roles.guard";

@ApiTags("Auth")
@Controller("auth")
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post("register")
  @ApiOperation({
    summary: "Register a new user",
    description: "Register as either a developer or recruiter. Role-specific fields are validated based on the role parameter.",
  })
  @ApiOkResponse({
    description: "User registered successfully",
    schema: {
      example: {
        success: true,
        message: "Registration successful.",
        user: {
          id: "550e8400-e29b-41d4-a716-446655440000",
          name: "Jane Doe",
          email: "jane@example.com",
          role: "recruiter",
        },
      },
    },
  })
  @ApiBadRequestResponse({
    description: "Validation error - Missing required fields for role or invalid format",
    schema: {
      example: {
        statusCode: 400,
        message: [
          "Company name must be a string for recruiters",
          "portfolio must be a URL address for developers",
        ],
        error: "Bad Request",
      },
    },
  })
  async register(@Body() dto: RegisterDto) {
    return this.authService.register(dto);
  }

  @Post("login")
  @HttpCode(200)
  @ApiOperation({ summary: "Authenticate user and issue access token" })
  @ApiOkResponse({
    description: "Login successful",
  })
  @ApiBadRequestResponse({ description: "Validation error" })
  @ApiUnauthorizedResponse({ description: "Invalid credentials" })
  async login(@Body() dto: LoginDto) {
    return this.authService.login(dto);
  }

  @Get("profile")
  @UseGuards(JwtAuthGuard)
  @HttpCode(200)
  @ApiBearerAuth()
  @ApiOperation({ summary: "Get authenticated user profile" })
  @ApiOkResponse({ description: "Authenticated user profile" })
  @ApiUnauthorizedResponse({ description: "Missing or invalid token" })
  async profile(@Req() request: Request) {
    return request.user;
  }

  @Get("developer/overview")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("developer")
  @HttpCode(200)
  @ApiBearerAuth()
  @ApiOperation({ summary: "Developer-only overview endpoint" })
  @ApiOkResponse({ description: "Developer access granted" })
  @ApiUnauthorizedResponse({ description: "Missing or invalid token" })
  @ApiForbiddenResponse({ description: "Insufficient role privileges" })
  developerOverview(@Req() request: Request) {
    return {
      message: "Developer access granted.",
      user: request.user,
    };
  }

  @Get("recruiter/overview")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("recruiter")
  @HttpCode(200)
  @ApiBearerAuth()
  @ApiOperation({ summary: "Recruiter-only overview endpoint" })
  @ApiOkResponse({ description: "Recruiter access granted" })
  @ApiUnauthorizedResponse({ description: "Missing or invalid token" })
  @ApiForbiddenResponse({ description: "Insufficient role privileges" })
  recruiterOverview(@Req() request: Request) {
    return {
      message: "Recruiter access granted.",
      user: request.user,
    };
  }

  @Get("admin/overview")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("admin")
  @HttpCode(200)
  @ApiBearerAuth()
  @ApiOperation({ summary: "Admin-only overview endpoint" })
  @ApiOkResponse({ description: "Admin access granted" })
  @ApiUnauthorizedResponse({ description: "Missing or invalid token" })
  @ApiForbiddenResponse({ description: "Insufficient role privileges" })
  adminOverview(@Req() request: Request) {
    return {
      message: "Admin access granted.",
      user: request.user,
    };
  }
}
