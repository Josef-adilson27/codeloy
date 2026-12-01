"use client";


import { ChatSidebarSkeleton } from "@/components/skeletons/ChatPageSkeleton";
import { ChatSidebarItem } from "@/components/ui/chat/ChatSidebarItem";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { useProjectChatContext } from "@/contexts/ProjectChatContext";
import { useState } from "react";
import {
  FiCheck,
  FiLayers,
  FiMessageCircle,
  FiPlus,
  FiUsers,
  FiX,
} from "react-icons/fi";

import { ProjectChatItem } from "./ProjectChatItem";
import { useAcceptCommandInvite, useRejectCommandInvite } from "@/api/comand-chat_api/command-chat.hooks";
import { CreateCommandGroupModal } from "@/components/ui/chat/CreateCommandGroupModal";

const ProjectChatSidebar = () => {
  const { user } = useAppUserData();
  const {
    chatMode,
    setChatMode,
    projects,
    selectedProjectId,
    isLoading,
    selectProjectById,
    groups,
    commandInvitations,
    selectedGroupId,
    isGroupsLoading,
    selectGroupById,
    conversations,
    selectedPeerId,
    isConversationsLoading,
    directUnreadTotal,
    selectPeerById,
  } = useProjectChatContext();

  const [createOpen, setCreateOpen] = useState(false);
  const acceptInvite = useAcceptCommandInvite();
  const rejectInvite = useRejectCommandInvite();

  const isTeamlead = user?.role === "TEAMLEAD";
  const pendingInvitesCount = commandInvitations.length;

  return (
    <div className="flex flex-col border-r w-80 border-gray-700 rounded-r-2xl overflow-hidden shrink-0">
      {/* Переключатель: Проекты / Группы / Личные */}
      <div className="grid grid-cols-3 gap-1 p-2 border-b border-gray-800/80 bg-gray-900/40">
        <button
          type="button"
          onClick={() => setChatMode("projects")}
          className={`
            flex items-center justify-center gap-1 py-2 px-1.5 rounded-lg
            text-xs font-medium transition cursor-pointer
            ${
              chatMode === "projects"
                ? "bg-blue-600/20 text-blue-200 border border-blue-500/40 shadow-sm"
                : "text-gray-400 hover:text-gray-200 hover:bg-gray-800/40 border border-transparent"
            }
          `}
        >
          <FiUsers className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">Проекты</span>
        </button>

        <button
          type="button"
          onClick={() => setChatMode("groups")}
          className={`
            flex items-center justify-center gap-1 py-2 px-1.5 rounded-lg
            text-xs font-medium transition cursor-pointer
            ${
              chatMode === "groups"
                ? "bg-blue-600/20 text-blue-200 border border-blue-500/40 shadow-sm"
                : "text-gray-400 hover:text-gray-200 hover:bg-gray-800/40 border border-transparent"
            }
          `}
        >
          <FiLayers className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">Группы</span>
          {pendingInvitesCount > 0 && (
            <span className="min-w-[16px] h-[16px] px-1 rounded-full bg-amber-500 text-[10px] font-bold text-gray-950 flex items-center justify-center">
              {pendingInvitesCount > 99 ? "99+" : pendingInvitesCount}
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={() => setChatMode("direct")}
          className={`
            flex items-center justify-center gap-1 py-2 px-1.5 rounded-lg
            text-xs font-medium transition cursor-pointer
            ${
              chatMode === "direct"
                ? "bg-blue-600/20 text-blue-200 border border-blue-500/40 shadow-sm"
                : "text-gray-400 hover:text-gray-200 hover:bg-gray-800/40 border border-transparent"
            }
          `}
        >
          <FiMessageCircle className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">Личные</span>
          {directUnreadTotal > 0 && (
            <span className="min-w-[16px] h-[16px] px-1 rounded-full bg-blue-500 text-[10px] font-bold text-white flex items-center justify-center">
              {directUnreadTotal > 99 ? "99+" : directUnreadTotal}
            </span>
          )}
        </button>
      </div>

      {/* Список чатов */}
      <div className="flex-1 overflow-y-auto custom-scroll p-1.5 space-y-1">
        {chatMode === "projects" && (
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
        )}

        {chatMode === "groups" && (
          <>
            {isTeamlead && (
              <div className="p-1">
                <button
                  type="button"
                  onClick={() => setCreateOpen(true)}
                  className="w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-medium bg-blue-600/20 border border-blue-500/40 text-blue-200 hover:bg-blue-600/30 transition cursor-pointer"
                >
                  <FiPlus className="w-3.5 h-3.5" />
                  Создать группу
                </button>
              </div>
            )}

            {/* Входящие приглашения в командные чаты */}
            {commandInvitations.length > 0 && (
              <div className="px-1 pt-1 pb-2 space-y-1.5 border-b border-gray-800/70">
                <p className="text-[10px] font-medium uppercase tracking-wider text-amber-400/90 px-1">
                  Приглашения ({commandInvitations.length})
                </p>
                {commandInvitations.map((inv) => {
                  const isBusy =
                    acceptInvite.isPending || rejectInvite.isPending;

                  return (
                    <div
                      key={inv.id}
                      className="rounded-xl border border-amber-500/25 bg-amber-500/5 p-2.5 space-y-2"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-white truncate">
                          {inv.group.name}
                        </p>
                        <p className="text-[11px] text-gray-400 truncate">
                          От: {inv.sender.name}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={async () => {
                            const res = await acceptInvite.mutateAsync(inv.id);
                            selectGroupById(res.groupId);
                          }}
                          className="flex-1 flex items-center justify-center gap-1 py-1 rounded-lg text-[11px] font-medium bg-emerald-600/25 border border-emerald-500/40 text-emerald-200 hover:bg-emerald-600/35 transition disabled:opacity-50 cursor-pointer"
                        >
                          <FiCheck className="w-3 h-3" />
                          Принять
                        </button>
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => rejectInvite.mutate(inv.id)}
                          className="flex-1 flex items-center justify-center gap-1 py-1 rounded-lg text-[11px] font-medium bg-red-600/15 border border-red-500/30 text-red-300 hover:bg-red-600/25 transition disabled:opacity-50 cursor-pointer"
                        >
                          <FiX className="w-3 h-3" />
                          Отклонить
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {isGroupsLoading && groups.length === 0 && (
              <ChatSidebarSkeleton count={4} />
            )}

            {!isGroupsLoading && groups.length === 0 && (
              <div className="p-5 text-xs text-gray-500 text-center leading-relaxed">
                {isTeamlead
                  ? "Создайте первую командную группу и пригласите участников."
                  : "Вы пока не состоите ни в одном групповом чате команды."}
              </div>
            )}

            {groups.map((group) => (
              <ChatSidebarItem
                key={group.id}
                title={group.name}
                lastMessageAuthor={group.chat.lastMessageAuthor}
                lastMessageText={group.chat.lastMessageText}
                lastMessageTime={group.chat.lastMessageTime}
                isActive={selectedGroupId === group.id}
                onClick={() => selectGroupById(group.id)}
              />
            ))}
          </>
        )}

        {chatMode === "direct" && (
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

      <CreateCommandGroupModal
        isOpen={createOpen}
        onClose={() => setCreateOpen(false)}
        onCreated={(groupId) => selectGroupById(groupId)}
      />
    </div>
  );
};

export default ProjectChatSidebar;
