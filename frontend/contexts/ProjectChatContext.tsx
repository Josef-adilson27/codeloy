// contexts/ProjectChatContext.tsx
"use client";

import {
  useDirectConversations,
  useDirectUnreadCount,
} from "@/api/direct_chat/direct_chat.hooks";
import { DirectConversationDto } from "@/api/direct_chat/types";
import { useProjectsWithChats } from "@/api/project_chat/project_chat.hooks";
import { ProjectWithChatDto } from "@/api/project_chat/types";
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

export type ChatMode = "projects" | "direct";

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

  const { user, projects: userProjects, activeProject } = useAppUserData();

  const { data: projects, isLoading, error, refetch } = useProjectsWithChats();
  const {
    data: rawConversations,
    isLoading: isConversationsLoading,
    refetch: refetchConversations,
  } = useDirectConversations();
  const { data: directUnread } = useDirectUnreadCount();

  const [chatMode, setChatMode] = useState<ChatMode>(
    dmParam ? "direct" : "projects",
  );
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(
    null,
  );
  const [selectedPeerId, setSelectedPeerId] = useState<string | null>(dmParam);

  // Реагируем на ?dm=<userId> в URL (переход с карточки участника команды)
  useEffect(() => {
    if (dmParam && dmParam !== user?.id) {
      setChatMode("direct");
      setSelectedPeerId(dmParam);
    }
  }, [dmParam, user?.id]);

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

  const selectedProject =
    projects?.find((p) => p.id === selectedProjectId) || null;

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

  // Автовыбор первого диалога в режиме личных сообщений, если ничего не выбрано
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