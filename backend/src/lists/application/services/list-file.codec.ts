import { Injectable } from '@nestjs/common';
import { FILE_FORMAT_VERSION } from '../../domain/constants';
import { PokemonList } from '../../domain/entities/pokemon-list.entity';
import { ListFileFormatError } from '../../domain/exceptions/list-file-format.exception';
import type { CreateListInput } from '../dto/create-list.input';
import type { ListExportFile } from '../dto/list-export-file';

@Injectable()
export class ListFileCodec {
  build(list: PokemonList): ListExportFile {
    return {
      formatVersion: FILE_FORMAT_VERSION,
      name: list.name,
      pokemonNames: list.pokemons.map((p) => p.name),
      exportedAt: new Date().toISOString(),
    };
  }

  parse(buffer: Buffer): CreateListInput {
    let raw: unknown;
    try {
      raw = JSON.parse(buffer.toString('utf-8'));
    } catch {
      throw new ListFileFormatError('File is corrupted: expected valid JSON');
    }
    if (!raw || typeof raw !== 'object') {
      throw new ListFileFormatError('File is corrupted: invalid format');
    }
    const obj = raw as Record<string, unknown>;
    const formatVersion = typeof obj.formatVersion === 'number' ? obj.formatVersion : null;
    if (formatVersion !== FILE_FORMAT_VERSION) {
      throw new ListFileFormatError(
        `Incompatible file version: expected ${FILE_FORMAT_VERSION}, got ${formatVersion ?? 'missing'}`,
      );
    }
    const name = typeof obj.name === 'string' ? obj.name : null;
    const pokemonNames = Array.isArray(obj.pokemonNames)
      ? obj.pokemonNames.filter((n): n is string => typeof n === 'string')
      : null;
    if (!name || !pokemonNames || pokemonNames.length === 0) {
      throw new ListFileFormatError(
        'File is corrupted: required fields "name" and non-empty "pokemonNames" array',
      );
    }
    return { name, pokemonNames };
  }
}
