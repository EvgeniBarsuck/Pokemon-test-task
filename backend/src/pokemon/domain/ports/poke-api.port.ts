import { PokemonSummary } from '../entities/pokemon-summary';

export interface PokeApiListResult {
  count: number;
  names: string[];
}

export interface PokeApiPort {
  listNames(limit: number, offset: number): Promise<PokeApiListResult>;
  fetchByName(name: string): Promise<PokemonSummary>;
}

export const POKE_API_PORT = Symbol('POKE_API_PORT');
