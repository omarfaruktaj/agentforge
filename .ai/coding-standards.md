# AgentForge Coding Standards

## TypeScript Standards

### Strict Mode
- `strict: true` is enabled — no exceptions
- No `any` types — use `unknown` and narrow with type guards
- No non-null assertions (`!`) — use proper null checks
- No type assertions (`as`) unless absolutely necessary — prefer type guards
- Enable all strict flags: `noImplicitAny`, `strictNullChecks`, `strictFunctionTypes`

### Type Definitions
```typescript
// Prefer interface for object shapes
interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

// Prefer type for unions, intersections, and utility types
type UserRole = "admin" | "manager" | "user" | "viewer";
type UserWithPermissions = User & { permissions: Permission[] };

// Use const assertions for literal types
const ROUTES = {
  home: "/",
  dashboard: "/dashboard",
  settings: "/settings",
} as const;

type Routes = typeof ROUTES[keyof typeof ROUTES];

// Use discriminated unions for state
type LoadingState<T> =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; error: string };
```

### Generics
```typescript
// Use descriptive generic names
interface ApiResponse<TData, TMeta = Record<string, unknown>> {
  success: boolean;
  data: TData;
  meta?: TMeta;
  message?: string;
}

// Constrain generics with extends
function getFirstItem<TItem extends { id: string }>(items: TItem[]): TItem | undefined {
  return items[0];
}
```

### Enums vs Const Objects
```typescript
// Prefer const objects over enums
const Status = {
  ACTIVE: "active",
  INACTIVE: "inactive",
  PENDING: "pending",
} as const;

type Status = (typeof Status)[keyof typeof Status];

// Only use enums for numeric values that need reverse mapping
```

## React Patterns

### Component Structure
```typescript
// 1. Imports
import { useState, useCallback } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import type { User } from "@/types";

// 2. Types
interface UserCardProps {
  user: User;
  onEdit: (userId: string) => void;
  onDelete: (userId: string) => void;
}

// 3. Component
export function UserCard({ user, onEdit, onDelete }: UserCardProps) {
  // State
  const [isExpanded, setIsExpanded] = useState(false);

  // Hooks
  const { mutate, isPending } = useDeleteUser();

  // Handlers
  const handleEdit = useCallback(() => {
    onEdit(user.id);
  }, [onEdit, user.id]);

  // Render
  return (
    <div>
      {/* ... */}
    </div>
  );
}
```

### Custom Hooks
```typescript
interface UseUserListOptions {
  page?: number;
  pageSize?: number;
  search?: string;
}

interface UseUserListReturn {
  users: User[];
  isLoading: boolean;
  error: string | null;
  refetch: () => void;
  pagination: PaginationInfo;
}

export function useUserList(options: UseUserListOptions = {}): UseUserListReturn {
  const { page = 1, pageSize = 10, search = "" } = options;

  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["users", page, pageSize, search],
    queryFn: () => userService.getUsers({ page, pageSize, search }),
  });

  return {
    users: data?.users ?? [],
    isLoading,
    error: error?.message ?? null,
    refetch,
    pagination: data?.pagination ?? DEFAULT_PAGINATION,
  };
}
```

### Component Patterns
- **Container/Presenter**: Separate data fetching from rendering
- **Compound Components**: For complex UI with multiple related parts
- **Render Props**: For flexible component composition
- **HOCs**: Only when hooks cannot solve the problem

### Performance
- Use `React.memo` for components that receive complex props
- Use `useMemo` for expensive computations
- Use `useCallback` for event handlers passed as props
- Use `React.lazy` for code splitting
- Implement virtualization for long lists
- Debounce search inputs

## API Patterns

### Route Handlers
```typescript
// src/app/api/users/route.ts
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createUserSchema } from "@/features/auth/schemas";
import { userService } from "@/features/auth/services";
import { createApiResponse, handleApiError } from "@/utils/api";
import { authenticate, authorize } from "@/middleware";

const queryParamsSchema = z.object({
  page: z.coerce.number().min(1).default(1),
  pageSize: z.coerce.number().min(1).max(100).default(10),
  search: z.string().optional(),
});

export async function GET(request: NextRequest) {
  try {
    const session = await authenticate(request);
    authorize(session, "users:read");

    const { searchParams } = new URL(request.url);
    const params = queryParamsSchema.parse(Object.fromEntries(searchParams));

    const result = await userService.getUsers(params);

    return NextResponse.json(createApiResponse(result));
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await authenticate(request);
    authorize(session, "users:create");

    const body = await request.json();
    const validatedData = createUserSchema.parse(body);

    const user = await userService.createUser(validatedData);

    return NextResponse.json(createApiResponse(user), { status: 201 });
  } catch (error) {
    return handleApiError(error);
  }
}
```

### Response Format
```typescript
// Success response
{
  "success": true,
  "data": { ... },
  "meta": {
    "page": 1,
    "pageSize": 10,
    "total": 100,
    "totalPages": 10
  }
}

// Error response
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid input data",
    "details": [
      { "field": "email", "message": "Invalid email format" }
    ]
  }
}
```

## Testing Standards

### Unit Tests
- Test business logic in services and utilities
- Use `vitest` as the test runner
- Follow AAA pattern: Arrange, Act, Assert
- One assertion per test when possible
- Descriptive test names: "should [expected behavior] when [condition]"

```typescript
describe("userService", () => {
  describe("createUser", () => {
    it("should create a user with valid data", async () => {
      // Arrange
      const userData = { name: "John", email: "john@example.com" };

      // Act
      const result = await userService.createUser(userData);

      // Assert
      expect(result).toBeDefined();
      expect(result.email).toBe(userData.email);
    });

    it("should throw ValidationError when email is invalid", async () => {
      // Arrange
      const userData = { name: "John", email: "invalid" };

      // Act & Assert
      await expect(userService.createUser(userData)).rejects.toThrow(ValidationError);
    });
  });
});
```

### Component Tests
- Test user interactions, not implementation details
- Use Testing Library queries: `getByRole`, `getByText`, `getByLabelText`
- Use `userEvent` for interactions
- Test accessibility: keyboard navigation, ARIA attributes

### Integration Tests
- Test API routes with actual database
- Use test database with seed data
- Clean up test data after each test
- Test authentication and authorization

## File Organization

### Barrel Exports
```typescript
// features/auth/index.ts
export { LoginForm, RegisterForm, AuthGuard } from "./components";
export { useAuth, useSession } from "./hooks";
export { authService, tokenService } from "./services";
export type { AuthUser, LoginPayload, RegisterPayload } from "./types";
export { AUTH_ROUTES, SESSION_CONFIG } from "./constants";
```

### Import Order (enforced by ESLint)
```typescript
// 1. React/Next
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

// 2. Third-party
import { useQuery } from "@tanstack/react-query";
import { z } from "zod";

// 3. Internal - Types
import type { User } from "@/types";

// 4. Internal - Constants
import { ROLES, STATUS } from "@/constants";

// 5. Internal - Schemas
import { userSchema } from "@/schemas";

// 6. Internal - Services
import { userService } from "@/services";

// 7. Internal - Hooks
import { useAuth } from "@/hooks";

// 8. Internal - Components
import { Button } from "@/components/ui/button";
import { UserCard } from "@/features/auth/components";
```

## Documentation Standards

- JSDoc for all exported functions and types
- README for each feature module
- ADR (Architecture Decision Records) for significant decisions
- API documentation with request/response examples
- Inline comments only for "why", not "what"
