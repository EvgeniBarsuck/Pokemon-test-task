export interface PokemonSummary {
  id: number;
  name: string;
  weight: number;
  sprite: string | null;
  types: string[];
}

export interface PaginatedPokemon {
  total: number;
  limit: number;
  offset: number;
  items: PokemonSummary[];
}

export interface PokemonList {
  id: string;
  name: string;
  pokemons: PokemonSummary[];
  totalWeight: number;
  speciesCount: number;
  createdAt: string;
  updatedAt: string;
}
