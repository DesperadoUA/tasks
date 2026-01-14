import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task, TaskStatus } from './entities/task.entity';

@Injectable()
export class TasksRepository {
  constructor(
    @InjectRepository(Task)
    private readonly repository: Repository<Task>,
  ) {}

  async create(data: {
    postType: string;
    postId: number;
    url: string;
    scheduledAt: Date;
    status?: TaskStatus;
  }): Promise<Task> {
    const task = this.repository.create({
      ...data,
      status: data.status ?? TaskStatus.PENDING,
    } as Partial<Task>);

    return this.repository.save(task);
  }

  async findById(id: number): Promise<Task | null> {
    return this.repository.findOne({ where: { id } });
  }

  async save(task: Task): Promise<Task> {
    return this.repository.save(task);
  }

  async findAll(): Promise<Task[]> {
    return this.repository.find({ order: { createdAt: 'DESC' } });
  }

  async findByStatus(status: TaskStatus): Promise<Task[]> {
    return this.repository.find({ where: { status } });
  }

  async findActiveByPost(
    postType: string,
    postId: number,
  ): Promise<Task | null> {
    return this.repository.findOne({
      where: { postType, postId, status: TaskStatus.PENDING },
    });
  }
}
