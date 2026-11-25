"use client";

import React from "react";
import { ChatSidebarItem } from "@/components/ui/chat/ChatSidebarItem";
import { useProjectChatContext } from "@/contexts/ProjectChatContext";
import { FiMessageCircle, FiUsers } from "react-icons/fi";
import { ProjectChatItem } from "./ProjectChatItem";
import { ChatSidebarSkeleton } from "@/components/skeletons/ChatPageSkeleton";

const ProjectChatSidebar = () => {
  const {
    chatMode,
    setChatMode,
    projects,
    selectedProjectId,
    isLoading,
    selectProjectById,
    conversations,
    selectedPeerId,
    isConversationsLoading,
    directUnreadTotal,
    selectPeerById,
  } = useProjectChatContext();

  return (
    <div className="flex flex-col border-r w-80 border-gray-700 rounded-r-2xl overflow-hidden shrink-0">
      {/* Переключатель: Чаты проектов / Личные сообщения */}
      <div className="grid grid-cols-2 gap-1 p-2 border-b border-gray-800/80 bg-gray-900/40">
        <button
          type="button"
          onClick={() => setChatMode("projects")}
          className={`
            flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-lg
            text-xs font-medium transition cursor-pointer
            ${
              chatMode === "projects"
                ? "bg-blue-600/20 text-blue-200 border border-blue-500/40 shadow-sm"
                : "text-gray-400 hover:text-gray-200 hover:bg-gray-800/40 border border-transparent"
            }
          `}
        >
          <FiUsers className="w-3.5 h-3.5" />
          Проекты
        </button>

        <button
          type="button"
          onClick={() => setChatMode("direct")}
          className={`
            flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-lg
            text-xs font-medium transition cursor-pointer
            ${
              chatMode === "direct"
                ? "bg-blue-600/20 text-blue-200 border border-blue-500/40 shadow-sm"
                : "text-gray-400 hover:text-gray-200 hover:bg-gray-800/40 border border-transparent"
            }
          `}
        >
          <FiMessageCircle className="w-3.5 h-3.5" />
          Личные
          {directUnreadTotal > 0 && (
            <span className="min-w-[18px] h-[18px] px-1 rounded-full bg-blue-500 text-[10px] font-bold text-white flex items-center justify-center">
              {directUnreadTotal > 99 ? "99+" : directUnreadTotal}
            </span>
          )}
        </button>
      </div>

      {/* Список чатов */}
      <div className="flex-1 overflow-y-auto custom-scroll p-1.5 space-y-1">
        {chatMode === "projects" ? (
          <>
            {isLoading && <ChatSidebarSkeleton count={5} />}

            {!isLoading && projects.length === 0 && (
              <div className="p-4 text-sm text-gray-500 text-center">
                Проекты не найдены
              </div>
            )}

            {projects.map((project) => (
              <ProjectChatItem
                key={project.id}
                project={project}
                isActive={selectedProjectId === project.id}
                onClick={() => selectProjectById(project.id)}
              />
            ))}
          </>
        ) : (
          <>
            {isConversationsLoading && conversations.length === 0 && (
              <ChatSidebarSkeleton count={5} />
            )}

            {!isConversationsLoading && conversations.length === 0 && (
              <div className="p-5 text-xs text-gray-500 text-center leading-relaxed">
                Личных диалогов пока нет. Вы можете написать участнику на
                странице команды проекта.
              </div>
            )}

            {conversations.map((conv) => (
              <ChatSidebarItem
                key={conv.peer.id}
                title={conv.peer.name}
                avatarUrl={conv.peer.avatar}
                role={conv.peer.role}
                isOnline={conv.peer.isOnline}
                unreadCount={conv.unreadCount}
                lastMessageText={conv.lastMessage}
                lastMessageTime={conv.lastMessageTime}
                isActive={selectedPeerId === conv.peer.id}
                onClick={() => selectPeerById(conv.peer.id)}
              />
            ))}
          </>
        )}
      </div>
    </div>
  );
};

export default ProjectChatSidebar;