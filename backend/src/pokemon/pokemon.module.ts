import { HttpModule } from '@nestjs/axios';
import { Module } from '@nestjs/common';
import { ConfigType } from '@nestjs/config';
import { pokemonConfig } from '../config';
import { GetPokemonUseCase } from './application/use-cases/get-pokemon.use-case';
import { ListPokemonsUseCase } from './application/use-cases/list-pokemons.use-case';
import { POKE_API_PORT } from './domain/ports/poke-api.port';
import { PokeApiAdapter } from './infrastructure/adapters/poke-api.adapter';
import { PokemonController } from './api/pokemon.controller';

@Module({
  imports: [
    HttpModule.registerAsync({
      inject: [pokemonConfig.KEY],
      useFactory: (config: ConfigType<typeof pokemonConfig>) => ({
        baseURL: config.apiBaseUrl,
        timeout: config.apiTimeoutMs,
      }),
    }),
  ],
  controllers: [PokemonController],
  providers: [
    PokeApiAdapter,
    { provide: POKE_API_PORT, useExisting: PokeApiAdapter },
    GetPokemonUseCase,
    ListPokemonsUseCase,
  ],
  exports: [GetPokemonUseCase],
})
export class PokemonModule {}
