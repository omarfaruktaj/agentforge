"use client";

import { useState } from "react";
import { Plus, Search, SlidersHorizontal } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ProjectCard } from "./project-card";
import { ProjectForm } from "./project-form";
import { ProjectDetail } from "./project-detail";
import { useProjects, useCreateProject, useUpdateProject, useDeleteProject } from "../hooks/use-projects";
import type { Project, ProjectStatus, CreateProjectFormData, UpdateProjectFormData } from "../types";
import { PROJECT_STATUSES } from "../constants";
import { Loader2 } from "lucide-react";

export function ProjectList() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<ProjectStatus | "all">("all");
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [viewingProject, setViewingProject] = useState<Project | null>(null);

  const { data, isLoading } = useProjects({
    search: search || undefined,
    status: statusFilter === "all" ? undefined : statusFilter,
  });

  const createMutation = useCreateProject();
  const updateMutation = useUpdateProject();
  const deleteMutation = useDeleteProject();

  const handleCreate = async (formData: CreateProjectFormData | UpdateProjectFormData) => {
    await createMutation.mutateAsync(formData as CreateProjectFormData);
    setShowCreateDialog(false);
  };

  const handleUpdate = async (formData: CreateProjectFormData | UpdateProjectFormData) => {
    if (!editingProject) return;
    await updateMutation.mutateAsync({
      id: editingProject.id,
      data: formData as UpdateProjectFormData,
    });
    setEditingProject(null);
  };

  const handleDelete = async (project: Project) => {
    await deleteMutation.mutateAsync(project.id);
    if (viewingProject?.id === project.id) {
      setViewingProject(null);
    }
  };

  if (viewingProject) {
    return (
      <ProjectDetail
        project={viewingProject}
        onEdit={(p) => {
          setViewingProject(null);
          setEditingProject(p);
        }}
        onDelete={handleDelete}
        onBack={() => setViewingProject(null)}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Projects</h2>
          <p className="text-muted-foreground">
            Manage and track all your projects.
          </p>
        </div>
        <Button onClick={() => setShowCreateDialog(true)}>
          <Plus className="mr-2 h-4 w-4" />
          New Project
        </Button>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search projects..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select
          value={statusFilter}
          onValueChange={(v) => setStatusFilter(v as ProjectStatus | "all")}
        >
          <SelectTrigger className="w-full sm:w-[180px]">
            <SlidersHorizontal className="mr-2 h-4 w-4" />
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            {PROJECT_STATUSES.map((status) => (
              <SelectItem key={status.value} value={status.value}>
                {status.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      ) : !data?.data?.length ? (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <div className="rounded-full bg-muted p-4">
            <Plus className="h-6 w-6 text-muted-foreground" />
          </div>
          <h3 className="mt-4 text-lg font-semibold">No projects found</h3>
          <p className="mt-2 text-sm text-muted-foreground max-w-sm">
            {search || statusFilter !== "all"
              ? "Try adjusting your filters or search query."
              : "Get started by creating your first project."}
          </p>
          {!search && statusFilter === "all" && (
            <Button
              className="mt-4"
              onClick={() => setShowCreateDialog(true)}
            >
              <Plus className="mr-2 h-4 w-4" />
              Create Project
            </Button>
          )}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.data.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onView={setViewingProject}
              onEdit={setEditingProject}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      <Dialog
        open={showCreateDialog || !!editingProject}
        onOpenChange={(open) => {
          if (!open) {
            setShowCreateDialog(false);
            setEditingProject(null);
          }
        }}
      >
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>
              {editingProject ? "Edit Project" : "Create New Project"}
            </DialogTitle>
          </DialogHeader>
          <ProjectForm
            project={editingProject ?? undefined}
            onSubmit={editingProject ? handleUpdate : handleCreate}
            isSubmitting={createMutation.isPending || updateMutation.isPending}
            mode={editingProject ? "edit" : "create"}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}
