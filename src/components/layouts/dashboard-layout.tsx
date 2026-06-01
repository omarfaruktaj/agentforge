"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { AppSidebar, type SidebarNavGroup } from "@/components/layouts/sidebar";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { UserMenu } from "@/components/shared/user-menu";
import { Separator } from "@/components/ui/separator";

interface DashboardLayoutProps {
  children: React.ReactNode;
  sidebarGroups: SidebarNavGroup[];
  onNavigate?: (href: string) => void;
  user?: {
    name?: string | null;
    email?: string | null;
    image?: string | null;
  } | null;
  onSignOut?: () => void;
  className?: string;
}

export function DashboardLayout({
  children,
  sidebarGroups,
  onNavigate,
  user,
  onSignOut,
  className,
}: DashboardLayoutProps) {
  return (
    <SidebarProvider>
      <AppSidebar groups={sidebarGroups} onNavigate={onNavigate} />
      <SidebarInset>
        <header className="flex h-14 items-center gap-2 px-4 border-b bg-background/80 backdrop-blur-md">
          <SidebarTrigger />
          <Separator orientation="vertical" className="h-5" />
          <div className="flex-1" />
          <ThemeToggle />
          <UserMenu user={user} onSignOut={onSignOut} />
        </header>
        <main className={cn("flex-1 p-4 md:p-6", className)}>
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
