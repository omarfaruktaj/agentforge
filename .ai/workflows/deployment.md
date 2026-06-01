# AgentForge Deployment Workflow

## Environments

| Environment | URL | Branch | Purpose |
|-------------|-----|--------|---------|
| Local | localhost:3000 | feature/* | Development |
| Preview | pr-*.agentforge.dev | feature/* | PR previews |
| Staging | staging.agentforge.dev | staging | Pre-production testing |
| Production | agentforge.dev | main | Live production |

## Pre-Deployment Checklist

### Code Quality
- [ ] All linting passes (`bun run lint`)
- [ ] No TypeScript errors
- [ ] No console.log statements in production code
- [ ] No TODO comments without linked issues
- [ ] All tests pass

### Security
- [ ] No secrets in code
- [ ] All environment variables documented in `.env.example`
- [ ] New API endpoints have authentication
- [ ] New API endpoints have authorization
- [ ] Input validation on all endpoints
- [ ] Rate limiting configured
- [ ] CORS headers configured
- [ ] Security headers configured

### Performance
- [ ] No unnecessary re-renders
- [ ] Code splitting for new pages
- [ ] Images optimized with next/image
- [ ] Bundle size reviewed
- [ ] No memory leaks

### Database
- [ ] Schema changes are backward compatible
- [ ] Migrations are tested
- [ ] Data migration scripts ready (if needed)
- [ ] Rollback plan documented

### Monitoring
- [ ] Error tracking configured
- [ ] Logging for critical paths
- [ ] Performance monitoring set up
- [ ] Alert thresholds defined

## Deployment Process

### 1. Version Bump
```bash
# Update version in package.json
# Follow semantic versioning:
# MAJOR.MINOR.PATCH
# - MAJOR: Breaking changes
# - MINOR: New features (backward compatible)
# - PATCH: Bug fixes (backward compatible)
```

### 2. Changelog
- Document all changes since last release
- Include: features, fixes, breaking changes, deprecations
- Follow [Keep a Changelog](https://keepachangelog.com/) format

### 3. Deploy to Staging
```bash
# Merge feature branch to staging
git checkout staging
git merge feat/feature-name

# Push to trigger staging deployment
git push origin staging
```

### 4. Staging Verification
- Run smoke tests against staging environment
- Verify database migrations applied correctly
- Test authentication and authorization
- Test all new features end-to-end
- Verify API responses match expected schemas
- Check performance metrics
- Run security scan

### 5. Deploy to Production
```bash
# Merge staging to main
git checkout main
git merge staging

# Tag the release
git tag -a v1.x.x -m "Release v1.x.x"

# Push to trigger production deployment
git push origin main --tags
```

### 6. Post-Deployment
- Monitor error rates for 15 minutes
- Verify critical user flows
- Check database migration status
- Verify cache invalidation
- Monitor performance metrics
- Notify team of deployment completion

## Rollback Procedure

### Automatic Rollback Triggers
- Error rate exceeds 5% in first 5 minutes
- Health check fails 3 consecutive times
- Response time exceeds 10s for 3 consecutive checks

### Manual Rollback
```bash
# Revert to previous version
git revert <commit-hash>
git push origin main

# Or redeploy previous version via deployment platform
```

### Database Rollback
```bash
# For Prisma migrations
bunx prisma migrate resolve --rolled-back <migration-name>

# For data migrations, run the reverse migration script
```

## Environment Variables

### Required for All Environments
```env
DATABASE_URL=           # Database connection string
NEXTAUTH_SECRET=        # Auth secret (min 32 chars)
NEXTAUTH_URL=           # Base URL of the application
```

### Production-Only
```env
NEXT_PUBLIC_APP_URL=    # Public URL for SEO/meta tags
SENTRY_DSN=            # Error tracking
ANALYTICS_ID=          # Analytics tracking
```

### AI Provider (when enabled)
```env
OPENAI_API_KEY=        # OpenAI API key
ANTHROPIC_API_KEY=     # Anthropic API key
```

### Variable Management
- All variables must be documented in `.env.example`
- Production secrets stored in secure vault
- Rotate secrets on schedule (quarterly minimum)
- Never commit `.env` files to version control
- Use different values per environment

## Monitoring & Alerts

### Health Checks
- `/api/health` endpoint for load balancer checks
- Database connectivity check
- External service availability check

### Metrics to Monitor
- Response time (p50, p95, p99)
- Error rate (4xx, 5xx)
- Request throughput
- Database query performance
- Memory usage
- CPU usage

### Alert Thresholds
| Metric | Warning | Critical |
|--------|---------|----------|
| Error Rate | > 1% | > 5% |
| Response Time (p95) | > 2s | > 5s |
| Memory Usage | > 80% | > 95% |
| CPU Usage | > 70% | > 90% |
| Disk Usage | > 80% | > 95% |

### Incident Response
1. Identify the issue from alerts
2. Check recent deployments for changes
3. Roll back if a recent deployment caused the issue
4. Investigate root cause
5. Implement fix
6. Deploy fix through standard process
7. Document the incident and resolution
