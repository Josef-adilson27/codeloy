"use client";

import {
  DeveloperProjectsDetails,
  TeamleadProjectsDetails,
} from "@/api/auth/types";
import { useGetProjectById } from "@/api/project/project.hooks";

import { ProjectPageSketeton } from "@/components/skeletons";
import { MyDeveloperCompletedProject } from "@/components/user_profile/profiles/userProjectsCards/MyDeveloperCompletedProject";
import { MyTeamleadCompletedProject } from "@/components/user_profile/profiles/userProjectsCards/MyTeamleadCompletedProjects";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { useParams } from "next/navigation";

const Page = () => {
  
  const { user, isFetched } = useAppUserData();
  const params = useParams();
  const projectId = params?.id as string;

  const { data: project, isLoading } = useGetProjectById(projectId);

  if (!isFetched || isLoading) {
    return <ProjectPageSketeton />;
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
      <MyDeveloperCompletedProject
        developerProjectsDetails={project.details as DeveloperProjectsDetails}
        project={project.project}
      />
    );
  }

  if (user.role === "TEAMLEAD") {
    return (
      <MyTeamleadCompletedProject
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
