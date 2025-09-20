import { Controller, Get, Query } from '@nestjs/common';
import { ApiOperation, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';
import { Song } from './song.entity';
import { SongsService } from './songs.service';

@Controller('songs')
@ApiTags('Songs')
export class SongsController {
  constructor(private readonly SongsService: SongsService) {}

  @Get()
  @ApiOperation({ summary: 'Get all songs ordered by a field' })
  @ApiQuery({
    name: 'sortBy',
    required: false,
    description: 'Field to sort the songs by',
  })
  @ApiResponse({ description: 'List of songs', type: [Song] })
  async getAllSongsOrderBy(
    @Query('sortBy') sortBy: string = '',
  ): Promise<Song[]> {
    return await this.SongsService.getAllSongsOrderBy(sortBy);
  }
}
