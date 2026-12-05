"use client";
import { useMemo } from "react";
import { useRouter } from "next/navigation";
import { useUpdateProject } from "@/api/project/project.hooks";
import { DeveloperRoleReqiuredForProject, Project } from "@/api/project/types";
import { areaOptions } from "../project_create/constants";
import {
  ProjectFormContainer,
  ProjectFormInitialValues,
} from "../project_create/ProjectFormContainer";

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

const resolveAreaValue = (area?: string): string => {
  if (!area) return areaOptions[0].value;
  const matched = areaOptions.find(
    (option) => option.value.toLowerCase() === area.trim().toLowerCase(),
  );
  return matched ? matched.value : area.trim();
};

 
export const EditProjectContainer = ({
  projectData,
}: {
  projectData: Project;
}) => {
  const router = useRouter();
  const updateProject = useUpdateProject();

  const initialValues = useMemo<ProjectFormInitialValues>(
    () => ({
      name: projectData.name ?? "",
      description: projectData.description ?? "",
      techStack: normalizeTechStack(projectData.techStack),
      area: resolveAreaValue(projectData.area),
      githubUrl: projectData.githubUrl ?? "",
      liveUrl: projectData.liveUrl ?? "",
      requiredRoles: normalizeRoles(projectData.requiredRoles),
    }),
    [projectData],
  );

  const handleUpdate = async (values: ProjectFormInitialValues) => {
    await updateProject.mutateAsync({
      projectId: String(projectData.id),
      data: {
        name: values.name,
        description: values.description,
        techStack: values.techStack,
        area: values.area,
        githubUrl: values.githubUrl,
        liveUrl: values.liveUrl,
        requiredRoles: values.requiredRoles.map((role) => ({
          position: role.position,
          level: role.level,
          techStack: role.techStack,
          count: Number(role.count),
          filledCount: Number(role.filledCount ?? 0),
          requirements: role.requirements ?? "",
        })),
      },
    });
    router.back();
  };

  return (
    <ProjectFormContainer
      mode="edit"
      initialValues={initialValues}
      isSubmitting={updateProject.isPending}
      onSubmitProject={handleUpdate}
    />
  );
};