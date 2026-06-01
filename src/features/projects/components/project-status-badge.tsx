"use client";

import type { ProjectStatus } from "../types";
import { PROJECT_STATUSES } from "../constants";
import { Badge } from "@/components/ui/badge";

interface ProjectStatusBadgeProps {
  status: ProjectStatus;
  showLabel?: boolean;
}

export function ProjectStatusBadge({
  status,
  showLabel = true,
}: ProjectStatusBadgeProps) {
  const statusConfig = PROJECT_STATUSES.find((s) => s.value === status);

  if (!statusConfig) {
    return showLabel ? (
      <Badge variant="outline">{status}</Badge>
    ) : null;
  }

  return (
    <Badge
      variant="outline"
      className={`${statusConfig.bgColor} ${statusConfig.color} border font-medium`}
    >
      {showLabel ? statusConfig.label : null}
    </Badge>
  );
}
