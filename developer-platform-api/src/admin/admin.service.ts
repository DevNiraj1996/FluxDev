import { Injectable } from "@nestjs/common";
import { UpsertThemeDto } from "./dto/upsert-theme.dto";
import { MessagingService } from "../messaging/messaging.service";
import { UsersService } from "../users/users.service";
import { ThemeRepository } from "../database/repositories";

@Injectable()
export class AdminService {
  constructor(
    private readonly usersService: UsersService,
    private readonly messagingService: MessagingService,
    private readonly themeRepository: ThemeRepository,
  ) {}

  async getAnalyticsOverview() {
    const roleCounts = await this.usersService.getRoleCounts();
    const messaging = this.messagingService.getAnalyticsSummary();

    return {
      users: roleCounts,
      messaging,
      themes: {
        total: (await this.themeRepository.listAll()).total,
      },
    };
  }

  async listThemes() {
    return this.themeRepository.listAll();
  }

  upsertTheme(dto: UpsertThemeDto) {
    return this.themeRepository.upsertTheme({
      key: dto.key.trim().toLowerCase(),
      name: dto.name.trim(),
      primaryColor: dto.primaryColor,
      accentColor: dto.accentColor,
      backgroundColor: dto.backgroundColor,
    });
  }
}