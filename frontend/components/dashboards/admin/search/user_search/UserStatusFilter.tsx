import { FiCheckCircle, FiClock, FiXCircle } from "react-icons/fi";

export const UserStatusFilter = ({
  selected,
  onChange,
}: {
  selected: string[];
  onChange: (statuses: string[]) => void;
}) => {
  const statuses = [
    {
      value: "active",
      label: "Активен",
      icon: FiCheckCircle,
      color: "text-green-400",
    },
    {
      value: "inactive",
      label: "Неактивен",
      icon: FiClock,
      color: "text-yellow-400",
    },
    {
      value: "blocked",
      label: "Заблокирован",
      icon: FiXCircle,
      color: "text-red-400",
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

