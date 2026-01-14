import { Controller, Get } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { InjectDataSource } from '@nestjs/typeorm';

@Controller()
export class AppController {
  constructor(@InjectDataSource() private dataSource: DataSource) {}

  @Get('health')
  getHealth() {
    return { status: 'ok' };
  }

  @Get('test-db')
  async testDb() {
    try {
      const result = await this.dataSource.query('SELECT 1 as test');
      return {
        success: true,
        message: 'Подключение к БД работает',
        result,
      };
    } catch (error) {
      return {
        success: false,
        message: 'Ошибка подключения к БД',
        error: error.message,
      };
    }
  }
}
