import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Job } from './entities/job.entity';
import { Employer } from '../employer/entities/employer.entity';

import { CreateJobDto } from './dto/create-job.dto';
import { UpdateJobDto } from './dto/update-job.dto';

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
    id: number,
    updateJobDto: UpdateJobDto,
  ): Promise<Job | null> {
    await this.jobRepository.update(id, updateJobDto);

    return this.findOne(id);
  }

  // Delete Job
  async remove(id: number): Promise<void> {
    await this.jobRepository.delete(id);
  }
}