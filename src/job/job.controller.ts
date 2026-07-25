import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';

import { JobService } from './job.service';
import { CreateJobDto } from './dto/create-job.dto';
import { UpdateJobDto } from './dto/update-job.dto';
import { Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('job')
export class JobController {
  constructor(private readonly jobService: JobService) {}

  // Create Job
 @Post()
@UseGuards(JwtAuthGuard)
create(
  @Req() req,
  @Body() createJobDto: CreateJobDto,
) {
  return this.jobService.create(
    createJobDto,
    req.user.id,
  );
}

  // Get All Jobs
  @Get()
  findAll() {
    return this.jobService.findAll();
  }

  // Get Job By ID
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.jobService.findOne(id);
  }

  // Update Job
  @UseGuards(JwtAuthGuard)
@Patch(':id')
update(
  @Req() req,
  @Param('id', ParseIntPipe) id: number,
  @Body() updateJobDto: UpdateJobDto,
) {
  return this.jobService.update(
    id,
    req.user.id,
    updateJobDto,
  );
}

  // Delete Job
  @UseGuards(JwtAuthGuard)
@Delete(':id')
remove(
  @Req() req,
  @Param('id', ParseIntPipe) id: number,
) {
  return this.jobService.remove(
    id,
    req.user.id,
  );
}
}