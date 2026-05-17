import { ApiPropertyOptional } from "@nestjs/swagger";
import { IsOptional, IsString, MaxLength, MinLength } from "class-validator";

export class UpdateRecruiterProfileDto {
  @ApiPropertyOptional({
    example: "Niraj Sharma",
    description: "Recruiter display name shown in recruiter portal.",
  })
  @IsOptional()
  @IsString()
  @MinLength(2)
  @MaxLength(120)
  name?: string;
}
