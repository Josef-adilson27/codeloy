"use client";

import { UserLevel } from "@/api/auth/types";
import { useCallback, useMemo, useState } from "react";
import { FiUsers, FiPlus, FiMinus, FiCheck } from "react-icons/fi";



export type RoleConfig = {
  role: string;
  name: string;
  description: string;
  count: number;
  min: number;
  max: number;
  hasLevels?: boolean;
  filledLevels: UserLevel[];
  requiredLevels: UserLevel[];
};

const LEVELS: UserLevel[] = ["JUNIOR", "MIDDLE", "SENIOR"];
const LEVEL_LABELS: Record<UserLevel, string> = {
  JUNIOR: "Junior",
  MIDDLE: "Middle",
  SENIOR: "Senior",
};
const DEFAULT_LEVEL: UserLevel = "MIDDLE";

// ============================================
// ДАННЫЕ ПО УМОЛЧАНИЮ
// ============================================
const DEFAULT_ROLES: RoleConfig[] = [
  {
    role: "frontend",
    name: "Фронтенд",
    description: "Разработка пользовательского интерфейса",
    count: 0,
    min: 1,
    max: 20,
    hasLevels: true,
    filledLevels: [],
    requiredLevels: [DEFAULT_LEVEL],
  },
  {
    role: "backend",
    name: "Бекенд",
    description: "Серверная логика и API",
    count: 0,
    min: 1,
    max: 20,
    hasLevels: true,
    filledLevels: [],
    requiredLevels: [DEFAULT_LEVEL],
  },
  {
    role: "qa",
    name: "QA Инженер",
    description: "Тестирование и контроль качества",
    count: 0,
    min: 0,
    max: 5,
    hasLevels: true,
    filledLevels: [],
    requiredLevels: [],
  },
  {
    role: "designer",
    name: "Дизайнер",
    description: "UI/UX дизайн и прототипирование",
    count: 0,
    min: 0,
    max: 10,
    hasLevels: true,
    filledLevels: [],
    requiredLevels: [],
  },
  {
    role: "devops",
    name: "DevOps",
    description: "CI/CD и инфраструктура",
    count: 0,
    min: 0,
    max: 3,
    hasLevels: true,
    filledLevels: [],
    requiredLevels: [],
  },
];

// ============================================
// УТИЛИТЫ
// ============================================
const resizeLevels = (levels: UserLevel[] = [], count: number): UserLevel[] => {
  if (count <= levels.length) return levels.slice(0, count);
  return [...levels, ...Array(count - levels.length).fill(DEFAULT_LEVEL)];
};

// ============================================
// КОМПОНЕНТЫ
// ============================================

// Кнопка управления количеством
const CounterButton = ({ 
  onClick, 
  disabled, 
  icon: Icon 
}: { 
  onClick: () => void; 
  disabled: boolean; 
  icon: typeof FiPlus;
}) => (
  <button
    type="button"
    onClick={onClick}
    disabled={disabled}
    className="w-8 h-8 flex items-center justify-center rounded-md text-gray-400 enabled:hover:bg-gray-800 enabled:hover:text-white disabled:opacity-30 transition"
  >
    <Icon className="w-3.5 h-3.5" />
  </button>
);

// Селектор уровня
const LevelSelect = ({ 
  label, 
  value, 
  onChange, 
  disabled 
}: { 
  label: string; 
  value: UserLevel; 
  onChange: (level: UserLevel) => void; 
  disabled?: boolean;
}) => (
  <div className="flex items-center gap-1.5 bg-gray-800/60 border border-gray-700 rounded-md pl-2 pr-1 py-1">
    <span className="text-gray-500 text-xs whitespace-nowrap">{label}</span>
    <select
      value={value}
      disabled={disabled}
      onChange={(e) => onChange(e.target.value as UserLevel)}
      className="bg-transparent text-white text-xs rounded px-1 py-0.5 disabled:opacity-40 focus:outline-none"
    >
      {LEVELS.map((level) => (
        <option key={level} value={level}>
          {LEVEL_LABELS[level]}
        </option>
      ))}
    </select>
  </div>
);

// Бейдж занятого места
const FilledBadge = ({ label, level }: { label: string; level: UserLevel }) => (
  <div className="flex items-center gap-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-md pl-2 pr-2 py-1">
    <span className="text-emerald-400/70 text-xs whitespace-nowrap">{label}</span>
    <span className="text-emerald-400 text-xs">{LEVEL_LABELS[level]}</span>
    <FiCheck className="w-3 h-3 text-emerald-400" />
  </div>
);

// Карточка роли
const RoleCard = ({ 
  config, 
  onCountChange, 
  onLevelChange, 
  disabled, 
  isFull 
}: { 
  config: RoleConfig; 
  onCountChange: (delta: 1 | -1) => void; 
  onLevelChange: (index: number, level: UserLevel) => void; 
  disabled?: boolean; 
  isFull: boolean;
}) => {
  const filled = config.filledLevels ?? [];
  const open = config.requiredLevels ?? [];
  const effectiveMin = Math.max(config.min, filled.length);
  
  const canDecrement = config.count > effectiveMin && !disabled;
  const canIncrement = config.count < config.max && !disabled && !isFull;
  const showLevels = config.hasLevels && config.count > 0;

  return (
    <div className="flex flex-col h-full bg-gray-900/40 border border-gray-800 rounded-xl p-4 hover:border-gray-700 transition-colors">
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <span className="text-white text-sm font-medium">{config.name}</span>
          {filled.length > 0 && (
            <span className="text-[10px] text-emerald-400/80">
              {filled.length} занято
            </span>
          )}
        </div>
        <p className="text-gray-500 text-xs mt-1 leading-snug">{config.description}</p>
      </div>

      {/* Счетчик */}
      <div className="flex items-center justify-center gap-4 mt-4 pt-3 border-t border-gray-800">
        <CounterButton onClick={() => onCountChange(-1)} disabled={!canDecrement} icon={FiMinus} />
        <span className="w-6 text-center text-white text-base font-medium tabular-nums">
          {config.count}
        </span>
        <CounterButton onClick={() => onCountChange(1)} disabled={!canIncrement} icon={FiPlus} />
      </div>

      <p className="text-center text-[10px] text-gray-600 mt-1.5">
        {config.min === config.max 
          ? `ровно ${config.max}` 
          : `от ${config.min} до ${config.max}`}
      </p>

      {/* Уровни */}
      {showLevels && (
        <div className="mt-3 pt-3 border-t border-gray-800 flex flex-wrap gap-2">
          {filled.map((level, i) => (
            <FilledBadge key={`filled-${i}`} label={`${i + 1}.`} level={level} />
          ))}
          {open.map((level, i) => (
            <LevelSelect
              key={`open-${i}`}
              label={`${filled.length + i + 1}.`}
              value={level}
              disabled={disabled}
              onChange={(newLevel) => onLevelChange(i, newLevel)}
            />
          ))}
        </div>
      )}
    </div>
  );
};


interface ProjectRolesConfigProps {
  initialRoles?: RoleConfig[];
  onChange?: (roles: RoleConfig[]) => void;
  maxTotalParticipants?: number;
  disabled?: boolean;
}

export const ProjectRolesConfig = ({
  initialRoles = DEFAULT_ROLES,
  onChange,
  maxTotalParticipants = 10,
  disabled = false,
}: ProjectRolesConfigProps) => {
  const [roles, setRoles] = useState(initialRoles);
  
  const total = useMemo(() => 
    roles.reduce((sum, r) => sum + r.count, 0), 
    [roles]
  );
  
  const isFull = total >= maxTotalParticipants;

  const updateRoles = useCallback((updated: RoleConfig[]) => {
    setRoles(updated);
    onChange?.(updated);
  }, [onChange]);

  const handleCountChange = useCallback((role: string, delta: 1 | -1) => {
    const updated = roles.map((r) => {
      if (r.role !== role) return r;
      
      const filledCount = r.filledLevels?.length ?? 0;
      const effectiveMin = Math.max(r.min, filledCount);
      const count = Math.max(effectiveMin, Math.min(r.max, r.count + delta));
      
      return {
        ...r,
        count,
        requiredLevels: r.hasLevels 
          ? resizeLevels(r.requiredLevels, count - filledCount) 
          : r.requiredLevels,
      };
    });
    updateRoles(updated);
  }, [roles, updateRoles]);

  const handleLevelChange = useCallback((role: string, index: number, level: UserLevel) => {
    const updated = roles.map((r) => {
      if (r.role !== role || !r.requiredLevels) return r;
      return {
        ...r,
        requiredLevels: r.requiredLevels.map((l, i) => i === index ? level : l),
      };
    });
    updateRoles(updated);
  }, [roles, updateRoles]);

  return (
    <div className="space-y-4">
      {/* Заголовок */}
      <div className="flex items-center justify-between">
        <h3 className="text-white font-semibold flex items-center gap-2 text-sm">
          <FiUsers className="w-4 h-4 text-gray-400" />
          Роли в команде
        </h3>
        <span className="text-gray-400 text-sm tabular-nums">
          {total} / {maxTotalParticipants}
        </span>
      </div>

      {/* Прогресс-бар */}
      <div className="w-full h-1 bg-gray-800 rounded-full overflow-hidden">
        <div
          className="h-full bg-blue-500 rounded-full transition-all duration-300"
          style={{ width: `${Math.min(100, (total / maxTotalParticipants) * 100)}%` }}
        />
      </div>

      {/* Список ролей */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {roles.map((config) => (
          <RoleCard
            key={config.role}
            config={config}
            onCountChange={(delta) => handleCountChange(config.role, delta)}
            onLevelChange={(index, level) => handleLevelChange(config.role, index, level)}
            disabled={disabled}
            isFull={isFull}
          />
        ))}
      </div>

      {/* Предупреждение */}
      {isFull && (
        <p className="text-yellow-500/80 text-xs">
          Команда заполнена — уберите участника, или увеличьте общее количество чтобы добавить нового.
        </p>
      )}
    </div>
  );
};