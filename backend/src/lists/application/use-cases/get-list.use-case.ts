import { Inject, Injectable } from '@nestjs/common';
import { PokemonList } from '../../domain/entities/pokemon-list.entity';
import { ListNotFoundError } from '../../domain/exceptions/list-not-found.exception';
import {
  LISTS_REPOSITORY_PORT,
  ListsRepositoryPort,
} from '../../domain/ports/lists.repository.port';

@Injectable()
export class GetListUseCase {
  constructor(
    @Inject(LISTS_REPOSITORY_PORT)
    private readonly repository: ListsRepositoryPort,
  ) {}

  async execute(id: string): Promise<PokemonList> {
    const list = await this.repository.findById(id);
    if (!list) throw new ListNotFoundError(id);
    return list;
  }
}
