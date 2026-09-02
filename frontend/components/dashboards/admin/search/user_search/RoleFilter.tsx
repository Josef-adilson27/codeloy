import { FiBriefcase, FiCode, FiShield, FiUsers } from "react-icons/fi";

const DEFAULT_ROLES: RoleOption[] = [
  {
    value: 'DEVELOPER',
    label: 'Разработчик',
    icon: FiCode,
    color: 'text-blue-400',
  },
  {
    value: 'TEAMLEAD',
    label: 'Тимлид',
    icon: FiUsers,
    color: 'text-purple-400',
  },
  {
    value: 'MENTOR',
    label: 'Ментор',
    icon: FiShield,
    color: 'text-emerald-400',
  },
  {
    value: 'ADMIN',
    label: 'Админ',
    icon: FiBriefcase,
    color: 'text-red-400',
  },
];
type RoleOption = {
  value: string;
  label: string;
  icon: React.ElementType;
  color: string;
};
interface RoleFilterProps {
  selectedRole: string | undefined;
  onChange: (role: string | undefined) => void;
  roles?: RoleOption[];
  className?: string;
}
export const RoleFilter = ({
  selectedRole,
  onChange,
  roles = DEFAULT_ROLES,
  className = "",
}: RoleFilterProps) => {
  const toggleRole = (roleValue: string) => {
    if (selectedRole === roleValue) {
      onChange(undefined); // 👈 Снимаем выбор
    } else {
      onChange(roleValue); // 👈 Выбираем эту роль
    }
  };


  const handleClear = () => {
    onChange(undefined);
  };

  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      {roles?.map((role) => {
        const Icon = role.icon;
        const isActive = selectedRole === role.value;

        return (
          <button
            key={role.value}
            onClick={() => toggleRole(role.value)}
            className={`
              flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm transition border
              ${
                isActive
                  ? "bg-blue-500/20 border-blue-500/30 text-white shadow-lg shadow-blue-500/10"
                  : "bg-gray-800/50 border-gray-700 text-gray-400 hover:text-white hover:border-gray-600"
              }
            `}
          >
            <Icon
              className={`w-3.5 h-3.5 ${isActive ? role.color : "text-gray-500"}`}
            />
            {role.label}
          </button>
        );
      })}

      {/* Кнопка "Сбросить" (показывается только если выбрана роль) */}
      {selectedRole && (
        <button
          onClick={handleClear}
          className="px-2 py-1 text-xs text-gray-500 hover:text-gray-300 transition"
        >
          ✕ Сбросить
        </button>
      )}
    </div>
  );
};
