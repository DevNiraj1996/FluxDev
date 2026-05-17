import { ApiProperty } from '@nestjs/swagger';
import { IsDateString, IsString, MaxLength, MinLength } from 'class-validator';

export class EducationEntryDto {
  @ApiProperty({ example: 'B.Tech Computer Science', minLength: 2, maxLength: 160 })
  @IsString()
  @MinLength(2)
  @MaxLength(160)
  degree!: string;

  @ApiProperty({ example: 'National Institute of Technology', minLength: 2, maxLength: 160 })
  @IsString()
  @MinLength(2)
  @MaxLength(160)
  institution!: string;

  @ApiProperty({ example: '2020-08-01' })
  @IsDateString()
  startDate!: string;

  @ApiProperty({ example: '2024-05-31' })
  @IsDateString()
  endDate!: string;

  @ApiProperty({ example: '8.7 CGPA', minLength: 1, maxLength: 40 })
  @IsString()
  @MinLength(1)
  @MaxLength(40)
  gradeOrPercentage!: string;
}
