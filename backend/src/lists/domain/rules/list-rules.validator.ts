import { Inject, Injectable } from '@nestjs/common';
import { PokemonList } from '../entities/pokemon-list.entity';
import { LIST_RULES_TOKEN, ListRule } from './list-rule.interface';

@Injectable()
export class ListRulesValidator {
  constructor(@Inject(LIST_RULES_TOKEN) private readonly rules: ListRule[]) {}

  validate(list: PokemonList): void {
    for (const rule of this.rules) {
      rule.validate(list);
    }
  }
}
