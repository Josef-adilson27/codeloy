"use client";
import {
  DeveloperProjectsDetails,
  TeamleadProjectsDetails,
} from "@/api/auth/types";
import {
  useGetDetailedProjectById,
  useGetProjectById,
} from "@/api/project/project.hooks";
import { useGetUserById } from "@/api/user/user.hooks";
import { DeveloperCompletedProjectDynamicPage } from "@/components/accounts/shared/userProjects/DeveloperCompletedProjectDynamicPage";
import { TeamleadCompletedProjectDynamicPage } from "@/components/accounts/shared/userProjects/TeamleadCompletedProjectDynamicPage";
import { ProjectDetailSkeleton } from "@/components/skeletons/ProjectDetailSkeleton";

import { useParams } from "next/navigation";

const Page = () => {
  const params = useParams();
  const id = params?.id as string;

  const { data: project, isLoading, isFetched } = useGetDetailedProjectById(id);

  if (!isFetched || isLoading) {
    return <ProjectDetailSkeleton />;
  }

  if (!project) {
    return (
      <div className="card-primary p-6 sm:p-8 flex flex-col items-center text-center space-y-3">
        <p className="text-gray-400">Проект не найден</p>
      </div>
    );
  }

  if (project.type === "DEVELOPER") {
    return (
      <DeveloperCompletedProjectDynamicPage
        developerProjectsDetails={project.details as DeveloperProjectsDetails}
        project={project.project}
      />
    );
  }

  if (project.type === "TEAMLEAD") {
    return (
      <TeamleadCompletedProjectDynamicPage
        data={project.details as TeamleadProjectsDetails}
        project={project.project}
      />
    );
  }

  return (
    <div className="card-primary p-6 sm:p-8 flex flex-col items-center text-center space-y-3">
      <p className="text-gray-400">Роль не поддерживается</p>
    </div>
  );
};

export default Page;
