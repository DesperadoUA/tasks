import { OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { Task } from './entities/task.entity';
import { TasksService } from './tasks.service';
import { PublishTaskHandler } from './handlers/publish-task.handler';
import { TasksRepository } from './tasks.repository';
export declare class TaskSchedulerService implements OnModuleInit, OnModuleDestroy {
    private readonly tasksService;
    private readonly tasksRepository;
    private readonly publishTaskHandler;
    private readonly timers;
    private readonly timersByPost;
    constructor(tasksService: TasksService, tasksRepository: TasksRepository, publishTaskHandler: PublishTaskHandler);
    private makePostKey;
    onModuleInit(): Promise<void>;
    scheduleTask(params: {
        postType: string;
        postId: number;
        url: string;
        scheduledAt: Date | string;
    }): Promise<Task>;
    private scheduleByTask;
    private executeTask;
    cancelTask(taskId: number): void;
    onModuleDestroy(): void;
}
