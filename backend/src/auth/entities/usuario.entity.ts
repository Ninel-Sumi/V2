import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('usuarios')
export class Usuario {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 50, unique: true })
  usuario: string;

  @Column({ length: 255 })
  password_hash: string;

  @Column({ length: 20, default: 'usuario' })
  rol: string;

  @Column({ type: 'tinyint', default: 1 })
  estado: number;

  @Column({ length: 100, nullable: true })
  correo: string;

  @CreateDateColumn({ type: 'timestamp' })
  fecha_creacion: Date;
}
