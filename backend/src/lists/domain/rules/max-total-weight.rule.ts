import { Injectable } from '@nestjs/common';
import { LIST_RULES } from '../constants';
import { PokemonList } from '../entities/pokemon-list.entity';
import { ListValidationError } from '../exceptions/list-validation.exception';
import { ListRule } from './list-rule.interface';

@Injectable()
export class MaxTotalWeightRule implements ListRule {
  validate(list: PokemonList): void {
    if (list.totalWeight > LIST_RULES.MAX_TOTAL_WEIGHT_HG) {
      throw new ListValidationError(
        `Total weight ${list.totalWeight} hg exceeds the limit of ${LIST_RULES.MAX_TOTAL_WEIGHT_HG} hg`,
      );
    }
  }
}
