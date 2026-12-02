import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Query,
} from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiQuery,
  ApiTags,
} from '@nestjs/swagger';
import { CreateJadwalDto } from './dto/create-jadwal.dto.js';
import { PaginationQueryDto } from './dto/pagination-query.dto.js';
import { JadwalService } from './jadwal.service.js';

@Controller('api/jadwal')
@ApiTags('Jadwal')
export class JadwalController {
  constructor(private readonly jadwalService: JadwalService) {}

  @Get()
  @ApiOperation({ summary: 'Ambil jadwal dengan pagination' })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  @ApiOkResponse({
    description: 'Daftar jadwal dan metadata pagination.',
    schema: {
      type: 'object',
      properties: {
        data: { type: 'array', items: { type: 'object' } },
        meta: {
          type: 'object',
          properties: {
            total: { type: 'integer', example: 3 },
            page: { type: 'integer', example: 1 },
            limit: { type: 'integer', example: 10 },
            totalPages: { type: 'integer', example: 1 },
          },
        },
      },
    },
  })
  @ApiBadRequestResponse({ description: 'page atau limit tidak valid.' })
  findAll(@Query() query: PaginationQueryDto) {
    return this.jadwalService.findAll(query.page ?? 1, query.limit ?? 10);
  }

  @Get(':hari')
  @ApiOperation({ summary: 'Ambil jadwal berdasarkan hari' })
  @ApiOkResponse({ description: 'Daftar jadwal pada hari yang diminta.' })
  @ApiNotFoundResponse({ description: 'Jadwal untuk hari tersebut tidak ada.' })
  findByHari(@Param('hari') hari: string) {
    return this.jadwalService.findByHari(hari);
  }

  @Post()
  @ApiOperation({ summary: 'Simpan jadwal baru' })
  @ApiCreatedResponse({ description: 'Jadwal berhasil disimpan.' })
  @ApiBadRequestResponse({
    description: 'Field wajib tidak diisi atau format request tidak valid.',
  })
  @ApiConflictResponse({
    description: 'Jadwal pada hari dan jam tersebut sudah ada.',
  })
  create(@Body() createJadwalDto: CreateJadwalDto) {
    return this.jadwalService.create(createJadwalDto);
  }
}
