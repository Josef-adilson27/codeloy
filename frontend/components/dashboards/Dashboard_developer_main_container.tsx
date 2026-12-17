// components/teamlead/TeamleadProjectOverview.tsx
"use client";
import { useEffect, useMemo, useState } from "react";

import MetricCard from "./MetricCard";

import ProgressBar from "./ProgressBar";
import DashboardHeader from "./DashboardHeader";


import { MetricsUtil } from "./MetricsUtil";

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

import { TeamSection } from "./teamsection/TeamSection";

import { useModal } from "@/contexts/ModalContext";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { TaskBoardMainContainer } from "../task_board/TaskBoardMainContainer";
import PrimaryComboBox from "../ui/selects/PrimaryComboBox";


export function DashboardDeveloperMainContainer() {

  const { projects, activeProject,setActiveProject } = useAppUserData();
 
  const { openModal } = useModal();

  const leftModalOpen = () => {
    openModal("leaveProjectAsDeveloper", {});
  };

  const metrics = useMemo(() => {
    const calculator = new MetricsUtil(activeProject);
    return calculator.getAll();
  }, [activeProject]);

  if (projects?.length == 0 || !activeProject) {
    return (
      <div className="w-full h-full flex flex-col gap-5 justify-center items-center py-20 ">
        <p className="text-gray-400 text-lg">
          У вас пока нет проектов. Но давайте начнем. Вас уже ждут...
        </p>
        <Link href="/profile/search">
          <PrimaryButton variant="success">
            <span>Найти</span>
          </PrimaryButton>
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col gap-5 ">
      <div className="flex   justify-between  max-sm:flex-col max-sm:gap-5 ">
            <PrimaryComboBox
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
      </div>

      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 lg:gap-5 card-primary">
        <DashboardHeader project={activeProject} />
        <PrimaryButton onClick={leftModalOpen}>Покинуть проект</PrimaryButton>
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
     <TaskBoardMainContainer />
      <LinksNav activeProject={activeProject} />
      <TeamSection />
    </div>
  );
}
