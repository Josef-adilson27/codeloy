"use client";

import ProjectChatSidebar from "../sidebar/ProjectChatSidebar";
import { ChatContainer } from "./ChatContainer";


export default function ProjectChatMainContainer() {
  return (
    <div className="rounded-2xl flex  h-full justify-between overflow-hidden border border-gray-700/30  ">
      <ProjectChatSidebar />
      <ChatContainer />
    </div>
  );
}
