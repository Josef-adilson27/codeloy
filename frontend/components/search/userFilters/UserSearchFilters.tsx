"use client";
import {
  useState,
  useEffect,
  useRef,
  SetStateAction,
  Dispatch,
  memo,
  useCallback,
  useMemo,
} from "react";
import { TechStackSelector } from "../TechStackSelector";
import { FilterActions } from "../FilterActions";
import { RoleFilter } from "./RoleFilter";
import { RatingFilter } from "./RatingFilter";
import { SearchInput } from "../SearchInput";
import { FilterHeader } from "../FilterHeader";
import {
  GetFilteredUsers,
  UserLevelFilter,
  UserSortBy,
  UserSpecialtyFilter,
} from "@/api/user/types";
import { UserRole } from "@/api/auth/types";
import { SEARCH_TECH_FILTERS } from "@/constants/technologies";
import { USER_SPECIALTY_OPTIONS } from "@/constants/areas";
import ComboBox from "@/components/ui/inputs/ComboBox";
import { useDebounce } from "@/hooks/data/useDebounce";

const ALL_TECH_STACK = [...SEARCH_TECH_FILTERS];

const USER_ROLES = [
  { value: "DEVELOPER", label: "Разработчики", color: "blue" },
  { value: "TEAMLEAD", label: "Тимлиды", color: "purple" },
  { value: "MENTOR", label: "Менторы", color: "emerald" },
];

const USER_LEVELS: { value: UserLevelFilter; label: string }[] = [
  { value: "JUNIOR", label: "Junior" },
  { value: "MIDDLE", label: "Middle" },
  { value: "SENIOR", label: "Senior" },
  { value: "LEAD", label: "Lead" },
];

const SORT_OPTIONS: { value: UserSortBy; label: string }[] = [
  { value: "rating", label: "По рейтингу" },
  { value: "projects", label: "По проектам" },
  { value: "experience", label: "По опыту" },
];

interface UserSearchFiltersProps {
  userFilters: GetFilteredUsers;
  isUsersLoading: boolean;
  onFiltersChange: (filters: GetFilteredUsers) => void;
  onClear: () => void;
  isExpanded: boolean;
  setIsExpanded: Dispatch<SetStateAction<boolean>>;
}

export const UserSearchFilters = memo(({
  userFilters,
  isUsersLoading,
  onFiltersChange,
  onClear,
  isExpanded,
  setIsExpanded,
}: UserSearchFiltersProps) => {
  const [local, setLocal] = useState<GetFilteredUsers>(userFilters);
  const latestLocalRef = useRef<GetFilteredUsers>(local);
  latestLocalRef.current = local;

  useEffect(() => {
    setLocal(userFilters);
  }, [userFilters]);

  const debouncedSearch = useDebounce((local.search ?? "").trim(), 350);

  useEffect(() => {
    const normalizedCurrent = (userFilters.search ?? "").trim();
    if (debouncedSearch === normalizedCurrent) return;

    onFiltersChange({
      ...latestLocalRef.current,
      search: debouncedSearch || undefined,
    });
  }, [debouncedSearch, userFilters.search, onFiltersChange]);

  const handleApply = useCallback(() => {
    onFiltersChange({
      ...local,
      search: local.search?.trim() || undefined,
    });
  }, [local, onFiltersChange]);

  const handleSearchChange = useCallback((search: string) => {
    setLocal((prev) => ({
      ...prev,
      search: search || undefined,
    }));
  }, []);

  const handleTechChange = useCallback((tech: string[] | undefined) => {
    setLocal((prev) => ({
      ...prev,
      tech,
    }));
  }, []);

  const handleRatingChange = useCallback((rating: number | undefined) => {
    setLocal((prev) => ({
      ...prev,
      rating,
    }));
  }, []);

  const handleRoleChange = useCallback((role: string | undefined) => {
    setLocal((prev) => ({
      ...prev,
      role: role as UserRole | undefined,
    }));
  }, []);

  const handleLevelChange = useCallback((level: string | undefined) => {
    setLocal((prev) => ({
      ...prev,
      level: level as UserLevelFilter | undefined,
    }));
  }, []);

  const handleSpecialtyChange = useCallback(
    (specialty: UserSpecialtyFilter | undefined) => {
      setLocal((prev) => ({
        ...prev,
        specialty: specialty === "ALL" ? undefined : specialty,
      }));
    },
    [],
  );

  const handleSortChange = useCallback((sortBy: UserSortBy) => {
    setLocal((prev) => ({
      ...prev,
      sortBy,
    }));
  }, []);

  const handleClear = useCallback(() => {
    setLocal({
      search: undefined,
      rating: undefined,
      tech: undefined,
      role: undefined,
      level: undefined,
      specialty: undefined,
      sortBy: "rating",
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
      local.role,
      local.level,
      local.specialty && local.specialty !== "ALL" ? local.specialty : undefined,
      local.sortBy && local.sortBy !== "rating" ? local.sortBy : undefined,
    ].filter(Boolean).length;
  }, [local]);

  return (
    <div className="rounded-xl sticky flex flex-col gap-4">
      <FilterHeader
        activeFiltersCount={activeFiltersCount}
        isExpanded={isExpanded}
        onToggle={handleToggle}
      />

      <div className={`space-y-5 ${isExpanded ? "block" : "hidden lg:block"}`}>
        {/* Поиск */}
        <SearchInput
          value={local.search}
          onChange={handleSearchChange}
          onApply={handleApply}
          placeholder="Имя, специализация или город..."
        />

        {/* Сортировка рейтинга */}
        <ComboBox
          label="Сортировка"
          fieldName="sortBy"
          data={SORT_OPTIONS}
          value={{ sortBy: local.sortBy ?? "rating" }}
          onChange={(patch) =>
            handleSortChange((patch.sortBy as UserSortBy | undefined) ?? "rating")
          }
          placeholder="По рейтингу"
        />

        {/* Технологии */}
        <div>
          <label className="block text-sm text-gray-400 mb-2">
            Стек технологий
          </label>
          <TechStackSelector
            techs={ALL_TECH_STACK}
            selectedTech={local.tech}
            onChange={handleTechChange}
          />
        </div>

        {/* Рейтинг */}
        <RatingFilter
          value={local.rating}
          onChange={handleRatingChange}
        />

        {/* Направление */}
        <ComboBox
          label="Направление"
          fieldName="specialty"
          data={USER_SPECIALTY_OPTIONS}
          value={{ specialty: local.specialty ?? "ALL" }}
          onChange={(patch) =>
            handleSpecialtyChange(
              (patch.specialty as UserSpecialtyFilter | undefined) ?? "ALL",
            )
          }
          placeholder="Все направления"
        />

        {/* Уровень */}
        <RoleFilter
          label="Уровень"
          options={USER_LEVELS}
          selectedValue={local.level}
          onChange={handleLevelChange}
        />

        {/* Роль */}
        <RoleFilter
          options={USER_ROLES}
          selectedValue={local.role}
          onChange={handleRoleChange}
        />

        {/* Кнопки */}
        <FilterActions
          onApply={handleApply}
          onClear={handleClear}
          isLoading={isUsersLoading}
          hasActiveFilters={activeFiltersCount > 0}
        />
      </div>
    </div>
  );
});

UserSearchFilters.displayName = "UserSearchFilters";