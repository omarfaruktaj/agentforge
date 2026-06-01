export const siteConfig = {
  name: "AgentForge",
  description: "Ultimate AI-Native Enterprise Next.js Starter Template",
  url: "https://agentforge.dev",
  ogImage: "https://agentforge.dev/og.png",
  locale: "en-US",
  themeColor: "#09090b",
  themeColorDark: "#18181b",
  links: {
    github: "https://github.com/agentforge/agentforge",
    discord: "https://discord.gg/agentforge",
    twitter: "https://twitter.com/agentforge",
    documentation: "https://docs.agentforge.dev",
  },
  navigation: {
    main: [
      {
        title: "Dashboard",
        href: "/dashboard",
        icon: "LayoutDashboard",
      },
      {
        title: "Projects",
        href: "/projects",
        icon: "FolderKanban",
      },
      {
        title: "AI Chat",
        href: "/chat",
        icon: "MessageSquare",
      },
      {
        title: "Settings",
        href: "/settings",
        icon: "Settings",
      },
    ],
    footer: [
      {
        title: "Documentation",
        href: "https://docs.agentforge.dev",
      },
      {
        title: "GitHub",
        href: "https://github.com/agentforge/agentforge",
      },
      {
        title: "Discord",
        href: "https://discord.gg/agentforge",
      },
    ],
  },
  auth: {
    pages: {
      signIn: "/auth/signin",
      signOut: "/auth/signout",
      error: "/auth/error",
      verifyRequest: "/auth/verify",
      newUser: "/auth/register",
    },
    redirectAfterSignIn: "/dashboard",
    redirectAfterSignOut: "/",
    sessionMaxAge: 24 * 60 * 60, // 24 hours in seconds
    sessionUpdateAge: 60 * 60, // 1 hour in seconds
  },
  api: {
    rateLimiting: {
      windowMs: 60 * 1000, // 1 minute
      maxPublic: 100,
      maxAuthenticated: 300,
      maxLogin: 5,
    },
    pagination: {
      defaultPageSize: 10,
      maxPageSize: 100,
    },
  },
  features: {
    aiChat: true,
    projects: true,
    teamManagement: true,
    auditLog: true,
    notifications: true,
    darkMode: true,
  },
} as const;

export type SiteConfig = typeof siteConfig;
