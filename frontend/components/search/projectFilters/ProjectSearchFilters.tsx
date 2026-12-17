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
import { FiCode, FiFlag } from "react-icons/fi";

import { FilterActions } from "../FilterActions";

import { FilterHeader } from "../FilterHeader";

import { GetFilteredProjects, ProjectStatus } from "@/api/project/types";
import { PROJECT_TECH_FILTERS } from "@/constants/technologies";
import { PrimaryInput } from "@/components/ui/inputs/PrimaryInput";

import { TechIcon } from "@/components/ui/techStackLists/TechIcon";
import PrimarySearchSelect, { UniversalSelectOption } from "@/components/ui/selects/PrimarySearchSelect";
import PrimarySelect, { Option } from "@/components/ui/selects/PrimaryComboBox";


const ALL_TECH_OPTIONS: UniversalSelectOption[] = PROJECT_TECH_FILTERS.map(
  (tech) => ({
    value: tech,
    label: tech,
    icon: <TechIcon tech={tech} size={16} />,
  }),
);

const PROJECT_STATUS_OPTIONS: Option[] = [
  {
    value: "ALL",
    label: "Все статусы",
    icon: <span className="w-2 h-2 rounded-full bg-gray-400 shrink-0" />,
  },
  {
    value: "ACTIVE",
    label: "Активные",
    icon: <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />,
  },
  {
    value: "PAUSED",
    label: "На паузе",
    icon: <span className="w-2 h-2 rounded-full bg-amber-400 shrink-0" />,
  },
  {
    value: "COMPLETED",
    label: "Завершенные",
    icon: <span className="w-2 h-2 rounded-full bg-blue-500 shrink-0" />,
  },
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
      onFiltersChange({
        ...local,
        search: local.search?.trim() || undefined,
      });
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
        search: search || undefined,
      }));
    }, []);

    const handleStatusChange = useCallback(
      (projectStatus: string | undefined) => {
        setLocal((prev) => ({
          ...prev,
          projectStatus:
            !projectStatus || projectStatus === "ALL"
              ? undefined
              : (projectStatus as ProjectStatus),
        }));
      },
      [],
    );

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
        local.search?.trim(),
        local.rating,
        local.tech?.length,
        local.projectStatus,
      ].filter(Boolean).length;
    }, [local]);

    return (
      <div className="rounded-xl flex flex-col gap-5">
        <FilterHeader
          activeFiltersCount={activeFiltersCount}
          isExpanded={isExpanded}
          onToggle={handleToggle}
          onClear={handleClear}
          hasActiveFilters={activeFiltersCount > 0}
          subtitle="Найдите нужные проекты для совместной работы"
        />

        <div
          className={`space-y-5 ${isExpanded ? "block" : "hidden md:block"}`}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)_minmax(0,1fr)] gap-4 items-end">
            <div className="md:col-span-2 lg:col-span-1">
              <PrimaryInput
               label="Поиск по словам"
              
                value={local.search ?? ""}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder="Название или описание проекта..."
              />
            </div>

            <div className="lg:border-l lg:border-white/[0.08] lg:pl-4">
              <PrimarySelect
                label="Статус проекта"
                labelIcon={<FiFlag className="w-4 h-4" />}
                fieldName="projectStatus"
                data={PROJECT_STATUS_OPTIONS}
                value={{ projectStatus: local.projectStatus ?? "ALL" }}
                onChange={(patch) =>
                  handleStatusChange(patch.projectStatus as string | undefined)
                }
                placeholder="Все статусы"
              />
            </div>

            <div className="lg:border-l lg:border-white/[0.08] lg:pl-4">
               <PrimarySearchSelect
                multiple
                searchable
                label="Стек технологий"
                labelIcon={<FiCode className="w-4 h-4" />}
                options={ALL_TECH_OPTIONS}
                value={local.tech}
                onChange={handleTechChange}
                placeholder="Все технологии"
                allOptionLabel="Все технологии"
                searchPlaceholder="Найти технологию..."
                emptyText="Технологии не найдены"
              />
            </div>
          </div>

          <FilterActions onApply={handleApply} isLoading={isProjectsLoading} />
        </div>
      </div>
    );
  },
);

ProjectSearchFilters.displayName = "ProjectSearchFilters";
