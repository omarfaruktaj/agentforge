# AI Prompt Template: Feature Creation

Use this prompt template when creating a new feature in AgentForge.

---

## Prompt

```
Create a new feature called "{FEATURE_NAME}" for AgentForge.

### Feature Description
{DESCRIPTION}

### Requirements
{LIST_OF_REQUIREMENTS}

### User Stories
{USER_STORIES}

### Feature Structure
Follow the canonical feature structure:

features/{FEATURE_NAME}/
├── components/
│   └── {ComponentName}.tsx
├── hooks/
│   └── use{HookName}.ts
├── services/
│   └── {featureName}Service.ts
├── actions/
│   └── {actionName}Action.ts
├── repositories/
│   └── {featureName}Repository.ts
├── schemas/
│   └── {featureName}Schema.ts
├── constants/
│   └── index.ts
├── types/
│   └── index.ts
├── permissions/
│   └── index.ts
├── routes/
│   └── route.ts
├── tests/
│   └── {featureName}.test.ts
└── index.ts

### Rules to Follow
1. Read .ai/rules.md for all development rules
2. Read .ai/architecture.md for architecture patterns
3. Read .ai/coding-standards.md for coding standards
4. Read .ai/security-rules.md for security requirements
5. Strict TypeScript — no `any` types
6. All inputs validated with Zod
7. All API responses use ApiResponse<T> format
8. All components have loading, error, and empty states
9. Business logic in services, not in components
10. Feature is self-contained and exports only through index.ts

### Types to Define
- Define domain types in types/index.ts
- Define Zod schemas in schemas/{featureName}Schema.ts
- Define constants in constants/index.ts
- Define permissions in permissions/index.ts

### Components to Create
{LIST_OF_COMPONENTS}

### API Endpoints
{LIST_OF_API_ENDPOINTS}

### Database Changes
{LIST_OF_DATABASE_CHANGES}

### Integration Points
{LIST_OF_INTEGRATION_POINTS}
```

---

## Usage Example

```
Create a new feature called "projects" for AgentForge.

### Feature Description
Project management feature that allows users to create, organize, and manage projects with team collaboration.

### Requirements
- CRUD operations for projects
- Project members management
- Project status tracking (active, archived, completed)
- Project search and filtering

### User Stories
- As a user, I can create a new project
- As a user, I can view my projects list
- As a manager, I can add/remove team members to a project
- As an admin, I can archive or delete projects

### Components to Create
- ProjectList, ProjectCard, ProjectForm, ProjectDetail, ProjectMembers

### API Endpoints
- GET /api/projects - List projects
- POST /api/projects - Create project
- GET /api/projects/:id - Get project
- PATCH /api/projects/:id - Update project
- DELETE /api/projects/:id - Delete project
- POST /api/projects/:id/members - Add member
- DELETE /api/projects/:id/members/:userId - Remove member
```
