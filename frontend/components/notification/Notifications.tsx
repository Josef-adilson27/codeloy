// components/notifications/Notifications.tsx
import { useState, useRef, useEffect } from "react";

import { toast } from "sonner";

import { NotificationType } from "@/types/notification";
import { NotificationTrigger } from "./NotificationTrigger";
import { NotificationsDropdown } from "./NotificationsDropdown";
import {
  useDeleteAllNotifications,
  useDeleteNotification,
} from "@/api/notification/notification.hooks";
import { FiBell } from "react-icons/fi";

interface NotificationsProps {
  requestNotifications: NotificationType[];
}

export const Notifications = ({ requestNotifications }: NotificationsProps) => {

  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const [notifications, setNotifications] = useState<NotificationType[]>([]);
  const deleteNotification = useDeleteNotification();
  const deleteAllNotifications = useDeleteAllNotifications();

  const notificationsList = notifications ?? [];

  //  Синхронизация с пропсами
  useEffect(() => {
    setNotifications(requestNotifications);
  }, [requestNotifications]);

  //  Закрытие при клике вне
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // ============================================
  // УДАЛЕНИЕ ОДНОГО (с оптимистичным обновлением)
  // ============================================

  const handleDelete = (notificationId: string) => {
    // Сохраняем для отката
    const notification = notifications.find((n) => n.id === notificationId);

    // Оптимистичное удаление из UI
    setNotifications((prev) => prev.filter((n) => n.id !== notificationId));

    deleteNotification.mutate(notificationId, {
      onSuccess: () => {
        toast.success("Уведомление удалено");
      },
      onError: () => {
        // Откат при ошибке
        if (notification) {
          setNotifications((prev) => {
            // Проверяем, что уведомление еще не вернули
            const exists = prev.some((n) => n.id === notificationId);
            if (!exists) {
              return [...prev, notification];
            }
            return prev;
          });
        }
        toast.error("Не удалось удалить уведомление");
      },
    });

  };

  // ============================================
  // УДАЛЕНИЕ ВСЕХ (с оптимистичным обновлением)
  // ============================================

  const handleDeleteAll = () => {
    if (notifications.length === 0) return;

    // Сохраняем копию для отката
    const savedNotifications = [...notifications];

    // Оптимистичное удаление из UI
    setNotifications([]);

    deleteAllNotifications.mutate(undefined, {
      onSuccess: () => {
        toast.success("Все уведомления удалены");
      },
      onError: () => {
        // Откат при ошибке
        setNotifications(savedNotifications);
        toast.error("Не удалось удалить уведомления");
      },
    });
  };

  // ============================================
  // ОТКРЫТИЕ/ЗАКРЫТИЕ ДРОПДАУНА
  // ============================================

  const toggleDropdown = () => setIsOpen(!isOpen);

  // ============================================
  // ПОДСЧЕТ НЕПРОЧИТАННЫХ
  // ============================================

  return (
    <div className="relative inline-flex" ref={dropdownRef}>

      <NotificationTrigger
        count={notificationsList.length}
        onClick={toggleDropdown}
      />

      {isOpen && (
        <NotificationsDropdown
          onClose={toggleDropdown}
          notifications={notifications}
          onDelete={handleDelete}
          onDeleteAll={handleDeleteAll}
          isLoading={deleteNotification.isPending}
          isDeletingAll={deleteAllNotifications.isPending}
          getNotificationIcon={getNotificationIcon}
        />
      )}
    </div>
  );
};

// ============================================
// ВСПОМОГАТЕЛЬНАЯ ФУНКЦИЯ
// ============================================

const getNotificationIcon = (type: string) => {
  const icons: Record<string, React.ReactNode> = {
    PROJECT_JOIN_REQUEST: <FiBell className="w-4 h-4 text-blue-400" />,
    PROJECT_JOIN_ACCEPTED: <FiBell className="w-4 h-4 text-green-400" />,
    PROJECT_JOIN_REJECTED: <FiBell className="w-4 h-4 text-red-400" />,
    TASK_ASSIGNED: <FiBell className="w-4 h-4 text-yellow-400" />,
    PROJECT_COMPLETED: <FiBell className="w-4 h-4 text-purple-400" />,
  };
  return icons[type] || <FiBell className="w-4 h-4 text-gray-400" />;
};