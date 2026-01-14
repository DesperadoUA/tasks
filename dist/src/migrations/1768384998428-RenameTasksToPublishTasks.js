"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RenameTasksToPublishTasks1768384998428 = void 0;
class RenameTasksToPublishTasks1768384998428 {
    constructor() {
        this.name = 'RenameTasksToPublishTasks1768384998428';
    }
    async up(queryRunner) {
        await queryRunner.query(`DROP TABLE IF EXISTS \`tasks\``);
        await queryRunner.query(`CREATE TABLE \`publish_tasks\` (\`id\` int NOT NULL AUTO_INCREMENT, \`postType\` varchar(50) NOT NULL, \`postId\` int NOT NULL, \`url\` varchar(500) NOT NULL, \`scheduledAt\` timestamp NOT NULL, \`status\` enum ('pending', 'active', 'completed', 'failed') NOT NULL DEFAULT 'pending', \`executedAt\` timestamp NULL, \`errorMessage\` text NULL, \`createdAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updatedAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), INDEX \`IDX_98759630c1349b546e12493315\` (\`postType\`, \`postId\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
    }
    async down(queryRunner) {
        await queryRunner.query(`DROP INDEX \`IDX_98759630c1349b546e12493315\` ON \`publish_tasks\``);
        await queryRunner.query(`DROP TABLE \`publish_tasks\``);
    }
}
exports.RenameTasksToPublishTasks1768384998428 = RenameTasksToPublishTasks1768384998428;
//# sourceMappingURL=1768384998428-RenameTasksToPublishTasks.js.map