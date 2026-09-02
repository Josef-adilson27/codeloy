// components/dashboards/admin/AdminProjectSearch.tsx
"use client";

import { useState } from "react";
import Image from "next/image";
import {
  FiSearch,
  FiFilter,
  FiUsers,
  FiStar,
  FiEye,
  FiCode,
  FiFolder,
  FiClock,
  FiCheckCircle,
  FiXCircle,
  FiAlertCircle,
} from "react-icons/fi";
import { MdClose } from "react-icons/md";
import {
  getLevelColor,
  getLevelText,
  getProjectStatusColor,
  getProjectStatusText,
} from "@/helpers/helpers";

// ============================================
// ТИПЫ (для моков)
// ============================================
type ProjectStatus = "ACTIVE" | "COMPLETED" | "PAUSED" | "ARCHIVED";
type ProjectLevel = "JUNIOR" | "MIDDLE" | "SENIOR" | "LEAD";

type Project = {
  id: string;
  name: string;
  description: string;
  status: ProjectStatus;
  level: ProjectLevel;
  techStack: string[];
  teamlead: string;
  teamleadAvatar: string;
  participantsCount: number;
  maxParticipants: number;
  rating: number;
  progress: number;
  createdAt: string;
  updatedAt: string;
};

// ============================================
// МОКОВЫЕ ДАННЫЕ
// ============================================
const MOCK_PROJECTS: Project[] = [
  {
    id: "1",
    name: "Task Manager App",
    description: "Веб-приложение для управления задачами и проектами",
    status: "ACTIVE",
    level: "MIDDLE",
    techStack: ["React", "TypeScript", "Node.js", "PostgreSQL"],
    teamlead: "Анна Иванова",
    teamleadAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=anna",
    participantsCount: 4,
    maxParticipants: 6,
    rating: 4.8,
    progress: 75,
    createdAt: "2024-01-15",
    updatedAt: "2024-01-28",
  },
  {
    id: "2",
    name: "E-commerce Platform",
    description: "Платформа для онлайн-торговли с микросервисной архитектурой",
    status: "ACTIVE",
    level: "SENIOR",
    techStack: ["Python", "Django", "Redis", "Docker"],
    teamlead: "Иван Петров",
    teamleadAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=ivan",
    participantsCount: 5,
    maxParticipants: 8,
    rating: 4.5,
    progress: 45,
    createdAt: "2024-01-05",
    updatedAt: "2024-01-27",
  },
  {
    id: "3",
    name: "Mobile Delivery App",
    description: "Мобильное приложение для доставки еды",
    status: "COMPLETED",
    level: "JUNIOR",
    techStack: ["React Native", "Firebase", "Node.js"],
    teamlead: "Мария Смирнова",
    teamleadAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=maria",
    participantsCount: 3,
    maxParticipants: 4,
    rating: 4.9,
    progress: 100,
    createdAt: "2023-12-01",
    updatedAt: "2024-01-20",
  },
  {
    id: "4",
    name: "Analytics Dashboard",
    description: "Дашборд для визуализации бизнес-метрик",
    status: "PAUSED",
    level: "MIDDLE",
    techStack: ["Vue.js", "D3.js", "Express"],
    teamlead: "Дмитрий Козлов",
    teamleadAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=dmitry",
    participantsCount: 2,
    maxParticipants: 5,
    rating: 4.2,
    progress: 30,
    createdAt: "2024-01-20",
    updatedAt: "2024-01-25",
  },
  {
    id: "5",
    name: "API Gateway Service",
    description: "Микросервис для маршрутизации и аутентификации",
    status: "ACTIVE",
    level: "SENIOR",
    techStack: ["Go", "Kubernetes", "AWS", "Terraform"],
    teamlead: "Екатерина Новикова",
    teamleadAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=ekaterina",
    participantsCount: 3,
    maxParticipants: 6,
    rating: 4.7,
    progress: 60,
    createdAt: "2024-01-10",
    updatedAt: "2024-01-26",
  },
  {
    id: "6",
    name: "CRM System",
    description: "Система управления взаимоотношениями с клиентами",
    status: "ARCHIVED",
    level: "JUNIOR",
    techStack: ["PHP", "Laravel", "MySQL"],
    teamlead: "Алексей Соколов",
    teamleadAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=alexey",
    participantsCount: 1,
    maxParticipants: 3,
    rating: 3.8,
    progress: 100,
    createdAt: "2023-11-01",
    updatedAt: "2024-01-01",
  },
];

// ============================================
// КОМПОНЕНТЫ ФИЛЬТРОВ
// ============================================

export const SearchBar = ({
  value,
  onChange,
  onClear,
}: {
  value: string;
  onChange: (val: string) => void;
  onClear: () => void;
}) => {
  return (
    <div className="relative flex-1">
      <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Поиск проектов по названию, описанию, технологиям..."
        className="w-full pl-10 pr-10 py-2.5 bg-gray-800/50 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition"
      />
      {value && (
        <button
          onClick={onClear}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition"
        >
          <MdClose className="w-4 h-4" />
        </button>
      )}
    </div>
  );
};

export const ProjectStatusFilter = ({
  selected,
  onChange,
}: {
  selected: string[];
  onChange: (statuses: string[]) => void;
}) => {
  const statuses = [
    {
      value: "ACTIVE",
      label: "Активен",
      icon: FiCheckCircle,
      color: "text-green-400",
    },
    {
      value: "COMPLETED",
      label: "Завершен",
      icon: FiCheckCircle,
      color: "text-blue-400",
    },
    {
      value: "PAUSED",
      label: "На паузе",
      icon: FiClock,
      color: "text-yellow-400",
    },
    {
      value: "ARCHIVED",
      label: "Архивирован",
      icon: FiXCircle,
      color: "text-gray-400",
    },
  ];

  const toggleStatus = (status: string) => {
    if (selected.includes(status)) {
      onChange(selected.filter((s) => s !== status));
    } else {
      onChange([...selected, status]);
    }
  };

  return (
    <div className="flex flex-wrap gap-2">
      {statuses.map((status) => {
        const Icon = status.icon;
        const isActive = selected.includes(status.value);
        return (
          <button
            key={status.value}
            onClick={() => toggleStatus(status.value)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm transition border ${
              isActive
                ? "bg-blue-500/20 border-blue-500/30 text-white"
                : "bg-gray-800/50 border-gray-700 text-gray-400 hover:text-white"
            }`}
          >
            <Icon className={`w-3.5 h-3.5 ${isActive ? status.color : ""}`} />
            {status.label}
          </button>
        );
      })}
    </div>
  );
};

export const ProjectLevelFilter = ({
  selected,
  onChange,
}: {
  selected: string[];
  onChange: (levels: string[]) => void;
}) => {
  const levels = [
    { value: "JUNIOR", label: "Junior", color: "text-green-400" },
    { value: "MIDDLE", label: "Middle", color: "text-blue-400" },
    { value: "SENIOR", label: "Senior", color: "text-purple-400" },
    { value: "LEAD", label: "Lead", color: "text-orange-400" },
  ];

  const toggleLevel = (level: string) => {
    if (selected.includes(level)) {
      onChange(selected.filter((l) => l !== level));
    } else {
      onChange([...selected, level]);
    }
  };

  return (
    <div className="flex flex-wrap gap-2">
      {levels.map((level) => {
        const isActive = selected.includes(level.value);
        return (
          <button
            key={level.value}
            onClick={() => toggleLevel(level.value)}
            className={`px-3 py-1.5 rounded-lg text-sm transition border ${
              isActive
                ? "bg-blue-500/20 border-blue-500/30 text-white"
                : "bg-gray-800/50 border-gray-700 text-gray-400 hover:text-white"
            }`}
          >
            {level.label}
          </button>
        );
      })}
    </div>
  );
};

export const TechFilter = ({
  selected,
  onChange,
}: {
  selected: string[];
  onChange: (techs: string[]) => void;
}) => {
  const techs = [
    "React",
    "TypeScript",
    "Node.js",
    "Python",
    "Django",
    "Vue.js",
    "Go",
    "PHP",
    "Laravel",
    "React Native",
    "PostgreSQL",
    "Redis",
    "Docker",
    "Kubernetes",
  ];

  const toggleTech = (tech: string) => {
    if (selected.includes(tech)) {
      onChange(selected.filter((t) => t !== tech));
    } else {
      onChange([...selected, tech]);
    }
  };

  return (
    <div className="flex flex-wrap gap-2">
      {techs.map((tech) => {
        const isActive = selected.includes(tech);
        return (
          <button
            key={tech}
            onClick={() => toggleTech(tech)}
            className={`px-3 py-1.5 rounded-lg text-sm transition border ${
              isActive
                ? "bg-blue-500/20 border-blue-500/30 text-white"
                : "bg-gray-800/50 border-gray-700 text-gray-400 hover:text-white"
            }`}
          >
            {tech}
          </button>
        );
      })}
    </div>
  );
};

// ============================================
// КАРТОЧКА ПРОЕКТА (для таблицы)
// ============================================
const ProjectRow = ({ project }: { project: Project }) => {
  const getProgressColor = (progress: number) => {
    if (progress >= 80) return "bg-green-500";
    if (progress >= 50) return "bg-yellow-500";
    if (progress >= 20) return "bg-orange-500";
    return "bg-red-500";
  };

  return (
    <tr className="hover:bg-gray-800/30 transition">
      <td className="px-4 py-3">
        <div>
          <p className="text-sm text-white font-medium">{project.name}</p>
          <p className="text-xs text-gray-500 truncate max-w-[200px]">
            {project.description}
          </p>
        </div>
      </td>
      <td className="px-4 py-3 hidden md:table-cell">
        <span
          className={`text-xs px-2 py-0.5 rounded-full border ${getProjectStatusColor(
            project.status,
          )}`}
        >
          {getProjectStatusText(project.status)}
        </span>
      </td>
      <td className="px-4 py-3 hidden lg:table-cell">
        <span
          className={`text-xs px-2 py-0.5 rounded-full border ${getLevelColor(
            project.level,
          )}`}
        >
          {getLevelText(project.level)}
        </span>
      </td>
      <td className="px-4 py-3 hidden sm:table-cell">
        <div className="flex flex-wrap gap-1">
          {project.techStack.slice(0, 2).map((tech) => (
            <span
              key={tech}
              className="px-1.5 py-0.5 bg-gray-700/30 rounded text-xs text-gray-400"
            >
              {tech}
            </span>
          ))}
          {project.techStack.length > 2 && (
            <span className="text-xs text-gray-500">
              +{project.techStack.length - 2}
            </span>
          )}
        </div>
      </td>
      <td className="px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="w-16">
            <div className="h-1.5 bg-gray-700 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full ${getProgressColor(
                  project.progress,
                )}`}
                style={{ width: `${project.progress}%` }}
              />
            </div>
          </div>
          <span className="text-xs text-gray-400">{project.progress}%</span>
        </div>
      </td>
      <td className="px-4 py-3 hidden xl:table-cell">
        <div className="flex items-center gap-1.5">
          <FiUsers className="w-3.5 h-3.5 text-gray-500" />
          <span className="text-sm text-gray-300">
            {project.participantsCount}/{project.maxParticipants}
          </span>
        </div>
      </td>
      <td className="px-4 py-3">
        <div className="flex items-center gap-1">
          <FiStar className="w-3.5 h-3.5 text-yellow-400" />
          <span className="text-sm text-gray-300">{project.rating}</span>
        </div>
      </td>
      <td className="px-4 py-3 text-right">
        <button className="text-gray-500 hover:text-white transition p-1">
          <FiEye className="w-4 h-4" />
        </button>
      </td>
    </tr>
  );
};

// ============================================
// ОСНОВНОЙ КОМПОНЕНТ
// ============================================
export const AdminProjectSearch = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatuses, setSelectedStatuses] = useState<string[]>([]);
  const [selectedLevels, setSelectedLevels] = useState<string[]>([]);
  const [selectedTechs, setSelectedTechs] = useState<string[]>([]);
  const [isFiltersOpen, setIsFiltersOpen] = useState(true);

  const filteredProjects = MOCK_PROJECTS.filter((project) => {
    const matchSearch =
      project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.techStack.some((t) =>
        t.toLowerCase().includes(searchQuery.toLowerCase()),
      );

    const matchStatus =
      selectedStatuses.length === 0 ||
      selectedStatuses.includes(project.status);
    const matchLevel =
      selectedLevels.length === 0 || selectedLevels.includes(project.level);
    const matchTech =
      selectedTechs.length === 0 ||
      project.techStack.some((t) => selectedTechs.includes(t));

    return matchSearch && matchStatus && matchLevel && matchTech;
  });

  const clearFilters = () => {
    setSelectedStatuses([]);
    setSelectedLevels([]);
    setSelectedTechs([]);
  };

  const hasActiveFilters =
    selectedStatuses.length > 0 ||
    selectedLevels.length > 0 ||
    selectedTechs.length > 0;

  return (
    <div className="space-y-4">
      {/* ============================================
      ЗАГОЛОВОК
      ============================================ */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <FiFolder className="w-5 h-5 text-blue-400" />
            Проекты
          </h2>
          <p className="text-sm text-gray-400">
            {filteredProjects.length} проектов найдено
          </p>
        </div>
        <div className="flex items-center gap-2">
          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="px-3 py-1.5 text-sm text-gray-400 hover:text-white transition"
            >
              ✕ Сбросить
            </button>
          )}
        </div>
      </div>

      {/* ============================================
      ПОИСК
      ============================================ */}
      <div className="flex flex-col md:flex-row gap-3">
        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
          onClear={() => setSearchQuery("")}
        />
        <button
          onClick={() => setIsFiltersOpen(!isFiltersOpen)}
          className="px-4 py-2.5 bg-gray-800/50 border border-gray-700 rounded-xl text-gray-400 hover:text-white flex items-center gap-2 transition"
        >
          <FiFilter className="w-4 h-4" />
          Фильтры
          <span className="text-xs">
            {hasActiveFilters && (
              <span className="ml-1 px-1.5 py-0.5 bg-blue-500/20 text-blue-400 rounded-full">
                {selectedStatuses.length +
                  selectedLevels.length +
                  selectedTechs.length}
              </span>
            )}
          </span>
        </button>
      </div>

      <div
        className={`overflow-hidden transition-all duration-300 ${
          isFiltersOpen ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col gap-3 bg-gray-800/20 border border-gray-700/30 rounded-xl p-4">
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-gray-400">Статус</label>
            <ProjectStatusFilter
              selected={selectedStatuses}
              onChange={setSelectedStatuses}
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-gray-400">Уровень</label>
            <ProjectLevelFilter
              selected={selectedLevels}
              onChange={setSelectedLevels}
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-gray-400">
              Технологии
            </label>
            <TechFilter selected={selectedTechs} onChange={setSelectedTechs} />
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-gray-700/30">
            <button
              onClick={clearFilters}
              className="px-3 py-1.5 text-sm text-gray-400 hover:text-white transition"
            >
              Сбросить все
            </button>
          </div>
        </div>
      </div>

      {/* ============================================
      РЕЗУЛЬТАТЫ
      ============================================ */}
      <div className="space-y-3">
        {filteredProjects.length === 0 ? (
          <div className="text-center py-12 text-gray-400">
            <FiFolder className="w-12 h-12 mx-auto mb-3 text-gray-600" />
            <p className="text-lg font-medium">Проекты не найдены</p>
            <p className="text-sm">
              Попробуйте изменить параметры поиска или фильтры
            </p>
          </div>
        ) : (
          <div className="bg-gray-800/30 border border-gray-700/30 rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-900/50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Проект
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden md:table-cell">
                      Статус
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden lg:table-cell">
                      Уровень
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden sm:table-cell">
                      Стек
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Прогресс
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden xl:table-cell">
                      Команда
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Рейтинг
                    </th>
                    <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Действия
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-700/30">
                  {filteredProjects.map((project) => (
                    <ProjectRow key={project.id} project={project} />
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
