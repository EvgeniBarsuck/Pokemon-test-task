import { ApiProperty } from '@nestjs/swagger';

export class ListExportFileDto {
  @ApiProperty({ example: 1, description: 'File format version for compatibility checks' })
  formatVersion!: number;

  @ApiProperty({ example: 'My starter team' })
  name!: string;

  @ApiProperty({ example: ['pikachu', 'bulbasaur', 'squirtle'], type: [String] })
  pokemonNames!: string[];

  @ApiProperty({ example: '2024-01-15T10:30:00.000Z', format: 'date-time' })
  exportedAt!: string;
}
