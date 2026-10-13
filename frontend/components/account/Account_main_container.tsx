"use client";
import { TechnologiesList } from "../ui/TechnologiesList";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { TabButtons } from "../ui/TabButtons";

import { FiArrowLeft, FiUser } from "react-icons/fi";
import { LuFolderGit, LuGraduationCap } from "react-icons/lu";
import { BackButton } from "../ui/BackButton";
import { AccountAvatarCard } from "./AccountAvatarCard";
import { EditableInfoContainer } from "./info/EditableInfoContainer";
import CompletedProjectsList from "./projects/CompletedProjectsList";
import { EditableEducationContainer } from "./education/EditableEducationContainer";
import { Subscription } from "./subscription/Subscription";
import { ProfilePhotos } from "./photos/ProfilePhotos.";
import { TabSlider } from "./TabSlider";
import AccountActionsButtons from "./AccountActionsButtons";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { UserVideos } from "./videos/UserVideos";
import { UserExperience } from "./experience/UserExperience";


const tabs = [
  {
    id: "main",
    label: "Главное",
    icon: <FiUser className="w-4 h-4" />,
    description: "Основная информация",
  },
  {
    id: "experience",
    label: "Опыт",
    icon: <LuFolderGit className="w-4 h-4" />,
    description: "Опыт работы",
  },
  {
    id: "projects",
    label: "Проекты",
    icon: <LuFolderGit className="w-4 h-4" />,
    description: "Участие в проектах",
  },
  {
    id: "photos",
    label: "Фото",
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
] as const;

export function Account_main_container() {
  const { user } = useAppUserData();

  const [activeTab, setActiveTab] = useState<
    "main" | "education" | "projects" | "subscription" | "photos" | "experience"
  >("main");

  return (
    <div className="min-h-screen ">
      <div className="px-10 max-xl:p-0 space-y-5">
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
              <div className="max-w-2xl mx-auto p-6">
                <AccountActionsButtons />
              </div>
            </div>
          </div>

          <div className="flex-1 min-w-0">
            <div className="card-primary p-1 mb-6 overflow-hidden">
              <TabSlider visibleCount={3} gap={2}>
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`
                           flex justify-center whitespace-nowrap px-4 py-2 rounded-lg text-sm font-medium transition-all
                         ${
                           activeTab === tab.id
                             ? "bg-blue-600 text-white"
                             : "text-gray-400 hover:text-white hover:bg-gray-800/50"
                         }
                               `}
                    style={{ scrollSnapAlign: "center" }}
                  >
                    <span className="flex items-center gap-2">{tab.label}</span>
                  </button>
                ))}
              </TabSlider>
            </div>
            <>
              {activeTab === "main" && <EditableInfoContainer />}
              {activeTab === "projects" && <CompletedProjectsList />}
              {activeTab === "photos" && <ProfilePhotos />}
              {activeTab === "education" && <EditableEducationContainer />}
              {activeTab === "subscription" && <Subscription />}
              {activeTab === "experience" && <UserExperience />}
            </>
          </div>
        </div>
        <UserVideos />
      </div>

      <div className=" xl:hidden max-xl:block ">
        <div className="max-w-2xl mx-auto p-6">
          <AccountActionsButtons />
        </div>
      </div>
    </div>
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
