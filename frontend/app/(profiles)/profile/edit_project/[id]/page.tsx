"use client";
import { useGetProjectById } from "@/api/project/project.hooks";
import { ErrorDisplay } from "@/components/common/ErrorDisplay";
import { Loader } from "@/components/common/Loader";
import { EditProjectContainer } from "@/components/project_edit/Edit_project_container";
import { Project } from "@/types/project";
import React, { use } from "react";

interface PageProps {
  params: Promise<{ id: string }>;
}

const Page = ({ params }: PageProps) => {
  
  const { id } = use(params);
  const { data, isLoading, error } = useGetProjectById(id);

  if (isLoading) {
    return <Loader />;
  }

  if (error) {
    return <ErrorDisplay />;
  }
  const projectData = data?.projectData ?? [];

  return (
    <div className="min-h-[calc(100vh-100px)] p-10 max-lg:p-5 max-md:p-2 gap-3 flex flex-wrap">
      <EditProjectContainer projectData={projectData as Project} />
    </div>
  );
};

export default Page;