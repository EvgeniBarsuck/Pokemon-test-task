import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  Res,
  UploadedFile,
  UseFilters,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiConsumes,
  ApiCreatedResponse,
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiPayloadTooLargeResponse,
  ApiBody,
  ApiTags,
} from '@nestjs/swagger';
import { Response } from 'express';
import { LISTS_MAX_FILE_BYTES } from '../../config';
import { MulterExceptionFilter } from '../../common/filters/multer-exception.filter';
import { CreateListFromFileUseCase } from '../application/use-cases/create-list-from-file.use-case';
import { CreateListUseCase } from '../application/use-cases/create-list.use-case';
import { DeleteListUseCase } from '../application/use-cases/delete-list.use-case';
import { ExportListUseCase } from '../application/use-cases/export-list.use-case';
import { GetListUseCase } from '../application/use-cases/get-list.use-case';
import { ListListsUseCase } from '../application/use-cases/list-lists.use-case';
import { CreateListDto } from './dto/create-list.dto';
import { ListExportFileDto } from './dto/list-export-file.dto';
import { PokemonListResponse, toPokemonListResponse } from './dto/pokemon-list.response';

const ID_PARAM = { name: 'id', description: 'MongoDB ObjectId of the list', example: '507f1f77bcf86cd799439011' };

@ApiBearerAuth()
@ApiTags('lists')
@Controller('lists')
export class ListsController {
  constructor(
    private readonly listLists: ListListsUseCase,
    private readonly getList: GetListUseCase,
    private readonly createList: CreateListUseCase,
    private readonly createListFromFile: CreateListFromFileUseCase,
    private readonly deleteList: DeleteListUseCase,
    private readonly exportList: ExportListUseCase,
  ) {}

  @Get()
  @ApiOperation({ summary: 'Get all saved lists' })
  @ApiOkResponse({ type: [PokemonListResponse] })
  async findAll(): Promise<PokemonListResponse[]> {
    const lists = await this.listLists.execute();
    return lists.map(toPokemonListResponse);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get list by ID' })
  @ApiParam(ID_PARAM)
  @ApiOkResponse({ type: PokemonListResponse })
  @ApiNotFoundResponse({ description: 'List not found' })
  async findOne(@Param('id') id: string): Promise<PokemonListResponse> {
    const list = await this.getList.execute(id);
    return toPokemonListResponse(list);
  }

  @Post()
  @ApiOperation({ summary: 'Create list (with rule validation)' })
  @ApiCreatedResponse({ type: PokemonListResponse })
  @ApiBadRequestResponse({ description: 'Validation failed or list rules violated' })
  async create(@Body() dto: CreateListDto): Promise<PokemonListResponse> {
    const list = await this.createList.execute({
      name: dto.name,
      pokemonNames: dto.pokemonNames,
    });
    return toPokemonListResponse(list);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete list' })
  @ApiParam(ID_PARAM)
  @ApiNoContentResponse({ description: 'List deleted' })
  @ApiNotFoundResponse({ description: 'List not found' })
  remove(@Param('id') id: string): Promise<void> {
    return this.deleteList.execute(id);
  }

  @Get(':id/download')
  @ApiOperation({ summary: 'Download list as a JSON file' })
  @ApiParam(ID_PARAM)
  @ApiOkResponse({ type: ListExportFileDto, description: 'JSON file attachment' })
  @ApiNotFoundResponse({ description: 'List not found' })
  async download(@Param('id') id: string, @Res() res: Response): Promise<void> {
    const { file, listName } = await this.exportList.execute(id);
    const safe = listName.replace(/[^a-z0-9_-]+/gi, '_').slice(0, 60) || 'pokemon-list';
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename="${safe}.json"`);
    res.send(JSON.stringify(file, null, 2));
  }

  @Post('upload')
  @ApiOperation({ summary: 'Create list from a previously exported file' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        file: { type: 'string', format: 'binary', description: 'JSON file exported from this API' },
      },
      required: ['file'],
    },
  })
  @ApiCreatedResponse({ type: PokemonListResponse })
  @ApiBadRequestResponse({ description: 'Invalid or incompatible file format' })
  @ApiPayloadTooLargeResponse({ description: `File exceeds the size limit` })
  @UseFilters(new MulterExceptionFilter(LISTS_MAX_FILE_BYTES))
  @UseInterceptors(FileInterceptor('file', { limits: { fileSize: LISTS_MAX_FILE_BYTES } }))
  async upload(@UploadedFile() file?: Express.Multer.File): Promise<PokemonListResponse> {
    if (!file) {
      throw new BadRequestException('No file received (field "file" is required)');
    }
    const list = await this.createListFromFile.execute(file.buffer);
    return toPokemonListResponse(list);
  }
}
