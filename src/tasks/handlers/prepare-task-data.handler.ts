import { Injectable } from '@nestjs/common';
import { BaseHandler } from '@/core/base.handler';
import { TaskStatus } from '../entities/task.entity';
import { TaskCreationContext } from './task-creation.context';

@Injectable()
export class PrepareTaskDataHandler extends BaseHandler<TaskCreationContext> {
  protected process(context: TaskCreationContext): void {
    if (!context.scheduledDate) {
      context.errors.push('Task creation context is not prepared');
      return;
    }

    context.preparedData = {
      postType: context.postType,
      postId: context.postId,
      url: context.url,
      scheduledAt: context.scheduledDate,
      status: TaskStatus.PENDING,
    };
  }
}
