import { IsNotEmpty, IsString, IsNumber, IsOptional, Min, Max } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateReferenciaDto {
  @IsNotEmpty({ message: 'El nombre es obligatorio' })
  @IsString()
  nombre: string;

  @IsNotEmpty({ message: 'El comentario es obligatorio' })
  @IsString()
  comentario: string;

  @IsNotEmpty({ message: 'Las estrellas son obligatorias' })
  @Type(() => Number) // Convierte "5" (texto) a 5 (número) automáticamente
  @IsNumber({}, { message: 'Las estrellas deben ser un número' })
  @Min(1)
  @Max(5)
  estrellas: number;

  @IsOptional()
  @IsString()
  imagen?: string;
}