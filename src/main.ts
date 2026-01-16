import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';
import { getAppConfig } from './config/app.config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const configService = app.get(ConfigService);
  const { port, host } = getAppConfig(configService);

  await app.listen(port, host);

  console.log(`Сервер запущен на http://${host}:${port}`);
}
bootstrap();
