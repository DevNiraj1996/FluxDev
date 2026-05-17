import { Body, Controller, Get, Post, UseGuards } from "@nestjs/common";
import {
  ApiBearerAuth,
  ApiForbiddenResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from "@nestjs/swagger";
import { JwtAuthGuard } from "../auth/jwt.guard";
import { Roles } from "../auth/roles.decorator";
import { RolesGuard } from "../auth/roles.guard";
import { UpsertThemeDto } from "./dto/upsert-theme.dto";
import { AdminService } from "./admin.service";

@ApiTags("Admin")
@ApiBearerAuth()
@Controller("admin")
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles("admin")
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Get("analytics")
  @ApiOperation({ summary: "Get admin analytics overview" })
  @ApiOkResponse({ description: "Analytics overview" })
  @ApiUnauthorizedResponse({ description: "Missing or invalid token" })
  @ApiForbiddenResponse({ description: "Insufficient role privileges" })
  getAnalyticsOverview() {
    return this.adminService.getAnalyticsOverview();
  }

  @Get("themes")
  @ApiOperation({ summary: "List all managed themes" })
  @ApiOkResponse({ description: "Theme list" })
  @ApiUnauthorizedResponse({ description: "Missing or invalid token" })
  @ApiForbiddenResponse({ description: "Insufficient role privileges" })
  listThemes() {
    return this.adminService.listThemes();
  }

  @Post("themes")
  @ApiOperation({ summary: "Create or update a managed theme" })
  @ApiOkResponse({ description: "Theme created or updated" })
  @ApiUnauthorizedResponse({ description: "Missing or invalid token" })
  @ApiForbiddenResponse({ description: "Insufficient role privileges" })
  upsertTheme(@Body() dto: UpsertThemeDto) {
    return this.adminService.upsertTheme(dto);
  }
}