import { NextResponse } from "next/server";

const mockNotifications = [
  {
    id: "1",
    type: "info",
    title: "Welcome to AgentForge",
    message: "Your account has been set up successfully. Explore the platform to get started.",
    read: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
  },
  {
    id: "2",
    type: "success",
    title: "Project deployed",
    message: "Your project 'Marketing Dashboard' has been deployed to production.",
    read: false,
    actionUrl: "/projects",
    actionLabel: "View Project",
    createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
  },
  {
    id: "3",
    type: "warning",
    title: "API usage limit",
    message: "You have used 80% of your monthly AI API request quota.",
    read: true,
    actionUrl: "/settings",
    actionLabel: "View Usage",
    createdAt: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
  },
  {
    id: "4",
    type: "info",
    title: "New team member",
    message: "Sarah Chen has joined your organization.",
    read: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 240).toISOString(),
  },
];

export async function GET() {
  return NextResponse.json(mockNotifications);
}
