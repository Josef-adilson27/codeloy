"use client";

import { TeamChatPanel } from "@/components/teams/TeamChatPanel";
import { ChatEmptyState } from "@/components/ui/chat/empty/ChatEmptyState";
import { useProjectChatContext } from "@/contexts/ProjectChatContext";
import { ChatContainer } from "./ChatContainer";
import { DirectChatContainer } from "./DirectChatContainer";
import ProjectChatSidebar from "../sidebar/ProjectChatSidebar";

export default function ProjectChatMainContainer() {
  const { chatMode, selectedProjectId, selectedTeam, selectedPeerId } =
    useProjectChatContext();

  return (
    <div className="rounded-2xl flex h-full justify-between overflow-hidden border border-gray-700/30">
      <ProjectChatSidebar />
      {chatMode === "direct" ? (
        selectedPeerId ? (
          <DirectChatContainer />
        ) : (
          <ChatEmptyState />
        )
      ) : chatMode === "teams" ? (
        selectedTeam ? (
          <TeamChatPanel team={selectedTeam} />
        ) : (
          <ChatEmptyState
            title="Командные чаты"
            subtitle="Выберите команду в списке слева или создайте новую на странице «Команды»."
            showHints={false}
          />
        )
      ) : selectedProjectId ? (
        <ChatContainer />
      ) : (
        <ChatEmptyState />
      )}
    </div>
  );
}