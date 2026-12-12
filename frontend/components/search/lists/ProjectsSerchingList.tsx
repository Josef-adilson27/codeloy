"use client";

import { memo } from "react";
import EmptyState from "../EmptyState";

import Link from "next/link";
import ProjectCard from "@/components/search/lists/ProjectCard";
import { LuFolderGit } from "react-icons/lu";

import { Pagination } from "@/components/ui/Pagination";
import { Project } from "@/api/project/types";

interface ProjectsSearchingListProps {
  projects: Project[];
  total?: number;
  isFetching: boolean;
  clearAllFilters: () => void;
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  disabled?: boolean;
}

export const ProjectsSearchingList = memo(
  ({
    projects,
    total,
    isFetching,
    clearAllFilters,
    page,
    totalPages,
    onPageChange,
  }: ProjectsSearchingListProps) => {
    if (projects.length === 0) {
      return (
        <EmptyState
          icon={<LuFolderGit className="w-10 h-10" />}
          title="Проекты не найдены"
          description="Попробуйте изменить параметры поиска"
          onClear={clearAllFilters}
        />
      );
    }

    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-white">
            Найдено проектов: {total ?? projects.length}
          </h2>
        </div>
        {/* Список проектов */}
        <div className="flex flex-col gap-4">
          {projects.map((project) => (
            <Link key={project.id} href={`/profile/search/project/${project.id}`}>
              <ProjectCard project={project} />
            </Link>
          ))}
        </div>

        <div className="flex justify-center ">
          <Pagination
            page={page}
            totalPages={totalPages}
            onPageChange={onPageChange}
            disabled={isFetching}
          />
        </div>
      </div>
    );
  },
);

ProjectsSearchingList.displayName = "ProjectsSearchingList";

export default ProjectsSearchingList;
