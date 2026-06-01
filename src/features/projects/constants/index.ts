import type { ProjectStatus } from "../types";

export const PROJECT_STATUSES: Array<{
  value: ProjectStatus;
  label: string;
  color: string;
  bgColor: string;
  description: string;
}> = [
  {
    value: "planning",
    label: "Planning",
    color: "text-sky-700",
    bgColor: "bg-sky-50 border-sky-200",
    description: "Project is in the planning phase",
  },
  {
    value: "active",
    label: "Active",
    color: "text-emerald-700",
    bgColor: "bg-emerald-50 border-emerald-200",
    description: "Project is currently active",
  },
  {
    value: "on_hold",
    label: "On Hold",
    color: "text-amber-700",
    bgColor: "bg-amber-50 border-amber-200",
    description: "Project is temporarily on hold",
  },
  {
    value: "completed",
    label: "Completed",
    color: "text-slate-700",
    bgColor: "bg-slate-50 border-slate-200",
    description: "Project has been completed",
  },
  {
    value: "archived",
    label: "Archived",
    color: "text-rose-700",
    bgColor: "bg-rose-50 border-rose-200",
    description: "Project has been archived",
  },
];

export const DEFAULT_PAGE_SIZE = 10;
export const MAX_PAGE_SIZE = 100;

export const PROJECT_SORT_OPTIONS = [
  { value: "name", label: "Name" },
  { value: "createdAt", label: "Created Date" },
  { value: "updatedAt", label: "Updated Date" },
] as const;
