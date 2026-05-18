import { Inject, Injectable } from '@nestjs/common';
import { PaginatedPokemons } from '../../domain/entities/pokemon-summary';
import { PokemonNotFoundError } from '../../domain/exceptions/pokemon-not-found.exception';
import { POKE_API_PORT, PokeApiPort } from '../../domain/ports/poke-api.port';

export interface ListPokemonsInput {
  limit: number;
  offset: number;
  search?: string;
}

@Injectable()
export class ListPokemonsUseCase {
  constructor(@Inject(POKE_API_PORT) private readonly pokeApi: PokeApiPort) {}

  async execute(input: ListPokemonsInput): Promise<PaginatedPokemons> {
    const { limit, offset, search } = input;

    if (search && search.trim().length > 0) {
      try {
        const item = await this.pokeApi.fetchByName(search.trim().toLowerCase());
        return { total: 1, limit, offset, items: [item] };
      } catch (err) {
        if (err instanceof PokemonNotFoundError) {
          return { total: 0, limit, offset, items: [] };
        }
        throw err;
      }
    }

    const { count, names } = await this.pokeApi.listNames(limit, offset);
    const items = await Promise.all(names.map((n) => this.pokeApi.fetchByName(n)));
    return { total: count, limit, offset, items };
  }
}
