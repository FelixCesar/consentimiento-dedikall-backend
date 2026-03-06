// src/datos/datos.service.ts
import { Injectable, ConflictException, BadRequestException, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Dato, DatoDocument } from './schemas/dato.schema';
import { CreateDatoDto } from './dto/create-dato.dto';
import { Request } from 'express';

@Injectable()
export class DatosService {
  constructor(
    @InjectModel(Dato.name)
    private datoModel: Model<DatoDocument>,
  ) {}

  async create(createDatoDto: CreateDatoDto, req: Request): Promise<DatoDocument> {
    // Verificar si el email ya existe
    const existeEmail = await this.datoModel.findOne({ email: createDatoDto.email });
    if (existeEmail) {
      throw new ConflictException('El email ya está registrado');
    }

    // Validar consentimiento
    if (!createDatoDto.consiento) {
      throw new BadRequestException('Debe dar su consentimiento');
    }

    const nuevoDato = new this.datoModel({
      ...createDatoDto,
      aceptoComunicaciones: createDatoDto.aceptoComunicaciones || false,
      ip: req.ip,
      userAgent: req.get('user-agent'),
    });

    return nuevoDato.save();
  }

  async findAll(): Promise<DatoDocument[]> {
    return this.datoModel.find().sort({ createdAt: -1 }).exec();
  }

  async findOne(id: string): Promise<DatoDocument> {
    try {
      const dato = await this.datoModel.findById(id).exec();
      if (!dato) {
        throw new NotFoundException('Dato no encontrado');
      }
      return dato;
    } catch (error) {
      if (error.name === 'CastError') {
        throw new BadRequestException('ID inválido');
      }
      throw error;
    }
  }

  async findByEmail(email: string): Promise<DatoDocument | null> {
    return this.datoModel.findOne({ email }).exec();
  }
}