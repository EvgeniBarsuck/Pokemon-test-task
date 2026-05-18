export interface PokemonSummary {
  id: number;
  name: string;
  weight: number;
  sprite: string | null;
  types: string[];
}

export interface PaginatedPokemons {
  total: number;
  limit: number;
  offset: number;
  items: PokemonSummary[];
}
