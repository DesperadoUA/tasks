import { BaseHandler } from '@/core/base.handler';
import { TaskCreationContext } from './task-creation.context';
export declare class ValidateTypeHandler extends BaseHandler<TaskCreationContext> {
    protected process(context: TaskCreationContext): void;
}
