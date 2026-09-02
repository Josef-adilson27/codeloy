"use client";

import { UserLevel } from "@/api/auth/types";
import { UserPosition } from "@/api/join_invitations/types";
import { useState } from "react";
import { 
  FiPlus, 
  FiX, 
  FiSave, 
  FiTrash2, 
  FiEdit2,
  FiUsers,
  FiCode,
  FiCheck,
  FiChevronDown,
  FiChevronUp
} from "react-icons/fi";




export type TechStack = 
  | "React"
  | "Next.js"
  | "TypeScript"
  | "JavaScript"
  | "Node.js"
  | "Python"
  | "Java"
  | "Go"
  | "Rust"
  | "C#"
  | "PHP"
  | "Ruby"
  | "Swift"
  | "Kotlin"
  | "Docker"
  | "Kubernetes"
  | "AWS"
  | "Azure"
  | "GCP"
  | "PostgreSQL"
  | "MongoDB"
  | "Redis"
  | "Elasticsearch"
  | "GraphQL"
  | "REST API"
  | "gRPC"
  | "WebSocket"
  | "Tailwind"
  | "SASS"
  | "Vue.js"
  | "Angular"
  | "Svelte";

export type DeveloperRoleReqiuredForProject = {
  id: string;
  position: UserPosition;
  level: UserLevel;
  techStack: TechStack[];
  count: number;
  requirements: string;
};

// ============================================
// ДАННЫЕ
// ============================================
const LEVELS: UserLevel[] = ["JUNIOR", "MIDDLE", "SENIOR"];
const LEVEL_LABELS: Record<UserLevel, string> = {
  JUNIOR: "Junior",
  MIDDLE: "Middle",
  SENIOR: "Senior",
};

const TECH_OPTIONS: TechStack[] = [
  "React", "Next.js", "TypeScript", "JavaScript",
  "Node.js", "Python", "Java", "Go",
  "Rust", "C#", "PHP", "Ruby",
  "Swift", "Kotlin", "Docker", "Kubernetes",
  "AWS", "Azure", "GCP", "PostgreSQL",
  "MongoDB", "Redis", "Elasticsearch", "GraphQL",
  "REST API", "gRPC", "WebSocket", "Tailwind",
  "SASS", "Vue.js", "Angular", "Svelte"
];

// ============================================
// КОМПОНЕНТЫ
// ============================================

// Компонент для выбора технологий
const TechSelect = ({
  selected,
  onChange,
  disabled,
}: {
  selected: TechStack[];
  onChange: (tech: TechStack[]) => void;
  disabled?: boolean;
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");

  const filteredTech = TECH_OPTIONS.filter((tech) =>
    tech.toLowerCase().includes(search.toLowerCase())
  );

  const toggleTech = (tech: TechStack) => {
    if (selected.includes(tech)) {
      onChange(selected.filter((t) => t !== tech));
    } else {
      onChange([...selected, tech]);
    }
  };

  const removeTech = (tech: TechStack) => {
    onChange(selected.filter((t) => t !== tech));
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => !disabled && setIsOpen(!isOpen)}
        disabled={disabled}
        className={`
          w-full px-3 py-2 text-left rounded-lg border transition-all
          ${disabled 
            ? "bg-gray-800/50 border-gray-700 cursor-not-allowed" 
            : "bg-gray-800/50 border-gray-700 hover:border-gray-600 focus:border-blue-500"
          }
        `}
      >
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-400">
            {selected.length === 0 
              ? "Выберите технологии" 
              : `Выбрано: ${selected.length}`
            }
          </span>
          {isOpen ? (
            <FiChevronUp className="w-4 h-4 text-gray-400" />
          ) : (
            <FiChevronDown className="w-4 h-4 text-gray-400" />
          )}
        </div>
      </button>

      {/* Выбранные технологии */}
      {selected.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-2">
          {selected.map((tech) => (
            <span
              key={tech}
              className="flex items-center gap-1 px-2 py-0.5 text-xs bg-blue-500/20 text-blue-400 rounded-full border border-blue-500/20"
            >
              {tech}
              {!disabled && (
                <button
                  type="button"
                  onClick={() => removeTech(tech)}
                  className="hover:text-white transition"
                >
                  <FiX className="w-3 h-3" />
                </button>
              )}
            </span>
          ))}
        </div>
      )}

      {/* Выпадающий список */}
      {isOpen && !disabled && (
        <div className="absolute z-10 w-full mt-1 bg-gray-900 border border-gray-700 rounded-lg shadow-xl max-h-48 overflow-hidden">
          <div className="p-2 border-b border-gray-700">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Поиск технологий..."
              className="w-full px-2 py-1 text-sm bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
              autoFocus
            />
          </div>
          <div className="overflow-y-auto max-h-36 p-1">
            {filteredTech.length === 0 ? (
              <p className="text-sm text-gray-500 text-center py-2">
                Технология не найдена
              </p>
            ) : (
              filteredTech.map((tech) => {
                const isSelected = selected.includes(tech);
                return (
                  <button
                    key={tech}
                    type="button"
                    onClick={() => toggleTech(tech)}
                    className={`
                      w-full px-2 py-1.5 text-sm text-left rounded-lg transition
                      flex items-center justify-between
                      ${isSelected 
                        ? "bg-blue-500/20 text-blue-400" 
                        : "text-gray-300 hover:bg-gray-800"
                      }
                    `}
                  >
                    <span>{tech}</span>
                    {isSelected && <FiCheck className="w-4 h-4" />}
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
};

// Карточка созданной роли
const RoleCard = ({
  role,
  onEdit,
  onDelete,
}: {
  role: DeveloperRoleReqiuredForProject;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}) => (
  <div className="group bg-gray-800/30 border border-gray-700/30 rounded-xl p-4 hover:border-gray-600/50 transition-all hover:-translate-y-0.5">
    <div className="flex items-start justify-between">
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <h3 className="text-white font-semibold">{role.position}</h3>
          <span className={`
            text-[10px] px-2 py-0.5 rounded-full font-medium
            ${role.level === 'SENIOR' 
              ? 'bg-purple-500/20 text-purple-400 border border-purple-500/20' 
              : role.level === 'MIDDLE'
              ? 'bg-blue-500/20 text-blue-400 border border-blue-500/20'
              : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/20'
            }
          `}>
            {LEVEL_LABELS[role.level]}
          </span>
          <span className="text-xs text-gray-500 bg-gray-800/50 px-2 py-0.5 rounded-full">
            ×{role.count}
          </span>
        </div>

        {/* Технологии */}
        {role.techStack.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-2">
            {role.techStack.map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 text-[10px] bg-gray-800/50 text-gray-400 rounded-full border border-gray-700/30"
              >
                {tech}
              </span>
            ))}
          </div>
        )}

        {/* Требования */}
        {role.requirements && (
          <p className="text-gray-400 text-xs mt-2 leading-relaxed line-clamp-2">
            {role.requirements}
          </p>
        )}
      </div>

      {/* Кнопки действий */}
      <div className="flex gap-1 ml-4">
        <button
          type="button"
          onClick={() => onEdit(role.id)}
          className="p-1.5 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg transition"
          title="Редактировать"
        >
          <FiEdit2 className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={() => onDelete(role.id)}
          className="p-1.5 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition"
          title="Удалить"
        >
          <FiTrash2 className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  </div>
);

// ============================================
// ОСНОВНОЙ КОМПОНЕНТ
// ============================================
interface DeveloperRolesCreatorProps {
  initialRoles?: DeveloperRoleReqiuredForProject[];
  onSave: (roles: DeveloperRoleReqiuredForProject[]) => void;
}

export const DeveloperRolesCreator = ({

  onSave,
}: DeveloperRolesCreatorProps) => {
  // Состояния
  const [roles, setRoles] = useState<DeveloperRoleReqiuredForProject[]>([]);
  const [isEditing, setIsEditing] = useState<string | null>(null);

  // Форма
  const [formData, setFormData] = useState({
    position: "FRONTEND_DEVELOPER" as UserPosition,
    level: "MIDDLE" as UserLevel,
    techStack: [] as TechStack[],
    count: 1,
    requirements: "",
  });

  // Очистка формы
  const resetForm = () => {
    setFormData({
      position: "FRONTEND_DEVELOPER",
      level: "MIDDLE",
      techStack: [],
      count: 1,
      requirements: "",
    });
    setIsEditing(null);
  };

  // Генерация ID
  const generateId = () => Math.random().toString(36).substr(2, 9);

  // Сохранение роли
  const handleSave = () => {

    if (!formData.position.trim()) {
      alert("Введите название роли");
      return;
    }

    if (formData.techStack.length === 0) {
      alert("Выберите хотя бы одну технологию");
      return;
    }

  let updatedRoles: DeveloperRoleReqiuredForProject[];

  if (isEditing) {
    updatedRoles = roles.map((r) =>
      r.id === isEditing
        ? {
            ...r,
            role: formData.position,
            level: formData.level,
            techStack: formData.techStack,
            count: formData.count,
            requirements: formData.requirements,
          }
        : r
    );
  } else {
    const newRole: DeveloperRoleReqiuredForProject = {
      id: generateId(),
      ...formData,
    };
    updatedRoles = [...roles, newRole];
  }

  setRoles(updatedRoles);
  onSave(updatedRoles); // Передаем обновленный массив
  resetForm();
  };

  // Редактирование роли
  const handleEdit = (id: string) => {
    const role = roles.find((r) => r.id === id);
    if (role) {
      setFormData({
        position: role.position,
        level: role.level,
        techStack: role.techStack,
        count: role.count,
        requirements: role.requirements,
      });
      setIsEditing(id);
    }
  };

  // Удаление роли
  const handleDelete = (id: string) => {
    if (confirm("Удалить эту роль?")) {
      setRoles((prev) => prev.filter((r) => r.id !== id));
      if (isEditing === id) resetForm();
    }
  };

  // Отмена редактирования
  const handleCancel = () => {
    resetForm();
  };

  return (
    <div className="space-y-6">
      {/* Заголовок */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-500/10 rounded-lg">
            <FiUsers className="w-5 h-5 text-blue-400" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white">
              {isEditing ? "Редактирование роли" : "Создание роли"}
            </h2>
            <p className="text-xs text-gray-500">
              {roles.length} {roles.length === 1 ? "роль" : "роли"} создано
            </p>
          </div>
        </div>
      </div>

      {/* Форма создания */}
      <div className=" rounded-xl  space-y-4">
        {/* Название роли */}
        <div>
          <label className="text-sm text-gray-400 block mb-1.5">
            Название роли <span className="text-red-400">*</span>
          </label>
          <input
            type="text"
            value={formData.position}
            onChange={(e) => setFormData({ ...formData, position: e.target.value  as UserPosition })}
            placeholder="Например: Frontend Developer"
            className="w-full px-3 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition"
          />
        </div>

        {/* Уровень */}
        <div>
          <label className="text-sm text-gray-400 block mb-1.5">
            Уровень <span className="text-red-400">*</span>
          </label>
          <div className="flex gap-2">
            {LEVELS.map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => setFormData({ ...formData, level })}
                className={`
                  px-4 py-2 text-sm rounded-lg transition flex-1
                  ${formData.level === level
                    ? level === 'SENIOR'
                      ? 'bg-purple-500/20 text-purple-400 border-2 border-purple-500'
                      : level === 'MIDDLE'
                      ? 'bg-blue-500/20 text-blue-400 border-2 border-blue-500'
                      : 'bg-emerald-500/20 text-emerald-400 border-2 border-emerald-500'
                    : 'bg-gray-800/50 text-gray-400 border-2 border-transparent hover:border-gray-600'
                  }
                `}
              >
                {LEVEL_LABELS[level]}
              </button>
            ))}
          </div>
        </div>

        {/* Технологии */}
        <div>
          <label className="text-sm text-gray-400 block mb-1.5">
            Технологии <span className="text-red-400">*</span>
          </label>
          <TechSelect
            selected={formData.techStack}
            onChange={(tech) => setFormData({ ...formData, techStack: tech })}
          />
        </div>

        {/* Количество */}
        <div>
          <label className="text-sm text-gray-400 block mb-1.5">
            Количество разработчиков <span className="text-red-400">*</span>
          </label>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setFormData({ ...formData, count: Math.max(1, formData.count - 1) })}
              className="w-8 h-8 flex items-center justify-center bg-gray-800/50 border border-gray-700 rounded-lg hover:bg-gray-700 transition text-gray-400 hover:text-white"
            >
              <FiX className="w-4 h-4" />
            </button>
            <span className="text-white font-medium text-lg min-w-[2rem] text-center">
              {formData.count}
            </span>
            <button
              type="button"
              onClick={() => setFormData({ ...formData, count: Math.min(20, formData.count + 1) })}
              className="w-8 h-8 flex items-center justify-center bg-gray-800/50 border border-gray-700 rounded-lg hover:bg-gray-700 transition text-gray-400 hover:text-white"
            >
              <FiPlus className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Требования */}
        <div>
          <label className="text-sm text-gray-400 block mb-1.5">
            Требования к кандидатам
          </label>
          <textarea
            value={formData.requirements}
            onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
            placeholder="Опишите требования к кандидатам..."
            rows={3}
            className="w-full px-3 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition resize-none"
          />
        </div>

        {/* Кнопки */}
        <div className="flex gap-3 pt-2">
          <button
            type="button"
            onClick={handleSave}
            className="flex-1 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition flex items-center justify-center gap-2 font-medium"
          >
            <FiSave className="w-4 h-4" />
            {isEditing ? "Обновить" : "Сохранить"}
          </button>

          {isEditing && (
            <button
              type="button"
              onClick={handleCancel}
              className="px-4 py-2.5 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition flex items-center justify-center gap-2"
            >
              <FiX className="w-4 h-4" />
              Отмена
            </button>
          )}
        </div>
      </div>

      {/* Список созданных ролей */}
      {roles.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-medium text-gray-400 flex items-center gap-2">
              <FiCode className="w-4 h-4" />
              Созданные роли
            </h3>
            <span className="text-xs text-gray-500">
              {roles.reduce((sum, r) => sum + r.count, 0)} разработчиков
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {roles.map((role) => (
              <RoleCard
                key={role.id}
                role={role}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};