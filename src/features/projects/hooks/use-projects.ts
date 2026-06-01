"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import type { ProjectFilters, Project, CreateProjectInput, UpdateProjectInput } from "../types";

import type { PaginatedResult } from "../types";

async function fetchProjects(filters: ProjectFilters = {}): Promise<PaginatedResult<Project>> {
  const params = new URLSearchParams();
  if (filters.status) params.set("status", filters.status);
  if (filters.organizationId) params.set("orgId", filters.organizationId);
  if (filters.search) params.set("search", filters.search);
  if (filters.page) params.set("page", String(filters.page));
  if (filters.limit) params.set("limit", String(filters.limit));
  if (filters.sortBy) params.set("sortBy", filters.sortBy);
  if (filters.sortOrder) params.set("sortOrder", filters.sortOrder);

  const response = await fetch(`/api/v1/projects?${params.toString()}`);
  if (!response.ok) throw new Error("Failed to fetch projects");
  return response.json();
}

async function fetchProject(id: string): Promise<Project> {
  const response = await fetch(`/api/v1/projects/${id}`);
  if (!response.ok) throw new Error("Failed to fetch project");
  return response.json();
}

async function createProject(data: CreateProjectInput): Promise<Project> {
  const response = await fetch("/api/v1/projects", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message ?? "Failed to create project");
  }
  return response.json();
}

async function updateProject({
  id,
  data,
}: {
  id: string;
  data: UpdateProjectInput;
}): Promise<Project> {
  const response = await fetch(`/api/v1/projects/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message ?? "Failed to update project");
  }
  return response.json();
}

async function deleteProject(id: string): Promise<void> {
  const response = await fetch(`/api/v1/projects/${id}`, {
    method: "DELETE",
  });
  if (!response.ok) throw new Error("Failed to delete project");
}

export function useProjects(filters?: ProjectFilters) {
  return useQuery({
    queryKey: ["projects", filters],
    queryFn: () => fetchProjects(filters),
  });
}

export function useProject(id: string) {
  return useQuery({
    queryKey: ["projects", id],
    queryFn: () => fetchProject(id),
    enabled: !!id,
  });
}

export function useCreateProject() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createProject,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] });
    },
  });
}

export function useUpdateProject() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateProject,
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: ["projects"] });
      queryClient.invalidateQueries({ queryKey: ["projects", variables.id] });
    },
  });
}

export function useDeleteProject() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteProject,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] });
    },
  });
}
