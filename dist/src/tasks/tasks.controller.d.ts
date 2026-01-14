import { TaskSchedulerService } from './task-scheduler.service';
type CreateTaskBody = {
    postType: string;
    postId: number;
    url: string;
    scheduledAt: string | Date;
};
export declare class TasksController {
    private readonly taskSchedulerService;
    constructor(taskSchedulerService: TaskSchedulerService);
    createTask(body: CreateTaskBody): Promise<{
        status: string;
        task: import("./entities/task.entity").Task;
    }>;
}
export {};
