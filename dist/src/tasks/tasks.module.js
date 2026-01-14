"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TasksModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const task_entity_1 = require("./entities/task.entity");
const tasks_repository_1 = require("./tasks.repository");
const tasks_service_1 = require("./tasks.service");
const task_scheduler_service_1 = require("./task-scheduler.service");
const publish_task_handler_1 = require("./handlers/publish-task.handler");
const validate_type_handler_1 = require("./handlers/validate-type.handler");
const parse_date_handler_1 = require("./handlers/parse-date.handler");
const prepare_task_data_handler_1 = require("./handlers/prepare-task-data.handler");
const save_task_handler_1 = require("./handlers/save-task.handler");
const tasks_controller_1 = require("./tasks.controller");
const validate_scheduled_future_handler_1 = require("./handlers/validate-scheduled-future.handler");
let TasksModule = class TasksModule {
};
exports.TasksModule = TasksModule;
exports.TasksModule = TasksModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([task_entity_1.Task])],
        controllers: [tasks_controller_1.TasksController],
        providers: [
            tasks_repository_1.TasksRepository,
            tasks_service_1.TasksService,
            task_scheduler_service_1.TaskSchedulerService,
            publish_task_handler_1.PublishTaskHandler,
            validate_type_handler_1.ValidateTypeHandler,
            parse_date_handler_1.ParseDateHandler,
            validate_scheduled_future_handler_1.ValidateScheduledInFutureHandler,
            prepare_task_data_handler_1.PrepareTaskDataHandler,
            save_task_handler_1.SaveTaskHandler,
        ],
        exports: [tasks_repository_1.TasksRepository, tasks_service_1.TasksService, task_scheduler_service_1.TaskSchedulerService],
    })
], TasksModule);
//# sourceMappingURL=tasks.module.js.map