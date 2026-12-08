import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductosModule } from './productos/productos.module.js';
import { PaquetesModule } from './paquetes/paquetes.module.js';
import { ReferenciasModule } from './referencias/referencias.module.js';
import { PedidosModule } from './pedidos/pedidos.module.js';
import { AuthModule } from './auth/auth.module.js';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      database: 'dulces_tentaciones',
      username: 'root',
      password: '',
      autoLoadEntities: true, // Carga automáticamente las entidades que creemos
      synchronize: false,     // false para preservar las tablas existentes sin borrarlas
    }),
    ProductosModule,
    PaquetesModule,
    ReferenciasModule,
    PedidosModule,
    AuthModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
