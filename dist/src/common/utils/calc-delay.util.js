"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.calcDelayFromScheduledAt = calcDelayFromScheduledAt;
function calcDelayFromScheduledAt(scheduledAt) {
    const target = scheduledAt instanceof Date ? scheduledAt : new Date(scheduledAt);
    const diff = target.getTime() - Date.now();
    return diff > 0 ? diff : 0;
}
//# sourceMappingURL=calc-delay.util.js.map