import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import bcrypt from 'bcrypt';
import { Usuario } from './entities/usuario.entity.js';
import { LogAcceso } from './entities/log-acceso.entity.js';
import { LoginDto } from './dto/login.dto.js';
import { RegisterDto } from './dto/register.dto.js';
import { LogoutDto } from './dto/logout.dto.js';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(Usuario)
    private readonly usuarioRepo: Repository<Usuario>,

    @InjectRepository(LogAcceso)
    private readonly logAccesoRepo: Repository<LogAcceso>,

    private readonly jwtService: JwtService,
  ) {}

  async login(loginDto: LoginDto, ip: string, userAgent: string) {
    // 1. Validar Captcha si fue enviado
    if (
      loginDto.captcha !== undefined &&
      loginDto.resultadoCaptcha !== undefined
    ) {
      if (parseInt(loginDto.resultadoCaptcha) !== parseInt(loginDto.captcha)) {
        throw new BadRequestException({ mensaje: 'CAPTCHA incorrecto' });
      }
    }

    // 2. Buscar usuario
    const user = await this.usuarioRepo.findOne({
      where: { usuario: loginDto.usuario },
    });

    if (!user) {
      throw new BadRequestException({
        mensaje: 'Usuario o contraseña incorrectos',
      });
    }

    if (user.estado === 0) {
      throw new BadRequestException({
        mensaje: 'Esta cuenta está desactivada',
      });
    }

    // 3. Comparar contraseñas
    const passwordValido = await bcrypt.compare(
      loginDto.password,
      user.password_hash,
    );

    if (!passwordValido) {
      throw new BadRequestException({
        mensaje: 'Usuario o contraseña incorrectos',
      });
    }

    // 4. Registrar acceso en log_accesos
    try {
      await this.logAccesoRepo.save({
        id_usuario: user.id,
        usuario: user.usuario,
        ip: ip || '127.0.0.1',
        evento: 'ingreso',
        browser: userAgent ? userAgent.substring(0, 250) : 'Navegador Web',
      });
    } catch (error) {
      console.error('Error al registrar log de acceso:', error);
    }

    // 5. Generar token JWT
    const token = this.jwtService.sign({
      sub: user.id,
      usuario: user.usuario,
      rol: user.rol,
    });

    return {
      mensaje: `¡Bienvenid@, ${user.usuario}!`,
      token,
      id: user.id,
      usuario: user.usuario,
      rol: user.rol,
    };
  }

  async register(registerDto: RegisterDto) {
    // 1. Verificar si el usuario ya existe
    const usuarioExistente = await this.usuarioRepo.findOne({
      where: { usuario: registerDto.usuario },
    });

    if (usuarioExistente) {
      throw new BadRequestException({
        mensaje: 'El nombre de usuario ya está registrado',
      });
    }

    // 2. Encriptar contraseña
    const passwordHash = await bcrypt.hash(registerDto.password, 10);

    // 3. Guardar nuevo usuario
    const nuevoUsuario = this.usuarioRepo.create({
      usuario: registerDto.usuario,
      correo: registerDto.correo,
      password_hash: passwordHash,
      rol: 'usuario',
      estado: 1,
    });

    await this.usuarioRepo.save(nuevoUsuario);

    return {
      mensaje: 'Usuario registrado exitosamente. Ya puedes iniciar sesión.',
    };
  }

  async logout(logoutDto: LogoutDto, ip: string, userAgent: string) {
    if (logoutDto.id_usuario && logoutDto.usuario) {
      try {
        await this.logAccesoRepo.save({
          id_usuario: logoutDto.id_usuario,
          usuario: logoutDto.usuario,
          ip: ip || '127.0.0.1',
          evento: 'salida',
          browser: userAgent ? userAgent.substring(0, 250) : 'Navegador Web',
        });
      } catch (error) {
        console.error('Error al registrar salida:', error);
      }
    }

    return {
      mensaje: 'Sesión cerrada correctamente',
    };
  }
}
