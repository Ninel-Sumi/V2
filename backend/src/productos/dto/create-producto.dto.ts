import { IsString, IsNumber, IsNotEmpty, Length, IsPositive, IsOptional } from 'class-validator';

export class CreateProductoDto {
  @IsString({ message: 'El nombre debe ser una cadena' })
  @IsNotEmpty({ message: 'El nombre no puede ir vacio' })
  @Length(2, 100, { message: 'La longitud debe ser de al menos 2 caracteres' })
  nombre: string;

  @IsOptional()
  @IsString()
  descripcion?: string;

  @IsNumber({ maxDecimalPlaces: 2 }, { message: 'El precio debe ser un número válido.' })
  @IsPositive({ message: 'Precio no válido.' })
  precio: number;

  @IsOptional()
  @IsString()
  imagen?: string;
}