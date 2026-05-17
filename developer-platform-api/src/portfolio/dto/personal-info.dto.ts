import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, MaxLength, MinLength } from 'class-validator';

export class PersonalInfoDto {
  @ApiProperty({ example: 'Niraj Sharma', minLength: 2, maxLength: 120 })
  @IsString()
  @MinLength(2)
  @MaxLength(120)
  fullName!: string;

  @ApiProperty({ example: '+1 555 111 2222', minLength: 5, maxLength: 30 })
  @IsString()
  @MinLength(5)
  @MaxLength(30)
  contactNumber!: string;

  @ApiProperty({ example: 'niraj@example.com' })
  @IsEmail()
  emailAddress!: string;

  @ApiProperty({ example: 'Bengaluru, India', minLength: 2, maxLength: 140 })
  @IsString()
  @MinLength(2)
  @MaxLength(140)
  location!: string;
}
