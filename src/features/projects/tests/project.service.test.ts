import { describe, it, expect, vi, beforeEach } from "vitest";
import { ProjectService } from "../services/project.service";
import { ProjectRepository } from "../repositories/project.repository";
import type { Project, CreateProjectInput, UpdateProjectInput, PaginatedResult } from "../types";

const mockProject: Project = {
  id: "proj-1",
  name: "Test Project",
  description: "A test project",
  status: "planning",
  organizationId: "org-1",
  ownerId: "user-1",
  createdAt: new Date("2025-01-01"),
  updatedAt: new Date("2025-01-01"),
};

const mockPaginatedResult: PaginatedResult<Project> = {
  data: [mockProject],
  total: 1,
  page: 1,
  limit: 10,
  totalPages: 1,
};

describe("ProjectService", () => {
  let service: ProjectService;
  let repository: ProjectRepository;

  beforeEach(() => {
    repository = {
      findAll: vi.fn().mockResolvedValue(mockPaginatedResult),
      findById: vi.fn().mockResolvedValue(mockProject),
      create: vi.fn().mockResolvedValue(mockProject),
      update: vi.fn().mockResolvedValue(mockProject),
      delete: vi.fn().mockResolvedValue(undefined),
      findByOrganization: vi.fn().mockResolvedValue([mockProject]),
    } as unknown as ProjectRepository;

    service = new ProjectService(repository);
  });

  describe("getProjects", () => {
    it("should return paginated projects", async () => {
      const result = await service.getProjects({ page: 1, limit: 10 });

      expect(result).toEqual(mockPaginatedResult);
      expect(repository.findAll).toHaveBeenCalledWith({ page: 1, limit: 10 });
    });

    it("should pass filters to repository", async () => {
      const filters = { status: "active" as const, search: "test" };
      await service.getProjects(filters);

      expect(repository.findAll).toHaveBeenCalledWith(filters);
    });
  });

  describe("getProject", () => {
    it("should return a project by id", async () => {
      const result = await service.getProject("proj-1");

      expect(result).toEqual(mockProject);
      expect(repository.findById).toHaveBeenCalledWith("proj-1");
    });

    it("should throw if project not found", async () => {
      vi.mocked(repository.findById).mockResolvedValueOnce(null);

      await expect(service.getProject("nonexistent")).rejects.toThrow(
        "Project not found: nonexistent"
      );
    });
  });

  describe("createProject", () => {
    it("should create a project with valid data", async () => {
      const input: CreateProjectInput = {
        name: "New Project",
        description: "A new project",
        organizationId: "org-1",
      };

      const result = await service.createProject(input, "user-1");

      expect(result).toEqual(mockProject);
      expect(repository.create).toHaveBeenCalledWith({
        ...input,
        ownerId: "user-1",
      });
    });

    it("should throw if name is empty", async () => {
      const input: CreateProjectInput = {
        name: "  ",
        description: "desc",
        organizationId: "org-1",
      };

      await expect(service.createProject(input, "user-1")).rejects.toThrow(
        "Project name is required"
      );
    });

    it("should throw if description is empty", async () => {
      const input: CreateProjectInput = {
        name: "Name",
        description: "",
        organizationId: "org-1",
      };

      await expect(service.createProject(input, "user-1")).rejects.toThrow(
        "Project description is required"
      );
    });
  });

  describe("updateProject", () => {
    it("should update a project owned by the user", async () => {
      const input: UpdateProjectInput = { name: "Updated Name" };
      const result = await service.updateProject("proj-1", input, "user-1");

      expect(result).toEqual(mockProject);
      expect(repository.update).toHaveBeenCalledWith("proj-1", input);
    });

    it("should throw if user is not the owner", async () => {
      const input: UpdateProjectInput = { name: "Updated Name" };

      await expect(
        service.updateProject("proj-1", input, "other-user")
      ).rejects.toThrow("Only the project owner can update this project");
    });

    it("should throw if project not found", async () => {
      vi.mocked(repository.findById).mockResolvedValueOnce(null);

      await expect(
        service.updateProject("nonexistent", {}, "user-1")
      ).rejects.toThrow("Project not found: nonexistent");
    });
  });

  describe("deleteProject", () => {
    it("should delete a project owned by the user", async () => {
      await service.deleteProject("proj-1", "user-1");

      expect(repository.delete).toHaveBeenCalledWith("proj-1");
    });

    it("should throw if user is not the owner", async () => {
      await expect(
        service.deleteProject("proj-1", "other-user")
      ).rejects.toThrow("Only the project owner can delete this project");
    });

    it("should throw if project not found", async () => {
      vi.mocked(repository.findById).mockResolvedValueOnce(null);

      await expect(
        service.deleteProject("nonexistent", "user-1")
      ).rejects.toThrow("Project not found: nonexistent");
    });
  });

  describe("getProjectsByOrganization", () => {
    it("should return projects for an organization", async () => {
      const result = await service.getProjectsByOrganization("org-1");

      expect(result).toEqual([mockProject]);
      expect(repository.findByOrganization).toHaveBeenCalledWith("org-1");
    });
  });
});
