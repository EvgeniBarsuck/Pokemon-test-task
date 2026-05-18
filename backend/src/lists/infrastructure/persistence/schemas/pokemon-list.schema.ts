import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

@Schema({ _id: false })
export class PokemonItem {
  @Prop({ required: true })
  id!: number;

  @Prop({ required: true, lowercase: true, trim: true })
  name!: string;

  @Prop({ required: true })
  weight!: number;

  @Prop({ type: String, default: null })
  sprite!: string | null;

  @Prop({ type: [String], default: [] })
  types!: string[];
}

const PokemonItemSchema = SchemaFactory.createForClass(PokemonItem);

@Schema({ timestamps: true, collection: 'pokemon_lists' })
export class PokemonListSchemaClass {
  @Prop({ required: true, trim: true, maxlength: 100, unique: true })
  name!: string;

  @Prop({ type: [PokemonItemSchema], required: true, default: [] })
  pokemons!: PokemonItem[];

  @Prop({ required: true, default: 0 })
  totalWeight!: number;

  @Prop({ required: true, default: 0 })
  speciesCount!: number;
}

export type PokemonListDocument = HydratedDocument<PokemonListSchemaClass> & {
  createdAt?: Date;
  updatedAt?: Date;
};

export const PokemonListSchema = SchemaFactory.createForClass(PokemonListSchemaClass);
