export type ProjectStatus = "planning" | "active" | "on_hold" | "completed" | "archived";

export interface Project {
  id: string;
  name: string;
  description: string;
  status: ProjectStatus;
  organizationId: string;
  ownerId: string;
  createdAt: Date;
  updatedAt: Date;
}

// Re-export zod-inferred types from the schema
export type {
  CreateProjectInput,
  UpdateProjectInput,
  CreateProjectFormData,
  UpdateProjectFormData,
} from "../schemas/project.schema";

export interface ProjectFilters {
  status?: ProjectStatus;
  organizationId?: string;
  search?: string;
  page?: number;
  limit?: number;
  sortBy?: "name" | "createdAt" | "updatedAt";
  sortOrder?: "asc" | "desc";
}

export interface PaginatedResult<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
