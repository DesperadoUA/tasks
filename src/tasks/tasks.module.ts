import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Task } from './entities/task.entity';
import { TasksRepository } from './tasks.repository';
import { TasksService } from './tasks.service';
import { TaskSchedulerService } from './task-scheduler.service';
import { PublishTaskHandler } from './handlers/publish-task.handler';
import { ValidateTypeHandler } from './handlers/validate-type.handler';
import { ParseDateHandler } from './handlers/parse-date.handler';
import { PrepareTaskDataHandler } from './handlers/prepare-task-data.handler';
import { SaveTaskHandler } from './handlers/save-task.handler';
import { TasksController } from './tasks.controller';
import { ValidateScheduledInFutureHandler } from './handlers/validate-scheduled-future.handler';

@Module({
  imports: [TypeOrmModule.forFeature([Task])],
  controllers: [TasksController],
  providers: [
    TasksRepository,
    TasksService,
    TaskSchedulerService,
    PublishTaskHandler,
    ValidateTypeHandler,
    ParseDateHandler,
    ValidateScheduledInFutureHandler,
    PrepareTaskDataHandler,
    SaveTaskHandler,
  ],
  exports: [TasksRepository, TasksService, TaskSchedulerService],
})
export class TasksModule {}
