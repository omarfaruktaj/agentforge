"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { AlertTriangle, XCircle, Info } from "lucide-react";

type ErrorSeverity = "error" | "warning" | "info";

interface ErrorStateProps {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  retry?: {
    label?: string;
    onClick: () => void;
  };
  severity?: ErrorSeverity;
  className?: string;
}

export type { ErrorStateProps };

const severityConfig: Record<
  ErrorSeverity,
  { icon: React.ReactNode; iconBg: string; iconColor: string }
> = {
  error: {
    icon: <XCircle className="size-6" />,
    iconBg: "bg-destructive/10",
    iconColor: "text-destructive",
  },
  warning: {
    icon: <AlertTriangle className="size-6" />,
    iconBg: "bg-amber-500/10",
    iconColor: "text-amber-600 dark:text-amber-400",
  },
  info: {
    icon: <Info className="size-6" />,
    iconBg: "bg-muted",
    iconColor: "text-muted-foreground",
  },
};

export function ErrorState({
  icon,
  title,
  description,
  retry,
  severity = "error",
  className,
}: ErrorStateProps) {
  const config = severityConfig[severity];

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center text-center py-12",
        className
      )}
    >
      <div
        className={cn(
          "flex size-14 items-center justify-center rounded-full mb-4",
          config.iconBg,
          config.iconColor
        )}
      >
        {icon ?? config.icon}
      </div>
      <h3 className="text-lg font-semibold mb-1">{title}</h3>
      {description && (
        <p className="text-sm text-muted-foreground max-w-md mb-4">
          {description}
        </p>
      )}
      {retry && (
        <Button variant="outline" onClick={retry.onClick}>
          {retry.label ?? "Try again"}
        </Button>
      )}
    </div>
  );
}
