# AgentForge - Development Instructions

This document is the **single source of truth** for the AgentForge project. All development must follow these guidelines. Before writing any code, making architectural decisions, or implementing features, read and follow the contents of this file.

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Product Requirements](#product-requirements)
3. [Target Users & Use Cases](#target-users--use-cases)
4. [Functional Requirements](#functional-requirements)
5. [Non-Functional Requirements](#non-functional-requirements)
6. [Technical Architecture](#technical-architecture)
7. [Technology Stack](#technology-stack)
8. [Folder & File Structure](#folder--file-structure)
9. [Coding Standards](#coding-standards)
10. [API Design Guidelines](#api-design-guidelines)
11. [Database Schema & Rules](#database-schema--rules)
12. [Security Requirements](#security-requirements)
13. [Performance Requirements](#performance-requirements)
14. [UI/UX Guidelines](#uiux-guidelines)
15. [Testing Strategy](#testing-strategy)
16. [Deployment & Infrastructure](#deployment--infrastructure)
17. [Environment Variables](#environment-variables)
18. [Error Handling Standards](#error-handling-standards)
19. [Logging & Monitoring](#logging--monitoring)
20. [Documentation Standards](#documentation-standards)
21. [Git Workflow](#git-workflow)
22. [Third-Party Integrations](#third-party-integrations)
23. [Skills Integration](#skills-integration)
24. [Project Constraints](#project-constraints)

---

## Project Overview

### What is AgentForge?

AgentForge is an **enterprise-grade AI agent platform** built with Next.js 16. It provides a production-ready starter template for building AI-powered enterprise applications with a modular architecture, multi-provider AI integration, and comprehensive feature set.

### Key Purpose

- Provide a scalable, maintainable foundation for AI-powered applications
- Enable rapid development of AI features with a unified interface across multiple AI providers
- Support enterprise requirements including authentication, authorization, and multi-tenancy
- Deliver a polished user experience with modern UI patterns and real-time capabilities

### Core Values

- **Enterprise-Grade**: Production-ready, secure, scalable architecture
- **Developer Experience**: Clear patterns, comprehensive documentation, minimal boilerplate
- **Extensibility**: Modular design for easy feature addition and third-party integrations
- **Performance**: Optimized for speed with streaming responses, efficient caching, and lazy loading

---

## Product Requirements

### Business Goals

1. Enable teams to build AI-powered applications without architectural complexity
2. Support multiple AI providers (OpenAI, Anthropic, Google) with unified interface
3. Provide dashboard for project and resource management
4. Enable real-time AI chat interactions with streaming responses
5. Support organization and team collaboration
6. Track AI usage and costs per provider/model

### Success Metrics

- Dashboard displays accurate AI usage metrics and costs
- AI chat responds with streaming in <500ms
- API endpoints return within SLA (p95 <200ms)
- Authentication/authorization works seamlessly across OAuth providers
- Platform supports organizations with multiple projects and users

---

## Target Users & Use Cases

### Primary Users

1. **Enterprise Development Teams**: Building internal AI tools and applications
2. **AI Product Companies**: Starting with battle-tested foundation
3. **Consultants**: Delivering custom AI solutions to clients
4. **Agencies**: Building AI features for multiple client projects

### Primary Use Cases

1. **AI Chat Applications**: Real-time conversation interface with multiple AI providers
2. **Project Management Tools**: AI-enhanced project organization and automation
3. **Content Generation Platforms**: Batch processing with AI models
4. **Internal Dashboards**: Monitoring AI usage, costs, and system health
5. **Multi-Tenant SaaS**: Organizations managing multiple projects and teams

---

## Functional Requirements

### Authentication & Authorization

- [x] Email/password authentication with bcryptjs hashing
- [x] OAuth support (Google, GitHub, configurable)
- [x] Session management with NextAuth.js v4
- [x] Role-based access control (RBAC) with roles: super_admin, admin, manager, user
- [x] Permission checking at route, API, and component levels
- [ ] Two-factor authentication (2FA) support
- [ ] Refresh token rotation for OAuth providers

### Dashboard & Analytics

- [x] Display user dashboard with stats, activity feed, quick actions
- [x] Show AI usage metrics per provider/model
- [x] Display project statistics and health indicators
- [x] Real-time notification system
- [ ] Advanced analytics and reporting (planned)
- [ ] Export reports to CSV/PDF (planned)

### Projects Management

- [x] Create, read, update, delete (CRUD) projects
- [x] Project filtering by status, organization, search
- [x] Permission-based access to projects (owner, managers, members)
- [x] Soft delete with audit trail
- [ ] Project templates (planned)
- [ ] Bulk operations (planned)

### AI Chat Feature

- [x] Multi-provider AI support (OpenAI, Anthropic, Google)
- [x] Real-time streaming responses via Server-Sent Events
- [x] Tool registry for AI agent capabilities
- [x] System prompt templates per agent
- [x] Cost calculation and token tracking
- [ ] Conversation history management (planned)
- [ ] Prompt optimization and testing (planned)

### Notifications

- [x] Real-time notification system
- [x] In-app notification display
- [ ] Email notifications (planned)
- [ ] SMS notifications (planned)
- [ ] Notification preferences per user (planned)

### Settings & Configuration

- [x] User profile management
- [x] Account settings
- [x] API key management
- [x] Notification preferences
- [ ] Two-factor authentication setup (planned)
- [ ] Billing and payment management (planned)

---

## Non-Functional Requirements

### Performance

- **Page Load Time**: < 3s for initial load, < 1s for subsequent navigations
- **API Response Time**: p95 < 200ms, p99 < 500ms (excluding streaming)
- **Database Query Time**: < 100ms for typical queries
- **AI Streaming**: First token within 500ms, continuous streaming at 50+ tokens/sec
- **Memory Usage**: < 500MB per process at idle, < 1GB under load
- **Database Connections**: Connection pooling with max 20 connections per node
- **Caching Strategy**: TanStack Query for server state, in-memory for frequently accessed data

### Scalability

- **Concurrent Users**: Support 1000+ concurrent users
- **Request Throughput**: 100+ requests per second
- **Database**: Horizontal scaling with read replicas
- **Streaming**: Support multiple concurrent AI streaming requests
- **Storage**: Extensible for file uploads and asset storage

### Reliability

- **Uptime**: 99.9% availability
- **Error Handling**: Graceful degradation, retry logic for failed operations
- **Database**: ACID compliance, automated backups
- **Monitoring**: Real-time error tracking with Sentry

### Security

- **Authentication**: Secure session management with CSRF protection
- **Authorization**: Principle of least privilege, permission checking at all levels
- **Encryption**: HTTPS/TLS, encrypted sensitive data at rest
- **Input Validation**: Zod schemas for all API inputs
- **SQL Injection**: Parameterized queries via Prisma ORM
- **XSS Prevention**: React auto-escaping, Content Security Policy headers
- **Rate Limiting**: Per-IP, per-user rate limits on sensitive endpoints
- **Audit Logging**: Track all user actions and permission changes

### Maintainability

- **Code Quality**: TypeScript strict mode, ESLint enforcement
- **Test Coverage**: Minimum 80% coverage for business logic
- **Documentation**: Code comments for complex logic, API docs updated per feature
- **Type Safety**: No `any` types, strict null checks enabled
- **Version Control**: Clear commit messages, feature branches, code reviews

---

## Technical Architecture

### Layered Architecture

```
┌─────────────────────────────────────────────────┐
│                  Presentation Layer              │
│  Next.js Pages (App Router) → Components → Hooks │
├─────────────────────────────────────────────────┤
│                  Feature Layer                   │
│  Dashboard │ Projects │ AI Chat │ Notifications │
│  Auth      │ Settings │ ...                     │
├─────────────────────────────────────────────────┤
│                   Service Layer                  │
│  AI Integration │ Auth Service │ DB Service     │
├─────────────────────────────────────────────────┤
│                Infrastructure Layer               │
│  Prisma ORM │ NextAuth │ API Routes │ Middleware │
│  Providers  │ Utils    │ ...                     │
└─────────────────────────────────────────────────┘
```

### Key Design Patterns

1. **Feature Module Pattern**: Self-contained modules with their own types, services, components
2. **Repository Pattern**: Data access layer abstracts Prisma queries
3. **Service Pattern**: Business logic separated from route handlers
4. **Provider Factory Pattern**: AI provider abstraction for multi-provider support
5. **Middleware Chain**: Auth, logging, error handling via middleware
6. **Hook Pattern**: Reusable logic with TanStack Query for server state

### Request Flow

**API Requests:**
```
Client → Route Handler → Zod Validation → Permission Check → 
Service → Repository → Prisma → Database
```

**Server Components:**
```
Page (Server Component) → Service → Repository → Prisma → Database
```

**Client Components:**
```
Component → Hook (TanStack Query) → API Route → Service → Repository → Database
```

---

## Technology Stack

### Core Framework

- **Runtime**: Node.js >= 20
- **Package Manager**: Bun >= 1.2 (recommended)
- **Framework**: Next.js 16.2+ with App Router and Server Components
- **Language**: TypeScript 5+ strict mode
- **React**: React 19.2+ with React Compiler enabled

### UI & Styling

- **Component Library**: shadcn/ui (Radix UI + Tailwind CSS)
- **CSS Framework**: Tailwind CSS 4 with PostCSS
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Form Components**: Radix UI, cmdk
- **Charts**: Recharts, Chart.js
- **Notifications**: Sonner
- **Theme**: next-themes with dark/light mode

### State Management

- **Server State**: TanStack Query v5 (@tanstack/react-query)
- **Client State**: Zustand
- **Form State**: React Hook Form + Zod validation
- **URL State**: Next.js useRouter and useSearchParams

### Backend & Database

- **ORM**: Prisma 7.8+ with SQLite (dev), PostgreSQL (prod)
- **Authentication**: NextAuth.js v4 with OAuth support
- **API Structure**: Versioned REST API (/api/v1, /api/v2)
- **Validation**: Zod schemas for runtime type safety
- **Password Hashing**: bcryptjs with 12 salt rounds

### AI Integration

- **Providers**: OpenAI, Anthropic, Google AI
- **Streaming**: Server-Sent Events (SSE)
- **Tool Registry**: Pluggable system for AI capabilities
- **Prompt Templates**: Centralized system prompt management
- **Cost Calculation**: Token counting per provider

### Testing & Quality

- **Unit Tests**: Vitest with React Testing Library
- **Test Environment**: jsdom
- **Coverage**: v8 provider with HTML reporting
- **Linting**: ESLint 9 with Next.js config
- **Type Checking**: TypeScript strict mode
- **CI/CD**: GitHub Actions

### DevOps & Infrastructure

- **Containerization**: Docker with multi-stage builds (Dockerfile, Dockerfile.dev)
- **Container Orchestration**: Docker Compose (docker-compose.yml, docker-compose.prod.yml)
- **Deployment**: Docker, Vercel, or self-hosted
- **Monitoring**: Sentry integration for error tracking
- **Analytics**: Optional Google Analytics integration
- **Build Optimization**: Turbopack with filesystem caching

### Development Tools

- **Package Scripts**: Bun or npm/yarn
- **Environment Variables**: Zod schema validation
- **Database CLI**: Prisma CLI
- **Hot Reload**: Fast Refresh for development
- **Build Output**: Standalone output for Docker deployment

---

## Folder & File Structure

### Root Level Structure

```
agentforge/
├── docs/                      # Project documentation
│   ├── ARCHITECTURE.md       # Architecture overview
│   ├── API.md                # API documentation
│   ├── CONTRIBUTING.md       # Contribution guidelines
│   ├── DEPLOYMENT.md         # Deployment guide
│   └── SECURITY.md           # Security guidelines
├── docker/                    # Docker configuration
│   ├── Dockerfile            # Production build
│   ├── Dockerfile.dev        # Development build
│   ├── docker-compose.yml    # Development compose
│   └── docker-compose.prod.yml # Production compose
├── prisma/                    # Database configuration
│   ├── schema.prisma         # Database schema
│   └── prisma.config.ts      # Prisma configuration
├── public/                    # Static assets
├── scripts/                   # Utility scripts
│   ├── seed.ts               # Database seeding
│   └── setup.ts              # Initial setup script
├── src/                       # Source code
├── instruction.md            # THIS FILE - development instructions
├── package.json              # Dependencies and scripts
├── next.config.ts            # Next.js configuration
├── tsconfig.json             # TypeScript configuration
├── vitest.config.ts          # Vitest configuration
├── eslint.config.mjs         # ESLint configuration
└── README.md                 # Project README
```

### Source Code Structure

```
src/
├── app/                       # Next.js App Router
│   ├── (auth)/               # Auth route group
│   │   ├── login/            # Login page
│   │   └── register/         # Registration page
│   ├── (dashboard)/          # Dashboard route group
│   │   ├── dashboard/        # Dashboard page
│   │   ├── projects/         # Projects pages
│   │   ├── ai/               # AI Chat pages
│   │   └── settings/         # Settings pages
│   ├── api/                  # API routes
│   │   ├── v1/               # v1 endpoints
│   │   │   ├── projects/     # Project endpoints
│   │   │   ├── ai/           # AI endpoints
│   │   │   └── health/       # Health check
│   │   └── v2/               # v2 endpoints (future)
│   ├── layout.tsx            # Root layout
│   ├── page.tsx              # Home page
│   ├── error.tsx             # Error boundary
│   ├── not-found.tsx         # 404 page
│   └── globals.css           # Global styles
│
├── components/               # React components
│   ├── ui/                   # shadcn/ui components
│   │   ├── button.tsx
│   │   ├── dialog.tsx
│   │   ├── dropdown-menu.tsx
│   │   └── ... (other shadcn components)
│   ├── layouts/              # Layout components
│   │   ├── auth-layout.tsx   # Auth page layout
│   │   ├── dashboard-layout.tsx # Dashboard layout
│   │   ├── header.tsx        # Header component
│   │   ├── sidebar.tsx       # Sidebar component
│   │   └── footer.tsx        # Footer component
│   ├── shared/               # Shared components
│   │   ├── confirm-dialog.tsx
│   │   ├── data-table.tsx
│   │   ├── empty-state.tsx
│   │   ├── error-state.tsx
│   │   ├── loading.tsx
│   │   ├── user-menu.tsx
│   │   └── theme-toggle.tsx
│   └── providers/            # Context providers
│       ├── app-provider.tsx  # Root provider
│       ├── query-provider.tsx # TanStack Query
│       ├── theme-provider.tsx # Theme context
│       └── toast-provider.tsx # Toast notifications
│
├── features/                 # Feature modules
│   ├── auth/                 # Authentication feature
│   │   ├── types/index.ts    # TypeScript types
│   │   ├── schemas/          # Zod schemas
│   │   ├── constants/        # Constants
│   │   ├── components/       # UI components
│   │   ├── hooks/            # React hooks
│   │   ├── services/         # Business logic
│   │   ├── repositories/     # Data access
│   │   ├── permissions/      # Access control
│   │   ├── tests/            # Unit tests
│   │   └── index.ts          # Barrel export
│   ├── dashboard/            # Dashboard feature
│   ├── projects/             # Projects feature
│   ├── ai-chat/              # AI Chat feature
│   ├── notifications/        # Notifications feature
│   └── settings/             # Settings feature
│
├── services/                 # Shared services
│   ├── ai/                   # AI integration
│   │   ├── providers/        # AI provider implementations
│   │   ├── tools/            # AI tool registry
│   │   ├── prompts/          # System prompts
│   │   └── utils/            # AI utilities
│   └── ... (other services)
│
├── config/                   # Configuration files
│   ├── env.ts                # Environment variables
│   ├── auth.ts               # Auth configuration
│   ├── ai.ts                 # AI configuration
│   ├── database.ts           # Database configuration
│   └── site.ts               # Site configuration
│
├── lib/                      # Utility libraries
│   ├── db.ts                 # Prisma client singleton
│   ├── logger.ts             # Logging utility
│   └── utils.ts              # General utilities
│
├── hooks/                    # Shared React hooks
│   ├── use-mobile.ts         # Mobile detection hook
│   └── ... (other hooks)
│
├── utils/                    # Utility functions
│   ├── api.ts                # API utilities
│   ├── cn.ts                 # Class name merging
│   ├── format.ts             # Formatting utilities
│   ├── validation.ts         # Validation utilities
│   ├── security.ts           # Security utilities
│   └── index.ts              # Barrel export
│
├── constants/                # Application constants
│   ├── errors.ts             # Error definitions
│   ├── regex.ts              # Regular expressions
│   └── index.ts              # Barrel export
│
├── schemas/                  # Shared Zod schemas
│   └── common.ts             # Common schemas
│
├── types/                    # Shared TypeScript types
│   ├── index.ts              # Main types
│   └── next-auth.d.ts        # NextAuth type extensions
│
├── server/                   # Server-only code
│   ├── api/                  # API utilities
│   ├── auth/                 # Auth configuration
│   ├── middleware/           # Middleware functions
│   └── ... (other server utilities)
│
├── store/                    # Zustand stores
│   ├── auth-store.ts         # Auth state
│   ├── ui-store.ts           # UI state
│   └── index.ts              # Barrel export
│
├── tests/                    # Test configuration
│   └── setup.ts              # Vitest setup
│
└── instrumentation.ts        # Next.js instrumentation
```

### Feature Module Template

Each feature should follow this structure:

```
features/<feature>/
├── types/
│   └── index.ts             # Feature types and interfaces
├── schemas/
│   ├── create.ts            # Create validation schema
│   ├── update.ts            # Update validation schema
│   └── index.ts             # Barrel export
├── constants/
│   └── index.ts             # Feature constants
├── repositories/
│   └── <feature>.repository.ts # Data access layer
├── services/
│   └── <feature>.service.ts    # Business logic layer
├── permissions/
│   └── <feature>-permissions.ts # Access control
├── components/
│   ├── <feature>-list.tsx      # List component
│   ├── <feature>-form.tsx      # Form component
│   ├── <feature>-detail.tsx    # Detail component
│   └── index.ts                # Barrel export
├── hooks/
│   ├── use-<feature>-list.ts   # TanStack Query hook
│   ├── use-<feature>-detail.ts # Detail hook
│   └── index.ts                # Barrel export
├── tests/
│   ├── <feature>.service.test.ts
│   └── <feature>.repository.test.ts
└── index.ts                 # Barrel export
```

---

## Coding Standards

### TypeScript

- **Strict Mode**: Always enabled (`"strict": true`)
- **Type Safety**: No `any` types; use `unknown` or concrete types
- **Explicit Return Types**: All exported functions must have explicit return types
- **Interfaces vs Types**: Use `interface` for object shapes, `type` for unions/intersections
- **Generics**: Use for reusable, type-safe abstractions
- **Null Safety**: Enable strict null checks; handle nulls explicitly

**Example:**

```typescript
// ✅ Good
export function getUserById(id: string): Promise<User | null> {
  return db.user.findUnique({ where: { id } });
}

interface UserProps {
  user: User;
  onSelect: (user: User) => void;
}

// ❌ Bad
export function getUserById(id: any): any {
  return db.user.findUnique({ where: { id } });
}
```

### Component Patterns

- **Functional Components**: Use React functional components with hooks
- **Client Directives**: Use `"use client"` for interactive components
- **Server Components**: Default to Server Components when possible
- **Props Typing**: Always type component props with interfaces
- **Children Typing**: Use `React.ReactNode` for children props
- **Memoization**: Use React.memo for expensive components
- **Lazy Loading**: Code split large components with React.lazy

**Example:**

```typescript
// ✅ Good
"use client";

import React from "react";

interface ButtonProps {
  label: string;
  onClick: () => void;
  disabled?: boolean;
}

export const Button = React.memo(function Button({
  label,
  onClick,
  disabled = false,
}: ButtonProps) {
  return (
    <button onClick={onClick} disabled={disabled}>
      {label}
    </button>
  );
});
```

### API Route Patterns

- **Versioning**: All endpoints use `/api/v1` or `/api/v2`
- **Methods**: Use appropriate HTTP methods (GET, POST, PUT, DELETE, PATCH)
- **Validation**: Validate request body with Zod before processing
- **Error Handling**: Return standardized error responses
- **Response Format**: Consistent JSON response structure
- **Authentication**: Check session and permissions at route level
- **Type Safety**: Type request and response data

**Example:**

```typescript
import { z } from "zod";
import { getServerSession } from "next-auth";
import type { NextRequest } from "next/server";

const createProjectSchema = z.object({
  name: z.string().min(1).max(100),
  description: z.string().min(1).max(500),
});

export async function POST(request: NextRequest) {
  const session = await getServerSession();
  if (!session?.user) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const data = createProjectSchema.parse(body);
    
    const project = await projectService.create(data, session.user.id);
    return Response.json({ data: project }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return Response.json(
        { error: "Validation failed", details: error.errors },
        { status: 400 }
      );
    }
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}
```

### Feature Service Patterns

- **Single Responsibility**: Each service handles one domain
- **Dependency Injection**: Pass dependencies as parameters
- **Error Handling**: Throw descriptive errors with context
- **Logging**: Log important operations (info, warn, error levels)
- **Type Safety**: Type all parameters and returns
- **Testability**: Write testable, pure functions where possible

**Example:**

```typescript
export class ProjectService {
  constructor(private db: typeof prisma) {}

  async create(
    data: CreateProjectInput,
    userId: string
  ): Promise<Project> {
    const project = await this.db.project.create({
      data: {
        ...data,
        ownerId: userId,
      },
    });

    logger.info(`Project created: ${project.id}`, { userId, projectId: project.id });
    return project;
  }

  async getById(id: string, userId: string): Promise<Project> {
    const project = await this.db.project.findUnique({
      where: { id },
    });

    if (!project) {
      throw new NotFoundError(`Project ${id} not found`);
    }

    if (!canViewProject(project, userId)) {
      throw new ForbiddenError("Insufficient permissions");
    }

    return project;
  }
}
```

### Repository Pattern

- **Data Access Layer**: Abstract Prisma queries into repositories
- **Query Methods**: Create semantic methods (findById, findMany, create, update, delete)
- **Filtering**: Support filtering, sorting, pagination at repository level
- **Type Safety**: Type all inputs and outputs
- **No Business Logic**: Keep repositories focused on data access

**Example:**

```typescript
export class ProjectRepository {
  constructor(private db: typeof prisma) {}

  async findById(id: string): Promise<Project | null> {
    return this.db.project.findUnique({
      where: { id },
      include: { owner: true, members: true },
    });
  }

  async findMany(filter: ProjectFilter): Promise<Project[]> {
    return this.db.project.findMany({
      where: {
        organizationId: filter.orgId,
        status: filter.status,
        ...(filter.search && {
          name: { contains: filter.search },
        }),
      },
      skip: (filter.page - 1) * filter.limit,
      take: filter.limit,
      orderBy: { [filter.sortBy]: filter.sortOrder },
    });
  }

  async create(data: CreateProjectInput): Promise<Project> {
    return this.db.project.create({ data });
  }
}
```

### Error Handling

- **Custom Error Classes**: Extend Error for domain-specific errors
- **Error Messages**: Clear, actionable error messages
- **Error Logging**: Log errors with full context
- **Error Responses**: Consistent error response format
- **Error Recovery**: Provide recovery suggestions where possible

**Example:**

```typescript
export class NotFoundError extends Error {
  constructor(resource: string, id?: string) {
    super(
      id
        ? `${resource} with id ${id} not found`
        : `${resource} not found`
    );
    this.name = "NotFoundError";
  }
}

export class ForbiddenError extends Error {
  constructor(message = "Access denied") {
    super(message);
    this.name = "ForbiddenError";
  }
}

export class ValidationError extends Error {
  constructor(public details: Record<string, string[]>) {
    super("Validation failed");
    this.name = "ValidationError";
  }
}
```

### Naming Conventions

- **Files**: Kebab-case for files (e.g., `user-service.ts`, `project-list.tsx`)
- **Components**: PascalCase for React components
- **Functions**: camelCase for functions and variables
- **Constants**: UPPER_SNAKE_CASE for constants
- **Types/Interfaces**: PascalCase for types and interfaces
- **Exports**: Use barrel exports (index.ts) for modules

**Example:**

```typescript
// user-types.ts
export interface User {
  id: string;
  email: string;
}

// user-service.ts
export const USER_ROLES = ["admin", "manager", "user"] as const;

export class UserService {
  async getUserById(id: string): Promise<User | null> { ... }
}

// user-list.tsx
export const UserList: React.FC<UserListProps> = ({ users }) => { ... };
```

### Code Organization

- **Imports**: Organize imports (Node → External → Internal)
- **Single Export**: One default export per file when possible
- **Barrel Exports**: Use index.ts for module exports
- **File Size**: Keep files under 500 lines (refactor if larger)
- **Function Size**: Keep functions under 50 lines when possible
- **Complexity**: Limit cyclomatic complexity to < 10

**Example:**

```typescript
// Correct import order
import path from "path";

import { z } from "zod";
import { prisma } from "@/lib/db";

import { logger } from "@/lib/logger";
import type { Project } from "@/features/projects/types";
```

---

## API Design Guidelines

### Versioning Strategy

- **Current Version**: `/api/v1` (stable, production)
- **Future Version**: `/api/v2` (in development)
- **Deprecation**: Maintain previous versions for 6+ months before removal
- **Breaking Changes**: Require major version bump

### Endpoint Conventions

```
GET    /api/v1/<resource>           # List with pagination/filtering
GET    /api/v1/<resource>/:id       # Get single resource
POST   /api/v1/<resource>           # Create new resource
PUT    /api/v1/<resource>/:id       # Full update
PATCH  /api/v1/<resource>/:id       # Partial update
DELETE /api/v1/<resource>/:id       # Delete resource
```

### Query Parameters

- **Pagination**: `page` (default: 1), `limit` (default: 10, max: 100)
- **Filtering**: `filter=<field>:<value>` or specific field names
- **Sorting**: `sortBy=<field>`, `sortOrder=asc|desc`
- **Search**: `search=<query>` for full-text search
- **Expansion**: `include=<relations>` to include related data

**Example:**

```
GET /api/v1/projects?page=1&limit=20&status=active&sortBy=createdAt&sortOrder=desc&search=my
```

### Response Format

**Success Response (200-299):**
```json
{
  "data": { /* resource or array */ },
  "meta": {
    "page": 1,
    "limit": 10,
    "total": 100,
    "totalPages": 10
  }
}
```

**Error Response (4xx-5xx):**
```json
{
  "error": "Error message",
  "code": "ERROR_CODE",
  "details": { /* optional context */ },
  "timestamp": "2025-01-01T00:00:00.000Z"
}
```

### HTTP Status Codes

- `200 OK`: Successful GET/PUT/PATCH
- `201 Created`: Successful POST with resource creation
- `204 No Content`: Successful DELETE
- `400 Bad Request`: Invalid input or validation error
- `401 Unauthorized`: Missing or invalid authentication
- `403 Forbidden`: Authenticated but insufficient permissions
- `404 Not Found`: Resource not found
- `409 Conflict`: Resource conflict (e.g., duplicate unique field)
- `422 Unprocessable Entity`: Semantic validation error
- `429 Too Many Requests`: Rate limit exceeded
- `500 Internal Server Error`: Server error
- `503 Service Unavailable`: Temporary unavailability

### Rate Limiting

- **Unauthenticated**: 100 requests per minute per IP
- **Authenticated**: 1000 requests per minute per user
- **AI Endpoints**: 50 requests per minute per user
- **Response Headers**: Include `X-RateLimit-*` headers

---

## Database Schema & Rules

### Core Principles

- **Normalization**: 3NF database design
- **Soft Deletes**: Use `deletedAt` timestamp instead of hard deletes
- **Audit Trail**: Track creation and updates with timestamps
- **Type Safety**: Enum types for status/role fields
- **Constraints**: Unique constraints and foreign keys enforced
- **Indexes**: Strategic indexes on frequently queried columns

### Key Models

**User Model:**
```
- id (UUID, primary key)
- email (unique)
- name
- image
- emailVerified
- password (hashed)
- createdAt, updatedAt, deletedAt
- Relations: accounts, sessions, roles, memberships, projects
```

**Project Model:**
```
- id (UUID, primary key)
- name
- description
- status (active, archived, deleted)
- organizationId (FK)
- ownerId (FK to User)
- createdAt, updatedAt, deletedAt
- Relations: owner, members, organization
```

**Organization Model:**
```
- id (UUID, primary key)
- name
- description
- slug (unique)
- createdAt, updatedAt
- Relations: projects, members
```

**Role Model:**
```
- id (UUID, primary key)
- name (unique: super_admin, admin, manager, user)
- description
- permissions (JSON/string)
- createdAt, updatedAt
```

**UserRole Model (join table):**
```
- id (UUID, primary key)
- userId (FK)
- roleId (FK)
- Unique constraint: (userId, roleId)
```

**AuditLog Model:**
```
- id (UUID, primary key)
- userId (FK)
- resource (projects, users, etc.)
- action (create, update, delete)
- changes (JSON of what changed)
- createdAt
```

### Migration Rules

- **Reversible**: All migrations must be reversible
- **Backward Compatible**: Don't remove columns without deprecation period
- **Testing**: Test migrations in dev/staging before production
- **Naming**: Use semantic names (add_user_email_verification, rename_status_to_state)
- **Safety**: Use `prisma migrate dev` for local development
- **Production**: Use `prisma migrate deploy` for production

---

## Security Requirements

### Authentication

- **Password Hashing**: bcryptjs with 12 salt rounds minimum
- **Password Requirements**: Minimum 8 characters (configurable)
- **Password Reset**: Token-based with 1-hour expiration
- **Session Management**: Secure cookies with HttpOnly flag
- **Session Duration**: 30 days default (configurable)
- **Token Refresh**: Automatic refresh for OAuth tokens
- **Multi-Factor Auth**: 2FA support (TOTP) via authenticator apps

### Authorization

- **RBAC Model**: Role-based access control with permissions
- **Permission Levels**: super_admin > admin > manager > user
- **Principle of Least Privilege**: Grant minimum required permissions
- **Permission Checks**: Verify at route, API, and business logic levels
- **Resource-Level**: Implement owner/member-based access
- **Audit Trail**: Log all permission changes

### Data Protection

- **Input Validation**: Zod schemas on all API inputs
- **SQL Injection**: Parameterized queries via Prisma (no raw SQL)
- **XSS Prevention**: React auto-escaping, Content Security Policy headers
- **CSRF Protection**: Same-site cookies, CSRF tokens for mutations
- **Encryption**: HTTPS/TLS for all communications
- **Sensitive Data**: Encrypt API keys and secrets at rest
- **Data Masking**: Don't log sensitive data
- **Backup Security**: Encrypted backups, restricted access

### Infrastructure Security

- **HTTPS**: Required in production, enforced via headers
- **CORS**: Properly configured for known origins only
- **Rate Limiting**: Per-IP and per-user limits on sensitive endpoints
- **Monitoring**: Real-time error tracking with Sentry
- **Secrets Management**: Use environment variables, never hardcode secrets
- **Dependency Scanning**: Regular security audits of dependencies
- **Container Security**: Non-root user, minimal base images

### Security Headers

- **X-Content-Type-Options**: nosniff
- **X-Frame-Options**: DENY or SAMEORIGIN
- **X-XSS-Protection**: 1; mode=block
- **Strict-Transport-Security**: max-age=31536000; includeSubDomains
- **Content-Security-Policy**: Configured per application needs
- **Referrer-Policy**: strict-origin-when-cross-origin

---

## Performance Requirements

### Frontend Performance

- **Lighthouse Score**: Target 90+ in all categories
- **First Contentful Paint (FCP)**: < 1.8s
- **Largest Contentful Paint (LCP)**: < 2.5s
- **Cumulative Layout Shift (CLS)**: < 0.1
- **Time to Interactive (TTI)**: < 3.8s
- **Bundle Size**: < 200KB initial JS (gzipped)
- **Image Optimization**: Use Next.js Image component, WebP format

### Backend Performance

- **API Response Time**: p95 < 200ms, p99 < 500ms (excluding streaming)
- **Database Query Time**: < 100ms for 95% of queries
- **Connection Pool**: Max 20 connections per node, min 5
- **Memory Usage**: < 500MB at idle, < 1GB under load
- **Streaming**: First token within 500ms, 50+ tokens/sec throughput
- **Caching**: Implement aggressive caching where appropriate

### Optimization Strategies

- **Code Splitting**: Route-based splitting with React.lazy
- **Image Optimization**: Responsive images, lazy loading
- **CSS Optimization**: Tailwind CSS purging, critical CSS extraction
- **JS Optimization**: Tree shaking, minification, compression
- **API Caching**: TanStack Query with stale-while-revalidate
- **Database Optimization**: Proper indexing, query optimization
- **Connection Pooling**: Efficient database connections
- **CDN Usage**: Cache static assets on CDN
- **Compression**: Gzip/Brotli compression for responses

---

## UI/UX Guidelines

### Design System

- **Component Library**: shadcn/ui (based on Radix UI)
- **Color Scheme**: Light/dark mode support via next-themes
- **Spacing**: 4px grid system (Tailwind default)
- **Typography**: System fonts, semantic font sizes
- **Icons**: Lucide React for consistency
- **Animations**: Framer Motion for smooth transitions

### Accessibility (a11y)

- **WCAG 2.1 AA**: Minimum compliance level
- **Keyboard Navigation**: All interactive elements accessible via keyboard
- **Screen Readers**: Proper ARIA labels and roles
- **Color Contrast**: 4.5:1 ratio for text, 3:1 for UI components
- **Focus Management**: Visible focus indicators
- **Motion**: Respect `prefers-reduced-motion`
- **Form Labels**: All inputs have associated labels

### User Experience

- **Feedback**: Clear loading, error, and success states
- **Error Messages**: User-friendly, actionable error messages
- **Validation**: Real-time client-side validation
- **Navigation**: Clear information architecture, breadcrumbs
- **Forms**: Smart defaults, autofill support, helpful hints
- **Mobile**: Responsive design, touch-friendly targets (48x48px min)
- **Loading**: Skeleton screens, progressive enhancement

### Responsive Design

- **Mobile First**: Design for mobile, enhance for larger screens
- **Breakpoints**: Use Tailwind breakpoints (sm, md, lg, xl, 2xl)
- **Touch Targets**: 48x48px minimum for interactive elements
- **Viewport**: Meta viewport tag properly configured
- **Testing**: Test on multiple devices and orientations

---

## Testing Strategy

### Unit Tests

- **Coverage**: Minimum 80% for business logic, services, utilities
- **Framework**: Vitest with React Testing Library
- **Scope**: Test single functions/components in isolation
- **Mocking**: Mock dependencies, external APIs, database
- **Assertions**: Clear, focused assertions
- **File Location**: `.test.ts` or `.test.tsx` next to source

**Example:**

```typescript
import { describe, it, expect, vi } from "vitest";
import { UserService } from "./user.service";

describe("UserService", () => {
  it("should create a user with valid input", async () => {
    const db = { user: { create: vi.fn() } };
    const service = new UserService(db as any);
    
    await service.create({ email: "test@example.com", name: "Test" });
    
    expect(db.user.create).toHaveBeenCalledWith({
      data: { email: "test@example.com", name: "Test" },
    });
  });

  it("should throw ValidationError for invalid email", async () => {
    const db = { user: { create: vi.fn() } };
    const service = new UserService(db as any);
    
    await expect(
      service.create({ email: "invalid", name: "Test" })
    ).rejects.toThrow("ValidationError");
  });
});
```

### Integration Tests

- **Scope**: Test feature workflows end-to-end
- **Database**: Use test database or mock
- **APIs**: Test API routes with mocked auth
- **Coverage**: 50%+ coverage for main features
- **Example**: Test full project creation flow including permissions

### E2E Tests

- **Framework**: Playwright (planned)
- **Coverage**: Critical user journeys
- **Scope**: Full browser automation
- **Example**: Login → Create Project → Invite Members → Chat

### Testing Best Practices

- **Naming**: Describe what the test does (not "test 1")
- **Isolation**: Tests should not depend on each other
- **Assertions**: One assertion per test when possible
- **Setup/Teardown**: Clean up resources after each test
- **Mocking**: Mock external services, not internal logic
- **Snapshots**: Use sparingly for UI components

**Running Tests:**

```bash
# Run all tests
bun run test

# Watch mode
bun run test:watch

# Coverage report
bun run test:coverage

# Run specific test file
bun run test -- user.service.test.ts
```

---

## Deployment & Infrastructure

### Deployment Targets

1. **Docker (Recommended)**: Multi-container setup with Compose
2. **Vercel**: Zero-config Next.js deployment
3. **Self-Hosted**: Any Node.js hosting with Docker support
4. **Cloud Platforms**: AWS, Azure, Google Cloud, etc.

### Docker Deployment

**Development:**
```bash
docker compose up -d          # Start dev environment
docker compose logs -f app    # View logs
docker compose down           # Stop containers
```

**Production:**
```bash
docker compose -f docker/docker-compose.prod.yml up -d
docker compose exec app prisma migrate deploy
docker compose exec app bun run seed  # If needed
```

### Environment-Specific Configs

**Development (.env.local):**
- SQLite database
- NextAuth secret (any value)
- Optional: AI provider keys
- Optional: OAuth credentials

**Production (.env.production):**
- PostgreSQL database with connection pooling
- Secure NextAuth secret (32+ chars)
- All AI provider API keys
- OAuth credentials
- Sentry DSN for error tracking
- Analytics tracking ID

### Health Checks

- **Endpoint**: `GET /api/health`
- **Response**: `{ status: "ok", uptime: <seconds> }`
- **Interval**: Every 30 seconds
- **Timeout**: 5 seconds

### Monitoring & Logging

- **Error Tracking**: Sentry integration
- **Log Aggregation**: Structured logging to stdout
- **Performance Monitoring**: Track API response times
- **Health Alerts**: Alert on service degradation
- **Dashboard**: Grafana or cloud provider dashboard

---

## Environment Variables

### Required Variables

```env
# Node environment
NODE_ENV=production

# Database
DATABASE_URL=postgresql://user:password@host:5432/agentforge

# NextAuth
NEXTAUTH_SECRET=your-production-secret-min-32-chars
NEXTAUTH_URL=https://your-domain.com
```

### Optional Variables

```env
# OAuth Providers
GITHUB_CLIENT_ID=
GITHUB_CLIENT_SECRET=
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=

# AI Providers
OPENAI_API_KEY=
ANTHROPIC_API_KEY=
CUSTOM_AI_API_KEY=
CUSTOM_AI_BASE_URL=

# Monitoring
SENTRY_DSN=
NEXT_PUBLIC_SENTRY_DSN=

# Analytics
NEXT_PUBLIC_ANALYTICS_ID=

# App URLs
NEXT_PUBLIC_APP_URL=https://your-domain.com
```

### Validation

All environment variables are validated at startup using Zod schema in `src/config/env.ts`. Invalid configuration will cause:
- **Production**: Fatal error, application stops
- **Development**: Warning logged, defaults used where possible

### Loading Priority

1. Environment files (`.env`, `.env.local`, `.env.production`)
2. Environment variables from host
3. Defaults in configuration files

---

## Error Handling Standards

### Error Classification

**Validation Errors (400):**
```typescript
throw new ValidationError({
  email: ["Invalid email format"],
  name: ["Name is required"],
});
```

**Not Found Errors (404):**
```typescript
throw new NotFoundError("Project", projectId);
```

**Unauthorized Errors (401):**
```typescript
throw new UnauthorizedError("Authentication required");
```

**Forbidden Errors (403):**
```typescript
throw new ForbiddenError("Insufficient permissions");
```

**Server Errors (500):**
```typescript
logger.error("Database connection failed", { error });
throw new InternalError("A system error occurred");
```

### Error Response Format

```json
{
  "error": "Validation failed",
  "code": "VALIDATION_ERROR",
  "details": {
    "email": ["Invalid email format"],
    "password": ["Must be at least 8 characters"]
  },
  "timestamp": "2025-01-01T12:00:00.000Z"
}
```

### Global Error Handler

Implement error handling middleware to:
- Catch all thrown errors
- Log with context
- Return standardized error response
- Expose safe error messages to client
- Never expose sensitive details (stack traces, internal errors)

---

## Logging & Monitoring

### Logging Levels

- **ERROR**: Failed operations, exceptions, data inconsistencies
- **WARN**: Deprecated features, non-critical issues, unexpected states
- **INFO**: Significant operations (create, update, delete, auth)
- **DEBUG**: Detailed diagnostic information (function calls, query plans)
- **TRACE**: Most verbose, data values (disable in production)

### Structured Logging

Log as JSON with consistent schema:

```typescript
logger.info("Project created", {
  userId: session.user.id,
  projectId: project.id,
  projectName: project.name,
  organizationId: project.organizationId,
  timestamp: new Date().toISOString(),
});

logger.error("Payment processing failed", {
  userId: user.id,
  orderId: order.id,
  errorCode: error.code,
  errorMessage: error.message,
  amount: order.total,
});
```

### What to Log

✅ **Do Log:**
- Successful transactions (create, update, delete)
- Authentication events (login, logout, password reset)
- Authorization decisions (access granted/denied)
- Error conditions with full context
- Performance metrics (slow queries, timeouts)
- External API calls (request, response, duration)

❌ **Don't Log:**
- Passwords or API keys
- Credit card numbers or PII
- Full request/response bodies
- Unnecessary debug information

### Monitoring Metrics

- **Uptime**: % of time application is available
- **Error Rate**: % of requests resulting in errors
- **Response Time**: p50, p95, p99 latency
- **Throughput**: Requests per second
- **Database Performance**: Query duration, connection pool status
- **Resource Usage**: CPU, memory, disk I/O
- **AI Usage**: Tokens used, cost per provider, success rate

---

## Documentation Standards

### Code Comments

- **When to Comment**: Complex logic, non-obvious decisions, important notes
- **Style**: Clear, concise, imperative mood
- **Avoid**: Redundant comments that repeat code

**Example:**

```typescript
// ✅ Good
// Retry failed requests with exponential backoff
async function retryWithBackoff(fn, maxRetries = 3) {
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fn();
    } catch (error) {
      // Don't retry on client errors
      if (error.status >= 400 && error.status < 500) {
        throw error;
      }
      await delay(Math.pow(2, i) * 100);
    }
  }
}

// ❌ Bad
// This function does something
function foo(bar) {
  let x = bar; // Set x to bar
  return x;    // Return x
}
```

### File Headers

Large or complex files should include a header comment:

```typescript
/**
 * Project Service
 * 
 * Handles project CRUD operations, permissions, and team management.
 * 
 * @dependencies {ProjectRepository} for data access
 * @dependencies {AuditService} for change tracking
 * 
 * @exports {ProjectService}
 */
```

### JSDoc for Public APIs

Document exported functions and types:

```typescript
/**
 * Create a new project
 * 
 * @param data - Project creation data
 * @param userId - ID of user creating the project
 * @returns Created project
 * @throws {ValidationError} if data is invalid
 * @throws {ForbiddenError} if user lacks permissions
 */
export async function createProject(
  data: CreateProjectInput,
  userId: string
): Promise<Project> {
  // implementation
}
```

### README Standards

- Project overview and purpose
- Quick start guide
- Installation instructions
- Usage examples
- API reference
- Contributing guidelines
- License information

### API Documentation

- Document all endpoints in `docs/API.md`
- Include request/response examples
- Document query parameters and filters
- Document error codes and meanings
- Update when endpoints change

---

## Git Workflow

### Branch Naming

- `feat/<feature-name>` - New features
- `fix/<bug-description>` - Bug fixes
- `docs/<doc-name>` - Documentation
- `refactor/<component-name>` - Code refactoring
- `test/<test-name>` - Tests
- `chore/<task>` - Build, deps, config changes

### Commit Messages

Follow [Conventional Commits](https://www.conventionalcommits.org/):

```
type(scope): description

feat(projects): add project filtering by status
fix(auth): resolve session expiration edge case
docs(api): update project endpoint documentation
refactor(ai): extract provider factory pattern
test(projects): add project service unit tests
```

### Pull Request Process

1. Create feature branch from `main` or `develop`
2. Make focused, atomic commits
3. Add/update tests for changes
4. Ensure tests pass: `bun run test`
5. Ensure linting passes: `bun run lint`
6. Write clear PR description with context
7. Request review from team
8. Address feedback
9. Squash commits if requested
10. Merge after approval

### Commit Guidelines

- **Single Concern**: One logical change per commit
- **Clear Messages**: Describe why, not just what
- **Atomic**: Commits should be independent and compilable
- **Testing**: Each commit should pass tests
- **Size**: Keep commits reasonably sized (500 lines max)

**Example Good Commit:**

```
feat(projects): add status filtering to project list

- Add status query parameter to GET /api/v1/projects
- Add StatusFilter component for UI filtering
- Update ProjectRepository.findMany to support status filter
- Add validation tests for status values

Closes #123
```

---

## Third-Party Integrations

### AI Providers

**Supported Providers:**
- OpenAI (GPT-4o, GPT-4-turbo, GPT-4o-mini)
- Anthropic (Claude Sonnet 4, Claude 3 Haiku)
- Google AI (Gemini 2.0 Flash, Gemini 1.5 Pro)

**Configuration:**
- Environment variables: `OPENAI_API_KEY`, `ANTHROPIC_API_KEY`
- Default provider configured in `src/config/ai.ts`
- Per-request provider override support

### Authentication Providers

**OAuth Providers:**
- Google OAuth (configured in `.env`)
- GitHub OAuth (configured in `.env`)
- Credentials (email/password)

**Configuration:**
- Environment variables: `GOOGLE_CLIENT_ID`, `GITHUB_CLIENT_ID`
- Provider config in `src/server/auth/config`

### Error Tracking

**Sentry Integration:**
- Optional error tracking and monitoring
- Configure via `SENTRY_DSN` environment variable
- Automatic error capture in production
- Performance monitoring available

### Analytics

**Google Analytics:**
- Optional usage analytics
- Configure via `NEXT_PUBLIC_ANALYTICS_ID`
- Tracks page views, custom events
- Privacy-respecting configuration

### Future Integrations

- Email (SMTP or service)
- Payments (Stripe)
- File Storage (S3, Google Cloud Storage)
- Webhooks and integrations
- Custom AI providers

---

## Project Constraints

### Technical Constraints

- **Node.js**: Minimum v20 required
- **Bun**: v1.2+ recommended for package management
- **Browser Support**: Modern browsers (Chrome, Firefox, Safari, Edge latest 2 versions)
- **Database**: PostgreSQL required for production (SQLite for dev)
- **API Rate Limits**: Enforce documented limits to prevent abuse
- **Deployment**: Docker-based deployment recommended

### Business Constraints

- **Single Tenancy per Instance**: Currently not multi-tenant (planned)
- **AI Provider Costs**: Pass through costs to users (billing planned)
- **Data Retention**: 90-day default for logs and analytics
- **Compliance**: GDPR compliance required in EU
- **Support**: Community support via GitHub issues

### Performance Constraints

- **API Response Time**: Must stay under 200ms p95
- **Database Connections**: Limited by connection pooling (20 max per node)
- **Concurrent Users**: Test with 1000+ concurrent users
- **Request Size**: 10MB max request body

### Security Constraints

- **HTTPS Only**: Required for production
- **Session Duration**: 30 days default expiration
- **Password**: Minimum 8 characters, bcryptjs hashing
- **API Keys**: Rotate monthly minimum
- **Secrets**: Never commit secrets to version control

### Scalability Planning

**Current:** Single server deployment
**Growth Target:** Multi-region deployment capability
**Future:** Full multi-tenancy support with tenant isolation

---

## Skills Integration

AgentForge comes pre-configured with 30+ AI agent skills from [skills.sh](https://skills.sh/). These skills extend the AI's capabilities and assist development.

### Using Skills

**List Available Skills:**
```bash
npx skills list
```

**Find Skills for a Task:**
```bash
npx skills find "feature you need"
```

**Install a Skill:**
```bash
npx skills install <skill-id>
```

**Example Skills:**

| Skill | Purpose | When to Use |
|-------|---------|------------|
| `nextjs-app-router-patterns` | Next.js 16 best practices | Building pages, routes, layouts |
| `shadcn-ui` | UI component patterns | Building components, forms |
| `prisma-client-api` | Database queries | Writing data access code |
| `javascript-testing-patterns` | Testing strategies | Writing tests |
| `stripe-payments` | Payment integration | Implementing billing (planned) |
| `e2e-testing-patterns` | End-to-end testing | Testing critical flows |

### When to Consult Skills

Before implementation, check if there's a relevant skill:

1. **Architecture Decisions**: Check `nextjs-app-router-patterns`, `project-setup-info-local`
2. **UI Implementation**: Check `shadcn-ui`, `nextjs-react-typescript`
3. **Database Work**: Check `prisma-client-api`, `prisma-database-setup`
4. **Authentication**: Check `nextauth-authentication`, `two-factor-authentication-best-practices`
5. **Testing**: Check `javascript-testing-patterns`, `e2e-testing-patterns`
6. **Payment Processing**: Check `stripe-payments`
7. **Media/Images**: Check `ai-image-generation`
8. **Security**: Check skills in security category

### Skill Best Practices

- ✅ Read skill documentation before implementation
- ✅ Follow patterns established by skills
- ✅ Use skills to validate architectural decisions
- ✅ Keep skills updated with `npx skills update`
- ❌ Don't ignore skill recommendations
- ❌ Don't use outdated skill patterns
- ❌ Don't override skill conventions without reason

---

## Decision Making & Assumptions

### When Requirements Are Unclear

If any requirement is unclear or missing, the AI should:

1. **Document the Assumption**: Add to this file under the relevant section
2. **Reason About It**: Provide rationale based on project context
3. **Proceed**: Implement based on the documented assumption
4. **Review**: Request feedback on the assumption during code review

### Example Assumption Documentation

```markdown
## Assumption: Project Soft Deletes

**Decision**: All deletions use soft deletes with `deletedAt` timestamp

**Rationale**: 
- Enables audit trail and undo functionality
- Allows recovery of accidentally deleted data
- Provides data retention for compliance
- Standard for enterprise applications

**Implementation**: Add `deletedAt` field to all user-modifiable models

**Review Needed**: Confirm soft delete strategy in project kickoff
```

---

## Getting Started

### First Time Setup

```bash
# Clone repository
git clone <repo-url>
cd agentforge

# Run setup script
bun run setup

# Start development server
bun run dev

# Open browser
# Navigate to http://localhost:3000
```

### Development Commands

```bash
# Start development server
bun run dev

# Run tests
bun run test

# Watch tests
bun run test:watch

# Lint code
bun run lint

# Build for production
bun run build

# Start production server
bun run start

# Database commands
bun run db:push          # Push schema changes
bun run db:migrate       # Create migration
bun run db:generate      # Generate Prisma client
```

### Quick Reference

| Task | Command |
|------|---------|
| Start dev | `bun run dev` |
| Run tests | `bun run test` |
| Check code quality | `bun run lint` |
| Build | `bun run build` |
| Create DB migration | `bun run db:migrate` |
| Seed database | `bun run seed` |
| Deploy with Docker | `docker compose -f docker/docker-compose.prod.yml up -d` |

---

## Checklist for Feature Implementation

Before implementing any feature, complete this checklist:

- [ ] Read entire `instruction.md` (or relevant sections)
- [ ] Check if a skill exists for this feature
- [ ] Define clear acceptance criteria
- [ ] Design database schema changes (if needed)
- [ ] Plan API endpoints and request/response format
- [ ] Create Zod validation schemas
- [ ] Plan error handling and recovery
- [ ] Plan testing strategy
- [ ] Write component/service stubs
- [ ] Implement business logic with tests
- [ ] Implement UI components
- [ ] Test end-to-end workflow
- [ ] Write documentation
- [ ] Ensure logging and monitoring
- [ ] Code review and feedback
- [ ] Update `instruction.md` if assumptions changed

---

## Support & Questions

This document is a living document and should be updated as the project evolves.

**To Update This Document:**
1. Make the change
2. Document the rationale
3. Share with team for feedback
4. Commit with clear message: `docs(instruction): update [section]`

**To Ask Questions:**
1. Check if guidance exists in this document
2. Search existing code for patterns
3. Check relevant skill documentation
4. Ask in team discussions with context

---

**Last Updated**: January 2025  
**Version**: 1.0  
**Owner**: Development Team  
**Status**: Active - Living Document
