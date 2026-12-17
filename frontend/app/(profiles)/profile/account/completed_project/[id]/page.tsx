"use client";

import {
  DeveloperProjectsDetails,
  TeamleadProjectsDetails,
} from "@/api/auth/types";
import {
  useGetDetailedProjectById,
  useGetProjectById,
} from "@/api/project/project.hooks";
import { DeveloperCompletedProjectDynamicPage } from "@/components/accounts/shared/userProjects/dynamicPages/DeveloperCompletedProjectDynamicPage";
import { TeamleadCompletedProjectDynamicPage } from "@/components/accounts/shared/userProjects/dynamicPages/TeamleadCompletedProjectDynamicPage";

import SkeletonFactory from "@/components/skeletons/SkeletonFactory";

import { useAppUserData } from "@/contexts/AppUserDataContext";
import { useParams } from "next/navigation";

const Page = () => {
  const { user, isFetched } = useAppUserData();
  const params = useParams();
  const projectId = params?.id as string;

  const { data: project, isLoading } = useGetDetailedProjectById(projectId);

  if (!isFetched || isLoading) {
    return <SkeletonFactory type="project.page" />;
  }

  if (!project) {
    return (
      <div className="card-primary p-6 sm:p-8 flex flex-col items-center text-center space-y-3">
        <p className="text-gray-400">Проект не найден</p>
      </div>
    );
  }

  if (user.role === "DEVELOPER") {
    return (
      <DeveloperCompletedProjectDynamicPage
        developerProjectsDetails={project.details as DeveloperProjectsDetails}
        project={project.project}
      />
    );
  }

  if (user.role === "TEAMLEAD") {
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
