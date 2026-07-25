import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Job } from './entities/job.entity';
import { Employer } from '../employer/entities/employer.entity';

import { CreateJobDto } from './dto/create-job.dto';
import { UpdateJobDto } from './dto/update-job.dto';
import { ForbiddenException, NotFoundException } from '@nestjs/common';

@Injectable()
export class JobService {
  constructor(
    @InjectRepository(Job)
    private readonly jobRepository: Repository<Job>,

    @InjectRepository(Employer)
    private readonly employerRepository: Repository<Employer>,
  ) {}

  // Create Job full hereee start 
 async create(
  createJobDto: CreateJobDto,
  employerId: number,
): Promise<Job> {
  // Find Employer
  const employer = await this.employerRepository.findOne({
    where: { id: employerId },
  });

  if (!employer) {
    throw new Error('Employer not found');
  }

  // Create Job
  const job = this.jobRepository.create({
    ...createJobDto,
    employer,
  });

  return await this.jobRepository.save(job);
}
//end hereee
  // Get All Jobs
  async findAll(): Promise<Job[]> {
    return await this.jobRepository.find({
      relations: {
        employer: true,
        applications: true,
      },
    });
  }

  // Get Job By ID
  async findOne(id: number): Promise<Job | null> {
    return await this.jobRepository.findOne({
      where: { id },
      relations: {
        employer: true,
        applications: true,
      },
    });
  }

  // Update Job
  async update(
  jobId: number,
  employerId: number,
  updateJobDto: UpdateJobDto,
): Promise<Job> {
  const job = await this.jobRepository.findOne({
    where: { id: jobId },
    relations: {
      employer: true,
    },
  });

  if (!job) {
    throw new NotFoundException('Job not found');
  }

  if (job.employer.id !== employerId) {
    throw new ForbiddenException(
      'You can only update your own jobs',
    );
  }

  Object.assign(job, updateJobDto);

  return await this.jobRepository.save(job);
}

  // Delete Job
  async remove(
  jobId: number,
  employerId: number,
): Promise<{ message: string }> {
  const job = await this.jobRepository.findOne({
    where: { id: jobId },
    relations: {
      employer: true,
    },
  });

  if (!job) {
    throw new NotFoundException('Job not found');
  }

  if (job.employer.id !== employerId) {
    throw new ForbiddenException(
      'You can only delete your own jobs',
    );
  }

  await this.jobRepository.remove(job);

  return {
    message: 'Job deleted successfully',
  };
}
}
