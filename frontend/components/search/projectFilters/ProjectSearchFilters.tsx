"use client";

import { useState, useEffect, memo, useCallback, useMemo } from "react";

import { FiCode, FiFlag } from "react-icons/fi";

import { GetFilteredProjects, ProjectStatus } from "@/api/project/types";

import { PROJECT_TECH_FILTERS, TECH_CATALOG } from "@/constants/technologies";
import { TechIcon } from "@/components/ui/techStackLists/TechIcon";

import PrimarySearchSelect, {
  UniversalSelectOption,
} from "@/components/ui/selects/PrimarySearchSelect";

import PrimarySelect, { Option } from "@/components/ui/selects/PrimaryComboBox";
import { FiltersLayout } from "@/components/common/layouts/FiltersLayout";
import { TECHNOLOGIES_WITH_ICONS } from "@/components/project_create/constants";

interface ProjectSearchFiltersProps {
  projectsFilters: GetFilteredProjects;
  isProjectsLoading: boolean;
  onFiltersChange: (filters: GetFilteredProjects) => void;
  onClear: () => void;
  isExpanded: boolean;
  setIsExpanded: React.Dispatch<React.SetStateAction<boolean>>;
}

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

    const updateLocal = useCallback((patch: Partial<GetFilteredProjects>) => {
      setLocal((prev) => ({ ...prev, ...patch }));
    }, []);

    const handleApply = useCallback(() => {
      onFiltersChange({
        ...local,
        search: local.search?.trim() || undefined,
      });
    }, [local, onFiltersChange]);

    const handleClear = useCallback(() => {
      setLocal({
        search: undefined,
        rating: undefined,
        tech: undefined,
        projectStatus: undefined,
      });

      onClear();
    }, [onClear]);

    const activeFiltersCount = useMemo(
      () =>
        [
          local.search?.trim(),
          local.rating,
          local.tech?.length,
          local.projectStatus,
        ].filter(Boolean).length,
      [local],
    );

    const hasActiveFilters = activeFiltersCount > 0;

    const selects = (
      <>
        <PrimarySelect
          className="w-100"
          labelIcon={<FiFlag className="w-4 h-4" />}
          fieldName="projectStatus"
          data={PROJECT_STATUS_OPTIONS}
          value={{
            projectStatus: local.projectStatus ?? "ALL",
          }}
          onChange={(patch) =>
            updateLocal({
              projectStatus:
                patch.projectStatus && patch.projectStatus !== "ALL"
                  ? (patch.projectStatus as ProjectStatus)
                  : undefined,
            })
          }
          placeholder="Все статусы"
        />

        <PrimarySearchSelect
          className="w-100"
          multiple
          searchable
          labelIcon={<FiCode className="w-4 h-4" />}
          options={TECHNOLOGIES_WITH_ICONS}
          value={local.tech}
          onChange={(tech) => updateLocal({ tech })}
          placeholder="Все технологии"
          allOptionLabel="Все технологии"
          searchPlaceholder="Найти технологию..."
          emptyText="Технологии не найдены"
          selectedTechsSize={10}
        />
      </>
    );

    return (
      <div className="rounded-xl flex flex-col gap-5">
        <div className={isExpanded ? "block" : "hidden md:block"}>
          <FiltersLayout
            searchInput={local.search ?? ""}
            onSearchChange={(search) =>
              updateLocal({ search: search || undefined })
            }
            searchPlaceholder="Название или описание проекта..."
            searchAriaLabel="Поиск проектов"
            selects={selects}
            chipsLabel=""
            presetChips={[]}
            selectedChips={[]}
            onToggleChip={() => {}}
            onAddCustomChip={() => {}}
            chipInputPlaceholder=""
            chipAddAriaLabel=""
            hasActiveFilters={hasActiveFilters}
            totalItems={projectsFilters.page ?? 0}
            onClearFilters={handleClear}
          />
        </div>
      </div>
    );
  },
);

ProjectSearchFilters.displayName = "ProjectSearchFilters";
