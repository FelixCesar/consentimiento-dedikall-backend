// src/datos/schemas/dato.schema.ts
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { HydratedDocument } from 'mongoose';

export type DatoDocument = HydratedDocument<Dato>;

@Schema({ 
  timestamps: true,
  collection: 'datos' 
})
export class Dato {
  @Prop({ required: true })
  nombre: string;

  @Prop({ required: true })
  apellido: string;

  @Prop({ required: true })
  telefono: string;

  @Prop({ required: true }) // Eliminado 'unique: true'
  email: string;

  @Prop({ required: true, default: false })
  consiento: boolean;

  @Prop({ default: false })
  aceptoComunicaciones: boolean;

  @Prop()
  ip: string;

  @Prop()
  userAgent: string;

  createdAt?: Date;
  updatedAt?: Date;
}

export const DatoSchema = SchemaFactory.createForClass(Dato);
DatoSchema.index({ createdAt: -1 });