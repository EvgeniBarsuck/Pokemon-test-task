import { ApiProperty } from '@nestjs/swagger';

export class PokemonSummaryDto {
  @ApiProperty({ example: 25, description: 'National Pokédex number' })
  id!: number;

  @ApiProperty({ example: 'pikachu' })
  name!: string;

  @ApiProperty({ example: 60, description: 'Weight in hectograms (hg)' })
  weight!: number;

  @ApiProperty({
    example:
      'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png',
    nullable: true,
    description: 'Official artwork sprite URL, null if unavailable',
  })
  sprite!: string | null;

  @ApiProperty({ example: ['electric'], type: [String] })
  types!: string[];
}
