import React from "react";
import { FiBell } from "react-icons/fi";

import RequestLists from "./RequestLists";
import InvitationsList from "./InvitationsList";
import { useGetJoinRequests } from "@/api/join_requests/requests.hooks";
import { useGetJoinInvitations } from "@/api/join_invitations/inviting.hooks";
import { useGetUserNotifications } from "@/api/notification/notification.hooks";
import { InvitationResponse } from "@/api/join_invitations/types";
import { NotificationResponce } from "@/api/notification/types";
import { JoinRequestResponce } from "@/api/join_requests/types.ts/JoinRequestResponse";
import NotificationsList from "./NotificationsList";

export const NotificationsChatContainer = () => {
  // ============================================
  // 1. Получаем данные
  // ============================================
  const { data: joinRequestsData } = useGetJoinRequests();
  const { data: invitationsData } = useGetJoinInvitations();
  const { data: notificationsData } = useGetUserNotifications();

  // ============================================
  // 2. Безопасное извлечение с защитой от undefined
  // ============================================
  const pendingJoinRequests = Array.isArray(joinRequestsData) ? joinRequestsData : [];
  const pendingInvitations = Array.isArray(invitationsData) ? invitationsData : [];
  const notifications = Array.isArray(notificationsData) ? notificationsData : [];


  // ============================================
  // 4. Подсчет общего количества
  // ============================================
  const totalCount =
    pendingJoinRequests.length +
    pendingInvitations.length +
    notifications.length;

  // ============================================
  // 5. Проверка на пустоту
  // ============================================
  if (totalCount === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-gray-400">
        <FiBell className="w-12 h-12 text-gray-600 mb-3" />
        <p className="text-sm">Нет новых уведомлений</p>
      </div>
    );
  }

  // ============================================
  // 6. Рендер с проверками на пустые массивы
  // ============================================
  return (
    <div className="flex flex-col h-full max-h-[calc(100vh-200px)]">
      <div className="space-y-3">
        {/* ✅ Передаем только если есть данные */}
        {pendingJoinRequests.length > 0 && (
          <RequestLists requests={pendingJoinRequests} />
        )}

        {pendingInvitations.length > 0 && (
          <InvitationsList invitations={pendingInvitations} />
        )}

        {notifications.length > 0 && (
          <NotificationsList notifications={notifications} />
        )}
      </div>
    </div>
  );
};

export default NotificationsChatContainer;
