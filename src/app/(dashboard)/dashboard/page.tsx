"use client";

import { DashboardHeader } from "@/features/dashboard/components/dashboard-header";
import { StatsCards } from "@/features/dashboard/components/stats-cards";
import { RecentActivity } from "@/features/dashboard/components/recent-activity";
import { QuickActions } from "@/features/dashboard/components/quick-actions";
import { useDashboardStats, useRecentActivity } from "@/features/dashboard/hooks/use-dashboard";

const mockStats = {
  totalUsers: 2847,
  totalProjects: 156,
  totalRevenue: 48250,
  aiRequests: 12840,
  usersGrowth: 12.5,
  projectsGrowth: 8.3,
  revenueGrowth: 15.2,
  aiRequestsGrowth: 24.8,
};

const mockActivity = [
  {
    id: "1",
    type: "project_created" as const,
    title: "New project created",
    description: "AI Marketing Dashboard was created by Sarah Chen",
    timestamp: new Date(Date.now() - 1000 * 60 * 5),
    userId: "u1",
    userName: "Sarah Chen",
  },
  {
    id: "2",
    type: "ai_request" as const,
    title: "AI analysis completed",
    description: "Market trend analysis generated 15 insights",
    timestamp: new Date(Date.now() - 1000 * 60 * 23),
    userId: "u2",
    userName: "Alex Kim",
  },
  {
    id: "3",
    type: "deployment" as const,
    title: "Deployment successful",
    description: "Production deployment v2.4.1 completed",
    timestamp: new Date(Date.now() - 1000 * 60 * 45),
    userId: "u3",
    userName: "Mike Johnson",
  },
  {
    id: "4",
    type: "user_joined" as const,
    title: "New team member",
    description: "Emma Wilson joined the Engineering team",
    timestamp: new Date(Date.now() - 1000 * 60 * 120),
    userId: "u4",
    userName: "Emma Wilson",
  },
  {
    id: "5",
    type: "project_updated" as const,
    title: "Project milestone reached",
    description: "Backend API v2 reached 100% completion",
    timestamp: new Date(Date.now() - 1000 * 60 * 180),
    userId: "u5",
    userName: "David Park",
  },
  {
    id: "6",
    type: "comment" as const,
    title: "New comment",
    description: "Lisa commented on the design review document",
    timestamp: new Date(Date.now() - 1000 * 60 * 240),
    userId: "u6",
    userName: "Lisa Thompson",
  },
];

export default function DashboardPage() {
  const statsQuery = useDashboardStats();
  const activityQuery = useRecentActivity();

  const stats = statsQuery.data ?? mockStats;
  const activities = activityQuery.data ?? mockActivity;
  const isLoading = statsQuery.isLoading && activityQuery.isLoading;

  return (
    <div className="space-y-6">
      <DashboardHeader userName="User" />

      <StatsCards stats={stats} isLoading={isLoading} />

      <div className="grid gap-6 lg:grid-cols-2">
        <RecentActivity activities={activities} isLoading={isLoading} />
        <QuickActions />
      </div>
    </div>
  );
}
