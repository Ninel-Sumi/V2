import { IsNotEmpty, IsString, IsEmail, MinLength } from 'class-validator';

export class RegisterDto {
  @IsNotEmpty({ message: 'El usuario es obligatorio' })
  @IsString()
  usuario: string;

  @IsNotEmpty({ message: 'El correo es obligatorio' })
  @IsEmail({}, { message: 'El formato de correo no es válido' })
  correo: string;

  @IsNotEmpty({ message: 'La contraseña es obligatoria' })
  @MinLength(3, { message: 'La contraseña debe tener al menos 3 caracteres' })
  password: string;
}
