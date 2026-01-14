"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PrepareTaskDataHandler = void 0;
const common_1 = require("@nestjs/common");
const base_handler_1 = require("../../core/base.handler");
const task_entity_1 = require("../entities/task.entity");
let PrepareTaskDataHandler = class PrepareTaskDataHandler extends base_handler_1.BaseHandler {
    process(context) {
        if (!context.scheduledDate) {
            context.errors.push('Task creation context is not prepared');
            return;
        }
        context.preparedData = {
            postType: context.postType,
            postId: context.postId,
            url: context.url,
            scheduledAt: context.scheduledDate,
            status: task_entity_1.TaskStatus.PENDING,
        };
    }
};
exports.PrepareTaskDataHandler = PrepareTaskDataHandler;
exports.PrepareTaskDataHandler = PrepareTaskDataHandler = __decorate([
    (0, common_1.Injectable)()
], PrepareTaskDataHandler);
//# sourceMappingURL=prepare-task-data.handler.js.map