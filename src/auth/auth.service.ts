import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UsersService } from '../users/users.service';
import { LoginDto } from './dto/login.dto';
import { CreateUserDto } from '../users/dto/create-user.dto';
import { UserWithoutPassword } from '../users/types/user.types';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  async validateUser(email: string, password: string): Promise<UserWithoutPassword | null> {
    const user = await this.usersService.findByEmail(email);
    if (user && await bcrypt.compare(password, user.password)) {
      const userObject = user.toObject();
      const { password, ...result } = userObject;
      return {
        ...result,
        id: result._id.toString() // Añadimos id como string para el token
      } as UserWithoutPassword;
    }
    return null;
  }

  async login(loginDto: LoginDto) {
    const user = await this.validateUser(loginDto.email, loginDto.password);
    if (!user) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    const payload = { 
      sub: user._id.toString(), // Convertir ObjectId a string
      email: user.email 
    };

    return {
      access_token: this.jwtService.sign(payload),
      user: {
        ...user,
        id: user._id.toString() // Añadir id para facilidad de uso
      },
    };
  }

  async register(createUserDto: CreateUserDto) {
    const user = await this.usersService.create(createUserDto);
    
    const payload = { 
      sub: user._id.toString(),
      email: user.email 
    };

    return {
      access_token: this.jwtService.sign(payload),
      user: {
        ...user,
        id: user._id.toString() // Añadir id para facilidad de uso
      },
    };
  }
}