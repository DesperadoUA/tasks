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
exports.SaveTaskHandler = void 0;
const common_1 = require("@nestjs/common");
const base_handler_1 = require("../../core/base.handler");
const tasks_repository_1 = require("../tasks.repository");
let SaveTaskHandler = class SaveTaskHandler extends base_handler_1.BaseHandler {
    constructor(tasksRepository) {
        super();
        this.tasksRepository = tasksRepository;
    }
    async process(context) {
        if (!context.preparedData) {
            context.errors.push('Prepared data for task is missing');
            return;
        }
        const task = await this.tasksRepository.create(context.preparedData);
        context.task = task;
    }
};
exports.SaveTaskHandler = SaveTaskHandler;
exports.SaveTaskHandler = SaveTaskHandler = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [tasks_repository_1.TasksRepository])
], SaveTaskHandler);
//# sourceMappingURL=save-task.handler.js.map