"use client";

import { Suspense } from "react";
import ProjectChatMainContainer from "@/components/project_chat/main/Project_chat_main_container";
import SkeletonFactory from "@/components/skeletons/SkeletonFactory";
import { ProjectChatProvider } from "@/contexts/ProjectChatContext";

export default function Page() {
  return (
    <div className="h-[calc(100vh-100px)]  ">
      <Suspense fallback={<SkeletonFactory type="chat.page" />}>
        <ProjectChatProvider>
          <ProjectChatMainContainer />
        </ProjectChatProvider>
      </Suspense>
    </div>
  );
}
