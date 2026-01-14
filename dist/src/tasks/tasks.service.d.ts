import { Task, TaskStatus } from './entities/task.entity';
import { TasksRepository } from './tasks.repository';
import { ValidateTypeHandler } from './handlers/validate-type.handler';
import { ParseDateHandler } from './handlers/parse-date.handler';
import { ValidateScheduledInFutureHandler } from './handlers/validate-scheduled-future.handler';
import { PrepareTaskDataHandler } from './handlers/prepare-task-data.handler';
import { SaveTaskHandler } from './handlers/save-task.handler';
export declare class TasksService {
    private readonly tasksRepository;
    private readonly validateTypeHandler;
    private readonly parseDateHandler;
    private readonly validateScheduledInFutureHandler;
    private readonly prepareTaskDataHandler;
    private readonly saveTaskHandler;
    constructor(tasksRepository: TasksRepository, validateTypeHandler: ValidateTypeHandler, parseDateHandler: ParseDateHandler, validateScheduledInFutureHandler: ValidateScheduledInFutureHandler, prepareTaskDataHandler: PrepareTaskDataHandler, saveTaskHandler: SaveTaskHandler);
    createTask(params: {
        postType: string;
        postId: number;
        url: string;
        scheduledAt: Date | string;
    }): Promise<Task>;
    findById(id: number): Promise<Task | null>;
    markCompleted(id: number): Promise<Task | null>;
    markFailed(id: number, errorMessage: string): Promise<Task | null>;
    getAllTasks(): Promise<Task[]>;
    getTasksByStatus(status: TaskStatus): Promise<Task[]>;
}
