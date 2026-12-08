import { IsNotEmpty, IsString, IsOptional } from 'class-validator';

export class LoginDto {
  @IsNotEmpty({ message: 'El usuario es obligatorio' })
  @IsString()
  usuario: string;

  @IsNotEmpty({ message: 'La contraseña es obligatoria' })
  @IsString()
  password: string;

  @IsOptional()
  captcha?: any;

  @IsOptional()
  resultadoCaptcha?: any;
}
