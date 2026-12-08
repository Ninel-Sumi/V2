import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Referencia } from './entities/referencia.entity.js';
import { CreateReferenciaDto } from './dto/create-referencia.dto.js';

@Injectable()
export class ReferenciasService {
  constructor(
    @InjectRepository(Referencia)
    private repositorio: Repository<Referencia>,
  ) {}

  // GET /referencias
  async findAll() {
    try {
      return await this.repositorio.query('SELECT * FROM referencia');
    } catch (error) {
      console.error('🔥 ERROR AL OBTENER REFERENCIAS:', error);
      throw new InternalServerErrorException({ mensaje: 'Error al obtener referencias' });
    }
  }

  // POST /referencias
  async create(dto: CreateReferenciaDto) {
    try {
      const sql = `
        INSERT INTO referencia (nombre, comentario, estrellas, imagen)
        VALUES (?, ?, ?, ?)
      `;
      await this.repositorio.query(sql, [
        dto.nombre,
        dto.comentario,
        Number(dto.estrellas),
        dto.imagen || null,
      ]);
      return { mensaje: 'Guardado correctamente' };
    } catch (error) {
      console.error('🔥 ERROR AL GUARDAR REFERENCIA:', error);
      throw new InternalServerErrorException({ mensaje: 'Error al guardar referencia' });
    }
  }
}