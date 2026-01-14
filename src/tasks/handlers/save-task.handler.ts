import { Injectable } from '@nestjs/common';
import { BaseHandler } from '@/core/base.handler';
import { TaskCreationContext } from './task-creation.context';
import { TasksRepository } from '../tasks.repository';

@Injectable()
export class SaveTaskHandler extends BaseHandler<TaskCreationContext> {
  constructor(private readonly tasksRepository: TasksRepository) {
    super();
  }

  protected async process(context: TaskCreationContext): Promise<void> {
    if (!context.preparedData) {
      context.errors.push('Prepared data for task is missing');
      return;
    }

    const task = await this.tasksRepository.create(context.preparedData);
    context.task = task;
  }
}
