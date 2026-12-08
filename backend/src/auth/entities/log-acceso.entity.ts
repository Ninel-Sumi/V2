import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('log_accesos')
export class LogAcceso {
  @PrimaryGeneratedColumn()
  id_log: number;

  @Column({ type: 'int' })
  id_usuario: number;

  @Column({ length: 50 })
  usuario: string;

  @Column({ length: 50 })
  ip: string;

  @Column({ type: 'enum', enum: ['ingreso', 'salida'] })
  evento: 'ingreso' | 'salida';

  @Column({ length: 255 })
  browser: string;

  @CreateDateColumn({ type: 'datetime' })
  fecha_hora: Date;
}
