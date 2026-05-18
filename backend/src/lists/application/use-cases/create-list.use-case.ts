import { Inject, Injectable, Logger } from '@nestjs/common';
import { PokemonList } from '../../domain/entities/pokemon-list.entity';
import { ListValidationError } from '../../domain/exceptions/list-validation.exception';
import {
  LISTS_REPOSITORY_PORT,
  ListsRepositoryPort,
} from '../../domain/ports/lists.repository.port';
import {
  POKEMON_CATALOG_PORT,
  PokemonCatalogPort,
} from '../../domain/ports/pokemon-catalog.port';
import { ListRulesValidator } from '../../domain/rules/list-rules.validator';
import { ListNameResolver } from '../services/list-name.resolver';
import { CreateListInput } from '../dto/create-list.input';

@Injectable()
export class CreateListUseCase {
  private readonly logger = new Logger(CreateListUseCase.name);

  constructor(
    @Inject(LISTS_REPOSITORY_PORT)
    private readonly repository: ListsRepositoryPort,
    @Inject(POKEMON_CATALOG_PORT)
    private readonly catalog: PokemonCatalogPort,
    private readonly rules: ListRulesValidator,
    private readonly nameResolver: ListNameResolver,
  ) {}

  async execute(input: CreateListInput): Promise<PokemonList> {
    const normalizedNames = Array.from(
      new Set(input.pokemonNames.map((n) => n.trim().toLowerCase())),
    ).filter(Boolean);

    if (normalizedNames.length === 0) {
      throw new ListValidationError('List cannot be empty');
    }

    const pokemons = await this.catalog.getManyByNames(normalizedNames);
    const draft = PokemonList.fromPokemons(input.name.trim(), pokemons);
    this.rules.validate(draft);

    const created = await this.nameResolver.createWithUniqueName(draft.name, (uniqueName) =>
      this.repository.create(draft.withName(uniqueName)),
    );

    this.logger.log(`List created: "${created.name}" (id=${created.id})`);
    return created;
  }
}
