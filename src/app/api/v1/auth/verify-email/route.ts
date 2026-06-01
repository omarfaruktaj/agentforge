import { NextRequest, NextResponse } from "next/server";
import { apiHandler } from "@/server/api/handler";
import { verifyEmailSchema } from "@/features/auth/schemas/auth.schema";
import { validateBody } from "@/server/api/validator";
import { createSuccessResponse } from "@/server/api/types";
import { verifyEmail } from "@/features/auth/services/auth.service";

export const POST = apiHandler(async (request: NextRequest) => {
  const body = await request.json();
  const validatedData = validateBody(verifyEmailSchema, body);

  const result = await verifyEmail(validatedData.token);

  return NextResponse.json(
    createSuccessResponse({
      message: "Email verified successfully",
      email: result.email,
    })
  );
});
