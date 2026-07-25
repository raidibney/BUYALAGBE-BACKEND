import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';

import { Job } from '../../job/entities/job.entity';
import { Exclude } from 'class-transformer';

@Entity('employers')
export class Employer {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100 })
  name: string;

  @Column({ unique: true })
  email: string;

  @Column({ length: 20 })
  phone: string;

  @Column({ length: 150 })
  companyName: string;

  @Column()
  address: string;

  @Column()
@Exclude()
password: string;

  @Column({ nullable: true })
  profileImage: string;

  @OneToMany(() => Job, (job) => job.employer)
  jobs: Job[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}