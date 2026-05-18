import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import {
  ArrayMinSize,
  ArrayUnique,
  IsArray,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

export class CreateListDto {
  @ApiProperty({
    type: 'string',
    description: 'Pokémon list name',
    example: 'My starter team',
    required: true,
    minLength: 1,
    maxLength: 100,
  })
  @Transform(({ value }: { value: unknown }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @MinLength(1)
  @MaxLength(100)
  name!: string;

  @ApiProperty({
    type: 'array',
    description: 'Pokémon names from PokeAPI (lowercase)',
    example: ['pikachu', 'bulbasaur', 'charmander'],
    required: true,
    minItems: 1,
    uniqueItems: true,
    items: { type: 'string' },
  })
  @IsArray()
  @ArrayMinSize(1)
  @ArrayUnique()
  @IsString({ each: true })
  pokemonNames!: string[];
}
