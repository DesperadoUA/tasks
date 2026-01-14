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
exports.TasksService = void 0;
const common_1 = require("@nestjs/common");
const task_entity_1 = require("./entities/task.entity");
const tasks_repository_1 = require("./tasks.repository");
const validate_type_handler_1 = require("./handlers/validate-type.handler");
const parse_date_handler_1 = require("./handlers/parse-date.handler");
const validate_scheduled_future_handler_1 = require("./handlers/validate-scheduled-future.handler");
const prepare_task_data_handler_1 = require("./handlers/prepare-task-data.handler");
const save_task_handler_1 = require("./handlers/save-task.handler");
let TasksService = class TasksService {
    constructor(tasksRepository, validateTypeHandler, parseDateHandler, validateScheduledInFutureHandler, prepareTaskDataHandler, saveTaskHandler) {
        this.tasksRepository = tasksRepository;
        this.validateTypeHandler = validateTypeHandler;
        this.parseDateHandler = parseDateHandler;
        this.validateScheduledInFutureHandler = validateScheduledInFutureHandler;
        this.prepareTaskDataHandler = prepareTaskDataHandler;
        this.saveTaskHandler = saveTaskHandler;
    }
    async createTask(params) {
        const context = {
            postType: params.postType,
            postId: params.postId,
            url: params.url,
            scheduledAt: params.scheduledAt,
            errors: [],
        };
        this.validateTypeHandler
            .setNext(this.parseDateHandler)
            .setNext(this.validateScheduledInFutureHandler)
            .setNext(this.prepareTaskDataHandler)
            .setNext(this.saveTaskHandler);
        await this.validateTypeHandler.handle(context);
        if (context.errors.length > 0) {
            throw new common_1.BadRequestException(context.errors.join('; '));
        }
        if (!context.task) {
            throw new common_1.BadRequestException('Task was not created');
        }
        return context.task;
    }
    async findById(id) {
        if (!id || id <= 0) {
            throw new common_1.BadRequestException('Invalid task id');
        }
        return this.tasksRepository.findById(id);
    }
    async markCompleted(id) {
        const task = await this.findById(id);
        if (!task) {
            return null;
        }
        task.status = task_entity_1.TaskStatus.COMPLETED;
        task.executedAt = new Date();
        task.errorMessage = null;
        return this.tasksRepository.save(task);
    }
    async markFailed(id, errorMessage) {
        const task = await this.findById(id);
        if (!task) {
            return null;
        }
        if (!errorMessage || errorMessage.trim().length === 0) {
            throw new common_1.BadRequestException('Error message is required');
        }
        task.status = task_entity_1.TaskStatus.FAILED;
        task.executedAt = new Date();
        task.errorMessage = errorMessage;
        return this.tasksRepository.save(task);
    }
    async getAllTasks() {
        return this.tasksRepository.findAll();
    }
    async getTasksByStatus(status) {
        return this.tasksRepository.findByStatus(status);
    }
};
exports.TasksService = TasksService;
exports.TasksService = TasksService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [tasks_repository_1.TasksRepository,
        validate_type_handler_1.ValidateTypeHandler,
        parse_date_handler_1.ParseDateHandler,
        validate_scheduled_future_handler_1.ValidateScheduledInFutureHandler,
        prepare_task_data_handler_1.PrepareTaskDataHandler,
        save_task_handler_1.SaveTaskHandler])
], TasksService);
//# sourceMappingURL=tasks.service.js.map