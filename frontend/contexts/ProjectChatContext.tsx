// contexts/ProjectChatContext.tsx
"use client";

import {
  useDirectConversations,
  useDirectUnreadCount,
} from "@/api/direct_chat/direct_chat.hooks";
import { DirectConversationDto } from "@/api/direct_chat/types";
import { useProjectsWithChats } from "@/api/project-chat/project_chat.hooks";
import { ProjectWithChatDto } from "@/api/project-chat/types";
import { useMyTeams, useTeamInvitations } from "@/api/team/team.hooks";
import { TeamDto, TeamInvitationDto } from "@/api/team/types";

import { usersApi } from "@/api/user/user";
import ChatPageSkeleton from "@/components/skeletons/ChatPageSkeleton";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "next/navigation";
import {
  createContext,
  useContext,
  useState,
  useEffect,
  useMemo,
  ReactNode,
} from "react";

export type ChatMode = "projects" | "teams" | "direct";

interface ProjectChatContextType {
  chatMode: ChatMode;
  setChatMode: (mode: ChatMode) => void;

  // Групповые чаты проектов
  projects: ProjectWithChatDto[];
  selectedProjectId: string | null;
  selectedProject: ProjectWithChatDto | null;
  isLoading: boolean;
  error: Error | null;
  setSelectedProjectId: (id: string) => void;
  selectProjectById: (id: string) => void;
  selectFirstProject: () => void;
  refetchProjects: () => void;

  // Чаты команд
  teams: TeamDto[];
  teamInvitations: TeamInvitationDto[];
  selectedTeamId: string | null;
  selectedTeam: TeamDto | null;
  isTeamsLoading: boolean;
  selectTeamById: (id: string) => void;
  refetchTeams: () => void;

  // Личные чаты
  conversations: DirectConversationDto[];
  selectedPeerId: string | null;
  selectedPeer: DirectConversationDto["peer"] | null;
  isConversationsLoading: boolean;
  directUnreadTotal: number;
  selectPeerById: (peerId: string) => void;
  refetchConversations: () => void;
}

const ProjectChatContext = createContext<ProjectChatContextType | undefined>(
  undefined,
);

export const ProjectChatProvider = ({ children }: { children: ReactNode }) => {
  const searchParams = useSearchParams();
  const dmParam = searchParams.get("dm");
  const teamIdParam = searchParams.get("teamId");
  const modeParam = searchParams.get("mode") || searchParams.get("tab");

  const { user, projects: userProjects, activeProject } = useAppUserData();

  const { data: projects, isLoading, error, refetch } = useProjectsWithChats();
  const {
    data: teamsData,
    isLoading: isTeamsLoading,
    refetch: refetchTeams,
  } = useMyTeams();
  const { data: teamInvitationsData } = useTeamInvitations();

  const {
    data: rawConversations,
    isLoading: isConversationsLoading,
    refetch: refetchConversations,
  } = useDirectConversations();
  const { data: directUnread } = useDirectUnreadCount();

  const isTeamsParam = modeParam === "teams" || modeParam === "groups" || Boolean(teamIdParam);

  const initialMode: ChatMode = dmParam
    ? "direct"
    : isTeamsParam
      ? "teams"
      : modeParam === "direct"
        ? "direct"
        : "projects";

  const [chatMode, setChatMode] = useState<ChatMode>(initialMode);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(
    null,
  );
  const [selectedTeamId, setSelectedTeamId] = useState<string | null>(
    teamIdParam,
  );
  const [selectedPeerId, setSelectedPeerId] = useState<string | null>(dmParam);

  // Реагируем на ?dm=<userId>, ?mode=teams|groups или ?teamId=<id> в URL
  useEffect(() => {
    if (dmParam && dmParam !== user?.id) {
      setChatMode("direct");
      setSelectedPeerId(dmParam);
      return;
    }
    if (teamIdParam) {
      setChatMode("teams");
      setSelectedTeamId(teamIdParam);
      return;
    }
    if (modeParam === "teams" || modeParam === "groups") {
      setChatMode("teams");
    } else if (modeParam === "direct") {
      setChatMode("direct");
    }
  }, [dmParam, teamIdParam, modeParam, user?.id]);

  // Ищем данные нового собеседника локально в командах проектов, если с ним ещё нет истории переписки
  const peerFromProjects = useMemo(() => {
    const targetId = selectedPeerId || dmParam;
    if (!targetId) return null;

    const allProjects = [
      ...(activeProject ? [activeProject] : []),
      ...(userProjects || []),
    ];

    for (const proj of allProjects) {
      const participant = proj.participants?.find((p) => p.userId === targetId);
      if (participant?.user) {
        return {
          id: participant.user.id,
          name: participant.user.name,
          avatar: participant.user.avatar || null,
          role: participant.user.role,
          isOnline: false,
        };
      }
    }
    return null;
  }, [selectedPeerId, dmParam, activeProject, userProjects]);

  const existsInConversations = useMemo(() => {
    const targetId = selectedPeerId || dmParam;
    if (!targetId || !rawConversations) return false;
    return rawConversations.some((c) => c.peer.id === targetId);
  }, [selectedPeerId, dmParam, rawConversations]);

  // Fallback-запрос пользователя с бэкенда, если с ним ещё нет сообщений и он не в кэше активных проектов
  const targetLookupId = selectedPeerId || dmParam;
  const { data: fetchedPeerUser } = useQuery({
    queryKey: ["users", "dm-peer", targetLookupId],
    queryFn: () => usersApi.getUserById(targetLookupId!),
    enabled:
      !!targetLookupId &&
      targetLookupId !== user?.id &&
      !existsInConversations &&
      !peerFromProjects,
    staleTime: 5 * 60 * 1000,
    retry: 1,
  });

  // Объединяем существующие диалоги с только что инициированным диалогом (?dm=...)
  const conversations = useMemo<DirectConversationDto[]>(() => {
    const list = rawConversations ? [...rawConversations] : [];
    const targetId = selectedPeerId || dmParam;

    if (
      targetId &&
      targetId !== user?.id &&
      !list.some((c) => c.peer.id === targetId)
    ) {
      const fallbackPeer =
        peerFromProjects ||
        (fetchedPeerUser
          ? {
              id: fetchedPeerUser.id,
              name: fetchedPeerUser.name,
              avatar: fetchedPeerUser.avatar || null,
              role: fetchedPeerUser.role,
              isOnline: false,
            }
          : null);

      if (fallbackPeer) {
        list.unshift({
          peer: fallbackPeer,
          lastMessage: null,
          lastMessageTime: null,
          unreadCount: 0,
        });
      }
    }

    return list;
  }, [
    rawConversations,
    selectedPeerId,
    dmParam,
    user?.id,
    peerFromProjects,
    fetchedPeerUser,
  ]);

  const teams = useMemo(() => teamsData || [], [teamsData]);
  const teamInvitations = useMemo(
    () => teamInvitationsData || [],
    [teamInvitationsData],
  );

  const selectedProject =
    projects?.find((p) => p.id === selectedProjectId) || null;

  const selectedTeam = teams.find((t) => t.id === selectedTeamId) || null;

  const selectedPeer =
    conversations.find((c) => c.peer.id === selectedPeerId)?.peer || null;

  // Автовыбор первого проекта
  useEffect(() => {
    if (projects && projects.length > 0 && !selectedProjectId) {
      setSelectedProjectId(projects[0].id);
    }
  }, [projects, selectedProjectId]);

  useEffect(() => {
    if (selectedProjectId && projects && projects.length > 0) {
      const exists = projects.some((p) => p.id === selectedProjectId);
      if (!exists) {
        setSelectedProjectId(projects[0].id);
      }
    }
  }, [projects, selectedProjectId]);

  // Автовыбор первой команды
  useEffect(() => {
    if (chatMode === "teams" && teams.length > 0 && !selectedTeamId) {
      setSelectedTeamId(teams[0].id);
    }
  }, [chatMode, teams, selectedTeamId]);

  useEffect(() => {
    if (selectedTeamId && teams.length > 0) {
      const exists = teams.some((t) => t.id === selectedTeamId);
      if (!exists) {
        setSelectedTeamId(teams[0]?.id ?? null);
      }
    }
  }, [teams, selectedTeamId]);

  // Автовыбор первого диалога в режиме личных сообщений
  useEffect(() => {
    if (
      chatMode === "direct" &&
      !selectedPeerId &&
      conversations.length > 0
    ) {
      setSelectedPeerId(conversations[0].peer.id);
    }
  }, [chatMode, selectedPeerId, conversations]);

  const selectProjectById = (id: string) => {
    setChatMode("projects");
    setSelectedProjectId(id);
  };

  const selectFirstProject = () => {
    if (projects && projects.length > 0) {
      setChatMode("projects");
      setSelectedProjectId(projects[0].id);
    }
  };

  const selectTeamById = (id: string) => {
    setChatMode("teams");
    setSelectedTeamId(id);
  };

  const selectPeerById = (peerId: string) => {
    setChatMode("direct");
    setSelectedPeerId(peerId);
  };

  if (isLoading && !projects && isConversationsLoading && !rawConversations) {
    return <ChatPageSkeleton />;
  }

  const value: ProjectChatContextType = {
    chatMode,
    setChatMode,
    projects: projects || [],
    selectedProjectId,
    selectedProject,
    isLoading,
    error: error || null,
    setSelectedProjectId,
    selectProjectById,
    selectFirstProject,
    refetchProjects: refetch,

    teams,
    teamInvitations,
    selectedTeamId,
    selectedTeam,
    isTeamsLoading,
    selectTeamById,
    refetchTeams,

    conversations,
    selectedPeerId,
    selectedPeer,
    isConversationsLoading,
    directUnreadTotal: directUnread?.total ?? 0,
    selectPeerById,
    refetchConversations,
  };

  return (
    <ProjectChatContext.Provider value={value}>
      {children}
    </ProjectChatContext.Provider>
  );
};

export const useProjectChatContext = () => {
  const context = useContext(ProjectChatContext);
  if (!context) {
    throw new Error(
      "useProjectChatContext must be used within ProjectChatProvider",
    );
  }
  return context;
};