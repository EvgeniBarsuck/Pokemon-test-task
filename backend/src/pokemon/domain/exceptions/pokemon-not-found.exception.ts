import { DomainError } from '../../../common/errors/domain.error';

export class PokemonNotFoundError extends DomainError {
  readonly statusCode = 404;

  constructor(name: string) {
    super(`Pokémon not found: ${name}`);
  }
}
