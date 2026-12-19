"use client";

import { useId, useState } from "react";
import Link from "next/link";
import {
  FiCalendar,
  FiChevronDown,
  FiExternalLink,
  FiFileText,
} from "react-icons/fi";

import { Project } from "@/api/project/types";
import { getLevelColor, getProjectStatusColor } from "@/helpers/helpers";
import { safeHttpHref } from "../accounts/shared/utils";

import { PageTechStackList } from "../ui/techStackLists/PageTechStackList";
import { MarkdownContent } from "../articles/MarkdownContent";
import { ActionButtons } from "./ActionButtons";

export const DashboardHeader = ({ project }: { project: Project | null }) => {
  const [isDescriptionOpen, setIsDescriptionOpen] = useState(false);
  const descriptionPanelId = useId();

  if (!project) {
    return null;
  }
  const statusLabel = project.status.toLowerCase();
  const trimmedDescription = project.description?.trim() ?? "";
  const trimmedMarkdown = project.markdownContent?.trim() ?? "";
  const hasSeparateMarkdown =
    Boolean(trimmedMarkdown) && trimmedMarkdown !== trimmedDescription;
  const displayMarkdown = trimmedMarkdown || trimmedDescription;
  const liveHref = safeHttpHref(project.liveUrl);

  return (
    <div className="flex-1 min-w-0 space-y-3.5  card-primary">
      <div className="flex justify-between">
        <div className="flex  gap-3">
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white break-words min-w-0">
            {project.name}
          </h1>

          <div className="flex flex-wrap items-center gap-2 lg:shrink-0 pt-1">
            <div
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-medium ${getProjectStatusColor(project.status)}`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-current shrink-0" />
              <span className="capitalize">{statusLabel}</span>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-gray-500">
            <span className="flex items-center gap-1.5">
              <FiCalendar className="w-4 h-4" />
              {new Date(project.createdAt).toLocaleDateString("ru-RU", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </span>

            {liveHref && (
              <Link
                href={liveHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-gray-400 hover:text-white transition-colors"
              >
                <FiExternalLink className="w-4 h-4" />
                <span className="hidden sm:inline">Live Demo</span>
              </Link>
            )}
          </div>
        </div>
        <ActionButtons project={project} />
      </div>

      <p>{project.description}</p>

      {/* Список технологий иконками */}
      <div className="pt-0.5">
        <PageTechStackList
          techStack={project.techStack}
          mode="icons"
          title=""
          emptyText={null}
          iconSize={22}
        />
      </div>
      {/* дата */}
    </div>
  );
};

export default DashboardHeader;
