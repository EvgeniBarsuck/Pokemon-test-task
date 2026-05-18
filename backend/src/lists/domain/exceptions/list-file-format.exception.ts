import { DomainError } from '../../../common/errors/domain.error';

export class ListFileFormatError extends DomainError {
  readonly statusCode = 400;
}
