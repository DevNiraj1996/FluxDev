import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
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
import { CreatePortfolioProjectDto } from "./dto/create-portfolio-project.dto";
import { UpdatePortfolioProjectDto } from "./dto/update-portfolio-project.dto";
import { PortfolioService } from "./portfolio.service";
import { SavePersonalStepDto } from "./dto/save-personal-step.dto";
import { SaveEducationStepDto } from "./dto/save-education-step.dto";
import { SaveExperienceStepDto } from "./dto/save-experience-step.dto";
import { SaveResumeThemeDto } from "./dto/save-resume-theme.dto";

type RequestUser = {
  id: string;
  role: "developer" | "recruiter" | "admin";
};

@ApiTags("Portfolio")
@ApiBearerAuth()
@Controller("portfolio")
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles("developer", "admin")
export class PortfolioController {
  constructor(private readonly portfolioService: PortfolioService) {}

  @Post("projects")
  @ApiOperation({ summary: "Create a portfolio project" })
  @ApiOkResponse({ description: "Project created" })
  @ApiUnauthorizedResponse({ description: "Missing or invalid token" })
  @ApiForbiddenResponse({ description: "Insufficient role privileges" })
  createProject(
    @Req() request: Request & { user: RequestUser },
    @Body() dto: CreatePortfolioProjectDto,
  ) {
    return this.portfolioService.createProject(request.user, dto);
  }

  @Get("projects")
  @ApiOperation({ summary: "List portfolio projects for current user" })
  @ApiOkResponse({ description: "Project list" })
  @ApiUnauthorizedResponse({ description: "Missing or invalid token" })
  @ApiForbiddenResponse({ description: "Insufficient role privileges" })
  listProjects(@Req() request: Request & { user: RequestUser }) {
    return this.portfolioService.listProjects(request.user);
  }

  @Get("projects/:projectId")
  @ApiOperation({ summary: "Get portfolio project by id" })
  @ApiOkResponse({ description: "Project details" })
  @ApiUnauthorizedResponse({ description: "Missing or invalid token" })
  @ApiForbiddenResponse({ description: "Insufficient role privileges" })
  getProject(
    @Req() request: Request & { user: RequestUser },
    @Param("projectId") projectId: string,
  ) {
    return this.portfolioService.getProject(request.user, projectId);
  }

  @Patch("projects/:projectId")
  @ApiOperation({ summary: "Update portfolio project" })
  @ApiOkResponse({ description: "Project updated" })
  @ApiUnauthorizedResponse({ description: "Missing or invalid token" })
  @ApiForbiddenResponse({ description: "Insufficient role privileges" })
  updateProject(
    @Req() request: Request & { user: RequestUser },
    @Param("projectId") projectId: string,
    @Body() dto: UpdatePortfolioProjectDto,
  ) {
    return this.portfolioService.updateProject(request.user, projectId, dto);
  }

  @Delete("projects/:projectId")
  @ApiOperation({ summary: "Delete portfolio project" })
  @ApiOkResponse({ description: "Project deleted" })
  @ApiUnauthorizedResponse({ description: "Missing or invalid token" })
  @ApiForbiddenResponse({ description: "Insufficient role privileges" })
  removeProject(
    @Req() request: Request & { user: RequestUser },
    @Param("projectId") projectId: string,
  ) {
    return this.portfolioService.removeProject(request.user, projectId);
  }

  @Post('resume/steps/personal')
  @ApiOperation({ summary: 'Save personal resume step as draft' })
  @ApiOkResponse({ description: 'Personal step saved' })
  @ApiUnauthorizedResponse({ description: 'Missing or invalid token' })
  @ApiForbiddenResponse({ description: 'Insufficient role privileges' })
  savePersonalStep(
    @Req() request: Request & { user: RequestUser },
    @Body() dto: SavePersonalStepDto,
  ) {
    return this.portfolioService.savePersonalStep(request.user, dto);
  }

  @Post('resume/steps/education')
  @ApiOperation({ summary: 'Save education resume step as draft' })
  @ApiOkResponse({ description: 'Education step saved' })
  @ApiUnauthorizedResponse({ description: 'Missing or invalid token' })
  @ApiForbiddenResponse({ description: 'Insufficient role privileges' })
  saveEducationStep(
    @Req() request: Request & { user: RequestUser },
    @Body() dto: SaveEducationStepDto,
  ) {
    return this.portfolioService.saveEducationStep(request.user, dto);
  }

  @Post('resume/steps/experience')
  @ApiOperation({ summary: 'Save experience resume step as draft or final step' })
  @ApiOkResponse({ description: 'Experience step saved' })
  @ApiUnauthorizedResponse({ description: 'Missing or invalid token' })
  @ApiForbiddenResponse({ description: 'Insufficient role privileges' })
  saveExperienceStep(
    @Req() request: Request & { user: RequestUser },
    @Body() dto: SaveExperienceStepDto,
  ) {
    return this.portfolioService.saveExperienceStep(request.user, dto);
  }

  @Get('resume/me')
  @ApiOperation({ summary: 'Get current user resume draft/published state' })
  @ApiOkResponse({ description: 'Resume retrieved' })
  @ApiUnauthorizedResponse({ description: 'Missing or invalid token' })
  @ApiForbiddenResponse({ description: 'Insufficient role privileges' })
  getMyResume(@Req() request: Request & { user: RequestUser }) {
    return this.portfolioService.getMyResume(request.user);
  }

  @Post('resume/theme')
  @ApiOperation({ summary: 'Save selected resume theme' })
  @ApiOkResponse({ description: 'Selected theme saved' })
  @ApiUnauthorizedResponse({ description: 'Missing or invalid token' })
  @ApiForbiddenResponse({ description: 'Insufficient role privileges' })
  saveSelectedTheme(
    @Req() request: Request & { user: RequestUser },
    @Body() dto: SaveResumeThemeDto,
  ) {
    return this.portfolioService.saveSelectedTheme(request.user, dto.themeId);
  }

  @Post('resume/publish')
  @ApiOperation({ summary: 'Publish resume after all mandatory steps are completed' })
  @ApiOkResponse({ description: 'Resume published' })
  @ApiUnauthorizedResponse({ description: 'Missing or invalid token' })
  @ApiForbiddenResponse({ description: 'Insufficient role privileges' })
  publishResume(@Req() request: Request & { user: RequestUser }) {
    return this.portfolioService.publishResume(request.user);
  }
}