import type { ZodSchema, ZodError } from "zod";
import { ValidationError } from "./errors";

export function validateRequest<T>(schema: ZodSchema<T>, data: unknown): T {
  const result = schema.safeParse(data);

  if (!result.success) {
    const fieldErrors: Record<string, string[]> = {};
    const zodError = result.error as ZodError;

    for (const issue of zodError.issues) {
      const field = issue.path.join(".");
      if (!fieldErrors[field]) {
        fieldErrors[field] = [];
      }
      fieldErrors[field].push(issue.message);
    }

    throw new ValidationError("Validation failed", fieldErrors);
  }

  return result.data;
}

export function validateBody<T>(schema: ZodSchema<T>, body: unknown): T {
  return validateRequest(schema, body);
}

export function validateSearchParams<T>(
  schema: ZodSchema<T>,
  searchParams: URLSearchParams
): T {
  const params: Record<string, string> = {};
  searchParams.forEach((value, key) => {
    params[key] = value;
  });
  return validateRequest(schema, params);
}
