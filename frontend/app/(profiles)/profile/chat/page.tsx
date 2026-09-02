"use client";

import ProjectChatMainContainer from "@/components/comminication/Chat_main_container";
import { ProjectChatProvider } from "@/contexts/ProjectChatContext";

export default function Page() {
  return (
    <ProjectChatProvider>
      <ProjectChatMainContainer />;
    </ProjectChatProvider>
  );
}
