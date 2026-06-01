"use client";

import Link from "next/link";
import {
  Plus,
  FolderKanban,
  MessageSquare,
  BarChart3,
  Users,
  Zap,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const quickActions = [
  {
    id: "new-project",
    label: "New Project",
    description: "Create a new project",
    icon: Plus,
    href: "/projects?action=create",
    color: "text-emerald-600",
    bgColor: "bg-emerald-50 hover:bg-emerald-100",
  },
  {
    id: "ai-chat",
    label: "AI Chat",
    description: "Start a conversation",
    icon: MessageSquare,
    href: "/ai",
    color: "text-violet-600",
    bgColor: "bg-violet-50 hover:bg-violet-100",
  },
  {
    id: "projects",
    label: "View Projects",
    description: "Browse all projects",
    icon: FolderKanban,
    href: "/projects",
    color: "text-amber-600",
    bgColor: "bg-amber-50 hover:bg-amber-100",
  },
  {
    id: "analytics",
    label: "Analytics",
    description: "View usage metrics",
    icon: BarChart3,
    href: "/dashboard",
    color: "text-sky-600",
    bgColor: "bg-sky-50 hover:bg-sky-100",
  },
  {
    id: "team",
    label: "Team",
    description: "Manage team members",
    icon: Users,
    href: "/settings",
    color: "text-rose-600",
    bgColor: "bg-rose-50 hover:bg-rose-100",
  },
  {
    id: "api-keys",
    label: "API Keys",
    description: "Manage API access",
    icon: Zap,
    href: "/settings",
    color: "text-orange-600",
    bgColor: "bg-orange-50 hover:bg-orange-100",
  },
];

export function QuickActions() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Quick Actions</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-3 grid-cols-2">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <Link
                key={action.id}
                href={action.href}
                className={`flex items-center gap-3 rounded-lg p-3 transition-colors ${action.bgColor}`}
              >
                <Icon className={`h-5 w-5 ${action.color}`} />
                <div className="min-w-0">
                  <p className="text-sm font-medium truncate">{action.label}</p>
                  <p className="text-xs text-muted-foreground truncate">
                    {action.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
