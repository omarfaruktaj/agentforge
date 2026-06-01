import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  const timestamp = new Date().toISOString();

  try {
    // Simple database connectivity check: count users (lightweight query)
    await db.user.count({ take: 1 });

    return NextResponse.json({
      status: "ok",
      timestamp,
      database: "connected",
    });
  } catch (dbError) {
    return NextResponse.json(
      {
        status: "degraded",
        timestamp,
        database: "disconnected",
        error: dbError instanceof Error ? dbError.message : "Unknown database error",
      },
      { status: 503 }
    );
  }
}
