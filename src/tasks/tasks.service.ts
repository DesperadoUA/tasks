import { Injectable, BadRequestException } from '@nestjs/common';
import { Task, TaskStatus } from './entities/task.entity';
import { TasksRepository } from './tasks.repository';
import { TaskCreationContext } from './handlers/task-creation.context';
import { ValidateTypeHandler } from './handlers/validate-type.handler';
import { ParseDateHandler } from './handlers/parse-date.handler';
import { ValidateScheduledInFutureHandler } from './handlers/validate-scheduled-future.handler';
import { PrepareTaskDataHandler } from './handlers/prepare-task-data.handler';
import { SaveTaskHandler } from './handlers/save-task.handler';

@Injectable()
export class TasksService {
  constructor(
    private readonly tasksRepository: TasksRepository,
    private readonly validateTypeHandler: ValidateTypeHandler,
    private readonly parseDateHandler: ParseDateHandler,
    private readonly validateScheduledInFutureHandler: ValidateScheduledInFutureHandler,
    private readonly prepareTaskDataHandler: PrepareTaskDataHandler,
    private readonly saveTaskHandler: SaveTaskHandler,
  ) {}

  async createTask(params: {
    postType: string;
    postId: number;
    url: string;
    scheduledAt: Date | string;
  }): Promise<Task> {
    const context: TaskCreationContext = {
      postType: params.postType,
      postId: params.postId,
      url: params.url,
      scheduledAt: params.scheduledAt,
      errors: [],
    };

    // validate -> parseDate -> validateScheduledInFuture -> prepareTaskData -> saveTask
    this.validateTypeHandler
      .setNext(this.parseDateHandler)
      .setNext(this.validateScheduledInFutureHandler)
      .setNext(this.prepareTaskDataHandler)
      .setNext(this.saveTaskHandler);

    await this.validateTypeHandler.handle(context);

    if (context.errors.length > 0) {
      throw new BadRequestException(context.errors.join('; '));
    }

    if (!context.task) {
      throw new BadRequestException('Task was not created');
    }

    return context.task;
  }

  async findById(id: number): Promise<Task | null> {
    if (!id || id <= 0) {
      throw new BadRequestException('Invalid task id');
    }

    return this.tasksRepository.findById(id);
  }

  async markCompleted(id: number): Promise<Task | null> {
    const task = await this.findById(id);
    if (!task) {
      return null;
    }

    task.status = TaskStatus.COMPLETED;
    task.executedAt = new Date();
    task.errorMessage = null;

    return this.tasksRepository.save(task);
  }

  async markFailed(id: number, errorMessage: string): Promise<Task | null> {
    const task = await this.findById(id);
    if (!task) {
      return null;
    }

    if (!errorMessage || errorMessage.trim().length === 0) {
      throw new BadRequestException('Error message is required');
    }

    task.status = TaskStatus.FAILED;
    task.executedAt = new Date();
    task.errorMessage = errorMessage;

    return this.tasksRepository.save(task);
  }

  async getAllTasks(): Promise<Task[]> {
    return this.tasksRepository.findAll();
  }

  async getTasksByStatus(status: TaskStatus): Promise<Task[]> {
    return this.tasksRepository.findByStatus(status);
  }
}
