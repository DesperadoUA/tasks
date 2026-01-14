import { Injectable, BadRequestException } from '@nestjs/common';
import { BaseHandler } from '@/core/base.handler';
import { TaskCreationContext } from './task-creation.context';

@Injectable()
export class ValidateScheduledInFutureHandler extends BaseHandler<TaskCreationContext> {
  protected process(context: TaskCreationContext): void {
    if (!context.scheduledDate) {
      context.errors.push('scheduledDate is missing');
      return;
    }

    const now = Date.now();
    const diff = context.scheduledDate.getTime() - now;

    if (diff <= 0) {
      throw new BadRequestException('scheduledAt must be in the future');
    }
  }
}
