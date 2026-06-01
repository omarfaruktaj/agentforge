# AgentForge Architecture

## Overview

AgentForge is an enterprise-grade AI agent platform built with Next.js 16, following a modular, feature-driven architecture. The application is designed for scalability, maintainability, and extensibility.

## Architecture Layers

```
┌─────────────────────────────────────────────────┐
│                    Presentation                  │
│  Pages (App Router) → Components → Hooks        │
├─────────────────────────────────────────────────┤
│                    Features                      │
│  Dashboard │ Projects │ AI Chat │ Notifications │
│  Auth      │ Settings │ ...                     │
├─────────────────────────────────────────────────┤
│                    Services                      │
│  AI Integration │ Auth │ Database               │
├─────────────────────────────────────────────────┤
│                  Infrastructure                  │
│  Prisma ORM │ NextAuth │ API Routes             │
│  Middleware  │ Providers │ Utils                 │
└─────────────────────────────────────────────────┘
```

## Directory Structure

```
src/
├── app/                          # Next.js App Router
│   ├── (dashboard)/              # Dashboard route group
│   │   ├── dashboard/            # Dashboard pages
│   │   ├── projects/             # Projects pages
│   │   ├── ai/                   # AI Chat pages
│   │   └── settings/             # Settings pages
│   ├── api/v1/                   # API routes (versioned)
│   │   ├── ai/chat/              # AI chat endpoint
│   │   ├── projects/             # Project CRUD endpoints
│   │   ├── dashboard/            # Dashboard data endpoints
│   │   └── notifications/        # Notification endpoints
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Root page (redirects to /dashboard)
│
├── components/
│   ├── ui/                       # shadcn/ui components
│   ├── layout/                   # Layout components (sidebar, etc.)
│   └── providers/                # React context providers
│
├── features/                     # Feature modules
│   ├── auth/                     # Authentication
│   ├── dashboard/                # Dashboard feature
│   ├── projects/                 # Projects feature (CRUD)
│   ├── ai-chat/                  # AI Chat feature
│   └── notifications/            # Notifications feature
│
├── services/                     # Shared services
│   └── ai/                       # AI integration layer
│       ├── providers/            # OpenAI, Anthropic, Google
│       ├── utils/                # Token counting, cost calculation
│       ├── tools/                # AI tool registry
│       └── prompts/              # System prompt templates
│
├── lib/                          # Shared utilities
│   ├── db.ts                     # Prisma client
│   └── utils.ts                  # Utility functions
│
└── hooks/                        # Shared React hooks
```

## Feature Module Structure

Each feature module follows a consistent pattern:

```
features/<feature>/
├── types/index.ts          # TypeScript interfaces & types
├── schemas/                # Zod validation schemas
├── constants/              # Feature-specific constants
├── repositories/           # Data access layer (Prisma)
├── services/               # Business logic layer
├── components/             # UI components
├── hooks/                  # React hooks (TanStack Query)
├── actions/                # Server actions
├── permissions/            # Permission checks
├── routes/                 # Route definitions
├── tests/                  # Unit tests
└── index.ts                # Barrel export
```

## Data Flow

### Request Flow (API)

```
Client → API Route → Service → Repository → Prisma → Database
                         ↑
                    Validation (Zod)
                    Permission Check
```

### Request Flow (Server Components)

```
Page (Server Component) → Service → Repository → Prisma → Database
```

### Request Flow (Client Components)

```
Component → Hook (TanStack Query) → API Route → Service → Repository → Prisma → Database
```

## AI Integration Layer

The AI service layer provides a unified interface for multiple AI providers:

- **Provider Factory**: Creates provider instances based on configuration
- **Provider Interface**: Common API for text generation, object generation, and streaming
- **Tool Registry**: Pluggable tool system for AI agent capabilities
- **Prompt Templates**: Centralized system prompt management
- **Cost Calculator**: Token usage and cost tracking per provider/model

### Supported Providers

| Provider | Models | Streaming | Object Generation |
|----------|--------|-----------|-------------------|
| OpenAI   | GPT-4o, GPT-4o-mini, GPT-4-turbo | ✅ | ✅ |
| Anthropic | Claude Sonnet 4, Claude 3 Haiku | ✅ | ✅ |
| Google   | Gemini 2.0 Flash, Gemini 1.5 Pro | ✅ | ✅ |

## State Management

- **Server State**: TanStack Query for data fetching, caching, and synchronization
- **Client State**: React useState/useReducer for local component state
- **Form State**: React Hook Form + Zod for form validation
- **URL State**: Next.js router for navigation and query parameters

## Authentication & Authorization

- **Authentication**: NextAuth.js v4 with multiple OAuth providers
- **Authorization**: Role-based access control (RBAC)
  - Super Admin → Full system access
  - Admin → Organization management
  - Manager → Project management
  - User → Read access with limited write

## Database

- **ORM**: Prisma with SQLite (development), PostgreSQL (production)
- **Migrations**: Prisma Migrate for schema evolution
- **Seeding**: Automated seed scripts for development data

## Key Design Decisions

1. **Feature-Driven Architecture**: Features are self-contained modules with clear boundaries
2. **Repository Pattern**: Data access is abstracted through repositories for testability
3. **Service Layer**: Business logic is separated from data access and presentation
4. **API Versioning**: All API routes are versioned (`/api/v1/`) for backward compatibility
5. **Streaming First**: AI features use streaming responses for real-time feedback
6. **Type Safety**: End-to-end TypeScript with Zod validation at API boundaries
