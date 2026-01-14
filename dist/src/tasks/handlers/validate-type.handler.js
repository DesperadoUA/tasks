"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ValidateTypeHandler = void 0;
const common_1 = require("@nestjs/common");
const base_handler_1 = require("../../core/base.handler");
let ValidateTypeHandler = class ValidateTypeHandler extends base_handler_1.BaseHandler {
    process(context) {
        if (!context.postType || typeof context.postType !== 'string') {
            context.errors.push('postType is required');
        }
        if (context.postId === undefined ||
            context.postId === null ||
            Number.isNaN(Number(context.postId))) {
            context.errors.push('postId must be a number');
        }
        if (!context.url || typeof context.url !== 'string') {
            context.errors.push('url is required');
        }
    }
};
exports.ValidateTypeHandler = ValidateTypeHandler;
exports.ValidateTypeHandler = ValidateTypeHandler = __decorate([
    (0, common_1.Injectable)()
], ValidateTypeHandler);
//# sourceMappingURL=validate-type.handler.js.map