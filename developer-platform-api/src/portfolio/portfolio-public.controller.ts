import { Controller, Get, Param } from '@nestjs/common';
import { ApiNotFoundResponse, ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { PortfolioService } from './portfolio.service';

@ApiTags('Portfolio')
@Controller('portfolio/resume')
export class PortfolioPublicController {
  constructor(private readonly portfolioService: PortfolioService) {}

  @Get('public/:slug')
  @ApiOperation({ summary: 'Get published public resume by developer slug' })
  @ApiOkResponse({ description: 'Published resume returned' })
  @ApiNotFoundResponse({ description: 'Public resume not found' })
  getPublicResume(@Param('slug') slug: string) {
    return this.portfolioService.getPublicResumeBySlug(slug);
  }
}
