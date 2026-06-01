import { NextResponse } from "next/server";

export async function GET() {
  const activities = [
    {
      id: "1",
      type: "project_created",
      title: "New project created",
      description: "AI Marketing Dashboard was created by Sarah Chen",
      timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
      userId: "u1",
      userName: "Sarah Chen",
    },
    {
      id: "2",
      type: "ai_request",
      title: "AI analysis completed",
      description: "Market trend analysis generated 15 insights",
      timestamp: new Date(Date.now() - 1000 * 60 * 23).toISOString(),
      userId: "u2",
      userName: "Alex Kim",
    },
    {
      id: "3",
      type: "deployment",
      title: "Deployment successful",
      description: "Production deployment v2.4.1 completed",
      timestamp: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
      userId: "u3",
      userName: "Mike Johnson",
    },
    {
      id: "4",
      type: "user_joined",
      title: "New team member",
      description: "Emma Wilson joined the Engineering team",
      timestamp: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
      userId: "u4",
      userName: "Emma Wilson",
    },
    {
      id: "5",
      type: "project_updated",
      title: "Project milestone reached",
      description: "Backend API v2 reached 100% completion",
      timestamp: new Date(Date.now() - 1000 * 60 * 180).toISOString(),
      userId: "u5",
      userName: "David Park",
    },
    {
      id: "6",
      type: "comment",
      title: "New comment",
      description: "Lisa commented on the design review document",
      timestamp: new Date(Date.now() - 1000 * 60 * 240).toISOString(),
      userId: "u6",
      userName: "Lisa Thompson",
    },
  ];

  return NextResponse.json(activities);
}
