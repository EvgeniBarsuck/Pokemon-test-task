import type { PaginatedPokemon } from '../types';
import { API_URL, handle } from './client';

export const pokemonApi = {
  list(params: { limit: number; offset: number; search?: string }): Promise<PaginatedPokemon> {
    const url = new URL(`${API_URL}/pokemon`);
    url.searchParams.set('limit', String(params.limit));
    url.searchParams.set('offset', String(params.offset));
    if (params.search) url.searchParams.set('search', params.search);
    return fetch(url).then((r) => handle<PaginatedPokemon>(r));
  },
};
