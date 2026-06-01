# Contributing to AgentForge

Thank you for your interest in contributing to AgentForge! This guide will help you get started with the development process.

## Getting Started

### Prerequisites

- **Bun** >= 1.2 (recommended runtime)
- **Node.js** >= 20
- **Git**

### Setup

1. Fork and clone the repository
```bash
git clone https://github.com/your-username/agentforge.git
cd agentforge
```

2. Run the setup script
```bash
bun run setup
```

3. Start the development server
```bash
bun run dev
```

## Development Workflow

### Branch Naming

- `feat/feature-name` - New features
- `fix/bug-description` - Bug fixes
- `docs/documentation-update` - Documentation changes
- `refactor/component-name` - Code refactoring
- `test/test-description` - Test additions/updates

### Commit Messages

We follow [Conventional Commits](https://www.conventionalcommits.org/):

```
type(scope): description

feat(projects): add project filtering by status
fix(auth): resolve session expiration edge case
docs(api): update project endpoint documentation
refactor(ai): extract provider factory pattern
test(projects): add project service unit tests
```

### Pull Request Process

1. Create a feature branch from `develop`
2. Make your changes with clear, focused commits
3. Add/update tests for your changes
4. Ensure all tests pass: `bun run test`
5. Ensure linting passes: `bun run lint`
6. Open a PR against `develop` with a clear description

## Code Style

### TypeScript

- Use strict TypeScript with proper typing
- Avoid `any` types; use `unknown` when type is truly unknown
- Use interfaces for object shapes, types for unions/intersections
- Prefer explicit return types for exported functions

### Components

- Use functional components with hooks
- Follow the `"use client"` / `"use server"` directive pattern
- Use shadcn/ui components over custom implementations
- Implement proper loading and error states

### Feature Modules

Follow the established pattern:

```
features/<name>/
├── types/index.ts        # TypeScript types
├── schemas/              # Zod validation schemas
├── constants/            # Feature constants
├── repositories/         # Data access (Prisma)
├── services/             # Business logic
├── components/           # UI components
├── hooks/                # React hooks
├── permissions/          # Access control
├── routes/               # Route definitions
├── tests/                # Unit tests
└── index.ts              # Barrel export
```

### API Routes

- Version all API routes: `/api/v1/...`
- Validate input with Zod schemas
- Return proper HTTP status codes
- Include error messages in responses
- Support pagination for list endpoints

### Testing

- Write unit tests for all service and repository methods
- Use Vitest for test framework
- Mock database calls in unit tests
- Test both success and error cases

## Project Structure

See [ARCHITECTURE.md](./ARCHITECTURE.md) for detailed documentation.

## Questions?

Feel free to open an issue with the `question` label or reach out to the maintainers.
