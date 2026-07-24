import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AppController } from './app.controller';
import { AppService } from './app.service';

import { EmployerModule } from './employer/employer.module';
import { AuthModule } from './auth/auth.module';
import { JobModule } from './job/job.module';
import { WorkerModule } from './worker/worker.module';
import { ApplicationModule } from './application/application.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT),
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      autoLoadEntities: true,
      synchronize: true,
    }),

    EmployerModule,
    AuthModule,
    JobModule,
    WorkerModule,
    ApplicationModule,
  ],

  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}