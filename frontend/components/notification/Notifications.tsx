import { useState, useRef, useEffect } from "react";

import { NotificationTrigger } from "./NotificationTrigger";
import { NotificationsDropdown } from "./NotificationsDropdown";
import { useGetUserNotifications } from "@/api/notification/notification.hooks";
import { FiBell } from "react-icons/fi";
import { useGetJoinRequests } from "@/api/join_requests/requests.hooks";
import { useGetJoinInvitations } from "@/api/join-invitations/inviting.hooks";
import { useCommandChatInvitations } from "@/api/comand-chat_api/command-chat.hooks";


export const Notifications = () => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const { data: joinRequestsData } = useGetJoinRequests();
  const { data: invitationsData } = useGetJoinInvitations();
  const { data: commandInvitationsData } = useCommandChatInvitations();
  const { data: notificationsData } = useGetUserNotifications();

  // ============================================
  // 2. Безопасное извлечение с защитой от undefined
  // ============================================

  const joinRequests = Array.isArray(joinRequestsData) ? joinRequestsData : [];
  const joinInvitations = Array.isArray(invitationsData) ? invitationsData : [];
  const commandInvitations = Array.isArray(commandInvitationsData)
    ? commandInvitationsData
    : [];
  const notifications = Array.isArray(notificationsData)
    ? notificationsData.filter((n) => n.type !== "COMMAND_CHAT_INVITE")
    : [];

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
  // УДАЛЕНИЕ ОДНОГО
  // ============================================

  const handleDelete = (notificationId: string) => {};

  // ============================================
  // УДАЛЕНИЕ ВСЕХ
  // ============================================

  const handleDeleteAll = () => {};

  const toggleDropdown = () => setIsOpen(!isOpen);

  // ============================================
  // ПОДСЧЕТ НЕПРОЧИТАННЫХ
  // ============================================
  const totalCount =
    joinRequests.length +
    joinInvitations.length +
    commandInvitations.length +
    notifications.length;

  // ============================================
  // 4. Проверка на пустоту
  // ============================================

  return (
    <div className="relative flex flex-col" ref={dropdownRef}>
      <NotificationTrigger count={totalCount} onClick={toggleDropdown} />

      {isOpen && (
        <NotificationsDropdown
          notifications={notifications}
          invitations={joinInvitations}
          commandInvitations={commandInvitations}
          requests={joinRequests}
          onClose={toggleDropdown}
          totalCount={totalCount}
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
