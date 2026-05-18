import { useQuery } from '@tanstack/react-query';
import { pokemonApi } from '../api';
import { POKEMON_PAGE_SIZE } from '../config';

export function usePokemonQuery(params: { page: number; search?: string }) {
  const offset = params.page * POKEMON_PAGE_SIZE;
  return useQuery({
    queryKey: ['pokemon', { limit: POKEMON_PAGE_SIZE, offset, search: params.search }],
    queryFn: () =>
      pokemonApi.list({ limit: POKEMON_PAGE_SIZE, offset, search: params.search || undefined }),
  });
}
