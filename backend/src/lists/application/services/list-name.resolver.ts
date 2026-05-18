import { Inject, Injectable, Logger } from '@nestjs/common';
import { DuplicateNameError } from '../../domain/exceptions/duplicate-name.exception';
import { ListValidationError } from '../../domain/exceptions/list-validation.exception';
import { LISTS_REPOSITORY_PORT, ListsRepositoryPort } from '../../domain/ports/lists.repository.port';

const MAX_RETRIES = 5;

@Injectable()
export class ListNameResolver {
  private readonly logger = new Logger(ListNameResolver.name);

  constructor(
    @Inject(LISTS_REPOSITORY_PORT)
    private readonly repository: ListsRepositoryPort,
  ) {}

  async createWithUniqueName<T>(
    desiredName: string,
    factory: (uniqueName: string) => Promise<T>,
  ): Promise<T> {
    const baseName = this.stripSuffix(desiredName.trim());

    for (let attempt = 0; attempt < MAX_RETRIES; attempt += 1) {
      const candidate = await this.allocate(baseName);
      try {
        return await factory(candidate);
      } catch (err) {
        if (err instanceof DuplicateNameError) {
          this.logger.warn(`Name conflict "${candidate}", retrying (${attempt + 1})`);
          continue;
        }
        throw err;
      }
    }
    throw new ListValidationError(
      `Failed to find a unique name for "${baseName}" after ${MAX_RETRIES} attempts`,
    );
  }

  private stripSuffix(name: string): string {
    return name.replace(/\s*\(\d+\)$/, '').trim() || name;
  }

  private async allocate(baseName: string): Promise<string> {
    const escaped = baseName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`^${escaped}(?: \\((\\d+)\\))?$`, 'i');
    const names = await this.repository.findNamesMatching(regex);

    if (names.length === 0) return baseName;

    const usedSuffixes = new Set<number>();
    for (const name of names) {
      if (name.toLowerCase() === baseName.toLowerCase()) {
        usedSuffixes.add(1);
        continue;
      }
      const match = regex.exec(name);
      if (match?.[1]) usedSuffixes.add(Number(match[1]));
    }

    let suffix = 2;
    while (usedSuffixes.has(suffix)) suffix += 1;
    return `${baseName} (${suffix})`;
  }
}
