import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PaquetesService } from './paquetes.service.js';
import { PaquetesController } from './paquetes.controller.js';
import { Paquete } from './entities/paquete.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Paquete])],
  controllers: [PaquetesController],
  providers: [PaquetesService],
})
export class PaquetesModule {}