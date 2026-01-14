"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BaseHandler = void 0;
class BaseHandler {
    setNext(handler) {
        this.nextHandler = handler;
        return handler;
    }
    async handle(context) {
        if (context.errors && context.errors.length > 0) {
            return context;
        }
        await this.process(context);
        if (context.errors && context.errors.length > 0) {
            return context;
        }
        if (this.nextHandler) {
            return this.nextHandler.handle(context);
        }
        return context;
    }
}
exports.BaseHandler = BaseHandler;
//# sourceMappingURL=base.handler.js.map