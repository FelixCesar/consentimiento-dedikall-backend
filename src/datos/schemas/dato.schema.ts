// src/datos/schemas/dato.schema.ts
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { HydratedDocument } from 'mongoose';

export type DatoDocument = HydratedDocument<Dato>;

@Schema({ 
  timestamps: true, // Esto crea createdAt y updatedAt automáticamente
  collection: 'datos' 
})
export class Dato {
  @Prop({ required: true })
  nombre: string;

  @Prop({ required: true })
  apellido: string;

  @Prop({ required: true })
  telefono: string;

  @Prop({ required: true, unique: true })
  email: string;

  @Prop({ required: true, default: false })
  consiento: boolean;

  @Prop({ default: false })
  aceptoComunicaciones: boolean;

  @Prop()
  ip: string;

  @Prop()
  userAgent: string;

  // Estas propiedades existen por timestamps: true
  createdAt?: Date;
  updatedAt?: Date;
}

export const DatoSchema = SchemaFactory.createForClass(Dato);
DatoSchema.index({ email: 1 });
DatoSchema.index({ createdAt: -1 });