import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsOptional, IsUUID } from "class-validator";

export class CreateConversationDto {
  @ApiProperty({
    description: "Developer user id participating in the conversation",
    example: "11111111-1111-4111-8111-111111111111",
  })
  @IsUUID()
  developerId!: string;

  @ApiPropertyOptional({
    description:
      "Recruiter user id for admin-created conversation. Recruiter users can omit this.",
    example: "22222222-2222-4222-8222-222222222222",
  })
  @IsOptional()
  @IsUUID()
  recruiterId?: string;
}