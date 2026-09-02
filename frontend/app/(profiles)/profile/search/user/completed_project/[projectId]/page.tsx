"use client"
import { useGetCurrentUserProjects } from "@/api/project/project.hooks";
import { useGetUserById } from "@/api/user/user.hooks";
import {
  DeveloperCompletedMainContainer,
  MOCK_DEVELOPER_PROJECT,
} from "@/components/search_dynamic_pages/filter_search/user_profile/developer_profile/developer_completed_projects/Developer_completed_project_main_container";
import { useProjects } from "@/contexts/ProjectContext";
import { Project } from "@/types/project";
import { DeveloperProjectsDetails } from "@/types/user";
import { useParams } from "next/navigation";
import React from "react";

const Page = () => {
 const params = useParams();
  const projectId = params?.projectId as string;


  return (
    <div className="py-12">
     <DeveloperCompletedMainContainer data={MOCK_DEVELOPER_PROJECT} /> 
    </div>
  );
};

export default Page;