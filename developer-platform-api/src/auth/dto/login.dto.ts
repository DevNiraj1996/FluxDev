import { IsEmail, IsString, MinLength } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class LoginDto {
  @ApiProperty({
    example: "dev@example.com",
    description: "User email used to sign in",
  })
  @IsEmail()
  email!: string;

  @ApiProperty({
    minLength: 8,
    example: "strongPass123",
    description: "User password",
  })
  @IsString()
  @MinLength(8)
  password!: string;
}
