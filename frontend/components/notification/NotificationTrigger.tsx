// components/notifications/NotificationTrigger.tsx

import { FiBell } from "react-icons/fi";

interface NotificationTriggerProps {
  count: number;
  onClick: () => void;
}

export const NotificationTrigger = ({
  count,
  onClick,
}: NotificationTriggerProps) => {
  return (
    <button
      onClick={onClick}
      className="relative focus:outline-none group p-1.5 rounded-lg hover:bg-gray-800/50 transition-all duration-200"
      aria-label="Уведомления"
    >
      <FiBell className="text-sky-600 w-6 h-6 sm:w-7 sm:h-7 group-hover:text-sky-300 transition-colors" />

      {count > 0 && (
        <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-white text-xs flex items-center justify-center border-2 border-gray-900">
          {count > 99 ? '99+' : count}
        </span>
      )}
    </button>
  );
};