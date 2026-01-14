import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateTasksTable1768376587613 implements MigrationInterface {
  name = 'CreateTasksTable1768376587613';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE \`tasks\` (\`id\` int NOT NULL AUTO_INCREMENT, \`type\` enum ('parse', 'publish') NOT NULL, \`payload\` text NOT NULL, \`scheduledAt\` timestamp NOT NULL, \`status\` enum ('pending', 'active', 'completed', 'failed') NOT NULL DEFAULT 'pending', \`executedAt\` timestamp NULL, \`errorMessage\` text NULL, \`createdAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updatedAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE \`tasks\``);
  }
}
