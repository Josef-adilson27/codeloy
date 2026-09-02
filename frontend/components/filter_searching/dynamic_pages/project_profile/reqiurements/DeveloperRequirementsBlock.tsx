"use client";

import { Level } from "@/components/project_create/RolesSelector";
import { useState, useMemo } from "react";
import { FiUsers, FiCheckCircle, FiAlertCircle, FiInfo } from "react-icons/fi";
import { ApplyButton } from "../requiredRoles/ApplyButton";
import { RoleCard } from "../requiredRoles/RequiredRolesList";
import { UserRole } from "@/types/user";


// Типы
export type DeveloperRequirement = {
  id: string;
  role: string;
  level: Level;
  description?: string;
  requiredSkills?: string[];
  isFilled: boolean;
};

interface DeveloperRequirementsBlockProps {
  requirements: DeveloperRequirement[];
  onApply?: (requirementId: string) => void;
  onViewDetails?: (requirementId: string) => void;
  isLoading?: boolean;
}



export const DeveloperRequirementsBlock = ({
  requirements,
  onApply,
  isLoading = false,
}: DeveloperRequirementsBlockProps) => {
  const [filter, setFilter] = useState<"all" | "open" | "filled">("all");

  // Статистика
  const stats = useMemo(() => {
    const total = requirements.length;
    const filled = requirements.filter((r) => r.isFilled).length;
    const open = total - filled;
    const byLevel = requirements.reduce((acc, r) => {
      acc[r.level] = (acc[r.level] || 0) + 1;
      return acc;
    }, {} as Record<Level, number>);

    return { total, filled, open, byLevel };
  }, [requirements]);

  // Фильтрация
  const filteredRequirements = useMemo(() => {
    if (filter === "open") return requirements.filter((r) => !r.isFilled);
    if (filter === "filled") return requirements.filter((r) => r.isFilled);
    return requirements;
  }, [requirements, filter]);

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="h-7 w-48 bg-gray-700/50 rounded animate-pulse" />
          <div className="h-7 w-32 bg-gray-700/50 rounded animate-pulse" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-32 bg-gray-800/30 rounded-xl animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  if (requirements.length === 0) {
    return (
      <div className="bg-gray-800/30 border border-gray-700/30 rounded-xl p-8 text-center">
        <FiUsers className="w-8 h-8 text-gray-500 mx-auto mb-3" />
        <p className="text-gray-400">Требования к разработчикам не указаны</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Заголовок и статистика */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-white font-semibold flex items-center gap-2 text-sm">
            <FiUsers className="w-4 h-4 text-blue-400" />
            Требования к разработчикам
          </h3>
          <p className="text-xs text-gray-500 mt-0.5">
            {stats.open} открыто · {stats.filled} занято · {stats.total} всего
          </p>
        </div>

        {/* Фильтры */}
        <div className="flex gap-1 bg-gray-800/50 rounded-lg p-0.5">
          {[
            { value: "all", label: "Все" },
            { value: "open", label: `Открытые (${stats.open})` },
            { value: "filled", label: `Занятые (${stats.filled})` },
          ].map(({ value, label }) => (
            <button
              key={value}
              onClick={() => setFilter(value as typeof filter)}
              className={`
                px-3 py-1 text-xs rounded-md transition
                ${filter === value
                  ? "bg-blue-600 text-white"
                  : "text-gray-400 hover:text-white hover:bg-gray-700/50"
                }
              `}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Статистика по уровням */}
      <div className="flex flex-wrap gap-4 text-xs">
        {Object.entries(stats.byLevel).map(([level, count]) => {
          const filled = requirements.filter(
            (r) => r.level === level && r.isFilled
          ).length;
          const open = count - filled;
          return (
            <div key={level} className="flex items-center gap-1.5">
              <span className={`
                px-1.5 py-0.5 rounded text-white
                ${level === "SENIOR" ? "bg-red-500/30" : ""}
                ${level === "MIDDLE" ? "bg-yellow-500/30" : ""}
                ${level === "JUNIOR" ? "bg-blue-500/30" : ""}
              `}>
                {level}
              </span>
              <span className="text-gray-400">
                {filled}/{count}
              </span>
            </div>
          );
        })}
      </div>

      {/* Список требований */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {filteredRequirements.map((requirement) => (
          <RoleCard
            key={requirement.id}
            onApply={onApply}
            role={requirement.role  }
          />
        ))}
      </div>

      {/* Если нет результатов фильтрации */}
      {filteredRequirements.length === 0 && (
        <div className="text-center py-8">
          <p className="text-gray-400 text-sm">
            {filter === "open" 
              ? "Все позиции заполнены 🎉" 
              : "Нет занятых позиций"}
          </p>
        </div>
      )}
    </div>
  );
};

// Пример использования
export const ExampleUsage = () => {
  const [requirements] = useState<DeveloperRequirement[]>([
    {
      id: "1",
      role: "Frontend Developer",
      level: "SENIOR",
      description: "Разработка пользовательского интерфейса с React",
      requiredSkills: ["React", "TypeScript", "Tailwind CSS"],
      isFilled: false,
    },
    {
      id: "2",
      role: "Backend Developer",
      level: "MIDDLE",
      description: "Разработка API и серверной логики",
      requiredSkills: ["Node.js", "PostgreSQL", "Docker"],
      isFilled: true,
    },
    {
      id: "3",
      role: "DevOps Engineer",
      level: "JUNIOR",
      description: "Настройка CI/CD и инфраструктуры",
      requiredSkills: ["Docker", "AWS", "Linux"],
      isFilled: false,
    },
  ]);

  const handleApply = (id: string) => {
    console.log("Подана заявка на требование:", id);
  };

  const handleViewDetails = (id: string) => {
    console.log("Просмотр деталей требования:", id);
  };

  return (
    <DeveloperRequirementsBlock
      requirements={requirements}
      onApply={handleApply}
      onViewDetails={handleViewDetails}
    />
  );
};