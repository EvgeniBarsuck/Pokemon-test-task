import { ListPokemon } from './list-pokemon';

export class PokemonList {
  constructor(
    public readonly name: string,
    public readonly pokemons: readonly ListPokemon[],
    public readonly totalWeight: number,
    public readonly speciesCount: number,
    public readonly id?: string,
    public readonly createdAt?: Date,
    public readonly updatedAt?: Date,
  ) {}

  withName(name: string): PokemonList {
    return new PokemonList(
      name,
      this.pokemons,
      this.totalWeight,
      this.speciesCount,
      this.id,
      this.createdAt,
      this.updatedAt,
    );
  }

  static fromPokemons(name: string, pokemons: ListPokemon[]): PokemonList {
    const totalWeight = pokemons.reduce((sum, p) => sum + p.weight, 0);
    const speciesCount = new Set(pokemons.map((p) => p.id)).size;
    return new PokemonList(name, pokemons, totalWeight, speciesCount);
  }
}
