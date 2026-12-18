"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FiEdit2, FiMessageSquare, FiStar } from "react-icons/fi";
import type { IdeaProject } from "@/api/ideas/types";
import { UserAvatar } from "@/components/ui/UserAvatar";
import { formatDate } from "@/helpers/helpers";
import CardTechStackList from "@/components/ui/techStackLists/CardTechStackList";
import {
  ProfileEntityCard,
  type ProfileEntityCardField,
} from "../layout/ProfileEntityCard";

interface IdeaProjectCardProps {
  project: IdeaProject;
  canManage?: boolean;
  onRate?: (projectId: string, rating: number) => void;
  onClearRating?: (projectId: string) => void;
  isRatingPending?: boolean;
  extraFields?: ProfileEntityCardField[];
}

export const IdeaProjectCard = ({
  project,
  canManage = false,
  extraFields = [],
}: IdeaProjectCardProps) => {
  const router = useRouter();

  const metaItems = [
    formatDate(project.createdAt),
    project.category ? (
      <span className="text-blue-300">{project.category}</span>
    ) : null,
  ];

  const headerAction = canManage ? (
    <button
      type="button"
      onClick={() => router.push(`/profile/ideas/${project.id}/edit`)}
      aria-label="Редактировать идею"
      title="Редактировать"
      className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/[0.06] transition shrink-0 cursor-pointer"
    >
      <FiEdit2 className="w-3.5 h-3.5" />
    </button>
  ) : undefined;

  const authorContent = (
    <div className="flex items-center gap-2 min-w-0">
      <UserAvatar
        src={project.author?.avatar}
        name={project.author?.name}
        alt={project.author?.name || "Автор"}
        size={28}
        className="w-7 h-7 border border-white/10"
      />
      <span className="text-xs text-gray-300 truncate group-hover/author:text-blue-400 transition-colors">
        {project.author?.name || "Участник"}
      </span>
    </div>
  );

  const footerStart = project.author?.id ? (
    <Link
      href={`/profile/search/user/${project.author.id}`}
      className="group/author inline-flex min-w-0"
    >
      {authorContent}
    </Link>
  ) : (
    authorContent
  );

  const footerFields: ProfileEntityCardField[] = [
    {
      id: "rating",
      icon: (
        <FiStar
          className={`w-3.5 h-3.5 ${
            project.ratingsCount > 0 ? "text-amber-400 fill-amber-400" : ""
          }`}
        />
      ),
      value:
        project.ratingsCount > 0
          ? `${project.averageRating.toFixed(1)} (${project.ratingsCount})`
          : "0",
      title: "Рейтинг",
    },
    {
      id: "comments",
      icon: <FiMessageSquare className="w-3.5 h-3.5" />,
      value: project.commentsCount,
      title: "Комментарии",
    },
    ...extraFields,
  ];

  return (
    <ProfileEntityCard
      href={`/profile/ideas/${project.id}`}
      metaItems={metaItems}
      title={project.title}
      headerAction={headerAction}
      middleSlot={
        project.techStack && project.techStack.length > 0 ? (
          <CardTechStackList
            techStack={project.techStack}
            emptyText={null}
            maxVisible={100}
          />
       
        ) : undefined
      }
      footerStart={<></>}
      footerFields={footerFields}
    />
  );
};
