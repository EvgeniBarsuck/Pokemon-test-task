import { Inject, Injectable } from '@nestjs/common';
import { PokemonList } from '../../domain/entities/pokemon-list.entity';
import {
  LISTS_REPOSITORY_PORT,
  ListsRepositoryPort,
} from '../../domain/ports/lists.repository.port';

@Injectable()
export class ListListsUseCase {
  constructor(
    @Inject(LISTS_REPOSITORY_PORT)
    private readonly repository: ListsRepositoryPort,
  ) {}

  execute(): Promise<PokemonList[]> {
    return this.repository.findAll();
  }
}
