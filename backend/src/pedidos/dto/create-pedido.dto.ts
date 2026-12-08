import { IsNotEmpty, IsString, IsEmail, IsOptional } from 'class-validator';

export class CreatePedidoDto {
  @IsNotEmpty({ message: 'El nombre es obligatorio' })
  @IsString()
  nombre: string;

  @IsNotEmpty({ message: 'El email es obligatorio' })
  @IsEmail({}, { message: 'Email inválido' })
  email: string;

  @IsNotEmpty({ message: 'El celular es obligatorio' })
  @IsString()
  celular: string;

  @IsNotEmpty({ message: 'El producto es obligatorio' })
  @IsString()
  producto: string;

  @IsNotEmpty({ message: 'La cantidad es obligatoria' })
  cantidad: number | string;

  @IsOptional()
  @IsString()
  paquete?: string;
}