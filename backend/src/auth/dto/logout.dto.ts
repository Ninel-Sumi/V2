import { IsOptional } from 'class-validator';

export class LogoutDto {
  @IsOptional()
  id_usuario?: number;

  @IsOptional()
  usuario?: string;
}
