# AgentForge API Documentation

## Base URL

```
Development: http://localhost:3000
Production:  https://your-domain.com
```

## Authentication

All authenticated endpoints require a valid session cookie from NextAuth.js.

```
Cookie: next-auth.session-token=<token>
```

## Response Format

### Success Response

```json
{
  "data": { ... },
  "meta": {
    "page": 1,
    "limit": 10,
    "total": 100,
    "totalPages": 10
  }
}
```

### Error Response

```json
{
  "error": "Error message",
  "code": "ERROR_CODE",
  "details": { ... }
}
```

---

## Projects

### List Projects

```
GET /api/v1/projects
```

**Query Parameters:**

| Parameter   | Type   | Default     | Description                  |
|-------------|--------|-------------|------------------------------|
| page        | number | 1           | Page number                  |
| limit       | number | 10          | Items per page               |
| status      | string | -           | Filter by status             |
| orgId       | string | -           | Filter by organization       |
| search      | string | -           | Search in name/description   |
| sortBy      | string | createdAt   | Sort field                   |
| sortOrder   | string | desc        | Sort direction (asc/desc)    |

**Response:** `200 OK`

```json
{
  "data": [
    {
      "id": "uuid",
      "name": "Project Name",
      "description": "Project description",
      "status": "active",
      "organizationId": "uuid",
      "ownerId": "uuid",
      "createdAt": "2025-01-01T00:00:00.000Z",
      "updatedAt": "2025-01-01T00:00:00.000Z"
    }
  ],
  "total": 1,
  "page": 1,
  "limit": 10,
  "totalPages": 1
}
```

### Create Project

```
POST /api/v1/projects
```

**Request Body:**

```json
{
  "name": "New Project",
  "description": "Project description",
  "organizationId": "uuid"
}
```

**Response:** `201 Created`

```json
{
  "id": "uuid",
  "name": "New Project",
  "description": "Project description",
  "status": "planning",
  "organizationId": "uuid",
  "ownerId": "uuid",
  "createdAt": "2025-01-01T00:00:00.000Z",
  "updatedAt": "2025-01-01T00:00:00.000Z"
}
```

### Get Project

```
GET /api/v1/projects/:id
```

**Response:** `200 OK`

```json
{
  "id": "uuid",
  "name": "Project Name",
  "description": "Project description",
  "status": "active",
  "organizationId": "uuid",
  "ownerId": "uuid",
  "createdAt": "2025-01-01T00:00:00.000Z",
  "updatedAt": "2025-01-01T00:00:00.000Z"
}
```

### Update Project

```
PATCH /api/v1/projects/:id
```

**Request Body:**

```json
{
  "name": "Updated Name",
  "description": "Updated description",
  "status": "active"
}
```

**Response:** `200 OK`

### Delete Project

```
DELETE /api/v1/projects/:id
```

**Response:** `200 OK`

```json
{
  "success": true
}
```

---

## AI Chat

### Send Message

```
POST /api/v1/ai/chat
```

**Request Body:**

```json
{
  "messages": [
    { "role": "user", "content": "Hello!" }
  ],
  "provider": "openai",
  "model": "gpt-4o",
  "temperature": 0.7,
  "maxTokens": 4096,
  "stream": true
}
```

**Providers:** `openai`, `anthropic`, `google`

**Non-streaming Response:** `200 OK`

```json
{
  "content": "Hello! How can I help you today?",
  "provider": "openai",
  "model": "gpt-4o",
  "usage": {
    "promptTokens": 10,
    "completionTokens": 8,
    "totalTokens": 18
  }
}
```

**Streaming Response:** `200 OK`

Content-Type: `text/event-stream`

```
data: {"content":"Hello","done":false}

data: {"content":"!","done":false}

data: {"content":" How","done":false}

data: {"content":"","done":true}

data: [DONE]
```

---

## Dashboard

### Get Stats

```
GET /api/v1/dashboard/stats
```

**Response:** `200 OK`

```json
{
  "totalUsers": 2847,
  "totalProjects": 156,
  "totalRevenue": 48250,
  "aiRequests": 12840,
  "usersGrowth": 12.5,
  "projectsGrowth": 8.3,
  "revenueGrowth": 15.2,
  "aiRequestsGrowth": 24.8
}
```

### Get Recent Activity

```
GET /api/v1/dashboard/activity
```

**Response:** `200 OK`

```json
[
  {
    "id": "1",
    "type": "project_created",
    "title": "New project created",
    "description": "AI Marketing Dashboard was created by Sarah Chen",
    "timestamp": "2025-01-15T10:30:00.000Z",
    "userId": "uuid",
    "userName": "Sarah Chen"
  }
]
```

---

## Notifications

### List Notifications

```
GET /api/v1/notifications
```

**Response:** `200 OK`

```json
[
  {
    "id": "1",
    "type": "info",
    "title": "Welcome to AgentForge",
    "message": "Your account has been set up.",
    "read": false,
    "actionUrl": "/projects",
    "actionLabel": "View Projects",
    "createdAt": "2025-01-15T10:00:00.000Z"
  }
]
```

---

## Error Codes

| Code | Description |
|------|-------------|
| 400  | Bad Request - Invalid input data |
| 401  | Unauthorized - Authentication required |
| 403  | Forbidden - Insufficient permissions |
| 404  | Not Found - Resource does not exist |
| 409  | Conflict - Resource already exists |
| 500  | Internal Server Error |
