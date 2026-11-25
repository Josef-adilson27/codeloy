"use client";
import { DeveloperProjectsDetails, User } from "@/api/auth/types";
import { DetailedProject } from "@/api/project/types";
import {
  MOCK_DEVELOPER_PROJECT_DETAILS,
  MOCK_MENTOR_PROJECT_DETAILS,
  MOCK_TEAMLEAD_PROJECT_DETAILS_COMPLETED,
} from "@/components/account/projects/mockTeam";
import { MyDeveloperCompletedProject } from "@/components/userCompletedProjects/myAccount/MyDeveloperCompletedProject";
import { MyMentorCompletedProject } from "@/components/userCompletedProjects/myAccount/MyMentorCompletedProject";
import { MyTeamleadCompletedProject } from "@/components/userCompletedProjects/myAccount/MyTeamleadCompletedProjects";
import { useAppUserData } from "@/contexts/AppUserDataContext";

import { getDetailedProject } from "@/helpers/helpers";

import React, { use } from "react";
import ProjectPageSketeton from "@/components/skeletons/ProjectPageSketeton";

interface PageProps {
  params: Promise<{ id: string }>;
}

const Page = ({ params }: PageProps) => {
  const { id } = use(params);
  const { user, detailedProjects } = useAppUserData();

  if (detailedProjects.length == 0) {
    return <ProjectPageSketeton />;
  }

  const detailedProject = getDetailedProject(detailedProjects, user.role, id);
  return (
    <CompletedProjectRender user={user} detailedProject={detailedProject} />
  );

};

export default Page;

const CompletedProjectRender = ({
  user,
  detailedProject,
}: {
  user: User;
  detailedProject: DetailedProject;
}) => {
  if (user.role == "DEVELOPER") {
    return (
      <MyDeveloperCompletedProject
        developerProjectsDetails={detailedProject as DeveloperProjectsDetails}
      />
    );
  }
  if (user.role == "TEAMLEAD") {
    return (
      <MyTeamleadCompletedProject
        data={MOCK_TEAMLEAD_PROJECT_DETAILS_COMPLETED}
      />
    );
  }
  if (user.role == "MENTOR") {
    return <MyMentorCompletedProject data={MOCK_MENTOR_PROJECT_DETAILS} />;
  }
};
