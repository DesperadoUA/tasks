import { MigrationInterface, QueryRunner } from 'typeorm';
export declare class RenameTasksToPublishTasks1768384998428 implements MigrationInterface {
    name: string;
    up(queryRunner: QueryRunner): Promise<void>;
    down(queryRunner: QueryRunner): Promise<void>;
}
