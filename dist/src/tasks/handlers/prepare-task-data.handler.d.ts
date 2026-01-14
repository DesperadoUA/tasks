import { BaseHandler } from '@/core/base.handler';
import { TaskCreationContext } from './task-creation.context';
export declare class PrepareTaskDataHandler extends BaseHandler<TaskCreationContext> {
    protected process(context: TaskCreationContext): void;
}
