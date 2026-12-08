import { Controller, Get, Param } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { PaquetesService } from './paquetes.service.js';

@ApiTags('paquetes')
@Controller('paquetes')
export class PaquetesController {
  constructor(private readonly paquetesService: PaquetesService) {}

  @Get()
  findAll() {
    return this.paquetesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.paquetesService.findOne(+id);
  }
}