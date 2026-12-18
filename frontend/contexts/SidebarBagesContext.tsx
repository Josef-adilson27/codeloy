// contexts/SidebarContext.tsx
"use client";

import {
  createContext,
  useContext,
  useState,
  ReactNode,
  useMemo,
  useEffect,
} from "react";

import { useGetJoinRequests } from "@/api/join_requests/requests.hooks";
import { useGetJoinInvitations } from "@/api/join-invitations/inviting.hooks";
import { useGetUserNotifications } from "@/api/notification/notification.hooks";

import { useAppUserData } from "./AppUserDataContext";
import { useProjectChat, useProjectsChatCounts } from "@/api/project-chat/project_chat.hooks";
import { useTeamInvitations } from "@/api/team/team.hooks";

// ============================================
// ТИПЫ
// ============================================
interface SidebarData {
  // Уведомления
  notificationsCount: number;
  joinRequestsCount: number;
  joinInvitationsCount: number;
  teamInvitationsCount: number;
  allNotificationsCount: number;

  // Вакансии
  vacanciesCount: number;

  // Полигон
  polygonCount: number;

  // Голосования
  votesCount: number;

  // GitHub (если нужно)
  githubCount?: number;
}

interface SidebarContextType {
  data: SidebarData;
  isLoading: boolean;
  refetch: () => void;
}

// ============================================
// КОНТЕКСТ
// ============================================
const SidebarContext = createContext<SidebarContextType | undefined>(undefined);

// ============================================
// ПРОВАЙДЕР
// ============================================
export const SidebarProvider = ({ children }: { children: ReactNode }) => {
  const { user, projects } = useAppUserData();



  // ---------- Данные для счетчиков ----------
  const { data: joinRequestsData, refetch: refetchJoinRequests } =
    useGetJoinRequests();
  const { data: invitationsData, refetch: refetchInvitations } =
    useGetJoinInvitations();
  const { data: notificationsData, refetch: refetchNotifications } =
    useGetUserNotifications();
  const { data: teamInvitationsData, refetch: refetchTeamInvitations } =
    useTeamInvitations();

  // ---------- Состояние для ручных счетчиков ----------
  const [polygonCount, setPolygonCount] = useState(0);
  const [votesCount, setVotesCount] = useState(0);
  const [vacanciesCount, setVacanciesCount] = useState(0);

  const [projectChatMessagesCount, setProjectChatMessagesCount] = useState({
    all: 0,
    forProject: {
      project_name_1: 0,
      project_name_2: 0,
      project_name_3: 0,
    },
  });

  // ---------- Вычисляем счетчики ----------
  const data = useMemo<SidebarData>(() => {
    // 1. Заявки на вступление (PENDING из бека)
    const joinRequests = Array.isArray(joinRequestsData)
      ? joinRequestsData
      : [];
    const joinRequestsCount = joinRequests.length;
    // 2. Приглашения (PENDING из бека)
    const invitations = Array.isArray(invitationsData) ? invitationsData : [];
    const joinInvitationsCount = invitations.length;
    // 2.1 Приглашения в команды
    const teamInvitations = Array.isArray(teamInvitationsData)
      ? teamInvitationsData
      : [];
    const teamInvitationsCount = teamInvitations.length;
    // 3. Уведомления
    const notifications = Array.isArray(notificationsData)
      ? notificationsData
      : [];
    const notificationsCount = notifications.length;

    // 4. Общее количество
    const allNotificationsCount =
      joinRequestsCount + joinInvitationsCount + notificationsCount;

    return {
      notificationsCount,
      joinRequestsCount,
      joinInvitationsCount,
      teamInvitationsCount,
      allNotificationsCount,
      vacanciesCount,
      polygonCount,
      votesCount,
    };
  }, [
    joinRequestsData,
    invitationsData,
    teamInvitationsData,
    notificationsData,
    vacanciesCount,
    polygonCount,
    votesCount,
  ]);

  // ---------- Метод обновления ----------
  const refetch = () => {
    refetchJoinRequests();
    refetchInvitations();
    refetchNotifications();
    refetchTeamInvitations();
  };

  // ---------- Значение контекста ----------
  const value = useMemo(
    () => ({
      data,
      isLoading: false,
      refetch,
    }),
    [data],
  );

  return (
    <SidebarContext.Provider value={value}>{children}</SidebarContext.Provider>
  );
};

// ============================================
// ХУК
// ============================================
export const useSidebar = () => {
  const context = useContext(SidebarContext);
  if (!context) {
    throw new Error("useSidebar must be used within SidebarProvider");
  }
  return context;
};
