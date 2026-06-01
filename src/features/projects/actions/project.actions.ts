"use server";

import { projectService } from "../services/project.service";
import { createProjectSchema, updateProjectSchema } from "../schemas/project.schema";
import type { CreateProjectFormData, UpdateProjectFormData } from "../schemas/project.schema";

export async function createProjectAction(data: CreateProjectFormData, userId: string) {
  const validated = createProjectSchema.parse(data);
  return projectService.createProject(validated, userId);
}

export async function updateProjectAction(
  id: string,
  data: UpdateProjectFormData,
  userId: string
) {
  const validated = updateProjectSchema.parse(data);
  return projectService.updateProject(id, validated, userId);
}

export async function deleteProjectAction(id: string, userId: string) {
  return projectService.deleteProject(id, userId);
}
