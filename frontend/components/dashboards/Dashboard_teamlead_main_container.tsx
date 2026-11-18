// components/teamlead/TeamleadProjectOverview.tsx
"use client";
import { useMemo } from "react";

import DashboardHeader from "./DashboardHeader";
import { ActionButtons } from "./ActionButtons";
import { MetricsUtil } from "./MetricsUtil";
import { TeamSection } from "./teamsection/TeamSection";
import { PrimaryButton } from "../ui/PrimaryButton";
import Link from "next/link";
import { LinksNav } from "./LinksNav";
import {
  FiActivity,
  FiCheckCircle,
  FiGitPullRequest,
  FiPlusCircle,
  FiUsers,
} from "react-icons/fi";
import { TaskBoardMainContainer } from "../task_board/TaskBoardMainContainer";

import { useAppUserData } from "@/contexts/AppUserDataContext";
import { CopyLinkButton } from "./urlCopyBtns/CopyLinkButton";
import { useModal } from "@/contexts/ModalContext";
import { TaskHistoryListContainer } from "../task_board/TaskHistoryListContainer";
import ProjectOverview from "./ProjectOverview";
import ComboBox from "../ui/inputs/ComboBox";
import { Loader } from "../ui/Loader";

export function DashboardTeamleadMainContainer() {
  const { openModal } = useModal();

  const leaveModalOpen = () => {
    openModal("leaveProjectAsTeamlead", {});
  };

  const { projects, activeProject, setActiveProject } = useAppUserData();

  const metrics = useMemo(() => {
    const calculator = new MetricsUtil(activeProject);
    return calculator.getAll();
  }, [activeProject]);

  if (!activeProject || projects.length == 0) {
    return (
      <div className="w-full h-full flex flex-col gap-5 justify-center items-center py-20 px-4">
        <div className="text-center max-w-md">
          {/* Адаптивный текст */}
          <p className="text-gray-400 text-lg sm:text-xl  ">
            <span className="hidden  sm:flex sm:flex-col  gap-2">
              <span className="text-lg font-bold text-white">
                Приветствуем, тимлид !
              </span>
              У вас пока нет проектов. Но давайте начнем. Вас уже ждут...
            </span>
            <span className="sm:hidden text-base flex  flex-col gap-2">
              <span className="text-lg font-bold text-white">
                Приветствуем, тимлид !
              </span>
              Чтобы создать проект, войдите через ПК или ноутбук.
            </span>
          </p>

          {/* Кнопка — скрываем на мобилке */}
          <div className="hidden sm:flex sm:justify-center sm:mt-6">
            <Link href="/profile/create_project">
              <PrimaryButton variant="success">
                <span>Создать новый проект</span>
              </PrimaryButton>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col gap-5 ">
      <div className="flex   justify-between  max-sm:flex-col max-sm:gap-5 ">
      
        <ComboBox
          data={projects.map((p) => ({ value: p.id, label: p.name }))}
          value={{ projectId: activeProject?.id ?? "" }}
          onChange={(patch) => {
            const project = projects.find((p) => p.id === patch.projectId);
            if (project) setActiveProject(project);
          }}
          fieldName="projectId"
          placeholder="Выберите проект..."
          label="Проекты"
          showCount
        />
      
        <div className="flex items-center gap-3">
          <Link
            href="/profile/create_project"
            className="flex items-end max-sm:hidden"
          >

             {/* disabled={projects.length >= 3} */}

            <PrimaryButton variant="primary">
              <FiPlusCircle className="w-4 h-4" />
              <p>Новый проект</p>
            </PrimaryButton>
          </Link>
          <CopyLinkButton url={activeProject.id} />
          <PrimaryButton onClick={leaveModalOpen}>Покинуть</PrimaryButton>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 lg:gap-5 card-primary">
        <DashboardHeader project={activeProject} />
        <ActionButtons project={activeProject} />
      </div>

      <ProjectOverview
        progress={activeProject.progress}
        project={activeProject}
        metrics={metrics}
      />

      <LinksNav activeProject={activeProject} />
      <TaskBoardMainContainer />
      <TaskHistoryListContainer projectId={activeProject.id} />
      <TeamSection />
    </div>
  );
}
