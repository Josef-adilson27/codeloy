"use client";

import { FiCode, FiUser } from "react-icons/fi";
import type { VotingProjectStatus } from "@/api/project-votes/types";
import { TECHNOLOGIES_WITH_ICONS } from "@/components/project_create/constants";

import PrimaryComboBox from "../ui/selects/PrimaryComboBox";
import PrimarySearchSelect from "../ui/selects/PrimarySearchSelect";

import { FilterToggleButton } from "../common/layouts/FilterToggleButton";
import { FiltersLayout } from "../common/layouts/FiltersLayout";

export type VoteSortField = "votes" | "createdAt" | "updatedAt" | "name";
export type VoteSortOrder = "asc" | "desc";

const VOTE_STATUS_OPTIONS: { value: string; label: string }[] = [
  { value: "", label: "Все статусы" },
  { value: "OPEN_FOR_TEAMLEAD", label: "Ищет тимлида" },
  { value: "PICKED_BY_TEAMLEAD", label: "Есть тимлид" },
  { value: "LAUNCHED", label: "Запущен" },
  { value: "ARCHIVED", label: "Архив" },
];

const VOTE_SORT_OPTIONS: { value: VoteSortField; label: string }[] = [
  { value: "votes", label: "По голосам" },
  { value: "createdAt", label: "По дате создания" },
  { value: "updatedAt", label: "По обновлению" },
  { value: "name", label: "По названию" },
];

interface VotingFiltersProps {
  searchInput: string;
  debouncedSearch: string;
  onSearchChange: (value: string) => void;

  status: VotingProjectStatus | undefined;
  onStatusChange: (status: VotingProjectStatus | undefined) => void;

  sortBy: VoteSortField;
  onSortByChange: (sortBy: VoteSortField) => void;

  sortOrder: VoteSortOrder;
  onSortOrderToggle: () => void;

  techStack: string[];
  availableTechStack?: readonly string[];
  onToggleTechStack: (tech: string) => void;
  onAddCustomTech: (tech: string) => void;

  onlyMine: boolean;
  onToggleOnlyMine: () => void;

  hasActiveFilters: boolean;
  totalItems: number;
  onClearFilters: () => void;
}

export const VotingFilters = ({
  searchInput,
  onSearchChange,
  status,
  onStatusChange,
  sortBy,
  onSortByChange,
  techStack,
  onToggleTechStack,
  onlyMine,
  onToggleOnlyMine,
  hasActiveFilters,
  totalItems,
  onClearFilters,
}: VotingFiltersProps) => {
  const handleTechChange = (next?: string[]) => {
    const nextList = next ?? [];
    const nextKeys = new Set(nextList.map((v) => v.trim().toLowerCase()));
    const prevKeys = new Set(techStack.map((v) => v.trim().toLowerCase()));

    for (const item of techStack) {
      if (!nextKeys.has(item.trim().toLowerCase())) {
        onToggleTechStack(item);
      }
    }
    for (const item of nextList) {
      if (!prevKeys.has(item.trim().toLowerCase())) {
        onToggleTechStack(item);
      }
    }
  };

  return (
    <FiltersLayout
      searchInput={searchInput}
      onSearchChange={onSearchChange}
      searchPlaceholder="Поиск по названию или описанию..."
      searchAriaLabel="Поиск по заявкам"
      selects={
        <>
          <PrimaryComboBox
            data={VOTE_STATUS_OPTIONS}
            value={{ status: status ?? "" }}
            onChange={(patch) =>
              onStatusChange((patch.status as VotingProjectStatus) || undefined)
            }
            fieldName="status"
            placeholder="Все статусы"
            className="flex-1 min-w-[140px]"
          />
          <PrimaryComboBox
            data={VOTE_SORT_OPTIONS}
            value={{ sortBy }}
            onChange={(patch) => {
              if (patch.sortBy) onSortByChange(patch.sortBy);
            }}
            fieldName="sortBy"
            placeholder="Сортировка"
            className="flex-1 min-w-[140px]"
          />
          <PrimarySearchSelect
            multiple
            searchable
            caseInsensitive
            labelIcon={<FiCode className="w-4 h-4" />}
            options={TECHNOLOGIES_WITH_ICONS}
            value={techStack}
            onChange={handleTechChange}
            placeholder="Все технологии"
            allOptionLabel="Все технологии"
            searchPlaceholder="Найти технологию..."
            emptyText="Технологии не найдены"
            className="flex-1 min-w-[160px]"
          />
        </>
      }
      toggles={
        <FilterToggleButton
          active={onlyMine}
          onClick={onToggleOnlyMine}
          icon={<FiUser className="w-3.5 h-3.5" />}
          label="Мои заявки"
        />
      }
      chipsLabel=""
      presetChips={[]}
      selectedChips={[]}
      onToggleChip={() => {}}
      onAddCustomChip={() => {}}
      chipInputPlaceholder=""
      chipAddAriaLabel=""
      hasActiveFilters={hasActiveFilters}
      totalItems={totalItems}
      onClearFilters={onClearFilters}
    />
  );
};
