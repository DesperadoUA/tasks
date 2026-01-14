import { Task, TaskStatus } from '@/tasks/entities/task.entity';
export interface TaskCreationContext {
    postType: string;
    postId: number;
    url: string;
    scheduledAt: Date | string;
    scheduledDate?: Date;
    preparedData?: {
        postType: string;
        postId: number;
        url: string;
        scheduledAt: Date;
        status: TaskStatus;
    };
    task?: Task;
    errors: string[];
}
