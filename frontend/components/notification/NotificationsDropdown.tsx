import RequestLists from "./RequestLists";
import InvitationsList from "./InvitationsList";
import NotificationsList from "./NotificationsList";
import { FiBell, FiX } from "react-icons/fi";
import { NotificationResponce } from "@/api/notification/types";
import { JoinRequestResponce } from "@/api/join_requests/types";
import { InvitationResponse } from "@/api/join-invitations/types";
import { CommandChatInvitationDto } from "@/api/comand-chat_api/types";


interface NotificationsDropdownProps {
  onClose: () => void;
  notifications: NotificationResponce[];
  requests: JoinRequestResponce[];
  invitations: InvitationResponse[];
  commandInvitations?: CommandChatInvitationDto[];
  totalCount: number;
}

export const NotificationsDropdown = ({
  totalCount,
  notifications,
  invitations,
  commandInvitations = [],
  requests,
  onClose,
}: NotificationsDropdownProps) => {
  // ============================================
  // 1. Пустое состояние
  // ============================================
  if (totalCount === 0) {
    return (
      <div
        className={`
          fixed z-50 
          sm:absolute sm:top-11 sm:right-0 sm:mt-2 sm:w-[400px] 
          w-full h-full sm:h-auto sm:max-h-[500px] 
          inset-x-0 bottom-0 sm:inset-auto
          rounded-t-2xl sm:rounded-2xl 
          bg-gray-900/95 backdrop-blur-md 
          shadow-2xl border-t sm:border border-gray-800 
          overflow-hidden animate-slide-up sm:animate-slide-down
        `}
      >
        <div className="flex flex-col relative items-center justify-center py-16 px-6">
          <div
            className="absolute top-0 right-0 hover:text-gray-500 p-3"
            onClick={onClose}
          >
            <FiX />
          </div>
          <div className="w-20 h-20 rounded-full bg-gray-800/50 flex items-center justify-center mb-4">
            <FiBell className="w-10 h-10 text-gray-600" />
          </div>
          <p className="text-base font-medium text-gray-300 mb-1">
            Нет новых уведомлений
          </p>
          <p className="text-sm text-gray-500 text-center">
            Здесь будут появляться ваши уведомления, заявки и приглашения
          </p>
        </div>
      </div>
    );
  }

  // ============================================
  // 2. Подсчёт по секциям
  // ============================================
  const notificationsCount = notifications.length;
  const requestsCount = requests.length;
  const invitationsCount = invitations.length + commandInvitations.length;

  return (
    <div
      className={`
          fixed z-50 
          sm:absolute sm:top-11 sm:right-0 sm:mt-2 sm:w-[400px] 
          w-full h-full sm:h-auto sm:max-h-[500px] 
          inset-x-0 bottom-0 sm:inset-auto
        rounded-t-2xl sm:rounded-2xl 
        bg-gray-900/95 backdrop-blur-md 
        shadow-2xl border-t sm:border border-gray-800 
        overflow-hidden animate-slide-up sm:animate-slide-down
        flex flex-col
      `}
    >
      <div className="flex-shrink-0 px-4 py-3 border-b border-gray-800 bg-gradient-to-r from-gray-900 to-gray-900/50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="relative">
              <FiBell className="w-5 h-5 text-blue-400" />
              {totalCount > 0 && (
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse" />
              )}
            </div>
            <h3 className="text-base font-semibold text-white">Уведомления</h3>
            {totalCount > 0 && (
              <span className="px-2 py-0.5 text-xs font-medium bg-blue-500/20 text-blue-400 rounded-full">
                {totalCount}
              </span>
            )}
          </div>

          <div
            className="absolute top-0 right-0 hover:text-gray-500 p-3"
            onClick={onClose}
          >
            <FiX />
          </div>
        </div>

        {/* 👇 Табы-счётчики (опционально) */}
        <div className="flex items-center gap-4 mt-3 text-xs">
          {notificationsCount > 0 && (
            <button className="flex items-center gap-1.5 text-gray-400 hover:text-white transition-colors">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
              Уведомления
              <span className="text-gray-600">({notificationsCount})</span>
            </button>
          )}
          {requestsCount > 0 && (
            <button className="flex items-center gap-1.5 text-gray-400 hover:text-white transition-colors">
              <span className="w-1.5 h-1.5 rounded-full bg-yellow-400" />
              Заявки
              <span className="text-gray-600">({requestsCount})</span>
            </button>
          )}
          {invitationsCount > 0 && (
            <button className="flex items-center gap-1.5 text-gray-400 hover:text-white transition-colors">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
              Приглашения
              <span className="text-gray-600">({invitationsCount})</span>
            </button>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto custom-scroll">
        <div className="p-2 space-y-2">
          {/* Заявки (самые важные — сверху) */}
          {requestsCount > 0 && (
            <div className="space-y-1">
              <div className="flex items-center gap-2 px-2 pt-2 pb-1">
                <span className="w-1.5 h-1.5 rounded-full bg-yellow-400" />
                <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                  Заявки
                </span>
              </div>
              <RequestLists requests={requests} />
            </div>
          )}

          {/* Приглашения */}
          {invitationsCount > 0 && (
            <div className="space-y-1">
              <div className="flex items-center gap-2 px-2 pt-2 pb-1">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                  Приглашения
                </span>
              </div>
              <InvitationsList
                invitations={invitations}
                commandInvitations={commandInvitations}
              />
            </div>
          )}

          {/* Уведомления */}
          {notificationsCount > 0 && (
            <div className="space-y-1">
              <div className="flex items-center gap-2 px-2 pt-2 pb-1">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                  Уведомления
                </span>
              </div>
              <NotificationsList notifications={notifications} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
