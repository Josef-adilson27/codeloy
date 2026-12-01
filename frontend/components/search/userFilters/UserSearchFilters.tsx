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
import { PrimaryButton } from "@/components/ui/PrimaryButton";

import { FiFilter, FiSearch } from "react-icons/fi";
import { MdOutlineClose } from "react-icons/md";
import { TechStackSelector } from "../TechStackSelector";
import { FilterActions } from "../FilterActions";
import { RoleFilter } from "./RoleFilter";
import { RatingFilter } from "./RatingFilter";
import { SearchInput } from "../SearchInput";
import { FilterHeader } from "../FilterHeader";
import { GetFilteredUsers } from "@/api/user/types";
import { UserRole } from "@/api/auth/types";




const ALL_TECH_STACK = [
  "React",
  "TypeScript",
  "Next.js",
  "Node.js",
  "Python",
  "Vue",
  "Angular",
  "Django",
  "Go",
  "Rust",
  "Java",
  "Spring Boot",
  "PostgreSQL",
  "MongoDB",
  "Redis",
  "Docker",
  "Kubernetes",
  "AWS",
  "GraphQL",
  "Tailwind CSS",
] 

const USER_ROLES = [
  { value: "DEVELOPER", label: "Разработчики", color: "blue" },
  { value: "TEAMLEAD", label: "Тимлиды", color: "purple" },
  { value: "MENTOR", label: "Менторы", color: "emerald" },
] 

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

  useEffect(() => {
    setLocal(userFilters);
  }, [userFilters]);

  const handleApply = useCallback(() => {
    onFiltersChange(local);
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

  const handleClear = useCallback(() => {
    setLocal({
      search: undefined,
      rating: undefined,
      tech: undefined,
      role: undefined,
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
      local.role,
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
          placeholder="Имя или email..."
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

UserSearchFilters.displayName = 'UserSearchFilters';