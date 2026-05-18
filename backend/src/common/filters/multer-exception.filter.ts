import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Response } from 'express';
import { MulterError } from 'multer';

function formatBytes(bytes: number): string {
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  if (bytes >= 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${bytes} B`;
}

@Catch(MulterError)
export class MulterExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(MulterExceptionFilter.name);

  constructor(private readonly maxFileBytes?: number) {}

  catch(exception: MulterError, host: ArgumentsHost): void {
    const response = host.switchToHttp().getResponse<Response>();

    const isTooLarge = exception.code === 'LIMIT_FILE_SIZE';
    const status = isTooLarge ? HttpStatus.PAYLOAD_TOO_LARGE : HttpStatus.BAD_REQUEST;
    const message = isTooLarge
      ? this.maxFileBytes
        ? `File too large (limit ${formatBytes(this.maxFileBytes)})`
        : 'File too large'
      : `File upload error: ${exception.message}`;

    this.logger.warn(`Multer ${exception.code}: ${exception.message}`);
    response.status(status).json({ statusCode: status, message });
  }
}
