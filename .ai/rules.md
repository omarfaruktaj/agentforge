# AgentForge AI Development Rules

## Architecture Rules
- Follow feature-based architecture strictly
- Follow clean architecture principles
- Follow Domain-Driven Design (DDD)
- Follow SOLID principles
- Avoid coupling between features
- Keep modules isolated and self-contained
- Business logic must never exist in UI components
- Use dependency injection for services
- All cross-feature communication must go through shared types and events
- Never import from another feature's internals — use the feature's public `index.ts`

## Code Rules
- Strict TypeScript — no `any` types
- No duplicated logic — extract to shared utilities
- No hardcoded secrets — use environment variables
- No business logic in UI components — use services/hooks
- No giant files — split responsibilities
- Components < 200 lines
- Hooks < 150 lines
- Services < 300 lines
- Always use Zod for validation
- Always add error handling
- Always add loading states
- Always add empty states
- Always add error states
- Prefer composition over inheritance
- Use `const` assertions for literal types
- Use discriminated unions for state management
- Prefer `interface` for object types, `type` for unions/intersections

## File Naming
- Components: PascalCase (e.g., UserCard.tsx)
- Hooks: camelCase with use prefix (e.g., useAuth.ts)
- Services: camelCase (e.g., authService.ts)
- Utils: camelCase (e.g., formatDate.ts)
- Types: PascalCase (e.g., User.ts)
- Constants: UPPER_SNAKE_CASE (e.g., MAX_RETRIES)
- Schemas: camelCase (e.g., userSchema.ts)

## Import Order
1. React/Next imports
2. Third-party imports
3. Internal imports (by layer: types, constants, schemas, services, hooks, components)

## Feature Structure
Every feature must follow the canonical structure:
```
features/feature-name/
├── components/
├── hooks/
├── services/
├── actions/
├── repositories/
├── schemas/
├── constants/
├── types/
├── permissions/
├── routes/
├── tests/
└── index.ts
```

No feature may violate this structure.

## Naming Conventions

### Variables
- Use camelCase for variables and functions
- Use UPPER_SNAKE_CASE for constants
- Use PascalCase for classes, types, interfaces, and enums
- Prefix boolean variables with `is`, `has`, `should`, `can`
- Prefix event handlers with `on` (e.g., `onClick`, `onSubmit`)
- Prefix callback props with `on` (e.g., `onChange`, `onClose`)

### Files
- One component per file
- File name must match the default export
- Test files: `*.test.ts` or `*.test.tsx`
- Type files: `*.d.ts` for declarations, `*.ts` for type definitions

## Component Rules
- Use functional components only
- Use `export default` for page components
- Use named exports for reusable components
- Props must be typed with an interface
- Destructure props in the function signature
- Use `children` prop explicitly when needed
- Memoize expensive computations with `useMemo`
- Memoize callback functions with `useCallback`
- Keep component state minimal — derive when possible

## Hook Rules
- Prefix all hooks with `use`
- Return an object from custom hooks
- Handle loading, error, and success states
- Clean up side effects in `useEffect`
- Use `useCallback` for functions returned from hooks
- Use `useRef` for mutable values that don't trigger re-renders

## API Rules
- All API routes must validate input with Zod
- All API routes must return `ApiResponse<T>` format
- Use proper HTTP status codes
- Implement rate limiting for public endpoints
- Never expose internal errors to clients
- Use `try/catch` with proper error handling
- Log errors server-side, return safe messages client-side

## Database Rules
- All database access goes through repositories
- Use Prisma for all database operations
- Never write raw SQL unless absolutely necessary
- Always use transactions for multi-table operations
- Index columns used in WHERE clauses and JOINs
- Use soft deletes for important entities

## Git Rules
- Conventional commits format
- feat: new feature
- fix: bug fix
- docs: documentation changes
- refactor: code refactoring
- test: adding tests
- chore: maintenance tasks
- Breaking changes: feat!: or fix!:
