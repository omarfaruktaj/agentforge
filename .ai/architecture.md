# AgentForge Architecture

## Overview

AgentForge follows a **feature-based, layered architecture** that enforces separation of concerns, testability, and scalability. The architecture is inspired by Clean Architecture, Domain-Driven Design (DDD), and SOLID principles.

## Architecture Layers

```
┌─────────────────────────────────────────────────────┐
│                    Presentation                      │
│         (Pages, Layouts, UI Components)              │
├─────────────────────────────────────────────────────┤
│                    Application                       │
│      (Hooks, Services, Actions, Schemas)             │
├─────────────────────────────────────────────────────┤
│                      Domain                          │
│      (Types, Constants, Business Rules)              │
├─────────────────────────────────────────────────────┤
│                  Infrastructure                      │
│    (Repositories, External APIs, Database, AI)       │
└─────────────────────────────────────────────────────┘
```

### Presentation Layer
- **Pages**: Next.js App Router pages (`src/app/`)
- **Layouts**: Shared layouts with navigation and providers
- **UI Components**: Feature-specific and shared components
- **Responsibility**: Render UI, handle user interactions, delegate to hooks

### Application Layer
- **Hooks**: React hooks that orchestrate state and side effects
- **Services**: Business logic and use case implementations
- **Actions**: Server actions for mutations
- **Schemas**: Zod validation schemas for input/output
- **Responsibility**: Orchestrate business logic, transform data for presentation

### Domain Layer
- **Types**: Core domain types and interfaces
- **Constants**: Domain constants and enumerations
- **Business Rules**: Pure functions implementing business logic
- **Responsibility**: Define the core domain, independent of frameworks

### Infrastructure Layer
- **Repositories**: Data access abstraction over Prisma
- **External APIs**: Third-party service integrations
- **Database**: Prisma schema and migrations
- **AI Providers**: LLM and AI service integrations
- **Responsibility**: Implement interfaces defined in the domain layer

## Feature-Based Structure

Each feature is a self-contained module with all layers represented:

```
src/features/
├── auth/
│   ├── components/          # Login form, Register form, etc.
│   ├── hooks/               # useAuth, useSession
│   ├── services/            # authService, tokenService
│   ├── actions/             # loginAction, registerAction
│   ├── repositories/        # userRepository (if auth-specific)
│   ├── schemas/             # loginSchema, registerSchema
│   ├── constants/           # AUTH_ROUTES, SESSION_CONFIG
│   ├── types/               # AuthUser, LoginPayload
│   ├── permissions/         # authPermissions
│   ├── routes/              # API route handlers
│   ├── tests/               # Unit and integration tests
│   └── index.ts             # Public API barrel export
├── dashboard/
├── settings/
├── ai-chat/
└── ... more features
```

### Feature Isolation Rules
1. Features may NOT import from other features' internal files
2. Features may ONLY import from other features' `index.ts` (public API)
3. Shared code must live in `src/` top-level directories
4. Cross-feature communication uses events or shared stores
5. Each feature owns its data and exposes it through services/hooks

## Data Flow Patterns

### Read Data Flow (Query)
```
Page Component
    → useQuery Hook (TanStack Query)
        → Service Function
            → Repository Function
                → Prisma Client
                    → Database
```

### Write Data Flow (Mutation)
```
Page Component
    → Form Submit Handler
        → Server Action / API Route
            → Zod Schema Validation
                → Service Function (business logic)
                    → Repository Function
                        → Prisma Client (transaction)
                            → Database
```

### API Route Data Flow
```
Client Request
    → Middleware (auth, rate limit)
        → API Route Handler
            → Zod Schema Validation
                → Service Function
                    → Repository / External API
                        → Response
            → ApiResponse<T> formatting
                → JSON Response
```

## State Management

### Server State (TanStack Query)
- All API data fetching uses TanStack Query
- Automatic caching, refetching, and stale data management
- Query keys follow pattern: `[feature, action, ...params]`
- Mutations invalidate related queries on success

### Client State (Zustand)
- UI state: sidebar, theme, modals, toasts
- Auth state: user session, permissions
- Form state: react-hook-form for form management
- Only use Zustand for truly global client-side state

### URL State
- Search params for filters, pagination, sorting
- Use `nuqs` or custom hooks for URL state sync
- URL state is the source of truth for shareable views

## Error Handling Strategy

```
┌─────────────────────────────────────────┐
│           UI Error Boundary             │  ← Catches render errors
├─────────────────────────────────────────┤
│         Hook Error States               │  ← Catches data errors
├─────────────────────────────────────────┤
│        Service Error Transform          │  ← Maps domain errors
├─────────────────────────────────────────┤
│      Repository Error Mapping           │  ← Maps DB errors
└─────────────────────────────────────────┘
```

### Error Types
- `AppError`: Base application error with code and message
- `ValidationError`: Input validation failures (from Zod)
- `AuthError`: Authentication and authorization failures
- `NotFoundError`: Resource not found
- `DatabaseError`: Database operation failures
- `ExternalServiceError`: Third-party API failures

All errors are transformed to `ApiResponse<T>` format at the API boundary.

## Authentication & Authorization

### Authentication Flow
- NextAuth.js v4 with JWT strategy
- Multiple providers: Credentials, GitHub, Google
- Session management via JWT with rotation
- CSRF protection on all mutations

### Authorization Model
- Role-Based Access Control (RBAC)
- Permission-based fine-grained access
- Roles: SUPER_ADMIN, ADMIN, MANAGER, USER, VIEWER
- Permissions mapped to roles via permission matrix
- Route-level and component-level permission checks

## AI Integration Architecture

### Provider Abstraction
```
src/services/ai/
├── providers/
│   ├── openai.ts          # OpenAI implementation
│   ├── anthropic.ts        # Anthropic implementation
│   └── provider.ts         # Provider interface
├── agents/
│   ├── base-agent.ts       # Base agent class
│   └── chat-agent.ts       # Chat-specific agent
├── tools/
│   ├── tool-registry.ts    # Tool registration
│   └── tools/              # Individual tools
└── index.ts
```

### AI Data Flow
```
User Message
    → API Route
        → Agent (with system prompt)
            → AI Provider (LLM call)
                → Tool Execution (if needed)
                    → Result Processing
                        → Streaming Response
```

## Caching Strategy

| Layer | Strategy | TTL |
|-------|----------|-----|
| Browser | HTTP Cache Headers | Varies |
| TanStack Query | Stale-while-revalidate | 5 min default |
| API Route | In-memory cache | 1-5 min |
| Database | Prisma query cache | N/A |

## Security Architecture

- All inputs validated with Zod at API boundaries
- CSRF tokens on all mutations
- Rate limiting on public endpoints
- SQL injection prevented by Prisma parameterized queries
- XSS prevented by React's built-in escaping + CSP headers
- Authentication required by default, opt-out for public routes
- Authorization checked at route, service, and repository levels
- Sensitive data encrypted at rest
- PII fields marked and handled with special care
