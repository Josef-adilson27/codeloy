"use client";
import { use } from "react";
import { useGetProjectById } from "@/api/project/project.hooks";
import { SearchingProjectContainer } from "@/components/filter_searching/dynamic_pages/project_profile/Searching_project_container";
import { Loader } from "@/components/common/Loader";
import { ErrorDisplay } from "@/components/common/ErrorDisplay";

interface PageProps {
  params: Promise<{ id: string }>;
}

const ProjectPage = ({ params }: PageProps) => {
  const { id } = use(params);
  const { data: project, isLoading, error, refetch } = useGetProjectById(id);

  if (isLoading) {
    return (
      <div className="p-8 flex justify-center items-center  text-gray-400 min-h-[calc(100vh-200px)]">
        <Loader />
      </div>
    );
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
      project={project}
      participants={project.participants}
    />
  );
};

export default ProjectPage;
