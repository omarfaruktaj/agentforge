# AgentForge Code Review Checklist

## Pre-Review Checks
- [ ] PR has a clear description of changes
- [ ] PR is linked to a relevant issue or task
- [ ] Branch is up to date with main
- [ ] No merge conflicts
- [ ] CI/CD pipeline passes

## Architecture & Design
- [ ] Changes follow the feature-based architecture
- [ ] No cross-feature coupling (imports only through `index.ts`)
- [ ] Business logic is not in UI components
- [ ] Proper separation of concerns (presentation/application/domain/infrastructure)
- [ ] No circular dependencies
- [ ] New dependencies are justified and necessary
- [ ] Feature structure is followed (components/hooks/services/schemas/types)

## TypeScript & Code Quality
- [ ] No `any` types used
- [ ] No non-null assertions (`!`)
- [ ] Proper type definitions (interface for objects, type for unions)
- [ ] No type assertions unless absolutely necessary
- [ ] Proper null/undefined handling
- [ ] Constants are properly typed
- [ ] Generics are used where appropriate
- [ ] Zod schemas match TypeScript types

## React & Components
- [ ] Functional components only
- [ ] Props are properly typed with interfaces
- [ ] Component is under 200 lines
- [ ] No unnecessary state (derive when possible)
- [ ] Proper use of `useMemo` and `useCallback`
- [ ] Effects have proper dependencies
- [ ] Cleanup in effects where needed
- [ ] Loading states are implemented
- [ ] Error states are implemented
- [ ] Empty states are implemented
- [ ] Proper key props on lists

## API & Data Fetching
- [ ] Input validation with Zod on all API routes
- [ ] Proper HTTP status codes
- [ ] Response follows `ApiResponse<T>` format
- [ ] Error handling with `handleApiError`
- [ ] Authentication check on protected routes
- [ ] Authorization check on protected routes
- [ ] TanStack Query for data fetching
- [ ] Proper query key structure
- [ ] Mutation invalidates relevant queries
- [ ] Optimistic updates where appropriate

## Security
- [ ] No hardcoded secrets or credentials
- [ ] Input validation on all user inputs
- [ ] No SQL injection vulnerabilities
- [ ] No XSS vulnerabilities
- [ ] CSRF protection on mutations
- [ ] Rate limiting on public endpoints
- [ ] PII is properly protected
- [ ] No sensitive data in client-side code
- [ ] Proper authorization checks

## Performance
- [ ] No unnecessary re-renders
- [ ] Proper code splitting with `React.lazy`
- [ ] Images are optimized (next/image)
- [ ] No large bundle imports (use tree-shaking)
- [ ] Debouncing on search inputs
- [ ] Virtualization for long lists
- [ ] Proper caching headers

## Accessibility
- [ ] Semantic HTML elements used
- [ ] ARIA labels where needed
- [ ] Keyboard navigation works
- [ ] Color contrast meets WCAG 2.1 AA
- [ ] Focus management is correct
- [ ] Screen reader friendly
- [ ] Touch targets are at least 44px

## Testing
- [ ] Unit tests for business logic
- [ ] Component tests for complex components
- [ ] Integration tests for API routes
- [ ] Edge cases are covered
- [ ] Error paths are tested
- [ ] No flaky tests

## Documentation
- [ ] JSDoc on exported functions/types
- [ ] Complex logic is commented (why, not what)
- [ ] README updated if feature structure changed
- [ ] API documentation updated
- [ ] Environment variables documented in `.env.example`

## Git & Naming
- [ ] Conventional commit messages
- [ ] Meaningful branch name
- [ ] File naming follows conventions (PascalCase, camelCase, etc.)
- [ ] No commented-out code
- [ ] No debug/console.log statements
- [ ] No TODO comments without issue links

## Responsive Design
- [ ] Mobile-first approach
- [ ] Tested on mobile viewport
- [ ] Tested on tablet viewport
- [ ] Tested on desktop viewport
- [ ] No horizontal overflow
- [ ] Touch-friendly interactions

## Final Checks
- [ ] Linting passes (`bun run lint`)
- [ ] Type checking passes
- [ ] No runtime errors in development
- [ ] No memory leaks
- [ ] No performance regressions
