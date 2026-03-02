# Todo App

A RESTful TODO application built with Node.js, TypeScript, Express, Knex.js, and SQLite.

## Prerequisites

- Node.js 24+
- npm

## Setup

```bash
npm install
```

Optionally create a `.env.local` file to override defaults:

```
PORT=3000
DB_PATH=data/dev.sqlite3
```

## Running

```bash
# Development (with auto-reload)
npm run dev

# Production
npm run build
npm start
```

The server starts on `http://localhost:3000`. Migrations run automatically on startup.

## Database

```bash
# Run migrations
npm run db:migrate:latest

# Rollback last migration
npm run db:migrate:rollback

# Create a new migration
npm run db:migrate:make -- <migration_name>

# Run seeds
npm run db:seed:run
```

## Testing

```bash
npm test
```

Tests use an in-memory SQLite database, no setup required.

## Linting

```bash
npm run lint
```

## API Endpoints

| Method | Endpoint         | Description       |
|--------|------------------|-------------------|
| GET    | /api/todos       | List all todos    |
| GET    | /api/todos/:id   | Get a todo by ID  |
| POST   | /api/todos       | Create a todo     |
| PUT    | /api/todos/:id   | Update a todo     |
| DELETE | /api/todos/:id   | Delete a todo     |

### Create a todo

```bash
curl -X POST http://localhost:3000/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title": "Buy groceries", "description": "Milk, eggs, bread"}'
```

### Update a todo

```bash
curl -X PUT http://localhost:3000/api/todos/1 \
  -H "Content-Type: application/json" \
  -d '{"status": "done", "completed": true}'
```

### Todo fields

| Field       | Type    | Description                                  |
|-------------|---------|----------------------------------------------|
| id          | number  | Auto-generated ID                            |
| title       | string  | Required                                     |
| description | string  | Optional                                     |
| completed   | boolean | Defaults to `false`                          |
| status      | string  | `pending` (default), `in_progress`, or `done`|
| created_at  | string  | Auto-generated timestamp                     |
| updated_at  | string  | Auto-updated timestamp                       |
