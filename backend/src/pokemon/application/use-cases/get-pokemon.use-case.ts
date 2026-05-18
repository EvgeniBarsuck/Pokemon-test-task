import { Inject, Injectable } from '@nestjs/common';
import { PokemonSummary } from '../../domain/entities/pokemon-summary';
import { POKE_API_PORT, PokeApiPort } from '../../domain/ports/poke-api.port';

@Injectable()
export class GetPokemonUseCase {
  constructor(@Inject(POKE_API_PORT) private readonly pokeApi: PokeApiPort) {}

  execute(name: string): Promise<PokemonSummary> {
    return this.pokeApi.fetchByName(name.trim().toLowerCase());
  }
}
