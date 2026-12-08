import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('paquete') // Nombre exacto de tu tabla en MySQL
export class Paquete {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 150, nullable: true })
  nombre: string;

  @Column({ type: 'text', nullable: true })
  descripcion: string;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  precio: number;
}