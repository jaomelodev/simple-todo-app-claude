# Project Overview

- Tech Stack: Node.js 24, TypeScript, Express, Knex.js, SQLite.
- Purpose: TO-DO application.

## Key Rules & Guidelines

- Always use TypeScript; avoid `any`.
- Entities should be named in singular form (e.g., User, Task).
- Variables should be snake_case, classes should be PascalCase.
- DB tables should be named in plural form (e.g., users, tasks).
- Follow RESTful API design principles.
- Use async/await for asynchronous operations.

## Architecture & Conventions

- Modular architecture with clear separation of concerns.
- Follow SOLID principles.
- Data flow: Controller -> Service -> Repository -> Database.
- TDD approach: write tests first for every new feature and bug fix.
- Use custom error classes for error handling (e.g., NotFoundError, ValidationError, ConflictError).

## Project Structure

```

src/
  shared/          # Shared utilities, types, and constants
    config/        # App configuration and environment variables
    db/            # Database connection and Knex configuration
      migrations/  # Knex migration files
      seeds/       # Knex seed files
  app.ts           # Express app
  modules/
    {{module_name}} / # Each feature module (e.g., users, tasks)
      controllers/   # Route handlers, request/response logic
      services/      # Business logic
      repositories/  # Database queries (Knex)
      models/        # TypeScript interfaces/types
      routes/        # Express route definitions
      middlewares/   # Express middlewares (error handling, auth, etc.)
  
```

## Common Commands

- npm run dev: Start development server.
- npm test: Run Jest suite.
- npm run lint: Run linter.

## Git Workflow

- Run `npm run lint` before committing.

## Important

- Never expose secrets. Use .env.local.
