import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { PokemonModule } from '../pokemon/pokemon.module';
import { ListsController } from './api/lists.controller';
import { CreateListFromFileUseCase } from './application/use-cases/create-list-from-file.use-case';
import { CreateListUseCase } from './application/use-cases/create-list.use-case';
import { DeleteListUseCase } from './application/use-cases/delete-list.use-case';
import { ExportListUseCase } from './application/use-cases/export-list.use-case';
import { GetListUseCase } from './application/use-cases/get-list.use-case';
import { ListListsUseCase } from './application/use-cases/list-lists.use-case';
import { LISTS_REPOSITORY_PORT } from './domain/ports/lists.repository.port';
import { POKEMON_CATALOG_PORT } from './domain/ports/pokemon-catalog.port';
import { LIST_RULES_TOKEN, ListRule } from './domain/rules/list-rule.interface';
import { ListRulesValidator } from './domain/rules/list-rules.validator';
import { MaxTotalWeightRule } from './domain/rules/max-total-weight.rule';
import { MinSpeciesRule } from './domain/rules/min-species.rule';
import { ListFileCodec } from './application/services/list-file.codec';
import { ListNameResolver } from './application/services/list-name.resolver';
import { PokemonCatalogAdapter } from './infrastructure/adapters/pokemon-catalog.adapter';
import { MongoListsRepository } from './infrastructure/persistence/mongo-lists.repository';
import { PokemonListMapper } from './infrastructure/persistence/pokemon-list.mapper';
import {
  PokemonListSchema,
  PokemonListSchemaClass,
} from './infrastructure/persistence/schemas/pokemon-list.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: PokemonListSchemaClass.name, schema: PokemonListSchema },
    ]),
    PokemonModule,
  ],
  controllers: [ListsController],
  providers: [
    // application
    CreateListUseCase,
    CreateListFromFileUseCase,
    DeleteListUseCase,
    ExportListUseCase,
    GetListUseCase,
    ListListsUseCase,
    // domain services
    ListFileCodec,
    ListNameResolver,
    ListRulesValidator,
    MinSpeciesRule,
    MaxTotalWeightRule,
    {
      provide: LIST_RULES_TOKEN,
      useFactory: (...rules: ListRule[]): ListRule[] => rules,
      inject: [MinSpeciesRule, MaxTotalWeightRule],
    },
    // infrastructure
    PokemonListMapper,
    MongoListsRepository,
    { provide: LISTS_REPOSITORY_PORT, useExisting: MongoListsRepository },
    PokemonCatalogAdapter,
    { provide: POKEMON_CATALOG_PORT, useExisting: PokemonCatalogAdapter },
  ],
})
export class ListsModule {}
