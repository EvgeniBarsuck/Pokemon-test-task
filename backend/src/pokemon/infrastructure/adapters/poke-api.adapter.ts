import { HttpService } from '@nestjs/axios';
import { Inject, Injectable, Logger, ServiceUnavailableException } from '@nestjs/common';
import { ConfigType } from '@nestjs/config';
import { AxiosError } from 'axios';
import { firstValueFrom } from 'rxjs';
import { pokemonConfig } from '../../../config';
import { PokemonSummary } from '../../domain/entities/pokemon-summary';
import { PokemonNotFoundError } from '../../domain/exceptions/pokemon-not-found.exception';
import { PokeApiListResult, PokeApiPort } from '../../domain/ports/poke-api.port';

interface RawListResponse {
  count: number;
  results: { name: string; url: string }[];
}

interface RawPokemon {
  id: number;
  name: string;
  weight: number;
  sprites: {
    front_default: string | null;
    other?: { 'official-artwork'?: { front_default: string | null } };
  };
  types: { slot: number; type: { name: string; url: string } }[];
}

@Injectable()
export class PokeApiAdapter implements PokeApiPort {
  private readonly logger = new Logger(PokeApiAdapter.name);
  private readonly cache = new Map<string, PokemonSummary>();
  private readonly cacheMaxSize: number;

  constructor(
    private readonly http: HttpService,
    @Inject(pokemonConfig.KEY) config: ConfigType<typeof pokemonConfig>,
  ) {
    this.cacheMaxSize = config.cacheMaxSize;
  }

  async listNames(limit: number, offset: number): Promise<PokeApiListResult> {
    const data = await this.fetch<RawListResponse>('/pokemon', { limit, offset });
    return { count: data.count, names: data.results.map((r) => r.name) };
  }

  async fetchByName(name: string): Promise<PokemonSummary> {
    const key = name.toLowerCase();
    const cached = this.cache.get(key);
    if (cached) {
      this.cache.delete(key);
      this.cache.set(key, cached);
      return cached;
    }

    const data = await this.fetch<RawPokemon>(`/pokemon/${encodeURIComponent(key)}`, undefined, key);
    const summary: PokemonSummary = {
      id: data.id,
      name: data.name,
      weight: data.weight,
      sprite:
        data.sprites?.other?.['official-artwork']?.front_default ??
        data.sprites?.front_default ??
        null,
      types: (data.types ?? []).map((t) => t.type.name),
    };
    this.cache.set(key, summary);
    if (this.cache.size > this.cacheMaxSize) {
      const oldest = this.cache.keys().next().value;
      if (oldest !== undefined) this.cache.delete(oldest);
    }
    return summary;
  }

  private async fetch<T>(
    url: string,
    params?: Record<string, unknown>,
    notFoundIdentifier?: string,
  ): Promise<T> {
    try {
      const response = await firstValueFrom(this.http.get<T>(url, { params }));
      return response.data;
    } catch (err) {
      const axiosErr = err as AxiosError;
      if (axiosErr.response?.status === 404) {
        throw new PokemonNotFoundError(notFoundIdentifier ?? url);
      }
      this.logger.error(`PokeAPI error ${axiosErr.code ?? ''}: ${axiosErr.message}`);
      throw new ServiceUnavailableException('PokeAPI is unavailable');
    }
  }
}
