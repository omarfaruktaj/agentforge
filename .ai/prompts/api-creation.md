# AI Prompt Template: API Endpoint Creation

Use this prompt template when creating a new API endpoint in AgentForge.

---

## Prompt

```
Create a new API endpoint for the "{FEATURE_NAME}" feature.

### Endpoint Information
- Method: {HTTP_METHOD}
- Path: /api/{RESOURCE_PATH}
- Description: {ENDPOINT_DESCRIPTION}
- Auth Required: {YES/NO}
- Required Permission: {PERMISSION_STRING}
- Rate Limit: {REQUESTS_PER_MINUTE}

### Request Schema
Define the Zod schema for request validation:

Path Parameters:
{PATH_PARAMS_SCHEMA}

Query Parameters:
{QUERY_PARAMS_SCHEMA}

Request Body:
{REQUEST_BODY_SCHEMA}

### Response Schema
Success Response (status {STATUS_CODE}):
{SUCCESS_RESPONSE_SHAPE}

Error Responses:
- 400 Bad Request: {VALIDATION_ERROR_SHAPE}
- 401 Unauthorized: {AUTH_ERROR_SHAPE}
- 403 Forbidden: {PERMISSION_ERROR_SHAPE}
- 404 Not Found: {NOT_FOUND_ERROR_SHAPE}
- 429 Too Many Requests: {RATE_LIMIT_ERROR_SHAPE}
- 500 Internal Server Error: {SERVER_ERROR_SHAPE}

### Business Logic
{DETAILED_BUSINESS_LOGIC}

### Side Effects
{LIST_OF_SIDE_EFFECTS}

### Rules to Follow
1. All inputs MUST be validated with Zod
2. Response MUST follow ApiResponse<T> format
3. Use handleApiError for error handling
4. Authenticate and authorize before processing
5. Use proper HTTP status codes
6. Log errors server-side, return safe messages to client
7. Use Prisma transactions for multi-table operations
8. Implement rate limiting for public endpoints
9. Sanitize inputs before database operations
10. Filter response data based on user permissions

### File Location
src/app/api/{RESOURCE_PATH}/route.ts

### Integration Points
{LIST_OF_SERVICES_AND_REPOSITORIES_USED}
```

---

## Usage Example

```
Create a new API endpoint for the "projects" feature.

### Endpoint Information
- Method: POST
- Path: /api/projects
- Description: Create a new project
- Auth Required: Yes
- Required Permission: projects:create
- Rate Limit: 30 requests/minute

### Request Schema
Request Body:
const createProjectSchema = z.object({
  name: z.string().trim().min(1).max(100),
  description: z.string().trim().max(1000).optional(),
  status: z.enum(["active", "planning"]).default("planning"),
  dueDate: z.string().datetime().optional(),
  memberIds: z.array(z.string().uuid()).min(1).max(50).optional(),
});

### Response Schema
Success Response (status 201):
{
  success: true,
  data: Project
}

Error Responses:
- 400: Validation error with field details
- 401: Not authenticated
- 403: No projects:create permission
- 429: Rate limit exceeded

### Business Logic
1. Validate input with createProjectSchema
2. Check user has projects:create permission
3. Create project with Prisma transaction
4. Add creator as project owner
5. Add specified members (validate they exist)
6. Create audit log entry
7. Return created project

### Side Effects
- Creates project record
- Creates project-member relationships
- Creates audit log entry
- Sends notification to added members

### File Location
src/app/api/projects/route.ts

### Integration Points
- projectService.createProject()
- projectRepository
- auditService.logAction()
- notificationService.sendNotification()
```
