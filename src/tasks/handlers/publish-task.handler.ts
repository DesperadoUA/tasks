import { Injectable, BadRequestException } from '@nestjs/common';
import axios from 'axios';
import { Task } from '@/tasks/entities/task.entity';
import { TaskHandler } from './task-handler.interface';

@Injectable()
export class PublishTaskHandler implements TaskHandler {
    async handle(task: Task): Promise<void> {
        const { postType, postId, url } = task;

        if (!url || typeof url !== 'string') {
            throw new BadRequestException('Publish task: url is required');
        }

        if (typeof postId !== 'number') {
            throw new BadRequestException('Publish task: postId must be number');
        }

        if (!postType || typeof postType !== 'string') {
            throw new BadRequestException('Publish task: postType is required');
        }

        await axios.post(url, {
            id: postId,
            post_type: postType,
            taskId: task.id,
        });
    }
}
