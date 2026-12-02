import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { CreateJadwalDto } from './dto/create-jadwal.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class JadwalService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(page: number, limit: number) {
    const skip = (page - 1) * limit;
    const [data, total] = await this.prisma.$transaction([
      this.prisma.jadwal.findMany({
        skip,
        take: limit,
        orderBy: [{ hari: 'asc' }, { jam: 'asc' }],
      }),
      this.prisma.jadwal.count(),
    ]);

    return {
      data,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findByHari(hari: string) {
    const jadwal = await this.prisma.jadwal.findMany({
      where: { hari: { equals: hari.trim(), mode: 'insensitive' } },
      orderBy: { jam: 'asc' },
    });

    if (jadwal.length === 0) {
      throw new NotFoundException(`Jadwal hari ${hari} tidak ditemukan.`);
    }

    return jadwal;
  }

  async create(createJadwalDto: CreateJadwalDto) {
    const hari =
      createJadwalDto.hari.charAt(0).toLocaleUpperCase('id-ID') +
      createJadwalDto.hari.slice(1).toLocaleLowerCase('id-ID');

    try {
      return await this.prisma.jadwal.create({
        data: {
          hari,
          mataKuliah: createJadwalDto.mataKuliah,
          jam: createJadwalDto.jam,
        },
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException(
          'Jadwal pada hari dan jam tersebut sudah ada.',
        );
      }

      throw error;
    }
  }
}
