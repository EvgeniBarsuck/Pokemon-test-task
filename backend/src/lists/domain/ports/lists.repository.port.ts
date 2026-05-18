import { PokemonList } from '../entities/pokemon-list.entity';

export interface ListsRepositoryPort {
  findAll(): Promise<PokemonList[]>;
  findById(id: string): Promise<PokemonList | null>;
  create(list: PokemonList): Promise<PokemonList>;
  deleteById(id: string): Promise<boolean>;
  findNamesMatching(pattern: RegExp): Promise<string[]>;
}

export const LISTS_REPOSITORY_PORT = Symbol('LISTS_REPOSITORY_PORT');
