"use client";

import { cn } from "@/lib/utils";

interface LogoProps {
  variant?: "icon" | "full";
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

const sizeMap = {
  sm: { icon: 24, text: "text-sm", gap: "gap-1" },
  md: { icon: 32, text: "text-base", gap: "gap-1.5" },
  lg: { icon: 40, text: "text-lg", gap: "gap-2" },
  xl: { icon: 48, text: "text-xl", gap: "gap-2" },
};

function AnvilIcon({ size, className }: { size: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Anvil base */}
      <rect x="8" y="48" width="48" height="6" rx="2" fill="currentColor" opacity="0.9" />
      {/* Anvil stand */}
      <rect x="22" y="40" width="20" height="8" rx="1" fill="currentColor" opacity="0.8" />
      {/* Anvil body */}
      <path
        d="M10 40H54V36C54 35 53 34 52 34H12C11 34 10 35 10 36V40Z"
        fill="currentColor"
        opacity="0.95"
      />
      {/* Anvil top face */}
      <rect x="8" y="30" width="48" height="4" rx="1" fill="currentColor" />
      {/* Anvil horn (left) */}
      <path
        d="M8 30H4C3 30 2 29 3 28L8 24V30Z"
        fill="currentColor"
        opacity="0.9"
      />
      {/* Spark effects */}
      <circle cx="20" cy="22" r="1.5" fill="currentColor" opacity="0.6" />
      <circle cx="28" cy="18" r="1" fill="currentColor" opacity="0.4" />
      <circle cx="36" cy="20" r="1.2" fill="currentColor" opacity="0.5" />
      <circle cx="24" cy="16" r="0.8" fill="currentColor" opacity="0.3" />
      <circle cx="32" cy="14" r="0.7" fill="currentColor" opacity="0.25" />
    </svg>
  );
}

export function Logo({ variant = "full", size = "md", className }: LogoProps) {
  const config = sizeMap[size];

  if (variant === "icon") {
    return (
      <div className={cn("flex items-center justify-center text-primary", className)}>
        <AnvilIcon size={config.icon} />
      </div>
    );
  }

  return (
    <div className={cn("flex items-center text-primary", config.gap, className)}>
      <AnvilIcon size={config.icon} />
      <span className={cn("font-bold tracking-tight", config.text)}>
        Agent
        <span className="text-muted-foreground font-medium">Forge</span>
      </span>
    </div>
  );
}

export { AnvilIcon };
