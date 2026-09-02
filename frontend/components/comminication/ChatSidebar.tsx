"use client";
import { useState } from "react";
import { ProjectWithChatDto } from "@/api/project_chat/types";
import { TabButtons } from "../ui/TabButtons";
import ProjectChatList from "./chat/ProjectChatList";
import NotificationsChatContainer from "./notifications/NotifcationsChatContainer";
import { useProjectChatContext } from "@/contexts/ProjectChatContext";

const tabs = [
  {
    id: "chats",
    label: "Чаты",
  },
  {
    id: "notifications",
    label: "Уведомления",
  },
];

export const ChatSidebar = () => {
  const { projects, selectedProjectId, isLoading, selectProjectById } =
    useProjectChatContext();

  const [activeTab, setActiveTab] = useState<"notifications" | "chat">("chat");

  return (
    <div className="w-full md:w-80 lg:w-96 flex-shrink-0 border-r border-gray-700/30 flex flex-col">
      <div className="p-1 border-b border-gray-700/30 flex gap-1">
        {tabs.map((tab, idx) => (
          <TabButtons
            key={idx}
            theme="gray"
            active={activeTab === tab.id}
            onClick={() => setActiveTab(tab.id as typeof activeTab)}
          >
            {tab.label}
          </TabButtons>
        ))}
      </div>

      {activeTab == "notifications" ? (
        <NotificationsChatContainer />
      ) : (
        <ProjectChatList />
      )}
    </div>
  );
};
