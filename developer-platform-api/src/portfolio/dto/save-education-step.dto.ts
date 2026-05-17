import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsArray, ValidateNested } from 'class-validator';
import { EducationEntryDto } from './education-entry.dto';

export class SaveEducationStepDto {
  @ApiProperty({ type: [EducationEntryDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => EducationEntryDto)
  educationEntries!: EducationEntryDto[];
}
