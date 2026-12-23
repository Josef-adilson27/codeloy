"use client";
import { useMemo } from "react";
import { useRouter } from "next/navigation";
import { useCreateProject } from "@/api/project/project.hooks";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import {
  ProjectFormContainer,
  ProjectFormInitialValues,
} from "./ProjectFormContainer";

import SkeletonFactory from "../skeletons/SkeletonFactory";

export const CreateProjectContainer = () => {
  
  const router = useRouter();
  const { projects = [], user,isFetched } = useAppUserData();
  const createProject = useCreateProject();

  const activeProjectsCount = useMemo(
    () =>
      projects.filter(
        (project) =>
          (project.status === "ACTIVE" || project.status === "PAUSED") &&
          project.participants?.some(
            (participant) =>
              participant.userId === user.id &&
              participant.role === "TEAMLEAD" &&
              participant.status === "ACTIVE",
          ),
      ).length,
    [projects, user.id],
  );
  
  if (!isFetched) {
    return (
      <SkeletonFactory
        type="project.form"
        mode="create"
        withContainerPadding={false}
      />
    );
  }

  const handleCreate = async (values: ProjectFormInitialValues) => {
    await createProject.mutateAsync({
      name: values.name,
      description: values.description,
      markdownContent: values.markdownContent,
      adrContent: values.adrContent,
      techStack: values.techStack,
      area: values.area,
      githubUrl: values.githubUrl,
      liveUrl: values.liveUrl || undefined,
      requiredRoles: values.requiredRoles.map(({ id: _id, ...role }) => role),
    });
    router.back();
  };

  return (
    <ProjectFormContainer
      mode="create"
      activeProjectsCount={activeProjectsCount}
      isSubmitting={createProject.isPending}
      onSubmitProject={handleCreate}
    />
  );
};