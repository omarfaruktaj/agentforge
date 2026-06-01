"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import type { Notification } from "../types";

async function fetchNotifications(): Promise<Notification[]> {
  const response = await fetch("/api/v1/notifications");
  if (!response.ok) throw new Error("Failed to fetch notifications");
  return response.json();
}

async function markAsRead(id: string): Promise<void> {
  await fetch(`/api/v1/notifications/${id}/read`, { method: "PATCH" });
}

async function markAllAsRead(): Promise<void> {
  await fetch("/api/v1/notifications/read-all", { method: "PATCH" });
}

export function useNotifications() {
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ["notifications"],
    queryFn: fetchNotifications,
    refetchInterval: 30000,
  });

  const markReadMutation = useMutation({
    mutationFn: markAsRead,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
    },
  });

  const markAllReadMutation = useMutation({
    mutationFn: markAllAsRead,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
    },
  });

  const unreadCount = query.data?.filter((n) => !n.read).length ?? 0;

  return {
    notifications: query.data ?? [],
    unreadCount,
    isLoading: query.isLoading,
    markAsRead: markReadMutation.mutate,
    markAllAsRead: markAllReadMutation.mutate,
  };
}
