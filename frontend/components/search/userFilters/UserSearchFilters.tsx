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
import {
  FiAward,
  FiBarChart2,
  FiBriefcase,
  FiClock,
  FiCode,
  FiCompass,
  FiLayers,
  FiStar,
  FiUsers,
} from "react-icons/fi";
import { LuArrowLeftRight, LuArrowUpDown, LuCrown } from "react-icons/lu";

import { FilterActions } from "../FilterActions";
import { RatingFilter } from "./RatingFilter";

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
import { AreaIcon } from "@/components/ui/areas/AreaIcon";
import ComboBox, { type Option } from "@/components/ui/selects/ComboBox";
import { useDebounce } from "@/hooks/data/useDebounce";
import { PrimaryInput } from "@/components/ui/inputs/PrimaryInput";
import UniversalSelect, {
  UniversalSelectOption,
} from "@/components/ui/selects/PrimarySearchSelect";
import { TechIcon } from "@/components/ui/techStackLists/TechIcon";

const ALL_TECH_OPTIONS: UniversalSelectOption[] = SEARCH_TECH_FILTERS.map(
  (tech) => ({
    value: tech,
    label: tech,
    icon: <TechIcon tech={tech} size={16} />,
  }),
);

const USER_ROLE_OPTIONS: Option[] = [
  {
    value: "ALL",
    label: "Все роли",
    icon: <FiUsers className="w-4 h-4 text-gray-400" />,
  },
  {
    value: "DEVELOPER",
    label: "Разработчики",
    icon: <FiCode className="w-4 h-4 text-sky-400" />,
  },
  {
    value: "TEAMLEAD",
    label: "Тимлиды",
    icon: <LuCrown className="w-4 h-4 text-purple-400" />,
  },
  {
    value: "MENTOR",
    label: "Менторы",
    icon: <FiAward className="w-4 h-4 text-emerald-400" />,
  },
];

const USER_LEVEL_OPTIONS: Option[] = [
  {
    value: "ALL",
    label: "Все уровни",
    icon: <FiLayers className="w-4 h-4 text-gray-400" />,
  },
  { value: "JUNIOR", label: "Junior" },
  { value: "MIDDLE", label: "Middle" },
  { value: "SENIOR", label: "Senior" },
  { value: "LEAD", label: "Lead" },
];

const SORT_OPTIONS: Option[] = [
  {
    value: "rating",
    label: "По рейтингу",
    icon: <FiStar className="w-4 h-4 text-amber-400" />,
  },
  {
    value: "projects",
    label: "По проектам",
    icon: <FiBriefcase className="w-4 h-4 text-blue-400" />,
  },
  {
    value: "experience",
    label: "По опыту",
    icon: <FiClock className="w-4 h-4 text-emerald-400" />,
  },
];

const SPECIALTY_OPTIONS: Option[] = USER_SPECIALTY_OPTIONS.map((opt) => ({
  value: opt.value,
  label: opt.label,
  icon:
    opt.value === "ALL" ? (
      <FiCompass className="w-4 h-4 text-gray-400" />
    ) : (
      <AreaIcon area={opt.value} size={15} />
    ),
}));

interface UserSearchFiltersProps {
  userFilters: GetFilteredUsers;
  isUsersLoading: boolean;
  onFiltersChange: (filters: GetFilteredUsers) => void;
  onClear: () => void;
  isExpanded: boolean;
  setIsExpanded: Dispatch<SetStateAction<boolean>>;
}

export const UserSearchFilters = memo(
  ({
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
        role: !role || role === "ALL" ? undefined : (role as UserRole),
      }));
    }, []);

    const handleLevelChange = useCallback((level: string | undefined) => {
      setLocal((prev) => ({
        ...prev,
        level:
          !level || level === "ALL" ? undefined : (level as UserLevelFilter),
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
        local.specialty && local.specialty !== "ALL"
          ? local.specialty
          : undefined,
        local.sortBy && local.sortBy !== "rating" ? local.sortBy : undefined,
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
          subtitle="Найдите нужных пользователей или проекты"
        />

        <div
          className={`space-y-5 ${isExpanded ? "block" : "hidden md:block"}`}
        >
          {/* Верхний ряд: Поиск (широкий), Сортировка, Направление */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)_minmax(0,1fr)] gap-4 items-end">
            <div className="md:col-span-2 lg:col-span-1">
              <PrimaryInput
                label="Поиск словам"
                value={local.search ?? ""}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder="Имя, специализация или город..."
              />
            </div>

            <div className="lg:border-l lg:border-white/[0.08] lg:pl-4">
              <ComboBox
                label="Сортировка"
                labelIcon={<LuArrowUpDown className="w-4 h-4" />}
                fieldName="sortBy"
                data={SORT_OPTIONS}
                value={{ sortBy: local.sortBy ?? "rating" }}
                onChange={(patch) =>
                  handleSortChange(
                    (patch.sortBy as UserSortBy | undefined) ?? "rating",
                  )
                }
                placeholder="По рейтингу"
              />
            </div>

            <div className="lg:border-l lg:border-white/[0.08] lg:pl-4">
              <ComboBox
                label="Направление"
                labelIcon={<LuArrowLeftRight className="w-4 h-4" />}
                fieldName="specialty"
                data={SPECIALTY_OPTIONS}
                value={{ specialty: local.specialty ?? "ALL" }}
                onChange={(patch) =>
                  handleSpecialtyChange(
                    (patch.specialty as UserSpecialtyFilter | undefined) ??
                      "ALL",
                  )
                }
                placeholder="Все направления"
              />
            </div>
          </div>

          {/* Нижний ряд: Уровень, Роль, Стек технологий, Мин. рейтинг */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-start">
            <ComboBox
              label="Уровень"
              labelIcon={<FiBarChart2 className="w-4 h-4" />}
              fieldName="level"
              data={USER_LEVEL_OPTIONS}
              value={{ level: local.level ?? "ALL" }}
              onChange={(patch) =>
                handleLevelChange(patch.level as string | undefined)
              }
              placeholder="Все уровни"
            />

            <div className="lg:border-l lg:border-white/[0.08] lg:pl-4">
              <ComboBox
                label="Роль"
                labelIcon={<FiBriefcase className="w-4 h-4" />}
                fieldName="role"
                data={USER_ROLE_OPTIONS}
                value={{ role: local.role ?? "ALL" }}
                onChange={(patch) =>
                  handleRoleChange(patch.role as string | undefined)
                }
                placeholder="Все роли"
              />
            </div>

            <div className="lg:border-l lg:border-white/[0.08] lg:pl-4">
              <UniversalSelect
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

            <div className="lg:border-l lg:border-white/[0.08] lg:pl-4">
              <RatingFilter
                value={local.rating}
                onChange={handleRatingChange}
              />
            </div>
          </div>

          {/* Кнопка Найти на всю ширину */}
          <FilterActions onApply={handleApply} isLoading={isUsersLoading} />
        </div>
      </div>
    );
  },
);

UserSearchFilters.displayName = "UserSearchFilters";
