"use client";
import {
  MOCK_DEVELOPER_PROJECT_DETAILS,
  MOCK_MENTOR_PROJECT_DETAILS,
  MOCK_TEAMLEAD_PROJECT_DETAILS_COMPLETED,
} from "@/components/myAccount/projects/mockTeam";
import { DeveloperAccountCompletedProject } from "@/components/userAccount/compeltedProjects.tsx/DeveloperAccountCompletedProject";
import { MentorAccountCompletedProject } from "@/components/userAccount/compeltedProjects.tsx/MyMentorCompletedProject";
import { TeamleadAccountCompletedProject } from "@/components/userAccount/compeltedProjects.tsx/TeamleadCompletedProjects";
import { useCurrentProfileUser } from "@/contexts/CurrentUserContext";
import { useProjects } from "@/contexts/ProjectContext";
import { getDetailedProject } from "@/helpers/helpers";
import { DetailedProject } from "@/types/project";
import {
  DeveloperProjectsDetails,
  MentorProjectsDetails,
  TeamleadProjectsDetails,
  User,
  UserRole,
} from "@/types/user";
import React, { use } from "react";
import { FiLoader } from "react-icons/fi";

interface PageProps {
  params: Promise<{ id: string }>;
}

const Page = ({ params }: PageProps) => {
  const { id } = use(params);
  const { user } = useCurrentProfileUser();
  const { detailedProjects } = useProjects();

  if (detailedProjects.length == 0) {
    return <FiLoader />;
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
      <DeveloperAccountCompletedProject
        data={detailedProject as DeveloperProjectsDetails}
      />
    );
  }
  if (user.role == "TEAMLEAD") {
    return (
      <TeamleadAccountCompletedProject
        data={MOCK_TEAMLEAD_PROJECT_DETAILS_COMPLETED}
      />
    );
  }
  if (user.role == "MENTOR") {
    return <MentorAccountCompletedProject data={MOCK_MENTOR_PROJECT_DETAILS} />;
  }
};