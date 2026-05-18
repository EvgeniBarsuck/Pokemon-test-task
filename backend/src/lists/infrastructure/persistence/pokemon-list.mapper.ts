import { Injectable } from '@nestjs/common';
import { Types } from 'mongoose';
import { ListPokemon } from '../../domain/entities/list-pokemon';
import { PokemonList } from '../../domain/entities/pokemon-list.entity';
import { PokemonListDocument } from './schemas/pokemon-list.schema';

@Injectable()
export class PokemonListMapper {
  toDomain(doc: PokemonListDocument): PokemonList {
    const id = (doc._id as Types.ObjectId).toString();
    return new PokemonList(
      doc.name,
      doc.pokemons.map(
        (p): ListPokemon => ({
          id: p.id,
          name: p.name,
          weight: p.weight,
          sprite: p.sprite,
          types: [...p.types],
        }),
      ),
      doc.totalWeight,
      doc.speciesCount,
      id,
      doc.createdAt,
      doc.updatedAt,
    );
  }

  toPersistence(entity: PokemonList): Record<string, unknown> {
    return {
      name: entity.name,
      pokemons: entity.pokemons.map((p) => ({
        id: p.id,
        name: p.name,
        weight: p.weight,
        sprite: p.sprite,
        types: [...p.types],
      })),
      totalWeight: entity.totalWeight,
      speciesCount: entity.speciesCount,
    };
  }
}
