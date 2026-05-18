export const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000';

export const POKEMON_PAGE_SIZE = 24;

export const LIST_RULES = {
  MIN_SPECIES: 3,
  MAX_TOTAL_WEIGHT_HG: 1300,
} as const;
