import { NextResponse } from "next/server";

export async function GET() {
  const stats = {
    totalUsers: 2847,
    totalProjects: 156,
    totalRevenue: 48250,
    aiRequests: 12840,
    usersGrowth: 12.5,
    projectsGrowth: 8.3,
    revenueGrowth: 15.2,
    aiRequestsGrowth: 24.8,
  };

  return NextResponse.json(stats);
}
