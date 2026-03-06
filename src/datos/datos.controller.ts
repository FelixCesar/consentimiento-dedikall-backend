// src/datos/datos.controller.ts
import { Controller, Get, Post, Body, Param, Req, HttpCode, HttpStatus } from '@nestjs/common';
import type { Request } from 'express';
import { DatosService } from './datos.service';
import { CreateDatoDto } from './dto/create-dato.dto';
// Importamos SOLO el DTO de respuesta, no DatoDocument
import { DatoResponseDto, DatoRaw } from './dto/dato-response.dto';

@Controller('datos')
export class DatosController {
  constructor(private readonly datosService: DatosService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDatoDto: CreateDatoDto, @Req() req: Request) {
    const dato = await this.datosService.create(createDatoDto, req) as DatoRaw;
    
    const response: DatoResponseDto = {
      id: dato._id.toString(),
      nombre: dato.nombre,
      apellido: dato.apellido,
      email: dato.email,
      telefono: dato.telefono,
      consiento: dato.consiento,
      aceptoComunicaciones: dato.aceptoComunicaciones,
      createdAt: dato.createdAt,
      url: `https://consentimiento-dedikall-backend.vercel.app/datos/${dato._id.toString()}`,
    };

    return {
      message: 'Datos guardados exitosamente',
      data: response,
    };
  }

  @Get()
  async findAll() {
    const datos = await this.datosService.findAll() as DatoRaw[];
    
    const response: DatoResponseDto[] = datos.map(dato => ({
      id: dato._id.toString(),
      nombre: dato.nombre,
      apellido: dato.apellido,
      email: dato.email,
      telefono: dato.telefono,
      consiento: dato.consiento,
      aceptoComunicaciones: dato.aceptoComunicaciones,
      createdAt: dato.createdAt,
      url: `https://consentimiento-dedikall-backend.vercel.app/datos/${dato._id.toString()}`,
    }));

    return {
      count: response.length,
      data: response,
    };
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const dato = await this.datosService.findOne(id) as DatoRaw;
    
    const response: DatoResponseDto = {
      id: dato._id.toString(),
      nombre: dato.nombre,
      apellido: dato.apellido,
      email: dato.email,
      telefono: dato.telefono,
      consiento: dato.consiento,
      aceptoComunicaciones: dato.aceptoComunicaciones,
      createdAt: dato.createdAt,
      url: `https://consentimiento-dedikall-backend.vercel.app/datos/${dato._id.toString()}`,
    };

    return {
      data: response,
    };
  }

  @Get('email/:email')
  async findByEmail(@Param('email') email: string) {
    const datos = await this.datosService.findByEmail(email) as DatoRaw[];
    
    if (!datos || datos.length === 0) {
      return {
        message: 'No se encontraron datos para este email',
        data: [],
      };
    }

    const response: DatoResponseDto[] = datos.map(dato => ({
      id: dato._id.toString(),
      nombre: dato.nombre,
      apellido: dato.apellido,
      email: dato.email,
      telefono: dato.telefono,
      consiento: dato.consiento,
      aceptoComunicaciones: dato.aceptoComunicaciones,
      createdAt: dato.createdAt,
      url: `https://consentimiento-dedikall-backend.vercel.app/datos/${dato._id.toString()}`,
    }));

    return {
      count: response.length,
      data: response,
    };
  }
}