# Feature 001: Users Module

## Overview

Add a full users module to the backend with CRUD operations, authentication (register/login), and link users to todos via a `user_id` foreign key.

## Requirements

### User Model Fields
- `id` (auto-increment primary key)
- `name` (required string)
- `email` (required string, unique)
- `password` (required string, hashed with bcrypt)
- `avatar` (nullable string — URL or path)
- `bio` (nullable string)
- `created_at` (timestamp, auto)
- `updated_at` (timestamp, auto)

### API Endpoints

#### Users CRUD (`/api/users`)
| Method | Path | Description | Auth |
|--------|------|-------------|------|
| GET | `/api/users` | List all users | No (for now) |
| GET | `/api/users/:id` | Get user by ID | No (for now) |
| POST | `/api/users` | Create user | No (for now) |
| PUT | `/api/users/:id` | Update user | No (for now) |
| DELETE | `/api/users/:id` | Delete user | No (for now) |

#### Auth (`/api/auth`)
| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/auth/register` | Register new user (returns JWT) |
| POST | `/api/auth/login` | Login with email/password (returns JWT) |

### Acceptance Criteria
- User passwords are hashed with bcrypt before storage
- Email uniqueness is enforced at the DB level
- Registration returns a JWT token
- Login validates credentials and returns a JWT token
- User responses NEVER include the password field
- Todos table gets a `user_id` foreign key column (nullable for backward compatibility)
- All existing todos continue to work without a user

---

## Architecture

### New Files
```
api/src/modules/users/
├── controllers/
│   ├── user_controller.ts
│   └── user_controller.spec.ts
├── models/
│   └── user.ts
├── services/
│   ├── user_service.ts
│   └── user_service.spec.ts
├── repositories/
│   ├── user_repository.ts          # Interface
│   ├── knex_user_repository.ts     # Implementation
│   └── mock_user_repository.ts     # Test mock
└── routes/
    └── user_routes.ts

api/src/modules/auth/
├── controllers/
│   ├── auth_controller.ts
│   └── auth_controller.spec.ts
├── services/
│   ├── auth_service.ts
│   └── auth_service.spec.ts
└── routes/
    └── auth_routes.ts
```

### New Migrations
```
api/src/shared/db/migrations/
├── 20260303000000_create_users.ts
└── 20260303100000_add_user_id_to_todos.ts
```

### New Dependencies
- `bcrypt` + `@types/bcrypt` — password hashing
- `jsonwebtoken` + `@types/jsonwebtoken` — JWT tokens

### Config Changes
- Add `jwt_secret` to `AppConfig` (from `JWT_SECRET` env var)

---

## Implementation Chunks

### Chunk 1: Install Dependencies ✅ Implemented & Reviewed
**Type:** Backend
**Estimated effort:** Small
**Dependencies:** None
**Status:** Approved

- Install `bcrypt`, `@types/bcrypt`, `jsonwebtoken`, `@types/jsonwebtoken`
- Add `jwt_secret` field to `AppConfig` in `api/src/shared/config/index.ts`
- Add `JWT_SECRET` to `.env.local` with a dev default

### Chunk 2: Create Users Migration ✅ Implemented & Reviewed
**Type:** Backend
**Dependencies:** None
**Status:** Approved

- Create `api/src/shared/db/migrations/20260303000000_create_users.ts`
- Table: `users`
  - `id` increments primary
  - `name` string not nullable
  - `email` string not nullable unique
  - `password` string not nullable
  - `avatar` string nullable
  - `bio` string nullable
  - `created_at` timestamp default now
  - `updated_at` timestamp default now
- `down()` drops the `users` table

### Chunk 3: User Model & DTOs ✅ Implemented & Reviewed
**Type:** Backend
**Dependencies:** None
**Status:** Approved

- Create `api/src/modules/users/models/user.ts`
- Define `User` interface (all fields)
- Define `UserResponse` type (User without password — for API responses)
- Define `CreateUserDto` (name, email, password required; avatar, bio optional)
- Define `UpdateUserDto` (all fields optional; password optional for profile updates)
- Helper function `to_user_response(user: User): UserResponse` that strips the password

### Chunk 4: User Repository (Interface + Knex + Mock) ✅ Implemented & Reviewed
**Type:** Backend
**Dependencies:** Chunk 2 (migration), Chunk 3 (model)
**Status:** Approved

- Create `api/src/modules/users/repositories/user_repository.ts` — interface with:
  - `find_all(): Promise<User[]>`
  - `find_by_id(id: number): Promise<User | null>`
  - `find_by_email(email: string): Promise<User | null>`
  - `create(dto: CreateUserDto & { password: string }): Promise<User>`
  - `update(id: number, dto: UpdateUserDto): Promise<User | null>`
  - `delete(id: number): Promise<boolean>`
- Create `api/src/modules/users/repositories/knex_user_repository.ts` — Knex implementation
  - Follow same patterns as `KnexTodoRepository` (TABLE constant, cast helpers)
- Create `api/src/modules/users/repositories/mock_user_repository.ts` — in-memory mock with `seed()`

### Chunk 5: User Service + Tests ✅ Implemented & Reviewed
**Type:** Backend
**Dependencies:** Chunk 3 (model), Chunk 4 (repository)
**Status:** Approved

- Create `api/src/modules/users/services/user_service.ts`
  - `find_all()` — returns `UserResponse[]` (strips passwords)
  - `find_by_id(id)` — returns `UserResponse`, throws `NotFoundError`
  - `create(dto)` — hashes password with bcrypt, calls repo, returns `UserResponse`
  - `update(id, dto)` — if password provided, hash it; returns `UserResponse`
  - `delete(id)` — throws `NotFoundError` if not found
- Write tests first: `api/src/modules/users/services/user_service.spec.ts`
  - Test all methods with mock repository
  - Verify password is hashed on create
  - Verify password is never in response
  - Verify NotFoundError thrown for missing users

### Chunk 6: User Controller + Integration Tests ✅ Implemented & Reviewed
**Type:** Backend
**Dependencies:** Chunk 5 (service)
**Status:** Approved

- Create `api/src/modules/users/controllers/user_controller.ts`
  - Zod schemas: `create_user_schema`, `update_user_schema`
  - Email validation with `.email()`
  - Password min length validation
  - All 5 CRUD handler methods (arrow function properties)
- Create `api/src/modules/users/routes/user_routes.ts`
  - Factory function `create_user_router()` wiring Repository → Service → Controller
- Register in `api/src/app.ts`: `app.use("/api/users", create_user_router())`
- Write integration tests: `api/src/modules/users/controllers/user_controller.spec.ts`
  - Test all CRUD endpoints
  - Verify password not returned in responses
  - Verify email uniqueness (409 or validation error on duplicate)
  - Verify validation errors for invalid input

### Chunk 7: Auth Service + Tests ✅ Implemented & Reviewed
**Type:** Backend
**Dependencies:** Chunk 4 (user repository), Chunk 5 (user service)
**Status:** Approved

- Create `api/src/modules/auth/services/auth_service.ts`
  - Constructor takes `UserRepository` and `jwt_secret`
  - `register(dto)` — checks email not taken, hashes password, creates user, returns JWT + user response
  - `login(email, password)` — finds user by email, compares password with bcrypt, returns JWT + user response
  - JWT payload: `{ user_id: number, email: string }`
- Write tests first: `api/src/modules/auth/services/auth_service.spec.ts`
  - Test successful registration
  - Test duplicate email registration fails
  - Test successful login
  - Test login with wrong password
  - Test login with non-existent email

### Chunk 8: Auth Controller + Integration Tests ✅ Implemented & Reviewed
**Type:** Backend
**Dependencies:** Chunk 7 (auth service)
**Status:** Approved

- Create `api/src/modules/auth/controllers/auth_controller.ts`
  - Zod schemas: `register_schema`, `login_schema`
  - `register` handler — returns 201 with `{ token, user }`
  - `login` handler — returns 200 with `{ token, user }`
- Create `api/src/modules/auth/routes/auth_routes.ts`
  - Factory function `create_auth_router()` wiring UserRepository → AuthService → AuthController
- Register in `api/src/app.ts`: `app.use("/api/auth", create_auth_router())`
- Write integration tests: `api/src/modules/auth/controllers/auth_controller.spec.ts`
  - Test register + login flow end-to-end
  - Test validation errors
  - Test duplicate email
  - Test wrong credentials

### Chunk 9: Add user_id to Todos Migration ✅ Implemented & Reviewed
**Type:** Backend
**Dependencies:** Chunk 2 (users table must exist)
**Status:** Approved

- Create `api/src/shared/db/migrations/20260303100000_add_user_id_to_todos.ts`
  - `up()`: Add `user_id` integer column, nullable (backward compatible), foreign key to `users.id`
  - `down()`: Drop `user_id` column from `todos`
- Update `Todo` model to include optional `user_id?: number`
- Update `CreateTodoDto` to include optional `user_id?: number`
- No changes needed to existing todo CRUD (user_id is nullable)

### Chunk 10: Update Documentation ✅ Implemented & Reviewed
**Type:** Backend
**Dependencies:** All previous chunks
**Status:** Approved

- Update `api/README.md` with new endpoints (Users CRUD + Auth)
- Add curl examples for register, login, and user CRUD
- Document JWT_SECRET environment variable
- Update `api/CLAUDE.md` if any new conventions were established

---

## Testing Strategy

| Layer | Test Type | File Pattern | Framework |
|-------|-----------|--------------|-----------|
| User Service | Unit | `user_service.spec.ts` | Jest + MockUserRepository |
| Auth Service | Unit | `auth_service.spec.ts` | Jest + MockUserRepository |
| User Controller | Integration | `user_controller.spec.ts` | Jest + supertest |
| Auth Controller | Integration | `auth_controller.spec.ts` | Jest + supertest |

### Key Test Scenarios
- Password is never returned in any API response
- Duplicate email returns appropriate error
- Invalid email format is rejected
- Password must meet minimum length
- JWT is valid and contains correct payload
- Login with wrong password returns 401
- Existing todos work without user_id

---

## Rollback Plan

1. **Database**: Run `npm run db:migrate:rollback` twice to revert the two new migrations (user_id column, then users table)
2. **Code**: Revert the users and auth module directories, and the app.ts route registrations
3. **Dependencies**: Remove bcrypt and jsonwebtoken packages
4. **Config**: Remove JWT_SECRET from config and .env.local

---

## Security Considerations

- Passwords hashed with bcrypt (cost factor 10+)
- Password field stripped from all API responses using `to_user_response()` helper
- JWT secret stored in environment variable, not hardcoded
- Email validated with Zod `.email()` for format correctness
- SQL injection prevented by Knex query builder (parameterized queries)
