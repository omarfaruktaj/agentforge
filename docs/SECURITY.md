# AgentForge Security

## Authentication

### NextAuth.js Integration

AgentForge uses NextAuth.js v4 for authentication with support for:

- **Credentials Provider**: Email/password authentication with bcryptjs hashing
- **OAuth Providers**: Google, GitHub (configurable)
- **Session Management**: JWT-based sessions with secure cookies

### Password Security

- **Hashing**: bcryptjs with 12 salt rounds
- **Requirements**: Minimum 8 characters
- **Reset Flow**: Token-based password reset with 1-hour expiration

### Session Configuration

```env
NEXTAUTH_SECRET=<random-secret-key>  # Must be at least 32 characters
NEXTAUTH_URL=https://your-domain.com  # Must match your production URL
```

## Authorization

### Role-Based Access Control (RBAC)

| Role          | Description              | Permissions Scope |
|---------------|--------------------------|-------------------|
| super_admin   | Full system access       | All resources     |
| admin         | Organization management  | Organization resources |
| manager       | Project management       | Assigned projects |
| user          | Read access              | Own resources     |

### Permission Checking

Permissions are checked at multiple levels:

1. **Route Level**: Middleware validates session existence
2. **API Level**: Endpoint handlers verify user permissions
3. **Feature Level**: Feature-specific permission checks
4. **Component Level**: UI conditionally renders based on permissions

```typescript
// Example: Project-level permission check
import { canEditProject } from "@/features/projects/permissions/project-permissions";

if (!canEditProject(project, { userId: session.user.id, roles })) {
  throw new Error("Insufficient permissions");
}
```

## Data Protection

### Input Validation

All user input is validated using Zod schemas at API boundaries:

```typescript
export const createProjectSchema = z.object({
  name: z.string().min(1).max(100),
  description: z.string().min(1).max(500),
  organizationId: z.string().min(1),
});
```

### SQL Injection Prevention

- Prisma ORM uses parameterized queries by default
- No raw SQL queries are used in the application
- All database queries go through the repository layer

### XSS Prevention

- React automatically escapes rendered content
- Server components reduce client-side attack surface
- Content Security Policy headers can be added via middleware

## API Security

### Rate Limiting

Implement rate limiting for API endpoints:

```typescript
// Add to middleware or API route handlers
const rateLimit = {
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per window
};
```

### CORS Configuration

CORS is configured through Next.js middleware:

```typescript
const allowedOrigins = [
  "https://your-domain.com",
  "https://app.your-domain.com",
];
```

### API Key Management

- API keys are stored encrypted in the database
- Keys are never exposed in client-side code
- Separate keys for production and development environments
- Key rotation is supported without downtime

## Environment Variables

### Required

| Variable | Description | Example |
|----------|-------------|---------|
| `DATABASE_URL` | Database connection string | `file:./dev.db` |
| `NEXTAUTH_SECRET` | Session encryption key | `random-32-char-key` |
| `NEXTAUTH_URL` | Application base URL | `http://localhost:3000` |

### AI Provider Keys (Optional)

| Variable | Description |
|----------|-------------|
| `OPENAI_API_KEY` | OpenAI API key |
| `ANTHROPIC_API_KEY` | Anthropic API key |
| `GOOGLE_AI_API_KEY` | Google AI API key |

### OAuth (Optional)

| Variable | Description |
|----------|-------------|
| `GOOGLE_CLIENT_ID` | Google OAuth client ID |
| `GOOGLE_CLIENT_SECRET` | Google OAuth client secret |
| `GITHUB_CLIENT_ID` | GitHub OAuth client ID |
| `GITHUB_CLIENT_SECRET` | GitHub OAuth client secret |

## Best Practices

1. **Never commit secrets** - Use `.env` files and add them to `.gitignore`
2. **Rotate API keys regularly** - Especially after any suspected compromise
3. **Use HTTPS in production** - Configure TLS/SSL certificates
4. **Enable audit logging** - Track all administrative actions
5. **Keep dependencies updated** - Run `bun audit` regularly
6. **Implement CSP headers** - Prevent code injection attacks
7. **Use secure cookies** - HttpOnly, Secure, SameSite flags
8. **Validate file uploads** - Check file type, size, and content
9. **Sanitize user input** - Always validate and sanitize before storage
10. **Principle of least privilege** - Grant minimum required permissions
