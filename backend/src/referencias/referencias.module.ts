import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ReferenciasService } from './referencias.service.js';
import { ReferenciasController } from './referencias.controller.js';
import { Referencia } from './entities/referencia.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Referencia])],
  controllers: [ReferenciasController],
  providers: [ReferenciasService],
})
export class ReferenciasModule {}