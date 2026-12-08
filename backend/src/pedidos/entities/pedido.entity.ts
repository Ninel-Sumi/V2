import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('pedido') // Nombre exacto de tu tabla en MySQL
export class Pedido {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 150 })
  nombre: string;

  @Column({ length: 150 })
  email: string;

  @Column({ length: 50 })
  celular: string;

  @Column({ length: 255 })
  producto: string;

  @Column({ type: 'int' })
  cantidad: number;

  @Column({ length: 255, nullable: true })
  paquete: string;

  @Column({ length: 255, nullable: true })
  comprobante: string;

  @CreateDateColumn({ type: 'timestamp' })
  fecha: Date;
}