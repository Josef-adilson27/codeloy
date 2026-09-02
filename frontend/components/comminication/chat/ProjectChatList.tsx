import React from "react";
import { ProjectChatItem } from "./ProjectChatItem";
import { useProjectChatContext } from "@/contexts/ProjectChatContext";

const ProjectChatList = () => {
  const { projects, selectedProjectId, isLoading, selectProjectById } =
    useProjectChatContext();

  return (
    <div className="flex-1 overflow-y-auto custom-scroll">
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

export default ProjectChatList;
