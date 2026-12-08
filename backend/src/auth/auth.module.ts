import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';
import { AuthService } from './auth.service.js';
import { AuthController } from './auth.controller.js';
import { Usuario } from './entities/usuario.entity.js';
import { LogAcceso } from './entities/log-acceso.entity.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([Usuario, LogAcceso]),
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'dulces_tentaciones_secret_key_2026',
      signOptions: { expiresIn: '24h' },
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService],
  exports: [AuthService],
})
export class AuthModule {}
