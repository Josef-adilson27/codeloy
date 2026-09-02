// components/notifications/NotificationsDropdown.tsx

import { NotificationType } from "@/types/notification";
import { NotificationHeader } from "./NotificationHeader";
import { NotificationEmpty } from "./NotificationEmpty";
import { NotificationItem } from "./NotificationItem";
import { NotificationFooter } from "./NotificationFooter";
import { useEffect } from "react";
import { MdOutlineClose } from "react-icons/md";

interface NotificationsDropdownProps {
  notifications: NotificationType[];
  onDelete: (id: string) => void;
  onDeleteAll: () => void;
  isLoading: boolean;
  isDeletingAll: boolean;
  getNotificationIcon: (type: string) => React.ReactNode;
  onClose: () => void;
}

export const NotificationsDropdown = ({
  notifications,
  onDelete,
  onDeleteAll,
  isLoading,
  isDeletingAll,
  getNotificationIcon,
  onClose,
}: NotificationsDropdownProps) => {
  const notificationsList = notifications ?? [];

  //Блокировка скролла на мобильных
  useEffect(() => {
    const isMobile = window.innerWidth < 640;
    if (isMobile && notificationsList.length > 0) {
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [notificationsList.length]);

  return (
    <>
      {/*  Мобильный оверлей (на всю ширину/высоту) */}
      <div
        className="fixed inset-0 z-50 sm:hidden bg-black/60 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />

      {/*  Контейнер с адаптивной шириной */}
      <div
        className={`
          fixed z-50 
          sm:absolute sm:top-11 sm:right-0 sm:mt-2 sm:w-[400px] 
          w-full h-full sm:h-auto sm:max-h-[500px] 
          inset-x-0 bottom-0 sm:inset-auto
          rounded-t-2xl sm:rounded-2xl 
          bg-gray-900/95 sm:bg-gray-900/95 backdrop-blur-md 
          shadow-2xl border-t sm:border border-gray-800 
          overflow-hidden animate-slide-up sm:animate-slide-down
        `}
      >
        {/* Мобильная шапка с кнопкой закрытия */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-800 sm:hidden">
          <h3 className="font-semibold text-white">Уведомления</h3>
          <button
            title="Закрыть"
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-gray-700/50 transition"
          >
            <MdOutlineClose className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        {/* Основной контент */}
        <div className="flex flex-col h-full sm:h-auto">
          {/* Заголовок (десктопная версия) */}
          <div className="hidden sm:block">
            <NotificationHeader
              count={notificationsList.length}
              onDeleteAll={onDeleteAll}
              isDeletingAll={isDeletingAll}
            />
          </div>

          {/* Список уведомлений */}
          <div className="flex-1 overflow-y-auto custom-scroll sm:max-h-[400px]">
            {notificationsList.length === 0 ? (
              <NotificationEmpty />
            ) : (
              notificationsList.map((notification) => (
                <NotificationItem
                  key={notification.id}
                  notification={notification}
                  onDelete={onDelete}
                  isLoading={isLoading}
                  getNotificationIcon={getNotificationIcon}
                />
              ))
            )}
          </div>

          {/* Футер */}
          {notificationsList.length > 0 && (
            <NotificationFooter
              onDeleteAll={onDeleteAll}
              isDeletingAll={isDeletingAll}
            />
          )}
        </div>
      </div>
    </>
  );
};
