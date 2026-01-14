import { MigrationInterface, QueryRunner } from 'typeorm';

export class RenameTasksToPublishTasks1768384998428 implements MigrationInterface {
  name = 'RenameTasksToPublishTasks1768384998428';

  public async up(queryRunner: QueryRunner): Promise<void> {
    // старую таблицу tasks удаляем, если она есть
    await queryRunner.query(`DROP TABLE IF EXISTS \`tasks\``);

    await queryRunner.query(
      `CREATE TABLE \`publish_tasks\` (\`id\` int NOT NULL AUTO_INCREMENT, \`postType\` varchar(50) NOT NULL, \`postId\` int NOT NULL, \`url\` varchar(500) NOT NULL, \`scheduledAt\` timestamp NOT NULL, \`status\` enum ('pending', 'active', 'completed', 'failed') NOT NULL DEFAULT 'pending', \`executedAt\` timestamp NULL, \`errorMessage\` text NULL, \`createdAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updatedAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), INDEX \`IDX_98759630c1349b546e12493315\` (\`postType\`, \`postId\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DROP INDEX \`IDX_98759630c1349b546e12493315\` ON \`publish_tasks\``,
    );
    await queryRunner.query(`DROP TABLE \`publish_tasks\``);

    // при откате можно (опционально) вернуть старую таблицу tasks,
    // но сейчас мы её не создаём, так как в коде она больше не используется.
  }
}
