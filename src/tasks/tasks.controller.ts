import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { TaskSchedulerService } from './task-scheduler.service';

type CreateTaskBody = {
  postType: string;
  postId: number;
  url: string;
  scheduledAt: string | Date;
};

@Controller('api/tasks')
export class TasksController {
  constructor(private readonly taskSchedulerService: TaskSchedulerService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async createTask(@Body() body: CreateTaskBody) {
    const task = await this.taskSchedulerService.scheduleTask(body);

    return {
      status: 'ok',
      task,
    };
  }
}
