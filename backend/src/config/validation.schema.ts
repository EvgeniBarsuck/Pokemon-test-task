import * as Joi from 'joi';

export const validationSchema = Joi.object({
  MONGO_URI: Joi.string().required(),
  POKEAPI_BASE_URL: Joi.string().uri().required(),
  PORT: Joi.number().port().default(3000),
  CORS_ORIGIN: Joi.string().default('*'),
  POKEAPI_TIMEOUT_MS: Joi.number().integer().positive().default(10_000),
  POKEMON_CACHE_MAX_SIZE: Joi.number().integer().positive().default(500),
  LISTS_MAX_FILE_BYTES: Joi.number().integer().positive().default(256 * 1024),
});
