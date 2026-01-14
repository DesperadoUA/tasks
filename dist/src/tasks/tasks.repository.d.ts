import { Repository } from 'typeorm';
import { Task, TaskStatus } from './entities/task.entity';
export declare class TasksRepository {
    private readonly repository;
    constructor(repository: Repository<Task>);
    create(data: {
        postType: string;
        postId: number;
        url: string;
        scheduledAt: Date;
        status?: TaskStatus;
    }): Promise<Task>;
    findById(id: number): Promise<Task | null>;
    save(task: Task): Promise<Task>;
    findAll(): Promise<Task[]>;
    findByStatus(status: TaskStatus): Promise<Task[]>;
    findActiveByPost(postType: string, postId: number): Promise<Task | null>;
}
