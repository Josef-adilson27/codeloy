import React from "react";

import { useProjectChatContext } from "@/contexts/ProjectChatContext";
import { ProjectChatItem } from "./ProjectChatItem";

const ProjectChatSidebar = () => {
  const { projects, selectedProjectId, isLoading, selectProjectById } =
    useProjectChatContext();

  return (
    <div className="flex flex-col gap-0  border-r  w-80 border-gray-700 rounded-r-2xl overflow-hidden">
      {isLoading && (
        <div className="p-4 text-sm text-gray-500 text-center">Загрузка...</div>
      )}
      
      {!isLoading && projects.length === 0 && (
        <div className="p-4 text-sm text-gray-500 text-center">
          Проекты не найдены
        </div>
      )}
      {projects.map((project) => (
        <ProjectChatItem
          key={project.id}
          project={project}
          isActive={selectedProjectId === project.id}
          onClick={() => selectProjectById(project.id)}
        />
      ))}
    </div>
  );
};

export default ProjectChatSidebar;
