// src/datos/datos.module.ts
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { DatosController } from './datos.controller';
import { DatosService } from './datos.service';
import { Dato, DatoSchema } from './schemas/dato.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Dato.name, schema: DatoSchema },
    ]),
  ],
  controllers: [DatosController],
  providers: [DatosService],
  exports: [DatosService],
})
export class DatosModule {}