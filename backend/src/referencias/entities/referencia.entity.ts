import { Entity, Column, PrimaryColumn } from 'typeorm';

@Entity('referencia') // Nombre de la tabla en MySQL
export class Referencia {
  @PrimaryColumn({ length: 150 })
  nombre: string;

  @Column({ type: 'text' })
  comentario: string;

  @Column({ type: 'int' })
  estrellas: number;

  @Column({ length: 255, nullable: true })
  imagen: string;
}