import { Injectable } from '@nestjs/common';
import type { ExportedList } from '../dto/exported-list';
import { ListFileCodec } from '../services/list-file.codec';
import { GetListUseCase } from './get-list.use-case';

@Injectable()
export class ExportListUseCase {
  constructor(
    private readonly getList: GetListUseCase,
    private readonly codec: ListFileCodec,
  ) {}

  async execute(id: string): Promise<ExportedList> {
    const list = await this.getList.execute(id);
    return { file: this.codec.build(list), listName: list.name };
  }
}
