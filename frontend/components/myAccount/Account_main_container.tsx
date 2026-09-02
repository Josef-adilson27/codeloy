"use client";
import { TechnologiesList } from "../ui/TechnologiesList";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { TabButtons } from "../ui/TabButtons";

import { LogoutButton } from "../ui/LogoutButton";
import { useCurrentProfileUser } from "@/contexts/CurrentUserContext";
import { FiArrowLeft, FiUser } from "react-icons/fi";
import { LuFolderGit, LuGraduationCap } from "react-icons/lu";
import { BackButton } from "../ui/BackButton";
import { AccountAvatarCard } from "./AccountAvatarCard";
import { EditableInfoContainer } from "./info/EditableInfoContainer";
import CompletedProjectsList from "./projects/CompletedProjectsList";
import { EditableEducationContainer } from "./education/EditableEducationContainer";
import { Subscription } from "./subscription/Subscription";
import { ProfilePhotos } from "./gallery/ProfilePhotos.";



const tabs = [
  {
    id: "main",
    label: "Главное",
    icon: <FiUser className="w-4 h-4" />,
    description: "Основная информация",
  },
  {
    id: "projects",
    label: "Проекты",
    icon: <LuFolderGit className="w-4 h-4" />,
    description: "Участие в проектах",
  },
  {
    id: "education",
    label: "Образование",
    icon: <LuGraduationCap className="w-4 h-4" />,
    description: "Образование и курсы",
  },

  {
    id: "subscription",
    label: "Подписка",
    icon: <FiUser className="w-4 h-4" />,
    description: "О подписке",
  },
];

export function Account_main_container() {
  const { user } = useCurrentProfileUser();

  const [activeTab, setActiveTab] = useState<
    "main" | "education" | "projects" | "subscription" | "courses"
  >("main");

  return (
    <div className="min-h-screen ">
      <div className="px-10 max-sm:p-0 space-y-5">
        <BackButton onlyMobile />
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-white mb-2 flex items-center gap-3">
              <FiUser className="w-5 h-5 text-blue-400" />
              Личный кабинет
            </h1>
          </div>
        </div>

        <div className="flex  max-xl:flex-col  justify-center gap-5 w-full">
          <div className="flex flex-col gap-5 w-70   max-xl:w-full">
            <AccountAvatarCard />
            <TechnologiesList techStack={user.techStack} />
            <div className="max-xl:hidden w-max ">
              <LogoutButton />
            </div>
          </div>

          <div className="flex-1 min-w-0">
            <div className="card-primary p-1 mb-6 overflow-hidden">
              {/*Скролл с отступами для краев*/}
              <div
                className="flex gap-1 overflow-x-auto overflow-y-hidden custom-scrollbar scroll-smooth px-0.5"
                style={{
                  scrollbarWidth: "thin",
                  msOverflowStyle: "none",
                }}
              >
                {tabs.map((tab) => (
                  <TabButtons
                    key={tab.id}
                    theme="gray"
                    active={activeTab === tab.id}
                    onClick={() => setActiveTab(tab.id as typeof activeTab)}
                    className="flex-shrink-0 whitespace-nowrap"
                  >
                    {tab.label}
                  </TabButtons>
                ))}
              </div>
            </div>
            <>
              {activeTab === "main" && <EditableInfoContainer />}
              {activeTab === "projects" && <CompletedProjectsList />}
              {activeTab === "education" && <EditableEducationContainer />}
              {activeTab === "subscription" && <Subscription />}
            </>
        
              <ProfilePhotos />
          
          </div>
        </div>
      </div>

      <div className=" xl:hidden max-xl:block ">
        <LogoutButton />
      </div>
    </div>

    // {/* <EmployerProfile />*
  );
}

// const CompletedProjects = ({ user }: { user: User }) => {
//   if (user.role == "DEVELOPER") {
//     return <MyDeveloperCompletedProjects />;
//   }
//   if (user.role == "TEAMLEAD") {
//     return <MyTeamleadCompletedProjects />;
//   }
//   if (user.role == "MENTOR") {
//     return <MyMentorCompletedProject projects={[]} isLoading={false} />;
//   }
// };
