import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Paquete } from './entities/paquete.entity.js';

@Injectable()
export class PaquetesService {
  constructor(
    @InjectRepository(Paquete)
    private repositorio: Repository<Paquete>,
  ) {}

  async findAll() {
    try {
      // Devuelve todos los campos de la tabla paquete tal como en Express
      return await this.repositorio.query('SELECT * FROM paquete');
    } catch (error) {
      throw new InternalServerErrorException({ mensaje: 'Error paquetes' });
    }
  }

  async findOne(id: number) {
    const res = await this.repositorio.query('SELECT * FROM paquete WHERE id = ?', [id]);
    return res[0];
  }
}