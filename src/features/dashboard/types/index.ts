export interface DashboardStats {
  totalUsers: number;
  totalProjects: number;
  totalRevenue: number;
  aiRequests: number;
  usersGrowth: number;
  projectsGrowth: number;
  revenueGrowth: number;
  aiRequestsGrowth: number;
}

export interface ActivityItem {
  id: string;
  type: "project_created" | "project_updated" | "user_joined" | "ai_request" | "deployment" | "comment";
  title: string;
  description: string;
  timestamp: Date;
  userId: string;
  userName: string;
  userAvatar?: string;
}

export interface QuickAction {
  id: string;
  label: string;
  description: string;
  icon: string;
  href: string;
  color: string;
}

export interface DashboardData {
  stats: DashboardStats;
  recentActivity: ActivityItem[];
  quickActions: QuickAction[];
}
