import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { JobController } from './job.controller';
import { JobService } from './job.service';

import { Job } from './entities/job.entity';
import { Employer } from '../employer/entities/employer.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Job,
      Employer,
    ]),
  ],
  controllers: [JobController],
  providers: [JobService],
  exports: [JobService],
})
export class JobModule {}