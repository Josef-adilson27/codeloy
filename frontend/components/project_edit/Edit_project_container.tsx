"use client";
import { useMemo } from "react";
import { useRouter } from "next/navigation";
import { useUpdateProject } from "@/api/project/project.hooks";
import {
  DeveloperRoleReqiuredForProject,
  Project,
  ProjectUpdate,
} from "@/api/project/types";
import { resolveAreaValue } from "@/constants/areas";
import { ProjectUpdateFormData } from "@/schemas/project.schema";
import { ProjectEditForm, ProjectEditInitialValues } from "./ProjectEditForm";


const normalizeTechStack = (techStack?: string[] | string): string => {
  if (Array.isArray(techStack)) return techStack.join(", ");
  return techStack ?? "";
};

const normalizeRoles = (
  roles?: DeveloperRoleReqiuredForProject[],
): DeveloperRoleReqiuredForProject[] => {
  if (!Array.isArray(roles)) return [];
  return roles.map((role) => ({
    ...role,
    techStack: Array.isArray(role.techStack) ? role.techStack : [],
    count: Number(role.count ?? 1),
    filledCount: Number(role.filledCount ?? 0),
    requirements: role.requirements ?? "",
  }));
};

export const EditProjectContainer = ({
  projectData,
}: {
  projectData: Project;
}) => {
  const router = useRouter();
  const updateProject = useUpdateProject();

  const initialValues = useMemo<ProjectEditInitialValues>(
    () => ({
      name: projectData.name ?? "",
      description: projectData.description ?? "",
      markdownContent: projectData.markdownContent ?? "",
      adrContent: projectData.adrContent ?? "",
      techStack: normalizeTechStack(projectData.techStack),
      area: resolveAreaValue(projectData.area, ""),
      githubUrl: projectData.githubUrl ?? "",
      liveUrl: projectData.liveUrl ?? "",
      requiredRoles: normalizeRoles(projectData.requiredRoles),
    }),
    [projectData],
  );

  const handleUpdate = async (values: ProjectUpdateFormData) => {
    const payload: ProjectUpdate = {};

    if (values.name !== undefined) payload.name = values.name;
    if (values.description !== undefined) payload.description = values.description;
    if (values.markdownContent !== undefined) {
      payload.markdownContent = values.markdownContent;
    }
    if (values.adrContent !== undefined) {
      payload.adrContent = values.adrContent;
    }
    if (values.techStack !== undefined) payload.techStack = values.techStack;
    if (values.area !== undefined) payload.area = values.area;
    if (values.githubUrl !== undefined) payload.githubUrl = values.githubUrl ?? undefined;
    if (values.liveUrl !== undefined) payload.liveUrl = values.liveUrl ?? undefined;
    if (values.requiredRoles !== undefined) {
      payload.requiredRoles = values.requiredRoles.map((role) => ({
        position: role.position,
        level: role.level,
        techStack: role.techStack,
        count: Number(role.count),
        filledCount: Number(role.filledCount ?? 0),
        requirements: role.requirements ?? "",
      }));
    }

    await updateProject.mutateAsync({
      projectId: String(projectData.id),
      data: payload,
    });
    router.back();
  };

  return (
    <ProjectEditForm
      initialValues={initialValues}
      isSubmitting={updateProject.isPending}
      onSubmitProject={handleUpdate}
    />
  );
};