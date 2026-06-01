"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/shared/logo";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { UserMenu } from "@/components/shared/user-menu";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

interface NavItem {
  label: string;
  href: string;
  active?: boolean;
}

interface HeaderProps {
  navItems?: NavItem[];
  user?: {
    name?: string | null;
    email?: string | null;
    image?: string | null;
  } | null;
  onSignOut?: () => void;
  onNavigate?: (href: string) => void;
  className?: string;
}

export function Header({
  navItems = [],
  user,
  onSignOut,
  onNavigate,
  className,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60",
        className
      )}
    >
      <div className="flex h-14 items-center px-4 md:px-6">
        {/* Logo */}
        <div className="flex items-center mr-6">
          <Logo variant="full" size="md" />
        </div>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1 flex-1">
          {navItems.map((item) => (
            <Button
              key={item.href}
              variant={item.active ? "secondary" : "ghost"}
              size="sm"
              onClick={() => onNavigate?.(item.href)}
              className={cn(
                "text-sm",
                item.active && "font-medium"
              )}
            >
              {item.label}
            </Button>
          ))}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-2 ml-auto">
          <ThemeToggle />
          <div className="hidden md:block">
            <UserMenu user={user} onSignOut={onSignOut} />
          </div>

          {/* Mobile menu toggle */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            <span className="sr-only">Toggle menu</span>
          </Button>
        </div>
      </div>

      {/* Mobile nav */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t bg-background">
          <nav className="flex flex-col p-4 gap-1">
            {navItems.map((item) => (
              <Button
                key={item.href}
                variant={item.active ? "secondary" : "ghost"}
                size="default"
                onClick={() => {
                  onNavigate?.(item.href);
                  setMobileMenuOpen(false);
                }}
                className={cn(
                  "justify-start text-sm",
                  item.active && "font-medium"
                )}
              >
                {item.label}
              </Button>
            ))}
            <div className="pt-2 border-t mt-2">
              <UserMenu user={user} onSignOut={onSignOut} />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
