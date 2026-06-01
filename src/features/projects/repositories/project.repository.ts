import { db } from "@/lib/db";
import type {
  Project,
  CreateProjectInput,
  UpdateProjectInput,
  ProjectFilters,
  PaginatedResult,
} from "../types";
import { DEFAULT_PAGE_SIZE } from "../constants";

export class ProjectRepository {
  async findAll(filters: ProjectFilters = {}): Promise<PaginatedResult<Project>> {
    const {
      status,
      organizationId,
      search,
      page = 1,
      limit = DEFAULT_PAGE_SIZE,
      sortBy = "createdAt",
      sortOrder = "desc",
    } = filters;

    const where: Record<string, unknown> = {
      deletedAt: null, // Filter out soft-deleted records
    };

    if (status) {
      where.status = status;
    }

    if (organizationId) {
      where.organizationId = organizationId;
    }

    if (search) {
      where.OR = [
        { name: { contains: search } },
        { description: { contains: search } },
      ];
    }

    const [data, total] = await Promise.all([
      db.project.findMany({
        where,
        orderBy: { [sortBy]: sortOrder },
        skip: (page - 1) * limit,
        take: limit,
      }),
      db.project.count({ where }),
    ]);

    return {
      data: data as Project[],
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findById(id: string): Promise<Project | null> {
    const project = await db.project.findUnique({
      where: { id, deletedAt: null }, // Exclude soft-deleted records
    });
    return project as Project | null;
  }

  async create(data: CreateProjectInput & { ownerId: string }): Promise<Project> {
    const project = await db.project.create({
      data: {
        name: data.name,
        description: data.description,
        organizationId: data.organizationId,
        ownerId: data.ownerId,
        status: "planning",
      },
    });
    return project as Project;
  }

  async update(id: string, data: UpdateProjectInput): Promise<Project> {
    const project = await db.project.update({
      where: { id },
      data: {
        ...data,
        updatedAt: new Date(),
      },
    });
    return project as Project;
  }

  /**
   * Soft delete: marks the project as deleted by setting deletedAt timestamp.
   * The record remains in the database but is excluded from normal queries.
   */
  async delete(id: string): Promise<void> {
    await db.project.update({
      where: { id },
      data: { deletedAt: new Date() },
    });
  }

  /**
   * Hard delete: permanently removes the project from the database.
   * Use with caution — this is intended for admin use only.
   */
  async hardDelete(id: string): Promise<void> {
    await db.project.delete({
      where: { id },
    });
  }

  async findByOrganization(orgId: string): Promise<Project[]> {
    const projects = await db.project.findMany({
      where: { organizationId: orgId, deletedAt: null }, // Exclude soft-deleted
      orderBy: { updatedAt: "desc" },
    });
    return projects as Project[];
  }
}
