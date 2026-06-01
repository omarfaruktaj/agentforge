import { NextRequest, NextResponse } from "next/server";
import { apiHandler } from "@/server/api/handler";
import { resetPasswordSchema, newPasswordSchema } from "@/features/auth/schemas/auth.schema";
import { validateBody } from "@/server/api/validator";
import { createSuccessResponse } from "@/server/api/types";
import {
  resetPassword as resetPasswordService,
  updatePassword as updatePasswordService,
} from "@/features/auth/services/auth.service";

export const POST = apiHandler(async (request: NextRequest) => {
  const body = await request.json();

  if (body.token) {
    const { password } = validateBody(newPasswordSchema, body);
    await updatePasswordService(body.token as string, password);
    return NextResponse.json(
      createSuccessResponse({ message: "Password updated successfully" })
    );
  }

  const validatedData = validateBody(resetPasswordSchema, body);
  await resetPasswordService(validatedData.email);
  return NextResponse.json(
    createSuccessResponse({
      message:
        "If an account with that email exists, a reset link has been sent.",
    })
  );
});
