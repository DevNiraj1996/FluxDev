import { Module } from "@nestjs/common";
import { PortfolioController } from "./portfolio.controller";
import { PortfolioService } from "./portfolio.service";
import { PortfolioPublicController } from "./portfolio-public.controller";

@Module({
  controllers: [PortfolioController, PortfolioPublicController],
  providers: [PortfolioService],
})
export class PortfolioModule {}