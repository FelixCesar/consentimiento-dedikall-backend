// src/app.module.ts
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { DatosModule } from './datos/datos.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => {
        const uri = configService.get<string>('MONGODB_URI');
        
        if (!uri) {
          throw new Error('❌ MONGODB_URI no está definida en .env');
        }
        
        console.log('🔌 Conectando a MongoDB...');
        console.log('📁 Base de datos:', uri.split('/').pop()?.split('?')[0] || 'no especificada');
        
        return {
          uri: uri, // Usamos la URI directamente, ya está codificada
          connectionFactory: (connection) => {
            console.log('✅ Conectado a MongoDB exitosamente');
            return connection;
          },
        };
      },
      inject: [ConfigService],
    }),
    UsersModule,
    AuthModule,
    DatosModule,
  ],
})
export class AppModule {}