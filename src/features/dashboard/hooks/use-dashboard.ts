"use client";

import { useQuery } from "@tanstack/react-query";
import type { DashboardStats, ActivityItem } from "../types";

async function fetchDashboardStats(): Promise<DashboardStats> {
  const response = await fetch("/api/v1/dashboard/stats");
  if (!response.ok) throw new Error("Failed to fetch dashboard stats");
  return response.json();
}

async function fetchRecentActivity(): Promise<ActivityItem[]> {
  const response = await fetch("/api/v1/dashboard/activity");
  if (!response.ok) throw new Error("Failed to fetch recent activity");
  return response.json();
}

export function useDashboardStats() {
  return useQuery({
    queryKey: ["dashboard", "stats"],
    queryFn: fetchDashboardStats,
    refetchInterval: 30000,
  });
}

export function useRecentActivity() {
  return useQuery({
    queryKey: ["dashboard", "activity"],
    queryFn: fetchRecentActivity,
    refetchInterval: 60000,
  });
}
