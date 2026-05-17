import {
  IsEmail,
  IsIn,
  IsOptional,
  IsString,
  IsUrl,
  MinLength,
  ValidateIf,
} from "class-validator";
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export class RegisterDto {
  @ApiProperty({
    minLength: 2,
    example: "Niraj Sharma",
    description: "Full name of the registering user",
  })
  @IsString()
  @MinLength(2)
  name!: string;

  @ApiProperty({
    example: "dev@example.com",
    description: "User email",
  })
  @IsEmail()
  email!: string;

  @ApiProperty({
    minLength: 8,
    example: "strongPass123",
    description: "Password with minimum 8 characters",
  })
  @IsString()
  @MinLength(8)
  password!: string;

  @ApiProperty({
    enum: ["developer", "recruiter"],
    example: "developer",
    description: "Role of the registering user (required)",
  })
  @IsIn(["developer", "recruiter"])
  role!: "developer" | "recruiter";

  // Developer-specific optional fields
  @ApiPropertyOptional({
    example: "https://github.com/username",
    description: "GitHub profile URL (developers only)",
  })
  @ValidateIf((obj: RegisterDto) => obj.role === "developer")
  @IsOptional()
  @IsUrl()
  github?: string;

  @ApiPropertyOptional({
    example: "https://portfolio.example.com",
    description: "Portfolio website URL (developers only)",
  })
  @ValidateIf((obj: RegisterDto) => obj.role === "developer")
  @IsOptional()
  @IsUrl()
  portfolio?: string;

  // Recruiter-specific required fields
  @ApiPropertyOptional({
    example: "Tech Innovations Inc.",
    description: "Company name (recruiters only, required)",
  })
  @ValidateIf((obj: RegisterDto) => obj.role === "recruiter")
  @IsString({ message: "Company name must be a string for recruiters" })
  @MinLength(2, { message: "Company name must be at least 2 characters" })
  companyName?: string;

  @ApiPropertyOptional({
    example: "Senior Recruiter",
    description: "Job title at company (recruiters only, required)",
  })
  @ValidateIf((obj: RegisterDto) => obj.role === "recruiter")
  @IsString({ message: "Job title must be a string for recruiters" })
  @MinLength(2, { message: "Job title must be at least 2 characters" })
  jobTitle?: string;
}
