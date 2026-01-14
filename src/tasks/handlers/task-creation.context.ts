import { Task, TaskStatus } from '@/tasks/entities/task.entity';

// Контекст создания задачи публикации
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
