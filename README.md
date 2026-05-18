# Pokédex Collections — Setup Guide

Stack: NestJS (backend) + MongoDB + React/Vite (frontend). Runs with a single Docker Compose command.

## Requirements

- **Docker** and **Docker Compose v2** (`docker compose ...`)
- Free ports: **5173** (frontend), **3000** (backend), **27017** (MongoDB)

> If port `27017` is already in use by a local MongoDB instance — stop it (`brew services stop mongodb-community`) or change the port mapping in `docker-compose.yml`.

## Running

From the project root:

```bash
docker compose up -d --build
```

Once started:

- UI: <http://localhost:5173>
- API: <http://localhost:3000>
- Swagger: <http://localhost:3000/docs>
- MongoDB: `mongodb://localhost:27017/pokedex`

Verify everything is up:

```bash
docker compose ps
curl http://localhost:3000/health
```

## Management

```bash
# logs for all services
docker compose logs -f

# logs for a single service
docker compose logs -f backend

# rebuild only backend / frontend after changes
docker compose up -d --build backend
docker compose up -d --build frontend

# stop
docker compose down

# stop and remove MongoDB data
docker compose down -v
```

## Local Development Without Docker (optional)

Requires **Node.js 24+** and a running MongoDB on `localhost:27017`.

```bash
# backend
cd backend
cp .env.example .env
npm install
npm run start:dev          # http://localhost:3000

# frontend (in a separate terminal)
cd frontend
cp .env.example .env
npm install
npm run dev                # http://localhost:5173
```

## Environment Variables

Copy `.env.example` to `.env` and adjust as needed.

**Docker Compose** reads the root `.env`. All variables have built-in defaults, so it works out of the box without a `.env` file.

**Local development** uses `backend/.env` and `frontend/.env` separately — see the `.env.example` in each directory.

| Variable | Default | Description |
|---|---|---|
| `PORT` | `3000` | Backend HTTP port |
| `MONGO_URI` | `mongodb://mongo:27017/pokedex` | MongoDB connection string |
| `POKEAPI_BASE_URL` | `https://pokeapi.co/api/v2` | PokeAPI base URL |
| `POKEAPI_TIMEOUT_MS` | `10000` | PokeAPI request timeout (ms) |
| `POKEMON_CACHE_MAX_SIZE` | `500` | In-memory Pokémon cache size |
| `CORS_ORIGIN` | `http://localhost:5173` | Allowed CORS origin |
| `LISTS_MAX_FILE_BYTES` | `262144` | Max upload file size (bytes) |
| `VITE_API_URL` | `http://localhost:3000` | Backend URL used by the frontend |
