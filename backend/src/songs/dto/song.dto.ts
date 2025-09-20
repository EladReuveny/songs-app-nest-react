import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsString, Max, Min } from 'class-validator';

export class SongDto {
  @ApiProperty({ example: 'Imagine', description: 'Song name' })
  @IsString()
  name: string;

  @ApiProperty({ example: 'John Lennon', description: 'Band name' })
  @IsString()
  band: string;

  @ApiProperty({ example: 1971, description: 'Year of release' })
  @IsNumber()
  @Min(1900)
  @Max(new Date().getFullYear())
  year: number;
}
