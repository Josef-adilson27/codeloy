import { memo, useState, useEffect, useRef, useCallback, useMemo } from "react";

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

import { RatingFilter } from "./RatingFilter";
import {
  GetFilteredUsers,
  UserLevelFilter,
  UserSortBy,
  UserSpecialtyFilter,
} from "@/api/user/types";
import { UserRole } from "@/api/auth/types";

import { USER_SPECIALTY_OPTIONS } from "@/constants/areas";
import { AreaIcon } from "@/components/ui/areas/AreaIcon";
import { useDebounce } from "@/hooks/data/useDebounce";

import PrimarySearchSelect from "@/components/ui/selects/PrimarySearchSelect";
import PrimarySelect, { Option } from "@/components/ui/selects/PrimaryComboBox";
import { TECHNOLOGIES_WITH_ICONS } from "@/components/project_create/constants";
import { FiltersLayout } from "@/components/common/layouts/FiltersLayout";

interface UserSearchFiltersProps {
  userFilters: GetFilteredUsers;
  isUsersLoading: boolean;
  onFiltersChange: (filters: GetFilteredUsers) => void;
  onClear: () => void;
  isExpanded: boolean;
  setIsExpanded: React.Dispatch<React.SetStateAction<boolean>>;
}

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

    const latestLocalRef = useRef(local);
    latestLocalRef.current = local;

    useEffect(() => {
      setLocal(userFilters);
    }, [userFilters]);

    // Поиск
    const debouncedSearch = useDebounce((local.search ?? "").trim(), 350);

    useEffect(() => {
      if (debouncedSearch === (userFilters.search ?? "").trim()) return;

      onFiltersChange({
        ...latestLocalRef.current,
        search: debouncedSearch || undefined,
      });
    }, [debouncedSearch, userFilters.search, onFiltersChange]);

    // Обработчики
    const updateLocal = useCallback((patch: Partial<GetFilteredUsers>) => {
      setLocal((prev) => ({ ...prev, ...patch }));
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

    const activeFiltersCount = useMemo(
      () =>
        [
          local.search?.trim(),
          local.rating,
          local.tech?.length,
          local.role,
          local.level,
          local.specialty,
          local.sortBy !== "rating" ? local.sortBy : undefined,
        ].filter(Boolean).length,
      [local],
    );

    const hasActiveFilters = activeFiltersCount > 0;

    // Селекты
    const selects = (
      <>
        <PrimarySelect
          labelIcon={<LuArrowUpDown className="w-4 h-4" />}
          fieldName="sortBy"
          data={SORT_OPTIONS}
          value={{ sortBy: local.sortBy ?? "rating" }}
          onChange={(patch) =>
            updateLocal({
              sortBy: (patch.sortBy as UserSortBy | undefined) ?? "rating",
            })
          }
          placeholder="По рейтингу"
        />

        <PrimarySelect
          labelIcon={<LuArrowLeftRight className="w-4 h-4" />}
          fieldName="specialty"
          data={SPECIALTY_OPTIONS}
          value={{ specialty: local.specialty ?? "ALL" }}
          onChange={(patch) =>
            updateLocal({
              specialty:
                (patch.specialty as UserSpecialtyFilter | undefined) === "ALL"
                  ? undefined
                  : (patch.specialty as UserSpecialtyFilter | undefined),
            })
          }
          placeholder="Все направления"
        />

        <PrimarySelect
          labelIcon={<FiBarChart2 className="w-4 h-4" />}
          fieldName="level"
          data={USER_LEVEL_OPTIONS}
          value={{ level: local.level ?? "ALL" }}
          onChange={(patch) =>
            updateLocal({
              level:
                patch.level && patch.level !== "ALL"
                  ? (patch.level as UserLevelFilter)
                  : undefined,
            })
          }
          placeholder="Все уровни"
        />

        <PrimarySelect
          labelIcon={<FiBriefcase className="w-4 h-4" />}
          fieldName="role"
          data={USER_ROLE_OPTIONS}
          value={{ role: local.role ?? "ALL" }}
          onChange={(patch) =>
            updateLocal({
              role:
                patch.role && patch.role !== "ALL"
                  ? (patch.role as UserRole)
                  : undefined,
            })
          }
          placeholder="Все роли"
        />

        <PrimarySearchSelect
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
        />
        <RatingFilter
          value={local.rating}
          onChange={(rating) => updateLocal({ rating })}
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
            searchPlaceholder="Имя, специализация или город..."
            searchAriaLabel="Поиск пользователей"
            selects={selects}
            toggles={<></>}
            chipsLabel=""
            presetChips={[]}
            selectedChips={[]}
            onToggleChip={() => {}}
            onAddCustomChip={() => {}}
            chipInputPlaceholder=""
            chipAddAriaLabel=""
            hasActiveFilters={hasActiveFilters}
            totalItems={userFilters.page ?? 0}
            onClearFilters={handleClear}
          />
        </div>
      </div>
    );
  },
);

UserSearchFilters.displayName = "UserSearchFilters";
