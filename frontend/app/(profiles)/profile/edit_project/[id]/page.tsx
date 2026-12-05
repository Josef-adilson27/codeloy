"use client";
import { useGetProjectById } from "@/api/project/project.hooks";
import { ErrorDisplay } from "@/components/common/ErrorDisplay";
import { Loader } from "@/components/ui/Loader";
import { EditProjectContainer } from "@/components/project_edit/Edit_project_container";

import React, { use } from "react";
import { Project } from "@/api/project/types";

interface PageProps {
  params: Promise<{ id: string }>;
}

const Page = ({ params }: PageProps) => {
  
  const { id } = use(params);
  const { data, isLoading, error, refetch } = useGetProjectById(id);

  if (isLoading && !data) {
    return <Loader />;
  }

  const projectData =
    data && "project" in data ? data.project : (data as Project | undefined);

  if (error || !projectData) {
    return <ErrorDisplay onRetry={refetch} />;
  }

  return (
    <div className="min-h-[calc(100vh-100px)] p-10 max-lg:p-5 max-md:p-2 gap-3 flex flex-wrap">
      <EditProjectContainer projectData={projectData} />
    </div>
  );
};

export default Page;