import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
   Req,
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
import { ChangePasswordDto } from './dto/change-password.dto';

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
// Get Logged-in Employer Profile...................
@UseGuards(JwtAuthGuard)
@Get('profile')
getProfile(@Req() req) {
  return this.employerService.getProfile(req.user.id);
}

// Update Logged-in Employer Profile..................
@UseGuards(JwtAuthGuard)
@Patch('profile')
updateProfile(
  @Req() req,
  @Body() updateEmployerDto: UpdateEmployerDto,
) {
  return this.employerService.updateProfile(
    req.user.id,
    updateEmployerDto,
  );
}
// Change Password.......................
@UseGuards(JwtAuthGuard)
@Patch('change-password')
changePassword(
  @Req() req,
  @Body() changePasswordDto: ChangePasswordDto,
) {
  return this.employerService.changePassword(
    req.user.id,
    changePasswordDto,
  );
}
// Get Logged-in Employer Jobs....................
@UseGuards(JwtAuthGuard)
@Get('my-jobs')
getMyJobs(@Req() req) {
  return this.employerService.getMyJobs(req.user.id);
}
//dashboardd employeee----------------
@UseGuards(JwtAuthGuard)
@Get('dashboard')
getDashboard(@Req() req) {
  return this.employerService.getDashboard(req.user.id);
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