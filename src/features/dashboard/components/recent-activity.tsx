"use client";

import {
  FolderKanban,
  UserPlus,
  Zap,
  Rocket,
  MessageSquare,
  Pencil,
} from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { ActivityItem } from "../types";

interface RecentActivityProps {
  activities: ActivityItem[] | undefined;
  isLoading: boolean;
}

const activityIcons: Record<ActivityItem["type"], typeof FolderKanban> = {
  project_created: FolderKanban,
  project_updated: Pencil,
  user_joined: UserPlus,
  ai_request: Zap,
  deployment: Rocket,
  comment: MessageSquare,
};

const activityColors: Record<ActivityItem["type"], string> = {
  project_created: "text-emerald-600 bg-emerald-50",
  project_updated: "text-amber-600 bg-amber-50",
  user_joined: "text-sky-600 bg-sky-50",
  ai_request: "text-violet-600 bg-violet-50",
  deployment: "text-rose-600 bg-rose-50",
  comment: "text-slate-600 bg-slate-50",
};

function formatRelativeTime(date: Date): string {
  const now = new Date();
  const diff = now.getTime() - new Date(date).getTime();
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 7) return `${days}d ago`;
  return new Date(date).toLocaleDateString();
}

export function RecentActivity({ activities, isLoading }: RecentActivityProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="space-y-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="h-9 w-9 animate-pulse rounded-full bg-muted" />
                <div className="flex-1 space-y-1">
                  <div className="h-4 w-3/4 animate-pulse rounded bg-muted" />
                  <div className="h-3 w-1/2 animate-pulse rounded bg-muted" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <ScrollArea className="h-[360px]">
            <div className="space-y-4">
              {activities?.map((activity) => {
                const Icon = activityIcons[activity.type];
                const colorClasses = activityColors[activity.type];

                return (
                  <div
                    key={activity.id}
                    className="flex items-start gap-3 rounded-lg p-2 transition-colors hover:bg-muted/50"
                  >
                    <div className="relative">
                      <Avatar className="h-9 w-9">
                        <AvatarFallback className="text-xs">
                          {activity.userName
                            .split(" ")
                            .map((n) => n[0])
                            .join("")
                            .toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div
                        className={`absolute -bottom-0.5 -right-0.5 rounded-full p-1 ${colorClasses}`}
                      >
                        <Icon className="h-2.5 w-2.5" />
                      </div>
                    </div>
                    <div className="flex-1 space-y-0.5">
                      <p className="text-sm font-medium leading-tight">
                        {activity.title}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {activity.description}
                      </p>
                      <p className="text-xs text-muted-foreground/60">
                        {formatRelativeTime(activity.timestamp)}
                      </p>
                    </div>
                  </div>
                );
              })}

              {!activities?.length && (
                <p className="py-8 text-center text-sm text-muted-foreground">
                  No recent activity
                </p>
              )}
            </div>
          </ScrollArea>
        )}
      </CardContent>
    </Card>
  );
}
