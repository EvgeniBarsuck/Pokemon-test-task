import { registerAs } from '@nestjs/config';

export const LISTS_MAX_FILE_BYTES = parseInt(
  process.env.LISTS_MAX_FILE_BYTES ?? String(256 * 1024),
  10,
);

export const listsConfig = registerAs('lists', () => ({
  maxFileSizeBytes: LISTS_MAX_FILE_BYTES,
}));
