"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/shared/logo";

interface AuthLayoutProps {
  children: React.ReactNode;
  className?: string;
}

export function AuthLayout({ children, className }: AuthLayoutProps) {
  return (
    <div
      className={cn(
        "relative flex min-h-screen flex-col items-center justify-center bg-background px-4 py-12",
        className
      )}
    >
      {/* Background pattern */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 size-80 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 size-80 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute top-1/4 left-1/4 size-2 rounded-full bg-primary/20" />
        <div className="absolute top-1/3 right-1/3 size-1.5 rounded-full bg-primary/15" />
        <div className="absolute bottom-1/3 left-1/2 size-2 rounded-full bg-primary/10" />
        <div className="absolute top-2/3 right-1/4 size-1 rounded-full bg-primary/20" />
        {/* Subtle grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,0,0,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,.1) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
      </div>

      <div className="relative z-10 w-full max-w-md">
        <div className="mb-8 flex justify-center">
          <Logo variant="full" size="lg" />
        </div>
        <div className="rounded-2xl border bg-card p-6 shadow-sm">
          {children}
        </div>
      </div>
    </div>
  );
}
