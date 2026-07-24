import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
} from 'typeorm';

import { Job } from '../../job/entities/job.entity';
import { Worker } from '../../worker/entities/worker.entity';

@Entity('applications')
export class Application {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('text')
  coverLetter: string;

  @Column({
    default: 'Pending',
  })
  status: string;

  @ManyToOne(() => Job, (job) => job.applications)
  job: Job;

  @ManyToOne(() => Worker, (worker) => worker.applications)
  worker: Worker;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}