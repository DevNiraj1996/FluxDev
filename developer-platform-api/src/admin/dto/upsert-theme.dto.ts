import { ApiProperty } from "@nestjs/swagger";
import { IsHexColor, IsString, MaxLength, MinLength } from "class-validator";

export class UpsertThemeDto {
  @ApiProperty({
    description: "Unique theme key",
    example: "oceanic",
    minLength: 2,
    maxLength: 40,
  })
  @IsString()
  @MinLength(2)
  @MaxLength(40)
  key!: string;

  @ApiProperty({
    description: "Display name shown in admin dashboard",
    example: "Oceanic Horizon",
    minLength: 2,
    maxLength: 60,
  })
  @IsString()
  @MinLength(2)
  @MaxLength(60)
  name!: string;

  @ApiProperty({
    description: "Primary color for the theme",
    example: "#1D4ED8",
  })
  @IsHexColor()
  primaryColor!: string;

  @ApiProperty({
    description: "Accent color for the theme",
    example: "#0EA5E9",
  })
  @IsHexColor()
  accentColor!: string;

  @ApiProperty({
    description: "Background color for the theme",
    example: "#F8FAFC",
  })
  @IsHexColor()
  backgroundColor!: string;
}