"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TaskSchedulerService = void 0;
const common_1 = require("@nestjs/common");
const task_entity_1 = require("./entities/task.entity");
const tasks_service_1 = require("./tasks.service");
const calc_delay_util_1 = require("../common/utils/calc-delay.util");
const publish_task_handler_1 = require("./handlers/publish-task.handler");
const tasks_repository_1 = require("./tasks.repository");
let TaskSchedulerService = class TaskSchedulerService {
    constructor(tasksService, tasksRepository, publishTaskHandler) {
        this.tasksService = tasksService;
        this.tasksRepository = tasksRepository;
        this.publishTaskHandler = publishTaskHandler;
        this.timers = new Map();
        this.timersByPost = new Map();
    }
    makePostKey(postType, postId) {
        return `${postType}:${postId}`;
    }
    async onModuleInit() {
        const pendingTasks = await this.tasksRepository.findByStatus(task_entity_1.TaskStatus.PENDING);
        for (const task of pendingTasks) {
            this.scheduleByTask(task);
            const key = this.makePostKey(task.postType, task.postId);
            this.timersByPost.set(key, task.id);
        }
    }
    async scheduleTask(params) {
        const { postType, postId } = params;
        const key = this.makePostKey(postType, postId);
        const oldTaskId = this.timersByPost.get(key);
        if (oldTaskId !== undefined) {
            this.cancelTask(oldTaskId);
            await this.tasksService.markFailed(oldTaskId, 'Superseded by new publish task');
        }
        const task = await this.tasksService.createTask(params);
        this.scheduleByTask(task);
        this.timersByPost.set(key, task.id);
        return task;
    }
    scheduleByTask(task) {
        const delay = (0, calc_delay_util_1.calcDelayFromScheduledAt)(task.scheduledAt);
        const existingTimer = this.timers.get(task.id);
        if (existingTimer) {
            clearTimeout(existingTimer);
        }
        const timerId = setTimeout(async () => {
            await this.executeTask(task.id);
        }, delay);
        this.timers.set(task.id, timerId);
    }
    async executeTask(taskId) {
        try {
            const task = await this.tasksService.findById(taskId);
            if (!task) {
                return;
            }
            await this.publishTaskHandler.handle(task);
            await this.tasksService.markCompleted(task.id);
        }
        catch (error) {
            const message = error instanceof Error ? error.message : 'Unknown task error';
            await this.tasksService.markFailed(taskId, message);
        }
        finally {
            this.timers.delete(taskId);
        }
    }
    cancelTask(taskId) {
        const timer = this.timers.get(taskId);
        if (timer) {
            clearTimeout(timer);
            this.timers.delete(taskId);
        }
    }
    onModuleDestroy() {
        for (const [, timer] of this.timers) {
            clearTimeout(timer);
        }
        this.timers.clear();
        this.timersByPost.clear();
    }
};
exports.TaskSchedulerService = TaskSchedulerService;
exports.TaskSchedulerService = TaskSchedulerService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [tasks_service_1.TasksService,
        tasks_repository_1.TasksRepository,
        publish_task_handler_1.PublishTaskHandler])
], TaskSchedulerService);
//# sourceMappingURL=task-scheduler.service.js.map