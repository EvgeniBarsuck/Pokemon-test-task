import { ApiProperty } from '@nestjs/swagger';
import { PokemonSummaryDto } from './pokemon-summary.dto';

export class PaginatedPokemonsDto {
  @ApiProperty({ example: 1302, description: 'Total number of Pokémon in the source' })
  total!: number;

  @ApiProperty({ example: 24 })
  limit!: number;

  @ApiProperty({ example: 0 })
  offset!: number;

  @ApiProperty({ type: [PokemonSummaryDto] })
  items!: PokemonSummaryDto[];
}
