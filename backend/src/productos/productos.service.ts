import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateProductoDto } from './dto/create-producto.dto.js';
import { UpdateProductoDto } from './dto/update-producto.dto.js';
import { Producto } from './entities/producto.entity.js';

@Injectable()
export class ProductosService {
  // Inyección de dependencias del Repositorio (Diapositiva 51)
  constructor(
    @InjectRepository(Producto)
    private repositorio: Repository<Producto>,
  ) {}

  // Lee todo (solo los que tienen estado = 1)
  async findAll(): Promise<Producto[]> {
    return await this.repositorio.find({
      where: { estado: 1 },
    });
  }

  // Lee un producto
  async findOne(id: number): Promise<Producto> {
    const producto = await this.repositorio.findOneBy({ id, estado: 1 });
    if (!producto) {
      throw new NotFoundException(`Producto con ID ${id} no existe`);
    }
    return producto;
  }

  // Inserta Producto
  async create(createProductoDto: CreateProductoDto): Promise<Producto> {
    const nuevo = this.repositorio.create({
      ...createProductoDto,
      estado: 1,
    });
    return await this.repositorio.save(nuevo);
  }

  // Actualiza producto (Diapositiva 53)
  async update(id: number, updateProductoDto: UpdateProductoDto): Promise<Producto> {
    const producto = await this.findOne(id);
    Object.assign(producto, updateProductoDto);
    return await this.repositorio.save(producto);
  }

  // Eliminación lógica requerida por tu instructivo
  async remove(id: number): Promise<object> {
    const producto = await this.findOne(id);
    producto.estado = 0; // Eliminación lógica
    await this.repositorio.save(producto);
    return { mensaje: 'Producto eliminado' };
  }
}