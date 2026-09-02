import { Sidebar } from "@/components/common/sidebar/Sidebar";
import Header from "@/components/common/Header";
import { CurrentUserProvider } from "@/contexts/CurrentUserContext";
import { ModalProvider } from "@/contexts/ModalContext";
import ModalRender from "@/components/modals/ModalRender";
import { ProjectProvider } from "@/contexts/ProjectContext";
import { HeaderNavbarProvider } from "@/contexts/HeaderNavbarContext";

import { TaskBoardProvider } from "@/contexts/TaskBoardContext";
import TaskSideMessageMenu from "@/components/task_communications/TaskSideMessageMenu";

export default function ProfileLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col h-screen">
      <div className="flex flex-1 overflow-hidden ">
        <CurrentUserProvider>
          <HeaderNavbarProvider>
            <ModalProvider>
              <Sidebar />
              <main className="flex-1 overflow-y-auto  px-3 max-sm:px-2 relative">
                <Header />
                <ProjectProvider>
                  <TaskBoardProvider>
                    {children}
                    <TaskSideMessageMenu />
                  </TaskBoardProvider>
                  <ModalRender />
                </ProjectProvider>
              </main>
            </ModalProvider>
          </HeaderNavbarProvider>
        </CurrentUserProvider>
      </div>
    </div>
  );
}
