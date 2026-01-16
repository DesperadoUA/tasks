import { ConfigService } from '@nestjs/config';

export interface AppConfig {
    port: number;
    host: string;
}

export const getAppConfig = (configService: ConfigService): AppConfig => ({
    port: configService.get('PORT', 3000),
    host: configService.get('HOST', 'localhost'),
});
