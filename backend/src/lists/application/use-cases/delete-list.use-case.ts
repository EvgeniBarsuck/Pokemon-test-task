import { Inject, Injectable } from '@nestjs/common';
import { ListNotFoundError } from '../../domain/exceptions/list-not-found.exception';
import {
  LISTS_REPOSITORY_PORT,
  ListsRepositoryPort,
} from '../../domain/ports/lists.repository.port';

@Injectable()
export class DeleteListUseCase {
  constructor(
    @Inject(LISTS_REPOSITORY_PORT)
    private readonly repository: ListsRepositoryPort,
  ) {}

  async execute(id: string): Promise<void> {
    const ok = await this.repository.deleteById(id);
    if (!ok) throw new ListNotFoundError(id);
  }
}
