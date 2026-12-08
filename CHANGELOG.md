# Changelog

## [v1.0.1] — 2026-12-07
Ответственный за выпуск: Солодянкин Савелий (Backend / QA / DevOps)

### Added
- Диагностический эндпоинт GET /api/health и стартовая валидация переменных окружения (config/validateEnv.js).

### Fixed
- [BS-142 / INC-014] Устранена ошибка блокировки записи в локальную БД SQLite (SQLITE_BUSY / DB_WRITE_ERROR) при одновременных откликах студентов: включён режим WAL и настроены таймауты ожидания.

### Configuration
- В .env.example добавлены параметры DB_BUSY_TIMEOUT_MS=5000 и DB_MAX_RETRIES=3.
