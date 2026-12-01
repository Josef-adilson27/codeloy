"use client";
import { useProjectChatContext } from "@/contexts/ProjectChatContext";
import ProjectChatSidebar from "../sidebar/ProjectChatSidebar";
import { ChatContainer } from "./ChatContainer";

import { DirectChatContainer } from "./DirectChatContainer";
import { EmptyChatState } from "./EmptyChatState";
import { CommandChatContainer } from "./CommandChatContainer";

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
          <EmptyChatState />
        )
      ) : chatMode === "groups" ? (
        selectedGroupId ? (
          <CommandChatContainer />
        ) : (
          <EmptyChatState />
        )
      ) : selectedProjectId ? (
        <ChatContainer />
      ) : (
        <EmptyChatState />
      )}
    </div>
  );
}