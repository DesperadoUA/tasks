import { BaseHandler } from '@/core/base.handler';
import { TaskCreationContext } from './task-creation.context';
import { TasksRepository } from '../tasks.repository';
export declare class SaveTaskHandler extends BaseHandler<TaskCreationContext> {
    private readonly tasksRepository;
    constructor(tasksRepository: TasksRepository);
    protected process(context: TaskCreationContext): Promise<void>;
}
