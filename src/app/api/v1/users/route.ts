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
              { email: { contains: search } },
            ],
          }
        : {}),
    };

    const [users, total] = await Promise.all([
      db.user.findMany({
        where,
        select: {
          id: true,
          email: true,
          name: true,
          image: true,
          emailVerified: true,
          createdAt: true,
          updatedAt: true,
          userRoles: {
            include: {
              role: {
                select: { name: true },
              },
            },
          },
        },
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { createdAt: "desc" },
      }),
      db.user.count({ where }),
    ]);

    const formattedUsers = users.map((user: typeof users[number]) => ({
      ...user,
      roles: user.userRoles.map((ur: typeof user.userRoles[number]) => ur.role.name),
    }));

    return NextResponse.json(
      createPaginatedResponse(formattedUsers, page, limit, total)
    );
  },
  {
    requireAuth: true,
    permissions: [PERMISSIONS.USERS.READ],
  }
);

export const POST = apiHandler(
  async (request: NextRequest) => {
    const body = await request.json();
    const { email, name, password, roleName } = body;

    const existingUser = await db.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return NextResponse.json(
        { success: false, error: "An account with this email already exists" },
        { status: 409 }
      );
    }

    const { hash } = await import("bcryptjs");
    const hashedPassword = await hash(password, 12);

    const user = await db.user.create({
      data: {
        email,
        name,
        password: hashedPassword,
      },
      select: {
        id: true,
        email: true,
        name: true,
        image: true,
        createdAt: true,
      },
    });

    if (roleName) {
      const role = await db.role.findUnique({
        where: { name: roleName },
      });
      if (role) {
        await db.userRole.create({
          data: { userId: user.id, roleId: role.id },
        });
      }
    }

    return NextResponse.json(createSuccessResponse(user), { status: 201 });
  },
  {
    requireAuth: true,
    permissions: [PERMISSIONS.USERS.CREATE],
  }
);
