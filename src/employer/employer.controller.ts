import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
} from '@nestjs/common';

import { EmployerService } from './employer.service';
import { CreateEmployerDto } from './dto/create-employer.dto';
import { UpdateEmployerDto } from './dto/update-employer.dto';
import { LoginEmployerDto } from './dto/login-employer.dto';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
@Controller('employer')
export class EmployerController {
  constructor(private readonly employerService: EmployerService) {}

  // Create Employer
  @Post()
  create(@Body() createEmployerDto: CreateEmployerDto) {
    return this.employerService.create(createEmployerDto);
  }

  // Login Employer
  @Post('login')
login(@Body() loginEmployerDto: LoginEmployerDto) {
  return this.employerService.login(
    loginEmployerDto.email,
    loginEmployerDto.password,
  );
}

  // Get All Employers
  @UseGuards(JwtAuthGuard)
  @Get()
  findAll() {
    return this.employerService.findAll();
  }

  // Get Employer by ID
  @UseGuards(JwtAuthGuard)
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.employerService.findOne(id);
  }

  // Update Employer
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateEmployerDto: UpdateEmployerDto,
  ) {
    return this.employerService.update(id, updateEmployerDto);
  }

  // Delete Employer
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.employerService.remove(id);
  }
}