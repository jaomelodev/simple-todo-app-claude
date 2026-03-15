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
JWT_SECRET=your-secret-key
```

`JWT_SECRET` is used for signing JWT tokens. A dev default is provided, but you should set a strong secret in production.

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

### Todos (`/api/todos`)

| Method | Endpoint         | Description       |
|--------|------------------|-------------------|
| GET    | /api/todos       | List all todos    |
| GET    | /api/todos/:id   | Get a todo by ID  |
| POST   | /api/todos       | Create a todo     |
| PUT    | /api/todos/:id   | Update a todo     |
| DELETE | /api/todos/:id   | Delete a todo     |

#### Create a todo

```bash
curl -X POST http://localhost:3000/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title": "Buy groceries", "description": "Milk, eggs, bread"}'
```

#### Update a todo

```bash
curl -X PUT http://localhost:3000/api/todos/1 \
  -H "Content-Type: application/json" \
  -d '{"status": "done", "completed": true}'
```

#### Todo fields

| Field       | Type    | Description                                  |
|-------------|---------|----------------------------------------------|
| id          | number  | Auto-generated ID                            |
| title       | string  | Required                                     |
| description | string  | Optional                                     |
| completed   | boolean | Defaults to `false`                          |
| status      | string  | `pending` (default), `in_progress`, or `done`|
| user_id     | number  | Optional, references a user                  |
| created_at  | string  | Auto-generated timestamp                     |
| updated_at  | string  | Auto-updated timestamp                       |

### Users (`/api/users`)

| Method | Endpoint         | Description       |
|--------|------------------|-------------------|
| GET    | /api/users       | List all users    |
| GET    | /api/users/:id   | Get a user by ID  |
| POST   | /api/users       | Create a user     |
| PUT    | /api/users/:id   | Update a user     |
| DELETE | /api/users/:id   | Delete a user     |

#### Create a user

```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name": "John Doe", "email": "john@example.com", "password": "secret123"}'
```

#### Update a user

```bash
curl -X PUT http://localhost:3000/api/users/1 \
  -H "Content-Type: application/json" \
  -d '{"name": "Jane Doe", "bio": "Hello world"}'
```

#### User fields (response)

| Field      | Type   | Description                |
|------------|--------|----------------------------|
| id         | number | Auto-generated ID          |
| name       | string | Required                   |
| email      | string | Required, unique           |
| avatar     | string | Optional                   |
| bio        | string | Optional                   |
| created_at | string | Auto-generated timestamp   |
| updated_at | string | Auto-updated timestamp     |

Password is never returned in API responses.

### Auth (`/api/auth`)

| Method | Endpoint            | Description                      |
|--------|---------------------|----------------------------------|
| POST   | /api/auth/register  | Register a new user (returns JWT)|
| POST   | /api/auth/login     | Login with email/password        |

#### Register

```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name": "John Doe", "email": "john@example.com", "password": "secret123"}'
```

Response:

```json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": { "id": 1, "name": "John Doe", "email": "john@example.com", ... }
}
```

#### Login

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "john@example.com", "password": "secret123"}'
```

Response:

```json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": { "id": 1, "name": "John Doe", "email": "john@example.com", ... }
}
```
