# ⚡ AgentForge

**Enterprise-Grade AI Agent Platform**

AgentForge is a production-ready Next.js starter template for building AI-powered enterprise applications. It features a modular architecture, multi-provider AI integration, and a comprehensive feature set out of the box.

## ✨ Features

### Core
- 🏗️ **Next.js 16** with App Router and Server Components
- 🎨 **shadcn/ui** component library with Tailwind CSS 4
- 📦 **Prisma ORM** with SQLite (dev) / PostgreSQL (prod)
- 🔐 **NextAuth.js v4** authentication with OAuth support
- 📊 **TanStack Query** for server state management
- 🌗 **Dark mode** with next-themes
- 📝 **TypeScript** strict mode with end-to-end type safety

### AI Integration
- 🤖 **Multi-Provider Support** — OpenAI, Anthropic, Google AI
- 🔄 **Streaming Responses** — Real-time AI chat with SSE
- 🛠️ **Tool Registry** — Pluggable AI tool system
- 💰 **Cost Calculator** — Track token usage and costs per provider
- 📝 **Prompt Templates** — Centralized system prompt management

### Feature Modules
- 📊 **Dashboard** — Stats, activity feed, quick actions
- 📁 **Projects** — Full CRUD with permissions and filtering
- 💬 **AI Chat** — Multi-provider chat interface with streaming
- 🔔 **Notifications** — Real-time notification system
- ⚙️ **Settings** — Profile, account, notifications, API keys

### Agent Skills (via skills.sh)
AgentForge comes pre-configured with 30+ AI agent skills from the [skills.sh](https://skills.sh/) ecosystem, installed via `npx skills`:

**AI & Media Skills:**
- 🖼️ **AI Image Generation** — Generate images via AI models
- 🎬 **AI Video Generation** — Generate video content via AI
- 🎤 **ASR (Speech-to-Text)** — Transcribe audio to text
- 👁️ **VLM (Vision Language Model)** — Image understanding and analysis

**Web & Data Skills:**
- 🔍 **Web Scraping** — Extract content from web pages
- 📊 **Chart Visualization** — Create data visualizations with AntV
- 📈 **Recharts** — Build charts with Recharts library

**Frontend Skills:**
- ⚛️ **Next.js + React + TypeScript** — Best practices for Next.js 16
- 🎨 **shadcn/ui** — Component library patterns and usage
- 🌈 **Tailwind CSS Patterns** — Responsive design patterns
- 🎭 **Framer Motion Animator** — Animation and transition patterns
- ♿ **Accessibility (a11y)** — WCAG compliance guidelines
- ⚡ **Core Web Vitals** — Performance optimization

**Backend & Data Skills:**
- 🗄️ **Prisma ORM v7** — Database skills and CLI usage
- 🗄️ **Prisma Development** — Prisma best practices
- ✅ **Zod Schema Validation** — Runtime type validation
- 📋 **React Hook Form + Zod** — Form validation patterns
- 🏪 **Zustand State Management** — Client state patterns
- 🔍 **TanStack Query** — Server state management
- 🔐 **NextAuth Authentication** — Auth.js integration
- 🔐 **Auth.js Skills** — Next.js 16 auth patterns

**Security & Infrastructure:**
- 🛡️ **OWASP Security** — Security best practices
- 🔒 **Security Best Practices** — General security guidelines
- 🔑 **RBAC Access Control** — Role-based permissions
- 🚦 **Rate Limiting** — Abuse protection patterns
- 🐳 **DevOps Engineer** — Docker, CI/CD, deployment
- 🔄 **GitHub Actions Workflow** — CI/CD automation

**Business & Productivity:**
- 💳 **Stripe Payments** — Payment integration
- 📧 **Email SMTP** — Email sending automation
- 🌐 **Internationalization (i18n)** — Multi-language support
- 🔎 **SEO Best Practices** — Search engine optimization
- 🏷️ **Meta Tags Optimizer** — SEO meta tag patterns
- 📝 **SEO AEO Best Practices** — AI engine optimization
- 📁 **File Uploads** — File upload handling
- 🔌 **WebSocket Realtime** — Real-time communication
- 📊 **API Error Handling** — Error handling patterns
- 📝 **Structured Logging** — Log standardization
- 🧪 **Vitest Testing** — Testing patterns
- 🔍 **Find Skills** — Discover and install more skills

> To add more skills: `npx skills find [query]` or browse [skills.sh](https://skills.sh/)

### DevOps
- 🐳 **Docker** — Multi-stage production build + dev compose
- 🔄 **CI/CD** — GitHub Actions for lint, test, build, deploy
- 🧪 **Testing** — Vitest with React Testing Library
- 📚 **Documentation** — Architecture, API, Security, Contributing, Deployment

## 🚀 Quick Start

### Prerequisites

- [Bun](https://bun.sh) >= 1.2
- [Node.js](https://nodejs.org) >= 20

### Installation

```bash
# Clone the repository
git clone https://github.com/your-org/agentforge.git
cd agentforge

# Run the setup script
bun run setup

# Start development server
bun run dev
```

### Environment Variables

Copy `.env` and configure the following:

```env
# Required
DATABASE_URL="file:./dev.db"
NEXTAUTH_SECRET="your-secret-key-min-32-chars"
NEXTAUTH_URL="http://localhost:3000"

# AI Providers (add as needed)
OPENAI_API_KEY="sk-..."
ANTHROPIC_API_KEY="sk-ant-..."
GOOGLE_AI_API_KEY="AI..."

# OAuth (optional)
GOOGLE_CLIENT_ID="..."
GOOGLE_CLIENT_SECRET="..."
GITHUB_CLIENT_ID="..."
GITHUB_CLIENT_SECRET="..."
```

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── (dashboard)/        # Dashboard route group
│   ├── api/v1/             # Versioned API routes
│   └── layout.tsx          # Root layout
├── components/
│   ├── ui/                 # shadcn/ui components
│   ├── layout/             # Sidebar, layout components
│   └── providers/          # React context providers
├── features/               # Feature modules
│   ├── auth/               # Authentication
│   ├── dashboard/          # Dashboard
│   ├── projects/           # Project management
│   ├── ai-chat/            # AI chat interface
│   └── notifications/      # Notifications
├── services/
│   └── ai/                 # AI integration layer
│       ├── providers/      # OpenAI, Anthropic, Google
│       ├── utils/          # Token counting, costs
│       ├── tools/          # AI tool registry
│       └── prompts/        # System prompts
└── lib/                    # Shared utilities
```

## 🧪 Testing

```bash
# Run all tests
bun run test

# Run tests in watch mode
bun run test -- --watch

# Run with coverage
bun run test -- --coverage
```

## 🐳 Docker

```bash
# Development
docker compose -f docker/docker-compose.yml up

# Production
docker compose -f docker/docker-compose.prod.yml up -d
```

## 📚 Documentation

| Document | Description |
|----------|-------------|
| [Architecture](docs/ARCHITECTURE.md) | System design, layers, data flow |
| [API Reference](docs/API.md) | Endpoints, authentication, responses |
| [Security](docs/SECURITY.md) | Auth flow, RBAC, best practices |
| [Contributing](docs/CONTRIBUTING.md) | Development workflow, code style |
| [Deployment](docs/DEPLOYMENT.md) | Docker, Vercel, Fly.io guides |

## 🛠️ Scripts

| Command | Description |
|---------|-------------|
| `bun run dev` | Start development server |
| `bun run build` | Build for production |
| `bun run start` | Start production server |
| `bun run lint` | Run ESLint |
| `bun run test` | Run Vitest |
| `bun run seed` | Seed database with sample data |
| `bun run setup` | First-time project setup |

## 🏗️ Architecture

AgentForge follows a **feature-driven architecture** with clear separation of concerns:

- **Presentation Layer**: Pages, components, hooks
- **Feature Layer**: Self-contained feature modules
- **Service Layer**: Business logic and AI integration
- **Infrastructure Layer**: Database, auth, API routes

Each feature module contains its own types, schemas, repositories, services, components, hooks, and tests.

## 🔐 Security

- **Authentication**: NextAuth.js v4 with multiple OAuth providers
- **Authorization**: Role-based access control (RBAC)
- **Validation**: Zod schemas at all API boundaries
- **Data Protection**: Prisma ORM prevents SQL injection
- **Password Security**: bcryptjs with 12 salt rounds

See [SECURITY.md](docs/SECURITY.md) for detailed security documentation.

## 📄 License

MIT License — see [LICENSE](LICENSE) for details.

---

Built with ❤️ using Next.js, TypeScript, and AI.
