import { ProjectRepository } from "../repositories/project.repository";
import type {
  Project,
  CreateProjectInput,
  UpdateProjectInput,
  ProjectFilters,
  PaginatedResult,
} from "../types";
import {
  NotFoundError,
  AuthorizationError,
  ValidationError,
} from "@/server/api/errors";

export class ProjectService {
  constructor(private repository: ProjectRepository) {}

  async getProjects(filters: ProjectFilters): Promise<PaginatedResult<Project>> {
    return this.repository.findAll(filters);
  }

  async getProject(id: string): Promise<Project> {
    const project = await this.repository.findById(id);
    if (!project) {
      throw new NotFoundError("Project");
    }
    return project;
  }

  async createProject(
    data: CreateProjectInput,
    userId: string
  ): Promise<Project> {
    if (!data.name.trim()) {
      throw new ValidationError("Project name is required", { name: ["Project name is required"] });
    }
    if (!data.description.trim()) {
      throw new ValidationError("Project description is required", { description: ["Project description is required"] });
    }

    return this.repository.create({
      ...data,
      ownerId: userId,
    });
  }

  async updateProject(
    id: string,
    data: UpdateProjectInput,
    userId: string
  ): Promise<Project> {
    const existing = await this.repository.findById(id);
    if (!existing) {
      throw new NotFoundError("Project");
    }

    if (existing.ownerId !== userId) {
      throw new AuthorizationError("Only the project owner can update this project");
    }

    return this.repository.update(id, data);
  }

  async deleteProject(id: string, userId: string): Promise<void> {
    const existing = await this.repository.findById(id);
    if (!existing) {
      throw new NotFoundError("Project");
    }

    if (existing.ownerId !== userId) {
      throw new AuthorizationError("Only the project owner can delete this project");
    }

    return this.repository.delete(id);
  }

  async getProjectsByOrganization(orgId: string): Promise<Project[]> {
    return this.repository.findByOrganization(orgId);
  }
}

export const projectService = new ProjectService(new ProjectRepository());
