import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginEmployerDto } from '../employer/dto/login-employer.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  async login(@Body() loginEmployerDto: LoginEmployerDto) {
    return this.authService.login(
      loginEmployerDto.email,
      loginEmployerDto.password,
    );
  }
}