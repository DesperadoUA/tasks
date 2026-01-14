import { Injectable } from '@nestjs/common';
import { BaseHandler } from '@/core/base.handler';
import { TaskCreationContext } from './task-creation.context';

// Базовая валидация полей публикации
@Injectable()
export class ValidateTypeHandler extends BaseHandler<TaskCreationContext> {
  protected process(context: TaskCreationContext): void {
    if (!context.postType || typeof context.postType !== 'string') {
      context.errors.push('postType is required');
    }

    if (
      context.postId === undefined ||
      context.postId === null ||
      Number.isNaN(Number(context.postId))
    ) {
      context.errors.push('postId must be a number');
    }

    if (!context.url || typeof context.url !== 'string') {
      context.errors.push('url is required');
    }
  }
}
