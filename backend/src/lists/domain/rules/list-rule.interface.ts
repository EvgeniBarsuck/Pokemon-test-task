import { PokemonList } from '../entities/pokemon-list.entity';

export interface ListRule {
  validate(list: PokemonList): void;
}

export const LIST_RULES_TOKEN = Symbol('LIST_RULES');
