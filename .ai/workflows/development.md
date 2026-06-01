# AgentForge Development Workflow

## Getting Started

### Prerequisites
- Node.js 20+
- Bun runtime
- Git

### Initial Setup
```bash
# Clone the repository
git clone https://github.com/agentforge/agentforge.git
cd agentforge

# Install dependencies
bun install

# Copy environment variables
cp .env.example .env.local

# Set up the database
bun run db:push

# Start development server
bun run dev
```

## Development Process

### 1. Planning Phase
- Review the issue/task requirements
- Understand the feature scope
- Identify affected components and features
- Plan the feature structure
- Write/update the feature specification

### 2. Branch Strategy
```bash
# Create feature branch from main
git checkout main
git pull origin main
git checkout -b feat/feature-name

# For bug fixes
git checkout -b fix/bug-description

# For documentation
git checkout -b docs/doc-description
```

### 3. Implementation Order

Follow this order for implementing new features:

1. **Types & Schemas** — Define domain types and validation schemas
2. **Constants** — Define feature constants and permissions
3. **Repository** — Implement data access layer
4. **Service** — Implement business logic
5. **API Routes** — Expose endpoints
6. **Hooks** — Create data fetching and state management hooks
7. **Components** — Build UI components
8. **Pages** — Assemble pages from components
9. **Tests** — Write tests for all layers

### 4. Code Quality Checks

Run these before every commit:

```bash
# Type checking
bun run type-check

# Linting
bun run lint

# Format code
bun run format
```

### 5. Commit Guidelines

Follow Conventional Commits:

```
feat: add project creation endpoint
feat(projects): add project list component
fix(auth): resolve session expiration issue
docs: update API documentation
refactor: extract date formatting to utility
test(projects): add service unit tests
chore: update dependencies
```

Breaking changes:
```
feat!: change API response format
BREAKING CHANGE: ApiResponse now includes meta field
```

### 6. Pull Request Process

1. Rebase on main before creating PR
2. Fill out the PR template completely
3. Link to the related issue
4. Add screenshots for UI changes
5. Ensure all CI checks pass
6. Request review from at least one team member
7. Address review feedback
8. Squash and merge when approved

## Feature Development Workflow

### Creating a New Feature

Use the AI prompt template at `.ai/prompts/feature-creation.md`:

1. Define the feature scope and requirements
2. Create the feature directory structure
3. Implement in order: types → schemas → repository → service → API → hooks → components
4. Add permissions and authorization
5. Write tests
6. Update documentation
7. Create PR

### Adding a New Component

Use the AI prompt template at `.ai/prompts/component-creation.md`:

1. Define the component props and behavior
2. Choose appropriate shadcn/ui base components
3. Implement the component with all states
4. Add accessibility features
5. Test responsive behavior
6. Document with JSDoc

### Creating a New API Endpoint

Use the AI prompt template at `.ai/prompts/api-creation.md`:

1. Define the endpoint schema with Zod
2. Implement authentication and authorization
3. Implement the service layer
4. Implement the route handler
5. Add rate limiting
6. Test with various inputs
7. Document the endpoint

## Database Workflow

### Schema Changes
```bash
# Edit prisma/schema.prisma
# Then push changes
bun run db:push

# For production migrations
bunx prisma migrate dev --name descriptive-name
```

### Schema Best Practices
- Always add `createdAt` and `updatedAt` timestamps
- Use UUIDs for public-facing IDs
- Use soft deletes for important entities (`deletedAt` field)
- Index columns used in WHERE and JOIN
- Use enums for status fields
- Add proper relations with `onDelete` and `onUpdate` rules

## Debugging

### Development Tools
- React DevTools for component debugging
- TanStack Query DevTools for data fetching
- Prisma Studio for database inspection (`bunx prisma studio`)
- Network tab for API debugging

### Common Issues
- **Hydration mismatch**: Check for client/server state differences
- **Auth issues**: Clear cookies and re-login
- **Database issues**: Run `bun run db:push` to sync schema
- **Build errors**: Delete `.next` folder and restart

## Code Review

Refer to `.ai/review-checklist.md` for the complete code review checklist.

Key review points:
1. Architecture compliance
2. Security review
3. Performance review
4. Accessibility review
5. Test coverage
