"use client";
import { ProjectChatContainer } from "./chat/ProjectChatContainer";
import { ChatSidebar } from "./ChatSidebar";


export default function ProjectChatMainContainer() {
  return (
    <div className="min-h-[calc(100vh-100px)] rounded-2xl overflow-hidden border border-gray-700/30 flex flex-col md:flex-row">
      <ChatSidebar />
      <ProjectChatContainer />
    </div>
  );
}
