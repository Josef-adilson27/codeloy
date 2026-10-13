// components/teamlead/TeamleadProjectOverview.tsx
"use client";
import { useMemo, useState } from "react";
import MetricCard from "./MetricCard";
import ProgressBar from "./ProgressBar";
import DashboardHeader from "./DashboardHeader";
import ProjectSwitchTabs from "./SwitchTabsts";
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
import { Taskboard } from "../task_board/TaskBoard";

import { useAppUserData } from "@/contexts/AppUserDataContext";
import { CopyLinkButton } from "./urlCopyBtns/CopyLinkButton";
import { useModal } from "@/contexts/ModalContext";
import { TaskHistoryListContainer } from "../task_board/TaskHistoryListContainer";

export function DashboardTeamleadMainContainer() {
  const { openModal } = useModal();

  const leaveModalOpen = () => {
    openModal("leaveProjectAsTeamlead", {});
  };

  const { projects, activeProject } = useAppUserData();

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
        <ProjectSwitchTabs projects={projects} />
        <div className="flex items-center gap-3">
          <Link
            href="/profile/create_project"
            className="flex items-end max-sm:hidden"
          >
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

      <div className="grid grid-cols-4 max-lg:grid-cols-2 max-[400px]:grid-cols-1 gap-4 max-sm:gap-2">
        <MetricCard
          icon={<FiUsers className="w-5 h-5" />}
          label="В команде"
          value={`${metrics.developers.length} разработчиков`}
          subtext={`+${metrics.mentors.length} ментор${metrics.mentors.length !== 1 ? "ов" : ""}`}
          color="primary"
        />
        <MetricCard
          icon={<FiCheckCircle className="w-5 h-5" />}
          label="Выполнено задач"
          value={`${metrics.completedTasks}/${metrics.totalTasks}`}
          subtext={`${Math.round(metrics.progress)}% завершено`}
          color="green"
        />
        <MetricCard
          icon={<FiGitPullRequest className="w-5 h-5" />}
          label="Pull Requests"
          value={`${metrics.mergedPRs} влито`}
          subtext={`${metrics.openPRs} открыто`}
          color="accent"
        />
        <MetricCard
          icon={<FiActivity className="w-5 h-5" />}
          label="Активность"
          value={`${metrics.reviewTasks} на ревью`}
          subtext={`${metrics.inProgressTasks} в работе`}
          color="yellow"
        />
      </div>
      <ProgressBar progress={activeProject.progress} project={activeProject} />
      <LinksNav activeProject={activeProject} />
      <Taskboard />
      <TaskHistoryListContainer projectId={activeProject.id} />
      <TeamSection />
    </div>
  );
}
