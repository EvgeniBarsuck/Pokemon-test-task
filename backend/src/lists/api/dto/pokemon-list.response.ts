import { ApiProperty } from '@nestjs/swagger';
import { PokemonList } from '../../domain/entities/pokemon-list.entity';
import { PokemonInListDto } from './pokemon-in-list.dto';

export class PokemonListResponse {
  @ApiProperty({ example: '507f1f77bcf86cd799439011', description: 'MongoDB ObjectId' })
  _id: string | undefined;

  @ApiProperty({ example: 'My starter team' })
  name!: string;

  @ApiProperty({ type: [PokemonInListDto] })
  pokemons!: PokemonInListDto[];

  @ApiProperty({ example: 420, description: 'Sum of all Pokémon weights in hg' })
  totalWeight!: number;

  @ApiProperty({ example: 3, description: 'Number of distinct species' })
  speciesCount!: number;

  @ApiProperty({ example: '2024-01-15T10:30:00.000Z', format: 'date-time', required: false })
  createdAt?: string;

  @ApiProperty({ example: '2024-01-15T10:30:00.000Z', format: 'date-time', required: false })
  updatedAt?: string;
}

export function toPokemonListResponse(list: PokemonList): PokemonListResponse {
  return {
    _id: list.id,
    name: list.name,
    pokemons: list.pokemons.map((p) => ({
      id: p.id,
      name: p.name,
      weight: p.weight,
      sprite: p.sprite,
      types: [...p.types],
    })),
    totalWeight: list.totalWeight,
    speciesCount: list.speciesCount,
    createdAt: list.createdAt?.toISOString(),
    updatedAt: list.updatedAt?.toISOString(),
  };
}
