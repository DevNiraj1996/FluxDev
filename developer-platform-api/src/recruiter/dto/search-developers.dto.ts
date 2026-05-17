import {
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
  MinLength,
} from "class-validator";
import { Type } from "class-transformer";
import { ApiPropertyOptional } from "@nestjs/swagger";

export class SearchDevelopersDto {
  @ApiPropertyOptional({
    description: "General search text matched against developer name and email",
    example: "niraj",
  })
  @IsOptional()
  @IsString()
  @MinLength(1)
  @MaxLength(100)
  q?: string;

  @ApiPropertyOptional({
    description: "Filter by partial developer name",
    example: "sharma",
  })
  @IsOptional()
  @IsString()
  @MinLength(1)
  @MaxLength(100)
  name?: string;

  @ApiPropertyOptional({
    description: "Filter by partial developer email",
    example: "example.com",
  })
  @IsOptional()
  @IsString()
  @MinLength(1)
  @MaxLength(120)
  email?: string;

  @ApiPropertyOptional({
    description: "Maximum results to return",
    example: 20,
    minimum: 1,
    maximum: 100,
    default: 20,
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  limit?: number;

  @ApiPropertyOptional({
    description: "Number of results to skip",
    example: 0,
    minimum: 0,
    default: 0,
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  offset?: number;

  @ApiPropertyOptional({
    description: "Sort field for results",
    enum: ["createdAt", "name"],
    default: "createdAt",
  })
  @IsOptional()
  @IsIn(["createdAt", "name"])
  sortBy?: "createdAt" | "name";

  @ApiPropertyOptional({
    description: "Sort direction",
    enum: ["asc", "desc"],
    default: "desc",
  })
  @IsOptional()
  @IsIn(["asc", "desc"])
  sortOrder?: "asc" | "desc";
}