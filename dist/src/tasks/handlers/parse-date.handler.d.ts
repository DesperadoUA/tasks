import { BaseHandler } from '@/core/base.handler';
import { TaskCreationContext } from './task-creation.context';
export declare class ParseDateHandler extends BaseHandler<TaskCreationContext> {
    protected process(context: TaskCreationContext): void;
}
