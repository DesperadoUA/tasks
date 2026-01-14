import { MigrationInterface, QueryRunner } from 'typeorm';
export declare class CreateTasksTable1768376587613 implements MigrationInterface {
    name: string;
    up(queryRunner: QueryRunner): Promise<void>;
    down(queryRunner: QueryRunner): Promise<void>;
}
