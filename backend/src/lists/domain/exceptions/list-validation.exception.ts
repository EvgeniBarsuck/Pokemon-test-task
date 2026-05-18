import { DomainError } from '../../../common/errors/domain.error';

export class ListValidationError extends DomainError {
  readonly statusCode = 400;
}
