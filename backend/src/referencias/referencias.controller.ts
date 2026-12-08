import { Controller, Get, Post, Body } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ReferenciasService } from './referencias.service.js';
import { CreateReferenciaDto } from './dto/create-referencia.dto.js';

@ApiTags('referencias')
@Controller('referencias')
export class ReferenciasController {
  constructor(private readonly referenciasService: ReferenciasService) {}

  @Get()
  findAll() {
    return this.referenciasService.findAll();
  }

  @Post()
  create(@Body() createReferenciaDto: CreateReferenciaDto) {
    return this.referenciasService.create(createReferenciaDto);
  }
}