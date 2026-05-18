import { ApiProperty } from '@nestjs/swagger';

export class PokemonInListDto {
  @ApiProperty({ example: 25 })
  id!: number;

  @ApiProperty({ example: 'pikachu' })
  name!: string;

  @ApiProperty({ example: 60, description: 'Weight in hectograms (hg)' })
  weight!: number;

  @ApiProperty({ nullable: true, example: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png' })
  sprite!: string | null;

  @ApiProperty({ example: ['electric'], type: [String] })
  types!: string[];
}
