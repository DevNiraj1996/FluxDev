import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsArray, ValidateNested } from 'class-validator';
import { ExperienceEntryDto } from './experience-entry.dto';

export class SaveExperienceStepDto {
  @ApiProperty({ type: [ExperienceEntryDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ExperienceEntryDto)
  experienceEntries!: ExperienceEntryDto[];
}
