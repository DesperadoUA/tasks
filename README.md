# Сервис управления задачами публикации

Сервис для управления отложенными задачами публикации постов на NestJS. Позволяет планировать публикацию постов на определенное время с автоматическим выполнением и восстановлением после перезапуска.

## Описание

Сервис принимает задачи на публикацию постов, сохраняет их в базу данных и планирует выполнение через `setTimeout`. При перезапуске приложения все невыполненные задачи автоматически восстанавливаются и перепланируются.

## Архитектура

### Основные компоненты

1. **TasksController** (`src/tasks/tasks.controller.ts`)
   - REST API endpoint для создания задач
   - `POST /api/tasks` - создание новой задачи публикации

2. **TaskSchedulerService** (`src/tasks/task-scheduler.service.ts`)
   - Управление таймерами задач
   - Планирование выполнения задач
   - Восстановление задач при старте приложения
   - Отмена предыдущих задач для того же поста

3. **TasksService** (`src/tasks/tasks.service.ts`)
   - Бизнес-логика работы с задачами
   - Оркестрация цепочки обработчиков создания задачи
   - Управление статусами задач

4. **TasksRepository** (`src/tasks/tasks.repository.ts`)
   - Работа с базой данных через TypeORM
   - CRUD операции для задач

5. **Handlers** (Chain of Responsibility)
   - `ValidateTypeHandler` - валидация входных данных
   - `ParseDateHandler` - парсинг даты
   - `ValidateScheduledInFutureHandler` - проверка, что дата в будущем
   - `PrepareTaskDataHandler` - подготовка данных для сохранения
   - `SaveTaskHandler` - сохранение в базу данных
   - `PublishTaskHandler` - выполнение задачи публикации

### База данных

Таблица `publish_tasks`:
- `id` - уникальный идентификатор
- `postType` - тип поста (например, 'article')
- `postId` - идентификатор поста
- `url` - URL для отправки запроса публикации
- `scheduledAt` - запланированное время выполнения
- `status` - статус задачи (pending, active, completed, failed)
- `executedAt` - время фактического выполнения
- `errorMessage` - сообщение об ошибке (если есть)
- `createdAt`, `updatedAt` - служебные поля

Индекс по `(postType, postId)` для быстрого поиска активных задач по посту.

## Жизненный цикл задачи

### 1. Создание задачи

**Запрос:**
```http
POST /api/tasks
Content-Type: application/json

{
  "postType": "article",
  "postId": 123,
  "url": "https://example.com/api/publish",
  "scheduledAt": "2024-01-15T10:00:00Z"
}
```

**Процесс создания:**

1. **ValidateTypeHandler** - проверяет наличие и корректность `postType`, `postId`, `url`
2. **ParseDateHandler** - преобразует `scheduledAt` в объект `Date`
3. **ValidateScheduledInFutureHandler** - проверяет, что дата в будущем
4. **PrepareTaskDataHandler** - формирует объект данных для сохранения
5. **SaveTaskHandler** - сохраняет задачу в базу данных со статусом `PENDING`

Если на любом этапе возникает ошибка, она добавляется в `context.errors`, и цепочка прерывается.

### 2. Планирование выполнения

После создания задачи `TaskSchedulerService`:

1. Проверяет, есть ли уже активная задача для этого поста (`postType + postId`)
2. Если есть - отменяет предыдущий таймер и помечает старую задачу как `FAILED` с сообщением "Superseded by new publish task"
3. Вычисляет задержку до времени выполнения через `calcDelayFromScheduledAt()`
4. Создает `setTimeout` с вычисленной задержкой
5. Сохраняет связь `postType:postId -> taskId` в `timersByPost` для последующей отмены

### 3. Выполнение задачи

Когда наступает время выполнения:

1. `TaskSchedulerService.executeTask()` получает задачу из базы
2. Вызывается `PublishTaskHandler.handle()` который:
   - Валидирует данные задачи
   - Отправляет POST запрос на указанный `url` с телом:
     ```json
     {
       "id": 123,
       "post_type": "article",
       "taskId": 1
     }
     ```
3. При успехе - задача помечается как `COMPLETED`, устанавливается `executedAt`
4. При ошибке - задача помечается как `FAILED`, сохраняется `errorMessage`
5. Таймер удаляется из памяти

### 4. Восстановление при перезапуске

При старте приложения (`OnModuleInit`):

1. `TaskSchedulerService.restoreTasks()` загружает все задачи со статусом `PENDING`
2. Для каждой задачи пересчитывается задержка до времени выполнения
3. Создаются новые таймеры для всех невыполненных задач
4. Восстанавливается мапа `timersByPost`

## Статусы задач

- **PENDING** - задача создана, ожидает выполнения
- **ACTIVE** - задача выполняется (не используется в текущей реализации)
- **COMPLETED** - задача успешно выполнена
- **FAILED** - задача завершилась с ошибкой

## Особенности

### Идемпотентность

Если для одного и того же поста (`postType + postId`) создается новая задача, предыдущая автоматически отменяется. Это гарантирует, что для каждого поста будет выполнена только последняя запланированная публикация.

### Восстановление после сбоя

Все задачи хранятся в базе данных. При перезапуске сервиса все невыполненные задачи автоматически восстанавливаются и перепланируются.

### Обработка ошибок

- Ошибки валидации при создании - возвращается `400 Bad Request` с описанием ошибок
- Ошибки при выполнении - задача помечается как `FAILED`, ошибка сохраняется в `errorMessage`
- Ошибки сети при отправке запроса - перехватываются и сохраняются в задаче

## Конфигурация

Переменные окружения (`.env`):

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=timer_service
PORT=3000
```

## Запуск

```bash
# Установка зависимостей
npm install

# Запуск миграций
npm run migration:run

# Разработка
npm run start:dev

# Продакшн
npm run build
npm run start:prod
```

## API

### POST /api/tasks

Создание новой задачи публикации.

**Тело запроса:**
```json
{
  "postType": "article",
  "postId": 123,
  "url": "https://example.com/api/publish",
  "scheduledAt": "2024-01-15T10:00:00Z"
}
```

**Успешный ответ (201):**
```json
{
  "status": "ok",
  "task": {
    "id": 1,
    "postType": "article",
    "postId": 123,
    "url": "https://example.com/api/publish",
    "scheduledAt": "2024-01-15T10:00:00Z",
    "status": "pending",
    "executedAt": null,
    "errorMessage": null,
    "createdAt": "2024-01-14T12:00:00Z",
    "updatedAt": "2024-01-14T12:00:00Z"
  }
}
```

**Ошибка валидации (400):**
```json
{
  "statusCode": 400,
  "message": "postType is required; scheduledAt must be in the future"
}
```

## Структура проекта

```
src/
├── main.ts                    # Точка входа приложения
├── app.module.ts              # Корневой модуль
├── app.controller.ts          # Базовый контроллер
├── core/
│   └── base.handler.ts        # Базовый класс для цепочки обработчиков
├── common/
│   └── utils/
│       └── calc-delay.util.ts # Утилита для расчета задержки
└── tasks/
    ├── tasks.module.ts        # Модуль задач
    ├── tasks.controller.ts    # REST API контроллер
    ├── tasks.service.ts       # Бизнес-логика
    ├── tasks.repository.ts    # Репозиторий
    ├── task-scheduler.service.ts # Планировщик задач
    ├── entities/
    │   └── task.entity.ts     # Сущность PublishTask
    └── handlers/
        ├── task-creation.context.ts
        ├── validate-type.handler.ts
        ├── parse-date.handler.ts
        ├── validate-scheduled-future.handler.ts
        ├── prepare-task-data.handler.ts
        ├── save-task.handler.ts
        └── publish-task.handler.ts
```

## Расширение функциональности

Для добавления новых типов задач (например, парсинг):

1. Создать новую таблицу (например, `parse_tasks`)
2. Создать новую сущность TypeORM
3. Создать отдельный модуль с контроллером, сервисом и репозиторием
4. Реализовать специфичные обработчики для нового типа задач

Текущая реализация специализирована для задач публикации, что упрощает код и повышает производительность.
