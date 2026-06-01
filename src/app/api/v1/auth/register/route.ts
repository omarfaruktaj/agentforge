import { NextRequest, NextResponse } from "next/server";
import { apiHandler } from "@/server/api/handler";
import { registerSchema } from "@/features/auth/schemas/auth.schema";
import { validateBody } from "@/server/api/validator";
import { ConflictError } from "@/server/api/errors";
import { createSuccessResponse } from "@/server/api/types";
import { register as registerUser } from "@/features/auth/services/auth.service";
import { db } from "@/lib/db";

export const POST = apiHandler(async (request: NextRequest) => {
  const body = await request.json();
  const validatedData = validateBody(registerSchema, body);

  const existingUser = await db.user.findUnique({
    where: { email: validatedData.email },
  });

  if (existingUser) {
    throw new ConflictError("An account with this email already exists");
  }

  const result = await registerUser(
    validatedData.email,
    validatedData.name,
    validatedData.password
  );

  return NextResponse.json(
    createSuccessResponse({
      user: result.user,
      message: "Account created successfully. Please verify your email.",
    }),
    { status: 201 }
  );
});
