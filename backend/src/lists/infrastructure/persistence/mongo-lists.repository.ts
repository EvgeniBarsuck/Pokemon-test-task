import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { MongoServerError } from 'mongodb';
import { isValidObjectId, Model } from 'mongoose';
import { PokemonList } from '../../domain/entities/pokemon-list.entity';
import { DuplicateNameError } from '../../domain/exceptions/duplicate-name.exception';
import { ListsRepositoryPort } from '../../domain/ports/lists.repository.port';
import { PokemonListMapper } from './pokemon-list.mapper';
import { PokemonListDocument, PokemonListSchemaClass } from './schemas/pokemon-list.schema';

const MONGO_DUPLICATE_KEY = 11000;

@Injectable()
export class MongoListsRepository implements ListsRepositoryPort {
  constructor(
    @InjectModel(PokemonListSchemaClass.name)
    private readonly model: Model<PokemonListDocument>,
    private readonly mapper: PokemonListMapper,
  ) {}

  async findAll(): Promise<PokemonList[]> {
    const docs = await this.model
      .find()
      .sort({ createdAt: -1 })
      .lean<PokemonListDocument[]>()
      .exec();
    return docs.map((d) => this.mapper.toDomain(d));
  }

  async findById(id: string): Promise<PokemonList | null> {
    if (!isValidObjectId(id)) return null;
    const doc = await this.model.findById(id).lean<PokemonListDocument | null>().exec();
    return doc ? this.mapper.toDomain(doc) : null;
  }

  async create(list: PokemonList): Promise<PokemonList> {
    try {
      const doc = await this.model.create(this.mapper.toPersistence(list));
      const obj = doc.toObject() as PokemonListDocument;
      return this.mapper.toDomain(obj);
    } catch (err) {
      if (err instanceof MongoServerError && err.code === MONGO_DUPLICATE_KEY) {
        throw new DuplicateNameError(list.name);
      }
      throw err;
    }
  }

  async deleteById(id: string): Promise<boolean> {
    if (!isValidObjectId(id)) return false;
    const result = await this.model.findByIdAndDelete(id).exec();
    return result !== null;
  }

  async findNamesMatching(pattern: RegExp): Promise<string[]> {
    const docs = await this.model
      .find({ name: pattern })
      .select({ name: 1 })
      .lean<{ name: string }[]>()
      .exec();
    return docs.map((d) => d.name);
  }
}
