"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ValidateScheduledInFutureHandler = void 0;
const common_1 = require("@nestjs/common");
const base_handler_1 = require("../../core/base.handler");
let ValidateScheduledInFutureHandler = class ValidateScheduledInFutureHandler extends base_handler_1.BaseHandler {
    process(context) {
        if (!context.scheduledDate) {
            context.errors.push('scheduledDate is missing');
            return;
        }
        const now = Date.now();
        const diff = context.scheduledDate.getTime() - now;
        if (diff <= 0) {
            throw new common_1.BadRequestException('scheduledAt must be in the future');
        }
    }
};
exports.ValidateScheduledInFutureHandler = ValidateScheduledInFutureHandler;
exports.ValidateScheduledInFutureHandler = ValidateScheduledInFutureHandler = __decorate([
    (0, common_1.Injectable)()
], ValidateScheduledInFutureHandler);
//# sourceMappingURL=validate-scheduled-future.handler.js.map