import { Module } from '@nestjs/common';
import { JadwalController } from './jadwal.controller.js';
import { JadwalService } from './jadwal.service.js';
import { PrismaModule } from '../prisma/prisma.module.js';

@Module({
  imports: [PrismaModule],
  controllers: [JadwalController],
  providers: [JadwalService],
})
export class JadwalModule {}
