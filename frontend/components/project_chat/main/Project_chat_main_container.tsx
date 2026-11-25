"use client";
import { useProjectChatContext } from "@/contexts/ProjectChatContext";
import ProjectChatSidebar from "../sidebar/ProjectChatSidebar";
import { ChatContainer } from "./ChatContainer";
import { DirectChatContainer } from "./DirectChatContainer";
import { EmptyChatState } from "./EmptyChatState";

export default function ProjectChatMainContainer() {
  const { chatMode, selectedProjectId, selectedPeerId } =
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
      ) : selectedProjectId ? (
        <ChatContainer />
      ) : (
        <EmptyChatState />
      )}
    </div>
  );
}