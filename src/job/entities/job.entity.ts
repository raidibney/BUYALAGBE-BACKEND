import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { OneToMany } from 'typeorm';
import { Application } from '../../application/entities/application.entity';
import { Employer } from '../../employer/entities/employer.entity';

@Entity('jobs')
export class Job {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 150 })
  title: string;

  @Column('text')
  description: string;

  @Column('decimal')
  salary: number;

  @Column()
  location: string;

  @Column()
  category: string;

  @Column()
  vacancy: number;

  @Column()
  deadline: Date;

  @Column({
    default: 'Open',
  })
  status: string;

  @ManyToOne(() => Employer, (employer) => employer.jobs)
@JoinColumn({ name: 'employerId' })
employer: Employer;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @OneToMany(() => Application, (application) => application.job)
applications: Application[];
}