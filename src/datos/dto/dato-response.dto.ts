// src/datos/dto/dato-response.dto.ts
export class DatoResponseDto {
  id: string;
  nombre: string;
  apellido: string;
  telefono: string;
  email: string;
  consiento: boolean;
  aceptoComunicaciones: boolean;
  createdAt: Date;
  url: string;
}

// Tipo para los datos crudos de MongoDB
export interface DatoRaw {
  _id: any;
  nombre: string;
  apellido: string;
  telefono: string;
  email: string;
  consiento: boolean;
  aceptoComunicaciones: boolean;
  createdAt: Date;
}