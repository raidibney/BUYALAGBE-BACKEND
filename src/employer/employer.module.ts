import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { EmployerController } from './employer.controller';
import { EmployerService } from './employer.service';
import { Employer } from './entities/employer.entity';
import { Job } from 'src/job/entities/job.entity';

@Module({
  imports: [
  TypeOrmModule.forFeature([
    Employer,
    Job,
  ]),
],
  controllers: [EmployerController],
  providers: [EmployerService],
  exports: [EmployerService],
})
export class EmployerModule {}