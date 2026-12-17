import { Sidebar } from "@/components/common/sidebar/Sidebar";
import Header from "@/components/common/Header";

import { ModalProvider } from "@/contexts/ModalContext";
import ModalRender from "@/components/modals/ModalRender";
import { HeaderNavbarProvider } from "@/contexts/HeaderNavbarContext";
import { TaskBoardProvider } from "@/contexts/TaskBoardContext";
import TaskSideMessageMenu from "@/components/task_chat/TaskSideMessageMenu";
import { SidebarProvider } from "@/contexts/SidebarBagesContext";
import { CookieConsent } from "@/components/CookieConsent";
import { AppUserDataProvider } from "@/contexts/AppUserDataContext";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export default function ProfileLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    
    <div className="flex flex-col h-screen">
      
      <div className="flex flex-1 overflow-hidden">
        <AppUserDataProvider>
          <HeaderNavbarProvider>
            <ModalProvider>
              <SidebarProvider>
                <Sidebar />
                <main className="flex-1 overflow-y-auto  px-3 max-sm:px-2 relative">
                  <Header>
                    <Breadcrumbs homeUrl={"/profile"} className="" />
                  </Header>
                  <TaskBoardProvider>
                    <div className="flex flex-col gap-5">{children}</div>
                    {/* <CookieConsent
                        title="🍪 Мы заботимся о вашей конфиденциальности"
                        description="Мы используем файлы cookie для анализа трафика и улучшения работы сайта. Вы можете выбрать, какие категории разрешить."         
                      /> */}
                    <TaskSideMessageMenu />
                  </TaskBoardProvider>
                  <ModalRender />
                </main>
              </SidebarProvider>
            </ModalProvider>
          </HeaderNavbarProvider>
        </AppUserDataProvider>
      </div>
    </div>
  );
}
