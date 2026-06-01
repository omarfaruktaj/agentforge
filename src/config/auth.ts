import type { NextAuthOptions } from "next-auth";
import { authOptions } from "@/server/auth/config";

export const authConfig: NextAuthOptions = authOptions;

export type AuthConfig = typeof authConfig;
