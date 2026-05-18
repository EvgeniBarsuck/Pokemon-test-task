import { Injectable } from '@nestjs/common';
import { GetPokemonUseCase } from '../../../pokemon/application/use-cases/get-pokemon.use-case';
import { PokemonNotFoundError } from '../../../pokemon/domain/exceptions/pokemon-not-found.exception';
import { ListPokemon } from '../../domain/entities/list-pokemon';
import { ListValidationError } from '../../domain/exceptions/list-validation.exception';
import { PokemonCatalogPort } from '../../domain/ports/pokemon-catalog.port';

@Injectable()
export class PokemonCatalogAdapter implements PokemonCatalogPort {
  constructor(private readonly getPokemon: GetPokemonUseCase) {}

  async getManyByNames(names: string[]): Promise<ListPokemon[]> {
    try {
      const summaries = await Promise.all(names.map((n) => this.getPokemon.execute(n)));
      return summaries.map(
        (s): ListPokemon => ({
          id: s.id,
          name: s.name,
          weight: s.weight,
          sprite: s.sprite,
          types: s.types,
        }),
      );
    } catch (err) {
      if (err instanceof PokemonNotFoundError) {
        throw new ListValidationError(err.message);
      }
      throw err;
    }
  }
}
