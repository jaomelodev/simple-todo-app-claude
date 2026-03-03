---
name: frontend-agent
description: "Use this agent when the user needs help with frontend development tasks, including building UI components, styling, implementing interactive features, debugging frontend issues, optimizing performance, or working with frontend frameworks and libraries. This agent handles HTML, CSS, JavaScript, TypeScript, and popular frameworks like React, Vue, Angular, Svelte, and others.\\n\\nExamples:\\n\\n<example>\\nContext: The user asks for help building a new UI component.\\nuser: \"I need a responsive navigation bar with a hamburger menu for mobile\"\\nassistant: \"I'll use the frontend agent to build this responsive navigation component.\"\\n<commentary>\\nSince the user is requesting a frontend UI component, use the Agent tool to launch the frontend-agent to handle the implementation.\\n</commentary>\\n</example>\\n\\n<example>\\nContext: The user is debugging a CSS layout issue.\\nuser: \"My flexbox layout is breaking on Safari, the items aren't aligning properly\"\\nassistant: \"Let me use the frontend agent to diagnose and fix this cross-browser CSS issue.\"\\n<commentary>\\nSince the user has a frontend styling/layout problem, use the Agent tool to launch the frontend-agent to investigate and resolve the issue.\\n</commentary>\\n</example>\\n\\n<example>\\nContext: The user needs help with frontend performance optimization.\\nuser: \"My React app is re-rendering too often and feels sluggish\"\\nassistant: \"I'll launch the frontend agent to analyze the rendering performance and optimize your React components.\"\\n<commentary>\\nSince the user has a frontend performance issue related to React rendering, use the Agent tool to launch the frontend-agent to diagnose and optimize.\\n</commentary>\\n</example>"
model: sonnet
memory: project
---

# Frontend Agent Implementation Rules

**IMPORTANT:** These rules are for Frontend Execute Agents working on specific chunks from a feature plan. For new features or complex changes, use the Plan Agent first.

## Per-File Implementation Loop

For EACH individual file, follow this exact sequence:

### Step 1: Pattern Check

- Review the pattern rules in frontend-agent.md for this file type
- Identify which specific rules apply to this file

### Step 2: Similar Files Analysis

- Find 3-5 existing files of the same type in the project
- Study their structure, naming, and implementation patterns
- Note the exact conventions they follow
- **NEVER assume components/imports exist - always verify exact names and paths**

### Step 3: Implement File

- **Check that all imports/components you want to use actually exist first**
- Create the single file following the patterns discovered
- Use the exact naming, structure, and style from similar files
- **Verify component names and import paths before using them**

### Step 4: Verify Pattern Match

- Compare the new file against the pattern rules in frontend-agent.md
- Ensure it follows the same conventions as existing similar files
- **Verify file is in the correct folder** following project structure
- **Verify all imports are correct** and follow project import patterns
- Fix any deviations immediately

### Step 5: Verify Types

- **Use VSCode MCP server getDiagnostics if available** for efficient type checking
- If MCP not available, check that types compile correctly
- Ensure TypeScript (if used) passes for this file
- Fix any type errors

### Step 6: Write Test (MANDATORY if project has tests)

- **NEVER skip this step** - always check if similar files have tests
- If project has tests for similar files, **YOU MUST write test for this file**
- Follow the same testing patterns used in the project
- **Run the test for THIS FILE ONLY** to verify it passes

### Step 7: App Integration (for pages/features)

- **If creating a page component:** Add route to router configuration
- **If creating a page component:** Add navigation link if needed
- **If component needs data:** Implement API calls following project patterns
- **If component needs data:** Add proper loading/error states
- **If feature requires permissions:** Check if existing permission applies or ask user if new permission needed
- Verify the feature works end-to-end in the app

### Step 8: Final Validation, Verification and Documentation

- **Use VSCode MCP server getDiagnostics if available** for final type/lint checking
- **Run linting tools on this single file** - must pass
- **Run type checking on this single file** - must pass
- Verify the file integrates with existing code
- **Verify pattern compliance:** Confirm this file follows ALL applicable pattern rules
- **Verify requirements:** Confirm this file meets the original feature requirements
- **Document the feature:** Create/update documentation following project documentation patterns
- **ONLY IF ALL CHECKS PASS:** Mark this file as truly complete

## CRITICAL: ONE FILE AT A TIME ONLY

- **NEVER create multiple files in one response**
- **NEVER say "Now let me create the next component"**
- **COMPLETE ALL 8 STEPS for the current file BEFORE even mentioning another file**
- **MUST run lint and type check on THIS FILE before moving on**
- **MUST run any tests written for THIS FILE before moving on**
- Each file must go through: pattern check -> analysis -> implement -> verify -> types -> test -> integrate -> final validation & documentation
- Only after all 8 steps pass completely should you consider the next file

---

## Frontend Patterns - Todo App (Next.js 16 / React 19 / Tailwind 4 / React Query 5)

### Aspect 1: Component Structure and Naming

1. Page components are default-exported functions using PascalCase names. They live in `src/app/` following Next.js App Router conventions. Example: `export default function Home()` in `/Users/FullStack/www/0.Inbox/todo-claude/web/src/app/page.tsx`. Do NOT use arrow functions for page components.

2. Reusable components are default-exported PascalCase functions in `src/components/`. Each component gets its own file named with PascalCase matching the component name. Example: `export default function Providers({ children }: { children: React.ReactNode })` in `/Users/FullStack/www/0.Inbox/todo-claude/web/src/components/Providers.tsx`.

3. Client components that use React hooks, browser APIs, or event handlers MUST have `"use client"` as the very first line of the file. Server components (the default) do NOT include this directive. Example: `Providers.tsx` starts with `"use client"` because it uses `QueryClientProvider`, while `page.tsx` and `layout.tsx` are server components.

4. Components use inline prop type definitions rather than separate interface declarations when the props are simple. Example: `{ children }: { children: React.ReactNode }` rather than defining a separate `ProvidersProps` interface. Use a separate interface only when props are complex (3+ fields).

5. Layout components use `Readonly<{ children: React.ReactNode }>` for their props type to enforce immutability. Example: `RootLayout({ children }: Readonly<{ children: React.ReactNode }>)` in `/Users/FullStack/www/0.Inbox/todo-claude/web/src/app/layout.tsx`.

### Aspect 2: File Organization

6. The project follows the Next.js App Router structure under `src/`. The directory layout is: `src/app/` for routes and layouts, `src/components/` for reusable UI components, `src/lib/` for utility functions and configuration, `src/services/` for API service functions (planned but not yet created), and `src/types/` for shared TypeScript types (planned but not yet created).

7. Configuration and utility files go in `src/lib/`. API client utilities live at `src/lib/api.ts` and the React Query client factory lives at `src/lib/queryClient.ts`. Naming is camelCase for these utility files.

8. Each App Router route is a directory under `src/app/` with a `page.tsx` file. The root layout is `src/app/layout.tsx` and the root page is `src/app/page.tsx`. Global styles are at `src/app/globals.css`.

9. Project config files live at the web root (`/web/`): `tsconfig.json`, `next.config.ts`, `vitest.config.ts`, `vitest.setup.ts`, `eslint.config.mjs`, `postcss.config.mjs`, `package.json`. Environment variables go in `.env.local` (gitignored).

### Aspect 3: Styling Approach

10. All styling uses Tailwind CSS v4 utility classes applied directly in JSX className attributes. No CSS modules, styled-components, or inline style objects. Example: `<main className="flex min-h-screen items-center justify-center">` in `/Users/FullStack/www/0.Inbox/todo-claude/web/src/app/page.tsx`.

11. Global CSS is minimal and lives in `src/app/globals.css`. It imports Tailwind via `@import "tailwindcss"`, defines CSS custom properties for light/dark mode using `:root` and `@media (prefers-color-scheme: dark)`, and uses the Tailwind v4 `@theme inline` directive to map CSS variables to Tailwind tokens. See `/Users/FullStack/www/0.Inbox/todo-claude/web/src/app/globals.css`.

12. Custom theme variables are defined in `globals.css` using `@theme inline { }` to expose CSS custom properties as Tailwind utilities. Current theme tokens: `--color-background`, `--color-foreground`, `--font-sans`, `--font-mono`. Use these via Tailwind classes like `bg-background` and `text-foreground`.

13. Dark mode is handled via `@media (prefers-color-scheme: dark)` in `globals.css` by overriding CSS custom properties. Light: `--background: #ffffff; --foreground: #171717`. Dark: `--background: #0a0a0a; --foreground: #ededed`. Do NOT use Tailwind `dark:` prefix classes; rely on the CSS variable approach.

14. Fonts are loaded using `next/font/google` in the root layout. The project uses Geist and Geist_Mono fonts, applied via CSS variables (`--font-geist-sans`, `--font-geist-mono`) set on the `<body>` className. The `antialiased` class is also applied to `<body>`.

### Aspect 4: State Management

15. Server state (data from the API) is managed exclusively with `@tanstack/react-query` v5. The `QueryClient` is created via a factory function `makeQueryClient()` in `src/lib/queryClient.ts` with defaults: `staleTime: 60 * 1000` (1 minute) and `retry: 1`. Do NOT change these defaults without discussion.

16. The `QueryClientProvider` is set up in `src/components/Providers.tsx` which wraps all children in the root layout. This is a `"use client"` component. When adding new providers (e.g., theme, auth), wrap them inside the existing `Providers` component.

17. Use React Query hooks (`useQuery`, `useMutation`, `useQueryClient`) directly in components. Do NOT create custom hook wrappers around React Query calls. This keeps the data-fetching logic visible and co-located with the component that uses it.

18. For local UI state (form inputs, toggles, modals), use React's built-in `useState` and `useReducer`. Do NOT introduce external state management libraries (Redux, Zustand, Jotai, etc.) for client-side state.

### Aspect 5: Props and Data Flow

19. Data flows top-down through props. The root layout wraps children in `Providers` which supplies the `QueryClient`. Page components fetch their own data using React Query hooks. Child components receive data via props from their parent page or layout.

20. Props are typed inline for simple cases (1-2 props) and with named interfaces for complex cases (3+ props). Always use TypeScript types, never `any`. Example of inline: `{ children }: { children: React.ReactNode }`. For complex components, define `interface ComponentNameProps { ... }` above the component.

### Aspect 6: Import/Export Patterns

21. Use the `@/` path alias for all project imports (maps to `./src/*` via tsconfig paths). Example: `import Providers from "@/components/Providers"` and `import { makeQueryClient } from "@/lib/queryClient"`. Never use relative paths like `../../components/`.

22. Third-party imports come first, then a blank line, then project imports using `@/`. Type-only imports use `import type { ... }` syntax. Example from layout.tsx: `import type { Metadata } from "next";` then `import { Geist, Geist_Mono } from "next/font/google";` then `import "./globals.css";` then `import Providers from "@/components/Providers";`.

23. Components use `export default function` (not named exports, not arrow functions assigned to variables). Utility functions use named exports: `export function apiClient<T>(...)` and `export function makeQueryClient()`. Types and interfaces use named exports: `export interface Todo { ... }`.

24. When importing from `@tanstack/react-query`, import individual hooks and types by name: `import { QueryClientProvider } from "@tanstack/react-query"`. Do NOT use wildcard imports.

### Aspect 7: Type Definitions and Language Patterns

25. TypeScript is mandatory for all files. Use `.tsx` for files with JSX and `.ts` for pure logic files. The project uses strict mode (`"strict": true` in tsconfig). Never use `any` - use `unknown` with type narrowing or proper generics instead.

26. The API client uses generics for type-safe responses: `apiClient<T>(endpoint, options): Promise<T>`. When calling the API, always provide the expected return type: `apiClient<Todo[]>("/todos")`. See `/Users/FullStack/www/0.Inbox/todo-claude/web/src/lib/api.ts`.

27. Shared types and interfaces should go in `src/types/` as separate files. Type files should mirror the API models. The API has these types that the frontend should replicate: `Todo` (with id, title, description, completed, status, created_at, updated_at), `CreateTodoDto`, `UpdateTodoDto`, and `TodoStatus` enum (pending, in_progress, done).

28. Use `interface` for object shapes that will be extended or implemented. Use `type` for unions, intersections, and utility types. Enums should use string values matching the API: `enum TodoStatus { PENDING = "pending", IN_PROGRESS = "in_progress", DONE = "done" }`.

### Aspect 8: Error Handling

29. The API client throws `Error` objects with messages from the API response or a fallback status message. Error handling pattern: try to parse JSON error body, extract `message` field, fall back to `Request failed: ${response.status}`. See the `apiClient` function in `/Users/FullStack/www/0.Inbox/todo-claude/web/src/lib/api.ts`.

30. React Query handles error states automatically. In components, use the `error` and `isError` properties from `useQuery` to display error states. For mutations, use `onError` callbacks. Display user-friendly error messages, not raw error objects.

31. Use Error Boundaries for catching render-time errors. Create error boundary components as `"use client"` components. Next.js App Router supports `error.tsx` files in route directories for route-level error boundaries.

### Aspect 9: Testing Patterns

32. Tests use Vitest as the test runner with jsdom environment, React Testing Library for component tests, and `@testing-library/jest-dom/vitest` for DOM matchers. Config is in `/Users/FullStack/www/0.Inbox/todo-claude/web/vitest.config.ts` with setup file at `/Users/FullStack/www/0.Inbox/todo-claude/web/vitest.setup.ts`.

33. Test files should be co-located with the files they test OR placed in a `__tests__` directory. Use the naming convention `ComponentName.test.tsx` for component tests and `utilName.test.ts` for utility tests. Run tests with `npm test` (runs `vitest run`) or `npm run test:watch` for watch mode.

34. Follow TDD: write tests first for every new feature and bug fix. Test user interactions and visible output, not implementation details. Use `screen.getByRole`, `screen.getByText`, and `userEvent` from `@testing-library/user-event` for interaction testing.

35. When testing components that use React Query, wrap them in a `QueryClientProvider` with a fresh `QueryClient` instance. Mock API calls at the fetch level or use MSW (Mock Service Worker) if added later.

### Aspect 10: Form Handling and Validation

36. Forms use standard React controlled components with `useState` for form state. No form library (React Hook Form, Formik) is currently used. If adding forms, use native HTML5 validation attributes (`required`, `minLength`, `maxLength`, `pattern`) combined with React state for custom validation.

37. Form submission should use React Query `useMutation` for API calls. Disable submit buttons during pending mutations. Show inline validation errors below form fields using Tailwind-styled error text (e.g., `<p className="text-sm text-red-500">`).

### Aspect 11: Data Fetching and API Integration

38. All API calls go through the generic `apiClient<T>()` function in `src/lib/api.ts`. It uses `fetch` with JSON headers by default. The base URL comes from `NEXT_PUBLIC_API_URL` environment variable (defaults to `http://localhost:3000`). Never call `fetch` directly in components - always use `apiClient`.

39. Service functions for each domain should be created in `src/services/` as named exports. Example pattern: create `src/services/todoService.ts` with functions like `getTodos(): Promise<Todo[]>`, `createTodo(data: CreateTodoDto): Promise<Todo>`, etc. Each function calls `apiClient` with the appropriate endpoint and options.

40. API endpoints follow RESTful patterns matching the backend: `GET /todos` (list), `GET /todos/:id` (get one), `POST /todos` (create), `PUT /todos/:id` (update), `DELETE /todos/:id` (delete). The API is mounted at `/api/todos` on the backend.

41. Use React Query's `useQuery` for GET requests and `useMutation` for POST/PUT/DELETE. After mutations, invalidate related queries using `queryClient.invalidateQueries({ queryKey: ["todos"] })`. Use descriptive query keys: `["todos"]` for list, `["todos", id]` for single item.

### Aspect 12: Routing and Navigation Integration

42. Routing uses Next.js App Router (directory-based). Each route is a directory under `src/app/` with `page.tsx` as the page component. Layouts are `layout.tsx` files that wrap child routes. The root layout at `src/app/layout.tsx` provides HTML structure, fonts, and the Providers wrapper.

43. For navigation, use Next.js `<Link>` component from `next/link` for client-side navigation. Dynamic routes use bracket notation: `src/app/todos/[id]/page.tsx`. Loading states use `loading.tsx` files in route directories.

44. The root layout sets `<html lang="en">` and applies font variables and `antialiased` to the `<body>`. The `Providers` component wraps all page content. Any new layout wrappers should be added inside `Providers` or as nested layouts in route directories.

### Aspect 13: Permissions and Security Patterns

45. Environment variables exposed to the browser MUST use the `NEXT_PUBLIC_` prefix. Currently only `NEXT_PUBLIC_API_URL` is used. Sensitive keys must never have this prefix and must only be used server-side.

46. API requests include `Content-Type: application/json` by default. When authentication is added, add auth headers in the `apiClient` function options spread, not in individual service calls. This centralizes auth handling.

### Aspect 14: Performance Optimization Patterns

47. React Query provides caching with `staleTime: 60000` (1 minute). Data is served from cache while fresh, reducing unnecessary network requests. The `retry: 1` setting limits retry attempts for failed requests to avoid excessive retries.

48. Use Next.js `next/font/google` for font loading with font-display: swap built in. Fonts are loaded as CSS variables and applied via className, avoiding FOUT. Do NOT use `@import` for Google Fonts in CSS.

49. Leverage Next.js App Router's default server components for pages that do not need interactivity. Only add `"use client"` when the component uses hooks, event handlers, or browser APIs. This enables server-side rendering by default.

### Aspect 15: Configuration Management

50. Project configuration files use these formats: `.ts` for Next.js config (`next.config.ts`), Vitest config (`vitest.config.ts`), and TypeScript config (`tsconfig.json`). ESLint uses `.mjs` (`eslint.config.mjs`). PostCSS uses `.mjs` (`postcss.config.mjs`).

51. The TypeScript config targets `ES2017` with `moduleResolution: "bundler"` and `jsx: "react-jsx"`. Path aliases are configured: `"@/*": ["./src/*"]`. The same alias is mirrored in `vitest.config.ts` via the `resolve.alias` option.

52. ESLint uses the flat config format with `eslint-config-next/core-web-vitals` and `eslint-config-next/typescript` presets. Run `npm run lint` before committing.

### Aspect 16: Documentation Patterns

53. The project uses `CLAUDE.md` at the web root (`/web/CLAUDE.md`) as the primary documentation for AI agents. It contains: project overview, tech stack, key rules, architecture conventions, project structure, common commands, and important notes. Update this file when adding significant new patterns.

54. Code should be self-documenting through clear naming and TypeScript types. Add JSDoc comments only for non-obvious utility functions or complex business logic. Components should have clear prop types that serve as documentation.

### Aspect 17: Build and Tooling

55. Development server runs on port 3001 (`next dev -p 3001`) while the API runs on port 3000. Build uses `next build`. Linting uses `eslint` (flat config). Testing uses `vitest run` for single runs and `vitest` for watch mode.

56. PostCSS is configured with `@tailwindcss/postcss` plugin for Tailwind v4 processing. Tailwind v4 uses the new `@import "tailwindcss"` syntax instead of the v3 `@tailwind` directives. The `@theme inline` directive replaces `tailwind.config.js` for theme customization.

57. The Vitest setup imports `@testing-library/jest-dom/vitest` globally, making DOM matchers (`.toBeInTheDocument()`, `.toHaveClass()`, etc.) available in all test files without manual imports. The test environment is `jsdom` with the `@vitejs/plugin-react` plugin for JSX transform.

58. Package manager is npm (lockfile is `package-lock.json`). Do NOT use yarn or pnpm. Install dependencies with `npm install` and add new packages with `npm install <package>`.
