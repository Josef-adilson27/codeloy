// components/notifications/NotificationHeader.tsx

import { FiBell } from "react-icons/fi";


interface NotificationHeaderProps {
  count: number;
  onDeleteAll: () => void;
  isDeletingAll: boolean;
}

export const NotificationHeader = ({
  count,
  onDeleteAll,
  isDeletingAll,
}: NotificationHeaderProps) => {
  return (
    <div className="px-5 py-4 border-b border-gray-800 bg-gradient-to-r from-blue-600/5 to-transparent">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <FiBell className="w-4 h-4 text-sky-400" />
          <h3 className="font-semibold text-white">Уведомления</h3>
          {count > 0 && (
            <span className="text-xs text-gray-500">({count})</span>
          )}
        </div>
      </div>
    </div>
  );
};