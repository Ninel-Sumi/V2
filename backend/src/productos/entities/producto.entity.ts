import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('productos') // Nombre de la tabla en MySQL (Diapositiva 60)
export class Producto {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100, nullable: false })
  nombre: string;

  @Column({ type: 'text', nullable: true })
  descripcion: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  precio: number;

  @Column({ length: 255, nullable: true })
  imagen: string;

  @Column({ type: 'int', default: 1 })
  estado: number; // 1 = Activo, 0 = Eliminado lógico (Requisito de la rúbrica)
}