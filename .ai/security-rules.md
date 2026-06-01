# AgentForge Security Rules

## Input Validation

### Server-Side Validation (MANDATORY)
- ALL user input MUST be validated with Zod schemas at API boundaries
- Never trust client-side validation alone — it can be bypassed
- Validate URL parameters, query strings, and request bodies
- Sanitize string inputs to prevent injection attacks
- Use `z.string().trim()` to remove whitespace
- Use `z.string().max()` to prevent buffer overflow
- Use `z.coerce` for type coercion from URL params

```typescript
// Good: Server-side validation
const createUserSchema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(255),
  role: z.enum(["admin", "manager", "user"]),
});

// Bad: No validation
async function createUser(request: Request) {
  const body = await request.json();
  await db.user.create({ data: body }); // NEVER do this
}
```

### Client-Side Validation (UX Enhancement)
- Mirror server-side schemas for immediate feedback
- Use react-hook-form with Zod resolver
- Show validation errors inline near fields
- Disable submit until validation passes

## Authentication

### Session Management
- Use NextAuth.js v4 with JWT strategy
- Set appropriate session expiration (default: 24 hours)
- Implement session rotation on privilege escalation
- Invalidate sessions on password change
- Store minimal data in JWT: userId, role, email
- Never store sensitive data in JWT tokens

### Password Security
- Minimum 8 characters, require mixed case + numbers
- Use bcrypt for password hashing (min 12 rounds)
- Implement password strength meter on client
- Rate limit login attempts (5 per minute per IP)
- Lock account after 10 failed attempts (30-minute cooldown)
- Never log passwords, even in error handlers

### Token Security
- JWT tokens must be signed with a strong secret (min 32 chars)
- Use `httpOnly` cookies for token storage
- Use `secure` flag in production
- Use `sameSite: "lax"` for CSRF protection
- Set appropriate `maxAge` on cookies
- Implement token refresh mechanism

## Authorization

### Role-Based Access Control (RBAC)
- Every API route must check authorization
- Use middleware for route-level protection
- Use permission checks in components for UI-level protection
- Follow principle of least privilege
- Default deny: require explicit permission grants

```typescript
// Route-level authorization
export async function GET(request: NextRequest) {
  const session = await authenticate(request);
  authorize(session, "users:read"); // Throws if not authorized
  // ... handler logic
}

// Component-level authorization
function AdminPanel() {
  const { hasPermission } = useAuth();
  if (!hasPermission("admin:access")) {
    return <AccessDenied />;
  }
  return <AdminContent />;
}
```

### Permission Matrix
| Permission | SUPER_ADMIN | ADMIN | MANAGER | USER | VIEWER |
|-----------|:-----------:|:-----:|:-------:|:----:|:------:|
| users:read | ✓ | ✓ | ✓ | — | — |
| users:create | ✓ | ✓ | — | — | — |
| users:update | ✓ | ✓ | ✓ | — | — |
| users:delete | ✓ | — | — | — | — |
| settings:read | ✓ | ✓ | — | — | — |
| settings:update | ✓ | — | — | — | — |
| content:read | ✓ | ✓ | ✓ | ✓ | ✓ |
| content:create | ✓ | ✓ | ✓ | ✓ | — |
| content:delete | ✓ | ✓ | — | — | — |

## Data Protection

### PII Handling
- Identify all PII fields in the schema
- Encrypt PII at rest using AES-256
- Never log PII in plain text
- Mask PII in API responses when not needed
- Implement data retention policies
- Provide data export and deletion capabilities (GDPR)

### Data Exposure Prevention
- Never expose internal IDs (use public IDs or UUIDs)
- Never expose database errors to clients
- Filter response data based on user permissions
- Use field selection in API responses
- Implement API versioning for breaking changes

```typescript
// Good: Filtered response
function sanitizeUser(user: User, requesterRole: Role): SafeUser {
  const base = { id: user.id, name: user.name, avatar: user.avatar };
  if (requesterRole === "admin") {
    return { ...base, email: user.email, role: user.role };
  }
  return base;
}

// Bad: Exposing all fields
function getUser() {
  return db.user.findUnique({ where: { id } }); // Exposes passwordHash, etc.
}
```

## API Security

### Rate Limiting
- Implement per-endpoint rate limiting
- Public endpoints: 100 requests/minute
- Authenticated endpoints: 300 requests/minute
- Login endpoint: 5 attempts/minute per IP
- Use sliding window algorithm
- Return `429 Too Many Requests` with `Retry-After` header

### Request Validation
- Validate Content-Type header
- Limit request body size (default: 1MB)
- Strip unknown properties from input (Zod `.strict()`)
- Validate file uploads: type, size, dimensions
- Implement request timeouts

### Response Headers
```typescript
const securityHeaders = {
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "X-XSS-Protection": "1; mode=block",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
  "Content-Security-Policy": "default-src 'self'; script-src 'self' 'unsafe-eval' 'unsafe-inline'",
  "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
};
```

### CORS Configuration
- Whitelist specific origins in production
- Allow credentials only for same-origin
- Restrict methods to needed ones only
- Set appropriate max-age for preflight cache

## Dependency Security

- Run `bun audit` regularly for vulnerability scanning
- Keep dependencies updated
- Pin exact versions in production
- Review dependency licenses for compliance
- Use lock files to ensure reproducible builds
- Monitor for supply chain attacks

## Common Vulnerability Prevention

### SQL Injection
- Always use Prisma's parameterized queries
- Never concatenate user input into raw queries
- If raw queries are necessary, use parameterized statements

### XSS (Cross-Site Scripting)
- React automatically escapes JSX expressions
- Never use `dangerouslySetInnerHTML` with user content
- Sanitize HTML content with DOMPurify when rendering rich text
- Set Content-Security-Policy headers
- Use `httpOnly` cookies for sensitive data

### CSRF (Cross-Site Request Forgery)
- Use `sameSite` cookie attribute
- Implement CSRF tokens for state-changing operations
- Validate `Origin` and `Referer` headers
- NextAuth.js provides built-in CSRF protection

### SSRF (Server-Side Request Forgery)
- Validate and whitelist allowed URLs
- Never use user-supplied URLs for server-side requests
- Block requests to internal IP ranges
- Use allowlists for external API calls

## Environment Security

- All secrets in environment variables, never in code
- `.env.local` for local development (gitignored)
- `.env.example` for documentation (committed)
- Production secrets in secure vault (e.g., Vercel env vars)
- Rotate secrets on a regular schedule
- Use different secrets per environment
- Never commit `.env` files to version control
