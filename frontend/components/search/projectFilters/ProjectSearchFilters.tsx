"use client";
import {
  useState,
  useEffect,
  SetStateAction,
  Dispatch,
  memo,
  useCallback,
  useMemo,
} from "react";
import {
  GetFilteredProjects,
  ProjectLevel,
  ProjectStatus,
} from "@/types/project";
import { TechStackSelector } from "../TechStackSelector";
import { FilterActions } from "../FilterActions";
import { StatusFilter } from "./ProjectStatusFilter";
import { SearchInput } from "../SearchInput";
import { FilterHeader } from "../FilterHeader";

const ALL_TECH_STACK = [
  "React",
  "TypeScript",
  "Next.js",
  "Node.js",
  "Python",
  "Vue",
  "Angular",
];

const PROJECT_STATUSES = [
  { value: "", label: "Все", color: "gray" },
  { value: "ACTIVE", label: "Активные", color: "green" },
  { value: "PAUSED", label: "На паузе", color: "yellow" },
  { value: "COMPLETED", label: "Завершенные", color: "blue" },
];


interface ProjectSearchFiltersProps {
  projectsFilters: GetFilteredProjects;
  isProjectsLoading: boolean;
  onFiltersChange: (filters: GetFilteredProjects) => void;
  onClear: () => void;
  isExpanded: boolean;
  setIsExpanded: Dispatch<SetStateAction<boolean>>;
}

export const ProjectSearchFilters = memo(
  ({
    projectsFilters,
    isProjectsLoading,
    onFiltersChange,
    onClear,
    isExpanded,
    setIsExpanded,
  }: ProjectSearchFiltersProps) => {
    const [local, setLocal] = useState<GetFilteredProjects>(projectsFilters);

    useEffect(() => {
      setLocal(projectsFilters);
    }, [projectsFilters]);

    const handleApply = useCallback(() => {
      onFiltersChange(local);
    }, [local, onFiltersChange]);

    const handleTechChange = useCallback((tech: string[] | undefined) => {
      setLocal((prev) => ({
        ...prev,
        tech,
      }));
    }, []);

    const handleSearchChange = useCallback((search: string) => {
      setLocal((prev) => ({
        ...prev,
        search,
      }));
    }, []);

    const handleStatusChange = useCallback(
      (projectStatus: string | undefined) => {
        setLocal((prev) => ({
          ...prev,
          projectStatus: projectStatus as ProjectStatus | undefined,
        }));
      },
      [],
    );

    const handleLevelChange = useCallback((level: string | undefined) => {
      setLocal((prev) => ({
        ...prev,
        level: level as ProjectLevel | undefined,
      }));
    }, []);

    const handleClear = useCallback(() => {
      setLocal({
        search: undefined,
        rating: undefined,
        tech: undefined,
        projectStatus: undefined,

      });
      onClear();
    }, [onClear]);

    const handleToggle = useCallback(() => {
      setIsExpanded((prev) => !prev);
    }, [setIsExpanded]);

    const activeFiltersCount = useMemo(() => {
      return [
        local.search,
        local.rating,
        local.tech?.length,
        local.projectStatus,
      ].filter(Boolean).length;
    }, [local]);

    return (
      <div className="rounded-xl sticky flex flex-col gap-4">
        <FilterHeader
          activeFiltersCount={activeFiltersCount}
          isExpanded={isExpanded}
          onToggle={handleToggle}
        />

        <div
          className={`space-y-5 ${isExpanded ? "block" : "hidden lg:block"}`}
        >
          {/* Поиск */}
          <div>
            <SearchInput
              value={local.search}
              onChange={handleSearchChange}
              onApply={handleApply}
              placeholder="Название или описание..."
            />
          </div>

          {/* Технологии */}
          <div>
            <label className="block text-sm text-gray-400 mb-2">
              Стек технологий
            </label>
            <div className="flex flex-wrap gap-2 max-h-40 overflow-y-auto custom-scrollbar">
              <TechStackSelector
                techs={ALL_TECH_STACK}
                selectedTech={local.tech}
                onChange={handleTechChange}
              />
            </div>
          </div>

          {/* Статус */}
          <StatusFilter
            label="Статус проекта"
            options={PROJECT_STATUSES}
            selectedValue={local.projectStatus}
            onChange={handleStatusChange}
          />

    

          {/* Кнопки */}
          <FilterActions
            onApply={handleApply}
            onClear={handleClear}
            isLoading={isProjectsLoading}
            hasActiveFilters={activeFiltersCount > 0}
          />
        </div>
      </div>
    );
  },
);

ProjectSearchFilters.displayName = "ProjectSearchFilters";
