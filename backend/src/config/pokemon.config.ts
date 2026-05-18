import { registerAs } from '@nestjs/config';

export const pokemonConfig = registerAs('pokemon', () => ({
  apiBaseUrl: process.env.POKEAPI_BASE_URL!,
  apiTimeoutMs: parseInt(process.env.POKEAPI_TIMEOUT_MS ?? '10000', 10),
  cacheMaxSize: parseInt(process.env.POKEMON_CACHE_MAX_SIZE ?? '500', 10),
}));
