import { ApiProperty } from '@nestjs/swagger';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Song {
  @PrimaryGeneratedColumn()
  @ApiProperty({ example: 1, description: 'The Unique ID of the song' })
  id: number;

  @Column()
  @ApiProperty({ example: 'Imagine', description: 'Song name' })
  name: string;

  @Column()
  @ApiProperty({ example: 'John Lennon', description: 'Band name' })
  band: string;

  @Column()
  @ApiProperty({ example: 1971, description: 'Year of release' })
  year: number;
}
