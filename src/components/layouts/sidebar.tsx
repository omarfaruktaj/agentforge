"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  SidebarSeparator,
} from "@/components/ui/sidebar";
import { Logo } from "@/components/shared/logo";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { ChevronRight } from "lucide-react";

export interface SidebarNavItem {
  label: string;
  href: string;
  icon?: React.ReactNode;
  active?: boolean;
  badge?: string | number;
}

export interface SidebarNavGroup {
  title?: string;
  items: SidebarNavItem[];
  collapsible?: boolean;
  defaultOpen?: boolean;
}

interface AppSidebarProps {
  groups: SidebarNavGroup[];
  onNavigate?: (href: string) => void;
  footer?: React.ReactNode;
  className?: string;
}

export function AppSidebar({
  groups,
  onNavigate,
  footer,
  className,
}: AppSidebarProps) {
  return (
    <Sidebar collapsible="icon" className={cn(className)}>
      <SidebarHeader>
        <div className="flex items-center gap-2 px-2 py-1 group-data-[collapsible=icon]:justify-center">
          <Logo variant="icon" size="md" />
          <span className="text-sm font-bold tracking-tight group-data-[collapsible=icon]:hidden">
            Agent<span className="font-medium text-muted-foreground">Forge</span>
          </span>
        </div>
      </SidebarHeader>
      <SidebarSeparator />
      <SidebarContent>
        {groups.map((group, groupIdx) => {
          if (group.collapsible && group.title) {
            return (
              <Collapsible
                key={groupIdx}
                defaultOpen={group.defaultOpen ?? true}
                className="group/collapsible"
              >
                <SidebarGroup>
                  <CollapsibleTrigger asChild>
                    <SidebarGroupLabel asChild>
                      <button className="flex w-full items-center">
                        <span>{group.title}</span>
                        <ChevronRight className="ml-auto size-4 transition-transform group-data-[state=open]/collapsible:rotate-90" />
                      </button>
                    </SidebarGroupLabel>
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <SidebarGroupContent>
                      <SidebarMenu>
                        {group.items.map((item) => (
                          <SidebarMenuItem key={item.href}>
                            <SidebarMenuButton
                              isActive={item.active}
                              tooltip={item.label}
                              onClick={() => onNavigate?.(item.href)}
                            >
                              {item.icon}
                              <span>{item.label}</span>
                              {item.badge !== undefined && (
                                <span className="ml-auto text-xs font-medium text-muted-foreground group-data-[collapsible=icon]:hidden">
                                  {item.badge}
                                </span>
                              )}
                            </SidebarMenuButton>
                          </SidebarMenuItem>
                        ))}
                      </SidebarMenu>
                    </SidebarGroupContent>
                  </CollapsibleContent>
                </SidebarGroup>
              </Collapsible>
            );
          }

          return (
            <SidebarGroup key={groupIdx}>
              {group.title && <SidebarGroupLabel>{group.title}</SidebarGroupLabel>}
              <SidebarGroupContent>
                <SidebarMenu>
                  {group.items.map((item) => (
                    <SidebarMenuItem key={item.href}>
                      <SidebarMenuButton
                        isActive={item.active}
                        tooltip={item.label}
                        onClick={() => onNavigate?.(item.href)}
                      >
                        {item.icon}
                        <span>{item.label}</span>
                        {item.badge !== undefined && (
                          <span className="ml-auto text-xs font-medium text-muted-foreground group-data-[collapsible=icon]:hidden">
                            {item.badge}
                          </span>
                        )}
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          );
        })}
      </SidebarContent>
      {footer && (
        <>
          <SidebarSeparator />
          <SidebarFooter>{footer}</SidebarFooter>
        </>
      )}
      <SidebarRail />
    </Sidebar>
  );
}
