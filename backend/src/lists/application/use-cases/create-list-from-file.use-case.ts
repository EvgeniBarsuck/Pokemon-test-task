import { Injectable } from '@nestjs/common';
import { PokemonList } from '../../domain/entities/pokemon-list.entity';
import { ListFileCodec } from '../services/list-file.codec';
import { CreateListUseCase } from './create-list.use-case';

@Injectable()
export class CreateListFromFileUseCase {
  constructor(
    private readonly codec: ListFileCodec,
    private readonly createList: CreateListUseCase,
  ) {}

  execute(buffer: Buffer): Promise<PokemonList> {
    const { name, pokemonNames } = this.codec.parse(buffer);
    return this.createList.execute({ name, pokemonNames });
  }
}
