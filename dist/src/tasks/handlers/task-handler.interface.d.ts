import { Task } from '@/tasks/entities/task.entity';
export interface TaskHandler {
    handle(task: Task): Promise<void>;
}
