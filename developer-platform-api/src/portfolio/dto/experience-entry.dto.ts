import { ApiProperty } from '@nestjs/swagger';
import {
  IsArray,
  IsDateString,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

export class ExperienceEntryDto {
  @ApiProperty({ example: 'Acme Labs', minLength: 2, maxLength: 160 })
  @IsString()
  @MinLength(2)
  @MaxLength(160)
  companyName!: string;

  @ApiProperty({ example: 'Frontend Engineer', minLength: 2, maxLength: 120 })
  @IsString()
  @MinLength(2)
  @MaxLength(120)
  jobTitle!: string;

  @ApiProperty({ example: '2024-06-01' })
  @IsDateString()
  joiningDate!: string;

  @ApiProperty({ example: '2026-04-30' })
  @IsDateString()
  endDate!: string;

  @ApiProperty({
    example: 'Built and maintained recruiter-facing workflows and search UI.',
    minLength: 10,
    maxLength: 4000,
  })
  @IsString()
  @MinLength(10)
  @MaxLength(4000)
  description!: string;

  @ApiProperty({ type: [String], example: ['React', 'TypeScript', 'Tailwind CSS'] })
  @IsArray()
  @IsString({ each: true })
  techStack!: string[];
}
