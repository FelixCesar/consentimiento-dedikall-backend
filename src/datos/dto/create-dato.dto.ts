// src/datos/dto/create-dato.dto.ts
import { IsString, IsEmail, IsBoolean, IsOptional, IsPhoneNumber } from 'class-validator';

export class CreateDatoDto {
  @IsString()
  nombre: string;

  @IsString()
  apellido: string;

  @IsString()
          telefono: string;

  @IsEmail()
  email: string;

  @IsBoolean()
  consiento: boolean;

  @IsBoolean()
  @IsOptional()
  aceptoComunicaciones?: boolean;
}