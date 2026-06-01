"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2 } from "lucide-react";
import {
  createProjectSchema,
  updateProjectSchema,
  type CreateProjectFormData,
  type UpdateProjectFormData,
} from "../schemas/project.schema";
import { PROJECT_STATUSES } from "../constants";
import type { Project } from "../types";

interface ProjectFormProps {
  project?: Project;
  onSubmit: (data: CreateProjectFormData | UpdateProjectFormData) => void;
  isSubmitting?: boolean;
  mode?: "create" | "edit";
}

export function ProjectForm({
  project,
  onSubmit,
  isSubmitting = false,
  mode = "create",
}: ProjectFormProps) {
  const isCreate = mode === "create";

  const form = useForm<CreateProjectFormData | UpdateProjectFormData>({
    resolver: zodResolver(isCreate ? createProjectSchema : updateProjectSchema),
    defaultValues: {
      name: project?.name ?? "",
      description: project?.description ?? "",
      ...(isCreate
        ? { organizationId: project?.organizationId ?? "" }
        : { status: project?.status ?? "planning" }),
    },
  });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Project Name</FormLabel>
              <FormControl>
                <Input
                  placeholder="Enter project name"
                  {...field}
                />
              </FormControl>
              <FormDescription>
                A clear, descriptive name for your project.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Description</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Describe the project goals and scope"
                  rows={4}
                  {...field}
                />
              </FormControl>
              <FormDescription>
                Brief overview of what this project aims to accomplish.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        {!isCreate && (
          <FormField
            control={form.control}
            name="status"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Status</FormLabel>
                <Select
                  onValueChange={field.onChange as (value: string) => void}
                  defaultValue={field.value as string}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {PROJECT_STATUSES.map((status) => (
                      <SelectItem
                        key={status.value}
                        value={status.value}
                      >
                        {status.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormDescription>
                  Current status of the project.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
        )}

        <div className="flex justify-end gap-3">
          <Button
            type="button"
            variant="outline"
            onClick={() => form.reset()}
            disabled={isSubmitting}
          >
            Reset
          </Button>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting && (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            )}
            {isCreate ? "Create Project" : "Save Changes"}
          </Button>
        </div>
      </form>
    </Form>
  );
}
