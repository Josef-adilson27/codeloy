import React from "react";
import EmptyState from "../EmptyState";
import { Project } from "@/types/project";

import Link from "next/link";
import ProjectCard from "@/components/common/cards/filterList/ProjectCard";
import { LuFolderGit } from "react-icons/lu";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { usePagination } from "@/hooks/usePagination";
import { Pagination } from "@/components/common/Pagination";

interface ProjectsSearchingListProps {
  projects: Project[];
  isFetching: boolean;
  clearAllFilters: () => void;
}

export const ProjectsSearchingList = ({
  projects,
  isFetching,
  clearAllFilters,
}: ProjectsSearchingListProps) => {
  const {
    currentItems,
    currentPage,
    totalPages,
    totalItems,
    goToPage,
    nextPage,
    prevPage,
    hasNextPage,
    hasPrevPage,
  } = usePagination({
    items: projects,
    itemsPerPage: 10,
  });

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
          Найдено проектов: {totalItems}
        </h2>
      </div>
      {/* Список проектов */}
      <div className="flex flex-col gap-4">
        {projects.map((project) => (
          <Link key={project.id} href={`search/project/${project.id}`}>
            <ProjectCard project={project} />
          </Link>
        ))}
      </div>

      <div className="flex justify-center ">
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={goToPage}
          totalItems={totalItems}
          itemsPerPage={10}
          className="pt-4"
        />
      </div>
    </div>
  );
};

export default ProjectsSearchingList;
