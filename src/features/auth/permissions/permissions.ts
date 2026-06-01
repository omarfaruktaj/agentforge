export const PERMISSIONS = {
  USERS: {
    CREATE: "users:create",
    READ: "users:read",
    UPDATE: "users:update",
    DELETE: "users:delete",
    MANAGE_ROLES: "users:manage_roles",
  },
  PROJECTS: {
    CREATE: "projects:create",
    READ: "projects:read",
    UPDATE: "projects:update",
    DELETE: "projects:delete",
    MANAGE_MEMBERS: "projects:manage_members",
  },
  ORGANIZATIONS: {
    CREATE: "organizations:create",
    READ: "organizations:read",
    UPDATE: "organizations:update",
    DELETE: "organizations:delete",
    MANAGE_MEMBERS: "organizations:manage_members",
  },
  ROLES: {
    CREATE: "roles:create",
    READ: "roles:read",
    UPDATE: "roles:update",
    DELETE: "roles:delete",
  },
  AUDIT_LOGS: {
    READ: "audit_logs:read",
    EXPORT: "audit_logs:export",
  },
  NOTIFICATIONS: {
    CREATE: "notifications:create",
    READ: "notifications:read",
    UPDATE: "notifications:update",
    DELETE: "notifications:delete",
  },
  SETTINGS: {
    READ: "settings:read",
    UPDATE: "settings:update",
  },
} as const;

export type PermissionResource = keyof typeof PERMISSIONS;
export type Permission =
  | "users:create"
  | "users:read"
  | "users:update"
  | "users:delete"
  | "users:manage_roles"
  | "projects:create"
  | "projects:read"
  | "projects:update"
  | "projects:delete"
  | "projects:manage_members"
  | "organizations:create"
  | "organizations:read"
  | "organizations:update"
  | "organizations:delete"
  | "organizations:manage_members"
  | "roles:create"
  | "roles:read"
  | "roles:update"
  | "roles:delete"
  | "audit_logs:read"
  | "audit_logs:export"
  | "notifications:create"
  | "notifications:read"
  | "notifications:update"
  | "notifications:delete"
  | "settings:read"
  | "settings:update";

export const PERMISSION_LABELS: Record<string, string> = {
  "users:create": "Create Users",
  "users:read": "View Users",
  "users:update": "Edit Users",
  "users:delete": "Delete Users",
  "users:manage_roles": "Manage User Roles",
  "projects:create": "Create Projects",
  "projects:read": "View Projects",
  "projects:update": "Edit Projects",
  "projects:delete": "Delete Projects",
  "projects:manage_members": "Manage Project Members",
  "organizations:create": "Create Organizations",
  "organizations:read": "View Organizations",
  "organizations:update": "Edit Organizations",
  "organizations:delete": "Delete Organizations",
  "organizations:manage_members": "Manage Organization Members",
  "roles:create": "Create Roles",
  "roles:read": "View Roles",
  "roles:update": "Edit Roles",
  "roles:delete": "Delete Roles",
  "audit_logs:read": "View Audit Logs",
  "audit_logs:export": "Export Audit Logs",
  "notifications:create": "Create Notifications",
  "notifications:read": "View Notifications",
  "notifications:update": "Update Notifications",
  "notifications:delete": "Delete Notifications",
  "settings:read": "View Settings",
  "settings:update": "Update Settings",
};

export const RESOURCE_PERMISSIONS: Record<
  PermissionResource,
  string[]
> = {
  USERS: Object.values(PERMISSIONS.USERS),
  PROJECTS: Object.values(PERMISSIONS.PROJECTS),
  ORGANIZATIONS: Object.values(PERMISSIONS.ORGANIZATIONS),
  ROLES: Object.values(PERMISSIONS.ROLES),
  AUDIT_LOGS: Object.values(PERMISSIONS.AUDIT_LOGS),
  NOTIFICATIONS: Object.values(PERMISSIONS.NOTIFICATIONS),
  SETTINGS: Object.values(PERMISSIONS.SETTINGS),
};
