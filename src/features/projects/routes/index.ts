export const projectRoutes = {
  list: "/projects",
  create: "/projects?action=create",
  detail: (id: string) => `/projects/${id}`,
  edit: (id: string) => `/projects/${id}?action=edit`,
} as const;

export type ProjectRouteKey = keyof typeof projectRoutes;
