import { Body, Controller, Get, Param, Patch, Query, Req, UseGuards } from "@nestjs/common";
import type { Request } from "express";
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiParam,
  ApiForbiddenResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from "@nestjs/swagger";
import { JwtAuthGuard } from "../auth/jwt.guard";
import { Roles } from "../auth/roles.decorator";
import { RolesGuard } from "../auth/roles.guard";
import { GetDeveloperProfileDto } from "./dto/get-developer-profile.dto";
import { SearchDevelopersDto } from "./dto/search-developers.dto";
import { UpdateRecruiterProfileDto } from "./dto/update-recruiter-profile.dto";
import { RecruiterService } from "./recruiter.service";

@ApiTags("Recruiter")
@ApiBearerAuth()
@Controller("recruiter")
@UseGuards(JwtAuthGuard, RolesGuard)
export class RecruiterController {
  constructor(private readonly recruiterService: RecruiterService) {}

  @Get("overview")
  @Roles("recruiter")
  @ApiOperation({ summary: "Get recruiter dashboard overview metrics" })
  @ApiOkResponse({ description: "Recruiter overview returned successfully" })
  @ApiUnauthorizedResponse({ description: "Missing or invalid token" })
  @ApiForbiddenResponse({ description: "Insufficient role privileges" })
  async getOverview(@Req() request: Request) {
    const user = request.user as { id: string };
    return this.recruiterService.getRecruiterOverview(user.id);
  }

  @Get("profile")
  @Roles("recruiter")
  @ApiOperation({ summary: "Get recruiter profile" })
  @ApiOkResponse({ description: "Recruiter profile fetched successfully" })
  @ApiUnauthorizedResponse({ description: "Missing or invalid token" })
  @ApiForbiddenResponse({ description: "Insufficient role privileges" })
  async getProfile(@Req() request: Request) {
    const user = request.user as { id: string };
    return this.recruiterService.getRecruiterProfile(user.id);
  }

  @Patch("profile")
  @Roles("recruiter")
  @ApiOperation({ summary: "Update recruiter profile" })
  @ApiOkResponse({ description: "Recruiter profile updated successfully" })
  @ApiBadRequestResponse({ description: "Invalid request payload" })
  @ApiUnauthorizedResponse({ description: "Missing or invalid token" })
  @ApiForbiddenResponse({ description: "Insufficient role privileges" })
  async updateProfile(
    @Req() request: Request,
    @Body() dto: UpdateRecruiterProfileDto,
  ) {
    const user = request.user as { id: string };
    return this.recruiterService.updateRecruiterProfile(user.id, dto);
  }

  @Get("developers")
  @Roles("recruiter", "admin")
  @ApiOperation({
    summary: "Search and filter developer accounts",
    description:
      "Returns developer users with text filters, pagination, and sorting.",
  })
  @ApiOkResponse({ description: "Developer search results" })
  @ApiUnauthorizedResponse({ description: "Missing or invalid token" })
  @ApiForbiddenResponse({ description: "Insufficient role privileges" })
  async searchDevelopers(@Query() query: SearchDevelopersDto) {
    return this.recruiterService.searchDevelopers(query);
  }

  @Get("developers/:developerId")
  @Roles("recruiter", "admin")
  @ApiOperation({ summary: "Get a developer profile for recruiter review" })
  @ApiParam({ name: "developerId", description: "Developer user id" })
  @ApiOkResponse({ description: "Developer profile fetched successfully" })
  @ApiUnauthorizedResponse({ description: "Missing or invalid token" })
  @ApiForbiddenResponse({ description: "Insufficient role privileges" })
  async getDeveloperProfile(
    @Param("developerId") developerId: string,
    @Query() query: GetDeveloperProfileDto,
  ) {
    return this.recruiterService.getDeveloperProfile(developerId, query);
  }
}