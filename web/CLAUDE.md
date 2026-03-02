# Project Overview

- Tech Stack: Next.js, TypeScript, Tailwind CSS, React Query.
- Purpose: Frontend for the TO-DO application.

## Key Rules & Guidelines

- Always use TypeScript; avoid `any`.
- Variables should be camelCase, components should be PascalCase.
- Use Tailwind CSS for all styling; no CSS modules or styled-components.
- Use React Query for all server state management.
- Follow React best practices and composition patterns.

## Architecture & Conventions

- Use the App Router for routing and layouts.
- Clear separation of concerns: components for UI, services for API calls.
- Use React Query directly in components; no custom hook wrappers.
- Use Error Boundaries for error handling.
- TDD approach: write tests first for every new feature and bug fix.

## Project Structure

```
src/
  app/            # App Router pages and layouts
  components/     # Reusable UI components
  services/       # API client functions
  types/          # Shared TypeScript interfaces/types
  lib/            # Utilities and helpers
```

## Common Commands

- npm run dev: Start development server.
- npm run build: Build for production.
- npm run lint: Run linter.
- npm test: Run test suite.

## Git Workflow

- Run `npm run lint` before committing.

## Important

- Never expose secrets. Use .env.local.
