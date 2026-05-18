import { DomainError } from '../../../common/errors/domain.error';

export class ListNotFoundError extends DomainError {
  readonly statusCode = 404;

  constructor(id: string) {
    super(`List not found: ${id}`);
  }
}
