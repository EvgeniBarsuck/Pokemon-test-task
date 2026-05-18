# Pokédex Collections — гайд по запуску

Стек: NestJS (backend) + MongoDB + React/Vite (frontend). Поднимается одной командой через Docker Compose.

## Требования

- **Docker** и **Docker Compose v2** (`docker compose ...`)
- Свободные порты: **5173** (frontend), **3000** (backend), **27017** (MongoDB)

> Если `27017` уже занят локальной Mongo — остановите её (`brew services stop mongodb-community`) или измените маппинг порта в `docker-compose.yml`.

## Запуск

Из корня проекта:

```bash
docker compose up -d --build
```

После сборки:

- UI: <http://localhost:5173>
- API: <http://localhost:3000>
- Swagger: <http://localhost:3000/docs>
- MongoDB: `mongodb://localhost:27017/pokedex`

Проверить, что всё поднялось:

```bash
docker compose ps
curl http://localhost:3000/health
```

## Управление

```bash
# логи всех сервисов
docker compose logs -f

# логи одного сервиса
docker compose logs -f backend

# пересобрать только backend / frontend после изменений
docker compose up -d --build backend
docker compose up -d --build frontend

# остановить
docker compose down

# остановить и удалить данные MongoDB
docker compose down -v
```

## Локальный запуск без Docker (опционально)

Требуется **Node.js 20+** и работающая MongoDB на `localhost:27017`.

```bash
# backend
cd backend
cp .env.example .env
npm install
npm run start:dev          # http://localhost:3000

# frontend (в другом терминале)
cd frontend
npm install
VITE_API_URL=http://localhost:3000 npm run dev   # http://localhost:5173
```

## Переменные окружения backend

Файл `backend/.env.example`:

```env
PORT=3000
MONGO_URI=mongodb://localhost:27017/pokedex
POKEAPI_BASE_URL=https://pokeapi.co/api/v2
CORS_ORIGIN=http://localhost:5173
```

В Docker Compose значения уже проставлены — отдельный `.env` не нужен.
