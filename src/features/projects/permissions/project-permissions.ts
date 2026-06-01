import type { Project, ProjectStatus } from "../types";

interface PermissionContext {
  userId: string;
  organizationId?: string;
  roles?: string[];
}

export function canCreateProject(context: PermissionContext): boolean {
  return !!context.userId && !!context.organizationId;
}

export function canViewProject(
  project: Project,
  context: PermissionContext
): boolean {
  if (project.organizationId === context.organizationId) return true;
  if (project.ownerId === context.userId) return true;
  if (context.roles?.includes("admin")) return true;
  return false;
}

export function canEditProject(
  project: Project,
  context: PermissionContext
): boolean {
  if (project.ownerId === context.userId) return true;
  if (context.roles?.includes("admin")) return true;
  if (context.roles?.includes("project_manager")) return true;
  return false;
}

export function canDeleteProject(
  project: Project,
  context: PermissionContext
): boolean {
  if (project.ownerId === context.userId) return true;
  if (context.roles?.includes("admin")) return true;
  return false;
}

export function canChangeProjectStatus(
  project: Project,
  newStatus: ProjectStatus,
  context: PermissionContext
): boolean {
  if (!canEditProject(project, context)) return false;

  if (project.status === "completed" && newStatus !== "active") {
    return context.roles?.includes("admin") ?? false;
  }

  if (project.status === "archived" && newStatus !== "planning") {
    return context.roles?.includes("admin") ?? false;
  }

  return true;
}
