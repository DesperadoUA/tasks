"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PublishTaskHandler = void 0;
const common_1 = require("@nestjs/common");
const axios_1 = __importDefault(require("axios"));
let PublishTaskHandler = class PublishTaskHandler {
    async handle(task) {
        const { postType, postId, url } = task;
        if (!url || typeof url !== 'string') {
            throw new common_1.BadRequestException('Publish task: url is required');
        }
        if (typeof postId !== 'number') {
            throw new common_1.BadRequestException('Publish task: postId must be number');
        }
        if (!postType || typeof postType !== 'string') {
            throw new common_1.BadRequestException('Publish task: postType is required');
        }
        await axios_1.default.post(url, {
            id: postId,
            post_type: postType,
            taskId: task.id,
        });
    }
};
exports.PublishTaskHandler = PublishTaskHandler;
exports.PublishTaskHandler = PublishTaskHandler = __decorate([
    (0, common_1.Injectable)()
], PublishTaskHandler);
//# sourceMappingURL=publish-task.handler.js.map