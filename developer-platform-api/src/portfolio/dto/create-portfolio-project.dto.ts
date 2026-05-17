import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsIn, IsOptional, IsString, IsUrl, MaxLength, MinLength } from "class-validator";

export class CreatePortfolioProjectDto {
  @ApiProperty({
    description: "Project title",
    example: "Realtime Search Platform",
    minLength: 2,
    maxLength: 120,
  })
  @IsString()
  @MinLength(2)
  @MaxLength(120)
  title!: string;

  @ApiProperty({
    description: "Project description",
    example: "Built a recruiter-grade search stack with semantic and keyword ranking.",
    minLength: 10,
    maxLength: 2000,
  })
  @IsString()
  @MinLength(10)
  @MaxLength(2000)
  description!: string;

  @ApiProperty({
    description: "GitHub repository URL",
    example: "https://github.com/example/realtime-search-platform",
  })
  @IsUrl({ require_protocol: true })
  githubUrl!: string;

  @ApiProperty({
    description: "Live demo URL",
    example: "https://search.example.com",
  })
  @IsUrl({ require_protocol: true })
  liveUrl!: string;

  @ApiPropertyOptional({
    description: "Project publication status",
    enum: ["draft", "published"],
    default: "draft",
  })
  @IsOptional()
  @IsIn(["draft", "published"])
  status?: "draft" | "published";
}