"use client";

import {
  DeveloperProjectsDetails,
  MentorProjectsDetails,
  TeamleadProjectsDetails,
} from "@/api/auth/types";
import { Reviewer } from "@/api/project/types";
import { EditableSection } from "@/components/common/form/EditableSection";

import { Pagination } from "@/components/ui/Pagination";
import { DeveloperCompletedProject } from "@/components/userCompletedProjects/userAccount/DeveloperCompletedProject";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  FiAward,
  FiCalendar,
  FiCheckCircle,
  FiChevronDown,
  FiChevronUp,
  FiClock,
  FiExternalLink,
  FiGithub,
  FiGitPullRequest,
  FiMessageSquare,
  FiStar,
  FiUsers,
} from "react-icons/fi";
import { LuFolderGit } from "react-icons/lu";
import {
  DEVELOPER_USER_STATUS_META,
  formatRuDate,
  getDeveloperAverageScore,
  RoleProjectsPayload,
  safeHttpHref,
  STATUS_META,
} from "./types";
import { usePagination } from "@/hooks/usePagination";
import { DeveloperProjectDetailsCard, MentorProjectDetailsCard, TeamleadProjectDetailsCard } from "./UserProjectsCards";

type StatusFilter = "ALL" | "ACTIVE" | "COMPLETED" | "PAUSED";

interface UserRoleProjectsSectionProps {
  roleProjects: RoleProjectsPayload;
}

export const UserProjectsSection = ({
  roleProjects,
}: UserRoleProjectsSectionProps) => {
  const [filter, setFilter] = useState<StatusFilter>("ALL");

  const pagination = usePagination({ initialLimit: 4 });
  const { page, limit, totalPages, goToPage, setTotalItems, resetPage } =
    pagination;

  const filteredItems = useMemo(() => {
    const matchesStatus = (status?: string | null) =>
      filter === "ALL" ? true : status === filter;

    switch (roleProjects.role) {
      case "DEVELOPER":
        return roleProjects.projects.filter((p) =>
          matchesStatus(p.developer_ProjectStatus),
        );
      case "TEAMLEAD":
        return roleProjects.projects.filter((p) =>
          matchesStatus(p.teamlead_ProjectStatus),
        );
      case "MENTOR":
        return roleProjects.projects.filter((p) =>
          matchesStatus(p.mentor_ProjectStatus),
        );
      default:
        return [];
    }
  }, [roleProjects, filter]);

  useEffect(() => {
    setTotalItems(filteredItems.length);
  }, [filteredItems.length, setTotalItems]);

  useEffect(() => {
    resetPage();
  }, [filter, roleProjects.role, resetPage]);

  const startIndex = (page - 1) * limit;
  const totalCount = roleProjects.projects.length;

  const filterControl =
    totalCount > 0 ? (
      <div className="flex items-center gap-1 rounded-lg bg-gray-900/80 p-1 border border-gray-800 overflow-x-auto no-scrollbar">
        {(
          [
            { key: "ALL", label: "Все" },
            { key: "ACTIVE", label: "Активные" },
            { key: "COMPLETED", label: "Завершённые" },
            { key: "PAUSED", label: "На паузе" },
          ] as const
        ).map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => setFilter(item.key)}
            className={`px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
              filter === item.key
                ? "bg-blue-600 text-white"
                : "text-gray-400 hover:text-white"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
    ) : null;

  return (
    <EditableSection
      title="Командные проекты и история участия"
      subtitle="Проекты на платформе с метриками и итоговыми оценками после завершения"
      icon={LuFolderGit}
      headerAction={filterControl}
    >
      {filteredItems.length === 0 ? (
        <div className="flex flex-col items-center text-center py-8 px-4 rounded-xl border border-dashed border-gray-800 bg-gray-900/30">
          <div className="w-11 h-11 rounded-full bg-gray-800/80 flex items-center justify-center mb-3">
            <FiGitPullRequest className="w-5 h-5 text-gray-500" />
          </div>
          <p className="text-sm font-medium text-gray-200">
            {totalCount === 0
              ? "Командных проектов пока нет"
              : "Нет проектов по выбранному фильтру"}
          </p>
          <p className="text-xs text-gray-500 mt-1 max-w-sm">
            Завершённые и текущие командные проекты пользователя отобразятся
            здесь
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="space-y-3">
            {roleProjects.role === "DEVELOPER" &&
              (filteredItems as DeveloperProjectsDetails[])
                .slice(startIndex, startIndex + limit)
                .map((item) => (
                  <DeveloperProjectDetailsCard
                    key={item.id || String(item.developer_ProjectId)}
                    item={item}
                  />
                ))}

            {roleProjects.role === "TEAMLEAD" &&
              (filteredItems as TeamleadProjectsDetails[])
                .slice(startIndex, startIndex + limit)
                .map((item) => (
                  <TeamleadProjectDetailsCard
                    key={String(
                      ` ${item.teamlead_ProjectId} + ${item.teamlead_UserId}`,
                    )}
                    item={item}
                  />
                ))}

            {roleProjects.role === "MENTOR" &&
              (filteredItems as MentorProjectsDetails[])
                .slice(startIndex, startIndex + limit)
                .map((item) => (
                  <MentorProjectDetailsCard
                    key={item.id || item.mentor_ProjectId}
                    item={item}
                  />
                ))}
          </div>

          {totalPages > 1 && (
            <div className="pt-2 flex justify-center">
              <Pagination
                page={page}
                totalPages={totalPages}
                onPageChange={goToPage}
                disabled={false}
              />
            </div>
          )}
        </div>
      )}
    </EditableSection>
  );
};
