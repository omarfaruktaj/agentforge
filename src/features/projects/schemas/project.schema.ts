import { z } from "zod";

export const createProjectSchema = z.object({
  name: z
    .string()
    .min(1, "Project name is required")
    .max(100, "Project name must be less than 100 characters"),
  description: z
    .string()
    .min(1, "Project description is required")
    .max(500, "Description must be less than 500 characters"),
  organizationId: z.string().uuid().optional(),
  ownerId: z.string().uuid().optional(),
});

export const updateProjectSchema = z.object({
  name: z
    .string()
    .min(1, "Project name is required")
    .max(100)
    .optional(),
  description: z
    .string()
    .max(500)
    .optional(),
  status: z
    .enum(["planning", "active", "on_hold", "completed", "archived"])
    .optional(),
});

export type CreateProjectInput = z.infer<typeof createProjectSchema>;
export type UpdateProjectInput = z.infer<typeof updateProjectSchema>;

// Backward-compatible aliases
export type CreateProjectFormData = CreateProjectInput;
export type UpdateProjectFormData = UpdateProjectInput;
