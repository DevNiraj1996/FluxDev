import { ApiProperty } from "@nestjs/swagger";
import { IsString, MaxLength, MinLength } from "class-validator";

export class SendMessageDto {
  @ApiProperty({
    description: "Message body text",
    example: "Hi, your profile looks great. Are you open to discussing a backend role?",
    minLength: 1,
    maxLength: 2000,
  })
  @IsString()
  @MinLength(1)
  @MaxLength(2000)
  body!: string;
}