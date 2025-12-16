import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(private jwtService: JwtService) {}

  async login(username: string, password: string) {
    // Validate specific credentials
    if (username !== 'admin@admin.com' || password !== 'prueba123') {
      throw new UnauthorizedException('Credenciales inválidas');
    }
    
    const payload = { username, sub: username };
    
    return {
      access_token: this.jwtService.sign(payload),
      username,
    };
  }

  async validateUser(payload: any) {
    // Validate JWT payload
    return { username: payload.username };
  }
}
