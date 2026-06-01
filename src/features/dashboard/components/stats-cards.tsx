"use client";

import { Users, FolderKanban, DollarSign, Zap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { DashboardStats } from "../types";

interface StatsCardsProps {
  stats: DashboardStats | undefined;
  isLoading: boolean;
}

const statConfigs = [
  {
    key: "totalUsers" as const,
    growthKey: "usersGrowth" as const,
    label: "Total Users",
    icon: Users,
    format: (v: number) => v.toLocaleString(),
    color: "text-emerald-600",
    bgColor: "bg-emerald-50",
  },
  {
    key: "totalProjects" as const,
    growthKey: "projectsGrowth" as const,
    label: "Projects",
    icon: FolderKanban,
    format: (v: number) => v.toLocaleString(),
    color: "text-amber-600",
    bgColor: "bg-amber-50",
  },
  {
    key: "totalRevenue" as const,
    growthKey: "revenueGrowth" as const,
    label: "Revenue",
    icon: DollarSign,
    format: (v: number) => `$${v.toLocaleString()}`,
    color: "text-rose-600",
    bgColor: "bg-rose-50",
  },
  {
    key: "aiRequests" as const,
    growthKey: "aiRequestsGrowth" as const,
    label: "AI Requests",
    icon: Zap,
    format: (v: number) => v.toLocaleString(),
    color: "text-violet-600",
    bgColor: "bg-violet-50",
  },
];

export function StatsCards({ stats, isLoading }: StatsCardsProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {statConfigs.map((config) => {
        const Icon = config.icon;
        const value = stats?.[config.key] ?? 0;
        const growth = stats?.[config.growthKey] ?? 0;

        return (
          <Card key={config.key} className="relative overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {config.label}
              </CardTitle>
              <div className={`rounded-lg p-2 ${config.bgColor}`}>
                <Icon className={`h-4 w-4 ${config.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="h-8 w-24 animate-pulse rounded bg-muted" />
              ) : (
                <>
                  <div className="text-2xl font-bold">{config.format(value)}</div>
                  <p className="text-xs text-muted-foreground mt-1">
                    <span
                      className={
                        growth >= 0 ? "text-emerald-600" : "text-rose-600"
                      }
                    >
                      {growth >= 0 ? "+" : ""}
                      {growth}%{" "}
                    </span>
                    from last month
                  </p>
                </>
              )}
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
