"use client";
import { useProjectChatContext } from "@/contexts/ProjectChatContext";
import ProjectChatSidebar from "../sidebar/ProjectChatSidebar";
import { ChatContainer } from "./ChatContainer";
import { DirectChatContainer } from "./DirectChatContainer";
import { CommandChatContainer } from "./CommandChatContainer";
import { ChatEmptyState } from "@/components/ui/chat/empty/ChatEmptyState";

export default function ProjectChatMainContainer() {
  const { chatMode, selectedProjectId, selectedGroupId, selectedPeerId } =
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
      ) : chatMode === "groups" ? (
        selectedGroupId ? (
          <CommandChatContainer />
        ) : (
          <ChatEmptyState />
        )
      ) : selectedProjectId ? (
        <ChatContainer />
      ) : (
        <ChatEmptyState />
      )}
    </div>
  );
}