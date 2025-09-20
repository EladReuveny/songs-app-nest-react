import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import * as fs from 'fs';
import * as path from 'path';
import * as readline from 'readline';
import { Repository } from 'typeorm';
import { SongDto } from './dto/song.dto';
import { Song } from './song.entity';

@Injectable()
export class SongsService {
  constructor(
    @InjectRepository(Song)
    private readonly SongRepository: Repository<Song>,
  ) {}

  /**
   * Reads songs from a CSV file, validates them, and saves them to the database.
   * Skips invalid rows and logs warnings.
   */
  private async readSongsFromCsv(): Promise<void> {
    const songs: Song[] = [];
    const filePath = path.join(process.cwd(), './src/assets/songs-list.csv');

    const fileStream = fs.createReadStream(filePath);
    const readLine = readline.createInterface({
      input: fileStream,
      crlfDelay: Infinity,
    });

    let isFirstLine = true;
    for await (let line of readLine) {
      if (isFirstLine) {
        isFirstLine = false;
        continue;
      }
      const parts = line.split(';');

      const songDto = plainToInstance(SongDto, {
        name: parts[0]?.trim().toLowerCase(),
        band: parts[1]?.trim().toLowerCase(),
        year: Number(parts[2]?.trim()),
      });

      const errors = await validate(songDto);
      if (errors.length > 0) {
        console.warn('Skipping invalid row:', parts, errors);
        continue;
      }

      const song = new Song();
      song.name = songDto.name;
      song.band = songDto.band;
      song.year = songDto.year;

      songs.push(song);
    }

    await this.SongRepository.save(songs);
  }

  /**
   * Retrieves all songs from the database and returns them in the order specified by sortBy.
   * If sortBy is not provided, the songs are returned in the default order (name, band, year).
   *
   * @param {string} [sortBy=""] - The field to sort the songs by.
   * @returns {Promise<Song[]>} - A promise resolving to an array of Song objects.
   */
  async getAllSongsOrderBy(sortBy: string): Promise<Song[]> {
    const songsCount = await this.SongRepository.count();
    if (songsCount === 0) {
      await this.readSongsFromCsv();
    }

    switch (sortBy) {
      case 'name':
        return await this.SongRepository.find({ order: { name: 'ASC' } });
      case 'band':
        return await this.SongRepository.find({ order: { band: 'ASC' } });
      case 'year':
        return await this.SongRepository.find({ order: { year: 'ASC' } });
      default:
        return await this.SongRepository.find();
    }
  }
}
