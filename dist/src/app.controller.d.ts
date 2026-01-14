import { DataSource } from 'typeorm';
export declare class AppController {
    private dataSource;
    constructor(dataSource: DataSource);
    getHealth(): {
        status: string;
    };
    testDb(): Promise<{
        success: boolean;
        message: string;
        result: any;
        error?: undefined;
    } | {
        success: boolean;
        message: string;
        error: any;
        result?: undefined;
    }>;
}
