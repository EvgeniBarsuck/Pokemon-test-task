import { ListPokemon } from '../entities/list-pokemon';

export interface PokemonCatalogPort {
  getManyByNames(names: string[]): Promise<ListPokemon[]>;
}

export const POKEMON_CATALOG_PORT = Symbol('POKEMON_CATALOG_PORT');
