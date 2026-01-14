import { Injectable } from '@nestjs/common';
import { BaseHandler } from '@/core/base.handler';
import { TaskCreationContext } from './task-creation.context';

@Injectable()
export class ParseDateHandler extends BaseHandler<TaskCreationContext> {
  protected process(context: TaskCreationContext): void {
    const date =
      context.scheduledAt instanceof Date
        ? context.scheduledAt
        : new Date(context.scheduledAt);

    if (isNaN(date.getTime())) {
      context.errors.push('Invalid scheduledAt date');
      return;
    }

    context.scheduledDate = date;
  }
}
