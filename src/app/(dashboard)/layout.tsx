import type { Metadata } from "next";
import { DashboardLayout } from "@/components/layouts/dashboard-layout";
import {
  LayoutDashboard,
  FolderKanban,
  MessageSquare,
  Settings,
} from "lucide-react";

export const metadata: Metadata = {
  title: "AgentForge - Dashboard",
  description: "Enterprise AI-powered project management platform",
};

const sidebarNavGroups = [
  {
    title: "Navigation",
    items: [
      {
        label: "Dashboard",
        href: "/dashboard",
        icon: <LayoutDashboard className="h-4 w-4" />,
      },
      {
        label: "Projects",
        href: "/projects",
        icon: <FolderKanban className="h-4 w-4" />,
      },
      {
        label: "AI Chat",
        href: "/ai",
        icon: <MessageSquare className="h-4 w-4" />,
      },
      {
        label: "Settings",
        href: "/settings",
        icon: <Settings className="h-4 w-4" />,
      },
    ],
  },
];

export default function DashboardGroupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DashboardLayout sidebarGroups={sidebarNavGroups}>
      {children}
    </DashboardLayout>
  );
}
