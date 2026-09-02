// components/notifications/NotificationEmpty.tsx

import { FiBell } from "react-icons/fi";


export const NotificationEmpty = () => {
  return (
    <div className="p-8 text-center">
      <FiBell className="w-12 h-12 mx-auto mb-3 text-gray-600" />
      <p className="text-gray-400">Нет уведомлений</p>
      <p className="text-gray-500 text-sm">Все уведомления будут здесь</p>
    </div>
  );
};