import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

import { EmployerService } from '../employer/employer.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly employerService: EmployerService,
    private readonly jwtService: JwtService,
  ) {}

  async login(email: string, password: string) {
    // Find employer
    const employer = await this.employerService.findByEmail(email);

    if (!employer) {
      throw new UnauthorizedException('Invalid email or password');
    }

    // Compare password
    const isPasswordMatched = await bcrypt.compare(
      password,
      employer.password,
    );

    if (!isPasswordMatched) {
      throw new UnauthorizedException('Invalid email or password');
    }

    // JWT Payload
    const payload = {
      sub: employer.id,
      email: employer.email,
    };

    // Return JWT Token
    return {
      message: 'Login successful',
      access_token: await this.jwtService.signAsync(payload),
    };
  }
}