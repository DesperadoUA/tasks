"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateTasksTable1768376587613 = void 0;
class CreateTasksTable1768376587613 {
    constructor() {
        this.name = 'CreateTasksTable1768376587613';
    }
    async up(queryRunner) {
        await queryRunner.query(`CREATE TABLE \`tasks\` (\`id\` int NOT NULL AUTO_INCREMENT, \`type\` enum ('parse', 'publish') NOT NULL, \`payload\` text NOT NULL, \`scheduledAt\` timestamp NOT NULL, \`status\` enum ('pending', 'active', 'completed', 'failed') NOT NULL DEFAULT 'pending', \`executedAt\` timestamp NULL, \`errorMessage\` text NULL, \`createdAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updatedAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
    }
    async down(queryRunner) {
        await queryRunner.query(`DROP TABLE \`tasks\``);
    }
}
exports.CreateTasksTable1768376587613 = CreateTasksTable1768376587613;
//# sourceMappingURL=1768376587613-CreateTasksTable.js.map