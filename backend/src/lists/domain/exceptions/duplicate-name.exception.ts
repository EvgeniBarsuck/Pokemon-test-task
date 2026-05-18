/**
 * Internal error raised by the repository adapter on unique index conflict.
 * Handled by ListNameResolver and should never reach the HTTP layer.
 */
export class DuplicateNameError extends Error {
  constructor(name: string) {
    super(`Name already taken: ${name}`);
    this.name = 'DuplicateNameError';
  }
}
