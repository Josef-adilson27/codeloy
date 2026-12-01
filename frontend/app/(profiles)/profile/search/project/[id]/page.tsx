"use client";
import { use } from "react";

import { SearchingProjectContainer } from "@/components/project_profile/Searching_project_container";

import ProjectPageSketeton from "@/components/skeletons/ProjectPageSketeton";
import { ErrorDisplay } from "@/components/common/ErrorDisplay";
import { useGetProjectById } from "@/api/project/project.hooks";

interface PageProps {
  params: Promise<{ id: string }>;
}

const ProjectPage = ({ params }: PageProps) => {

  const { id } = use(params);

  const { data: project, isLoading, error, refetch } = useGetProjectById(id);
  if (isLoading && !project) {
    return <ProjectPageSketeton />;
  }
  
  if (error || !project) {
    return (
      <div className="p-8 flex justify-center items-center  min-h-[calc(100vh-200px)]">
        <ErrorDisplay onRetry={refetch} />
      </div>
    );
  }

  return (
    <SearchingProjectContainer
      project={project.project}
      participants={project.project.participants}
    />
  );

};

export default ProjectPage;