import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { apiHandler } from "@/server/api/handler";
import { validateBody } from "@/server/api/validator";
import { createProjectSchema } from "@/features/projects/schemas/project.schema";
import { createSuccessResponse, createPaginatedResponse } from "@/server/api/types";

export const GET = apiHandler(async (request: NextRequest) => {
  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status");
  const organizationId = searchParams.get("orgId");
  const search = searchParams.get("search");
  const page = parseInt(searchParams.get("page") ?? "1", 10);
  const limit = parseInt(searchParams.get("limit") ?? "10", 10);
  const sortBy = searchParams.get("sortBy") ?? "createdAt";
  const sortOrder = searchParams.get("sortOrder") ?? "desc";

  const where: Record<string, unknown> = {};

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

  return NextResponse.json(
    createPaginatedResponse(data, page, limit, total)
  );
});

export const POST = apiHandler(async (request: NextRequest) => {
  const rawBody = await request.json();
  const validated = validateBody(createProjectSchema, rawBody);

  const project = await db.project.create({
    data: {
      name: validated.name,
      description: validated.description,
      organizationId: validated.organizationId,
      ownerId: rawBody.ownerId ?? "default-user",
      status: "planning",
    },
  });

  return NextResponse.json(
    createSuccessResponse(project),
    { status: 201 }
  );
});
