import { NextRequest, NextResponse } from "next/server";
import { apiHandler } from "@/server/api/handler";
import { db } from "@/lib/db";
import {
  createSuccessResponse,
  createPaginatedResponse,
} from "@/server/api/types";
import { PERMISSIONS } from "@/features/auth/permissions/permissions";

export const GET = apiHandler(
  async (request: NextRequest) => {
    const searchParams = request.nextUrl.searchParams;
    const page = parseInt(searchParams.get("page") ?? "1", 10);
    const limit = parseInt(searchParams.get("limit") ?? "10", 10);
    const search = searchParams.get("search") ?? "";

    const where = {
      deletedAt: null,
      ...(search
        ? {
            OR: [
              { name: { contains: search } },
              { slug: { contains: search } },
            ],
          }
        : {}),
    };

    const [organizations, total] = await Promise.all([
      db.organization.findMany({
        where,
        include: {
          memberships: {
            select: {
              id: true,
              userId: true,
              role: true,
              user: {
                select: { id: true, name: true, email: true, image: true },
              },
            },
          },
          _count: {
            select: { projects: true },
          },
        },
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { createdAt: "desc" },
      }),
      db.organization.count({ where }),
    ]);

    return NextResponse.json(
      createPaginatedResponse(organizations, page, limit, total)
    );
  },
  {
    requireAuth: true,
    permissions: [PERMISSIONS.ORGANIZATIONS.READ],
  }
);

export const POST = apiHandler(
  async (request: NextRequest) => {
    const body = await request.json();
    const { name, slug, description, logo } = body;

    if (!name || !slug) {
      return NextResponse.json(
        { success: false, error: "Name and slug are required" },
        { status: 400 }
      );
    }

    const existingOrg = await db.organization.findUnique({
      where: { slug },
    });

    if (existingOrg) {
      return NextResponse.json(
        {
          success: false,
          error: "An organization with this slug already exists",
        },
        { status: 409 }
      );
    }

    const { getToken } = await import("next-auth/jwt");
    const token = await getToken({
      req: request,
      secret: process.env.NEXTAUTH_SECRET,
    });

    const organization = await db.organization.create({
      data: {
        name,
        slug,
        description,
        logo,
        memberships: {
          create: {
            userId: token!.id as string,
            role: "owner",
          },
        },
      },
      include: {
        memberships: {
          select: {
            id: true,
            userId: true,
            role: true,
          },
        },
      },
    });

    return NextResponse.json(createSuccessResponse(organization), {
      status: 201,
    });
  },
  {
    requireAuth: true,
    permissions: [PERMISSIONS.ORGANIZATIONS.CREATE],
  }
);
