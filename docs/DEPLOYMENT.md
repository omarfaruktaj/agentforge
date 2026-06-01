# AgentForge Deployment Guide

## Overview

AgentForge supports multiple deployment strategies. This guide covers the most common approaches.

## Prerequisites

- Docker and Docker Compose (for containerized deployment)
- A domain name with DNS configured
- SSL certificates (handled by Caddy in Docker setup)

## Environment Configuration

### Production Environment Variables

Create a `.env.production` file:

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/agentforge"

# Authentication
NEXTAUTH_SECRET="your-production-secret-min-32-chars"
NEXTAUTH_URL="https://your-domain.com"

# AI Providers
OPENAI_API_KEY="sk-..."
ANTHROPIC_API_KEY="sk-ant-..."
GOOGLE_AI_API_KEY="AI..."

# OAuth (optional)
GOOGLE_CLIENT_ID="..."
GOOGLE_CLIENT_SECRET="..."
GITHUB_CLIENT_ID="..."
GITHUB_CLIENT_SECRET="..."
```

## Docker Deployment (Recommended)

### 1. Build and Deploy

```bash
# Using Docker Compose (production)
docker compose -f docker/docker-compose.prod.yml up -d

# Or build and run manually
docker build -f docker/Dockerfile -t agentforge .
docker run -p 3000:3000 --env-file .env.production agentforge
```

### 2. Database Setup

```bash
# Run migrations
docker compose exec app bunx prisma migrate deploy

# Seed initial data (first time only)
docker compose exec app bun run seed
```

### 3. Verify Deployment

```bash
# Check application health
curl http://localhost:3000/api/health

# Check all services
docker compose ps
```

## Vercel Deployment

### 1. Connect Repository

1. Go to [vercel.com](https://vercel.com)
2. Import your Git repository
3. Configure the project settings:
   - Framework: Next.js
   - Build Command: `bun run build`
   - Output Directory: `.next`

### 2. Environment Variables

Add all production environment variables in the Vercel dashboard under Settings → Environment Variables.

### 3. Deploy

Push to your main branch to trigger automatic deployments.

## Fly.io Deployment

### 1. Install Fly CLI

```bash
curl -L https://fly.io/install.sh | sh
```

### 2. Launch Application

```bash
fly launch --dockerfile docker/Dockerfile
```

### 3. Set Secrets

```bash
fly secrets set NEXTAUTH_SECRET="your-secret"
fly secrets set DATABASE_URL="your-database-url"
fly secrets set OPENAI_API_KEY="your-api-key"
```

### 4. Deploy

```bash
fly deploy
```

## Database Considerations

### PostgreSQL (Production)

For production, use PostgreSQL instead of SQLite:

1. Update `prisma/schema.prisma`:
```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
```

2. Run migrations:
```bash
bunx prisma migrate deploy
```

### Connection Pooling

For high-traffic deployments, use connection pooling:

- **Prisma Accelerate**: Built-in connection pooling
- **PgBouncer**: External connection pooler for PostgreSQL
- **Supabase**: Managed PostgreSQL with built-in pooling

### Backups

Set up regular database backups:

```bash
# PostgreSQL backup
pg_dump -U agentforge -d agentforge > backup_$(date +%Y%m%d).sql

# Automated with cron
0 2 * * * pg_dump -U agentforge -d agentforge | gzip > /backups/agentforge_$(date +\%Y\%m\%d).sql.gz
```

## Monitoring

### Application Health

Add a health check endpoint:

```typescript
// src/app/api/health/route.ts
export async function GET() {
  return Response.json({ status: "ok", timestamp: new Date().toISOString() });
}
```

### Recommended Monitoring Tools

- **Uptime**: UptimeRobot, Pingdom
- **APM**: Sentry, Datadog
- **Logs**: Logtail, Papertrail
- **Analytics**: PostHog, Plausible

## Scaling

### Horizontal Scaling

- Run multiple app instances behind a load balancer
- Use session storage that works across instances (database-backed sessions)
- Ensure stateless API design

### CDN Configuration

- Cache static assets at the edge
- Configure `Cache-Control` headers for API responses
- Use `stale-while-revalidate` for frequently accessed data

## Troubleshooting

### Common Issues

1. **Build fails**: Ensure all environment variables are set at build time
2. **Database connection errors**: Check DATABASE_URL and network connectivity
3. **OAuth not working**: Verify callback URLs match your domain
4. **Streaming not working**: Ensure your hosting platform supports SSE

### Debug Mode

Enable debug logging:

```env
NEXTAUTH_DEBUG=true
LOG_LEVEL=debug
```
