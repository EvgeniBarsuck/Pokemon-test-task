import { Controller, Get, Param, Query } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiServiceUnavailableResponse,
  ApiTags,
} from '@nestjs/swagger';
import { GetPokemonUseCase } from '../application/use-cases/get-pokemon.use-case';
import { ListPokemonsUseCase } from '../application/use-cases/list-pokemons.use-case';
import { ListPokemonQueryDto } from './dto/list-pokemon-query.dto';
import { PaginatedPokemonsDto } from './dto/paginated-pokemons.dto';
import { PokemonSummaryDto } from './dto/pokemon-summary.dto';

@ApiBearerAuth()
@ApiTags('pokemon')
@Controller('pokemon')
export class PokemonController {
  constructor(
    private readonly listPokemons: ListPokemonsUseCase,
    private readonly getPokemon: GetPokemonUseCase,
  ) {}

  @Get()
  @ApiOperation({ summary: 'Get paginated list of Pokémon from PokeAPI' })
  @ApiOkResponse({ type: PaginatedPokemonsDto })
  @ApiServiceUnavailableResponse({ description: 'PokeAPI is unavailable' })
  list(@Query() query: ListPokemonQueryDto): Promise<PaginatedPokemonsDto> {
    return this.listPokemons.execute({
      limit: query.limit,
      offset: query.offset,
      search: query.search,
    }) as Promise<PaginatedPokemonsDto>;
  }

  @Get(':name')
  @ApiOperation({ summary: 'Get details of a single Pokémon' })
  @ApiParam({ name: 'name', description: 'Pokémon name (lowercase)', example: 'pikachu' })
  @ApiOkResponse({ type: PokemonSummaryDto })
  @ApiNotFoundResponse({ description: 'Pokémon not found' })
  @ApiServiceUnavailableResponse({ description: 'PokeAPI is unavailable' })
  getOne(@Param('name') name: string): Promise<PokemonSummaryDto> {
    return this.getPokemon.execute(name) as Promise<PokemonSummaryDto>;
  }
}
