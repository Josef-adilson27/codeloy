"use client";

import Link from "next/link";
import {
  FiEdit2,
  FiExternalLink,
  FiFileText,
  FiGithub,
  FiTrash2,
} from "react-icons/fi";
import { useState } from "react";

import { safeHttpHref } from "@/components/accounts/shared/utils";
import CardTechStackList from "@/components/ui/techStackLists/CardTechStackList";
import { formatDate } from "@/helpers/helpers";

import { PersonalProjectResponse } from "@/api/personalProjects/types";
import { ProfileEntityCard, ProfileEntityCardField } from "@/components/accounts/shared/layout/ProfileEntityCard";


interface PersonalProjectCardProps {
  project: PersonalProjectResponse;
  canManage?: boolean;
  onDelete?: (id: string) => void;
  isDeleting?: boolean;
}

export const PersonalProjectCard = ({
  project,
  canManage = false,
  onDelete,
  isDeleting = false,
}: PersonalProjectCardProps) => {
  const [confirmDelete, setConfirmDelete] = useState(false);

  const githubHref = safeHttpHref(project.githubUrl ?? project.githubLink);
  const liveHref = safeHttpHref(project.liveUrl ?? project.liveLink);
  const hasAdr = Boolean(project.adrContent?.trim());

  const metaItems = [
    formatDate(project.createdAt),
    hasAdr ? (
      <span className="inline-flex items-center gap-1 text-blue-300">
        <FiFileText className="w-3 h-3" />
        <span>ADR</span>
      </span>
    ) : null,
  ];
  
  const detailHref = project.id
    ? `personal_projects/${project.id}`
    : null;
    
  const headerAction = canManage ? (
    <div className="flex items-center gap-1">
      {confirmDelete && onDelete ? (
        <div className="flex items-center gap-1.5 text-xs">
          <button
            type="button"
            disabled={isDeleting}
            onClick={() => onDelete(project.id)}
            className="h-7 px-2.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/30 transition cursor-pointer whitespace-nowrap"
          >
            {isDeleting ? "..." : "Удалить"}
          </button>
          <button
            type="button"
            disabled={isDeleting}
            onClick={() => setConfirmDelete(false)}
            className="h-7 px-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/[0.06] transition cursor-pointer whitespace-nowrap"
          >
            Отмена
          </button>
        </div>
      ) : (
        <>
          <Link
            href={`/profile/personal_projects/${project.id}/edit`}
            aria-label="Редактировать личный проект"
            title="Редактировать"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/[0.06] transition shrink-0"
          >
            <FiEdit2 className="w-3.5 h-3.5" />
          </Link>
          {onDelete && (
            <button
              type="button"
              onClick={() => setConfirmDelete(true)}
              aria-label="Удалить личный проект"
              title="Удалить"
              className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-rose-400 hover:bg-rose-500/10 transition shrink-0 cursor-pointer"
            >
              <FiTrash2 className="w-3.5 h-3.5" />
            </button>
          )}
        </>
      )}
    </div>
  ) : undefined;

  const footerStart =
    githubHref || liveHref ? (
      <div className="flex items-center gap-2 flex-wrap">
        {githubHref && (
          <a
            href={githubHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs text-gray-200 transition whitespace-nowrap"
          >
            <FiGithub className="w-3.5 h-3.5 shrink-0" />
            <span>GitHub</span>
          </a>
        )}
        {liveHref && (
          <a
            href={liveHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-blue-500/15 hover:bg-blue-500/25 border border-blue-500/30 text-xs text-blue-300 transition whitespace-nowrap"
          >
            <FiExternalLink className="w-3.5 h-3.5 shrink-0" />
            <span>Live</span>
          </a>
        )}
      </div>
    ) : undefined;

  const footerFields: ProfileEntityCardField[] = [];
  if (project.markdownContent?.trim()) {
    footerFields.push({
      id: "markdown",
      icon: <FiFileText className="w-3.5 h-3.5" />,
      value: "Описание",
      title: "Есть подробное Markdown-описание",
    });
  }

  return (
    <ProfileEntityCard
      href={ detailHref }
      metaItems={metaItems}
      title={project.name}
      subtitle={project.description || undefined}
      headerAction={headerAction}
      middleSlot={
        project.techStack && project.techStack.length > 0 ? (
          <CardTechStackList
            techStack={project.techStack}
            emptyText={null}
            maxVisible={8}
          />
        ) : undefined
      }
      footerStart={footerStart}
      footerFields={footerFields}
    />
  );
};