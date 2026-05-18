import { Injectable } from '@nestjs/common';
import { LIST_RULES } from '../constants';
import { PokemonList } from '../entities/pokemon-list.entity';
import { ListValidationError } from '../exceptions/list-validation.exception';
import { ListRule } from './list-rule.interface';

@Injectable()
export class MinSpeciesRule implements ListRule {
  validate(list: PokemonList): void {
    if (list.speciesCount < LIST_RULES.MIN_SPECIES) {
      throw new ListValidationError(
        `At least ${LIST_RULES.MIN_SPECIES} unique species required (current: ${list.speciesCount})`,
      );
    }
  }
}
