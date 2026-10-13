"use client";


import ProjectChatMainContainer from "@/components/project_chat/main/Project_chat_main_container";
import { ProjectChatProvider } from "@/contexts/ProjectChatContext";

export default function Page() {
  return (
    <div className="h-[calc(100vh-100px)]  ">
      <ProjectChatProvider>
        <ProjectChatMainContainer />
      </ProjectChatProvider>
    </div>
  );
}
