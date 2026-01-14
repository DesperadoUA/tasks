import { Task } from '@/tasks/entities/task.entity';
import { TaskHandler } from './task-handler.interface';
export declare class PublishTaskHandler implements TaskHandler {
    handle(task: Task): Promise<void>;
}
