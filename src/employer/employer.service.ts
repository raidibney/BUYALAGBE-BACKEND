import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';

import { Employer } from './entities/employer.entity';
import { CreateEmployerDto } from './dto/create-employer.dto';
import { UpdateEmployerDto } from './dto/update-employer.dto';
import { Job } from '../job/entities/job.entity';

@Injectable()
export class EmployerService {
 constructor(
  @InjectRepository(Employer)
  private readonly employerRepository: Repository<Employer>,

  @InjectRepository(Job)
  private readonly jobRepository: Repository<Job>,
) {}

  // Create Employer
 async create(createEmployerDto: CreateEmployerDto): Promise<Employer> {
  // Hash the password
  const hashedPassword = await bcrypt.hash(
    createEmployerDto.password,
    10,
  );

  // Replace plain password with hashed password
  createEmployerDto.password = hashedPassword;

  // Create Employer object
  const employer = this.employerRepository.create(createEmployerDto);

  // Save to database
  return await this.employerRepository.save(employer);
}

 // Find Employer by Email
  async findByEmail(email: string): Promise<Employer | null> {
  return await this.employerRepository.findOne({
    where: { email },
  });
}

// Get Logged-in Employer Profile
async getProfile(id: number): Promise<Employer | null> {
  return await this.employerRepository.findOne({
    where: { id },
    relations: {
      jobs: true,
    },
  });
}

// Update Logged-in Employer Profile.....................
async updateProfile(
  id: number,
  updateEmployerDto: UpdateEmployerDto,
): Promise<Employer | null> {
  await this.employerRepository.update(id, updateEmployerDto);

  return this.getProfile(id);
}


//login medthod 
async login(email: string, password: string) {
  // Find employer by email
  const employer = await this.findByEmail(email);

  if (!employer) {
    return {
      success: false,
      message: 'Employer not found',
    };
  }

  // Compare password
  const isPasswordMatched = await bcrypt.compare(
    password,
    employer.password,
  );

  if (!isPasswordMatched) {
    return {
      success: false,
      message: 'Invalid password',
    };
  }

  return {
    success: true,
    message: 'Login successful',
    employer,
  };
}


  // Get All Employers
  async findAll(): Promise<Employer[]> {
  return await this.employerRepository.find({
    relations: {
      jobs: true,
    },
  });
}

  // Get Employer by ID
 async findOne(id: number): Promise<Employer | null> {
  return await this.employerRepository.findOne({
    where: { id },
    relations: {
      jobs: true,
    },
  });
}

  // Update Employer
  async update(
    id: number,
    updateEmployerDto: UpdateEmployerDto,
  ): Promise<Employer | null> {
    await this.employerRepository.update(id, updateEmployerDto);
    return this.findOne(id);
  }

  // Delete Employer
  async remove(id: number): Promise<void> {
    await this.employerRepository.delete(id);
  }

  // Get Jobs of Logged-in Employer888888888888888888888888
async getMyJobs(employerId: number): Promise<Job[]> {
  return await this.jobRepository.find({
    where: {
      employer: {
        id: employerId,
      },
    },
    relations: {
      employer: true,
      applications: true,
    },
  });
}
 
}