import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { Task, TaskStatus } from './entities/task.entity';
import { TasksService } from './tasks.service';
import { calcDelayFromScheduledAt } from '../common/utils/calc-delay.util';
import { PublishTaskHandler } from './handlers/publish-task.handler';
import { TasksRepository } from './tasks.repository';

@Injectable()
export class TaskSchedulerService implements OnModuleInit, OnModuleDestroy {
    private readonly timers = new Map<number, NodeJS.Timeout>();
    private readonly timersByPost = new Map<string, number>();

    constructor(
        private readonly tasksService: TasksService,
        private readonly tasksRepository: TasksRepository,
        private readonly publishTaskHandler: PublishTaskHandler,
    ) { }

    private makePostKey(postType: string, postId: number): string {
        return `${postType}:${postId}`;
    }

    async onModuleInit(): Promise<void> {
        // При рестарте восстанавливаем все невыполненные задачи
        const pendingTasks = await this.tasksRepository.findByStatus(
            TaskStatus.PENDING,
        );

        for (const task of pendingTasks) {
            this.scheduleByTask(task);
            const key = this.makePostKey(task.postType, task.postId);
            this.timersByPost.set(key, task.id);
        }
    }

    async scheduleTask(params: {
        postType: string;
        postId: number;
        url: string;
        scheduledAt: Date | string;
    }): Promise<Task> {
        const { postType, postId } = params;
        const key = this.makePostKey(postType, postId);

        // отменяем предыдущий таймер для этого поста, если есть
        const oldTaskId = this.timersByPost.get(key);
        if (oldTaskId !== undefined) {
            this.cancelTask(oldTaskId);
            await this.tasksService.markFailed(
                oldTaskId,
                'Superseded by new publish task',
            );
        }

        const task = await this.tasksService.createTask(params);

        this.scheduleByTask(task);

        // обновляем мапу по посту
        this.timersByPost.set(key, task.id);

        return task;
    }

    private scheduleByTask(task: Task): void {
        const delay = calcDelayFromScheduledAt(task.scheduledAt);

        const existingTimer = this.timers.get(task.id);
        if (existingTimer) {
            clearTimeout(existingTimer);
        }

        const timerId = setTimeout(async () => {
            await this.executeTask(task.id);
        }, delay);

        this.timers.set(task.id, timerId);
    }

    private async executeTask(taskId: number): Promise<void> {
        try {
            const task = await this.tasksService.findById(taskId);
            if (!task) {
                return;
            }

            await this.publishTaskHandler.handle(task);
            await this.tasksService.markCompleted(task.id);
        } catch (error) {
            const message =
                error instanceof Error ? error.message : 'Unknown task error';

            await this.tasksService.markFailed(taskId, message);
        } finally {
            this.timers.delete(taskId);
        }
    }

    cancelTask(taskId: number): void {
        const timer = this.timers.get(taskId);
        if (timer) {
            clearTimeout(timer);
            this.timers.delete(taskId);
        }
    }

    onModuleDestroy(): void {
        for (const [, timer] of this.timers) {
            clearTimeout(timer);
        }
        this.timers.clear();
        this.timersByPost.clear();
    }
}
