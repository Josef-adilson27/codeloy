"use client";

import { FiExternalLink, FiGithub } from "react-icons/fi";
import {
  useDeleteIdea,
  useRateProjectIdea,
  useRemoveIdeaRating,
} from "@/api/ideas/ideas.hooks";
import type { IdeaProject } from "@/api/ideas/types";
import { safeHttpHref } from "@/components/accounts/shared/utils";
import { EntityCard } from "@/components/common/EntityCard";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { formatDate } from "@/helpers/helpers";
import CardTechStackList from "../ui/techStackLists/CardTechStackList";
import { StarRating } from "./StarRating";

interface IdeaCardProps {
  idea: IdeaProject;
  onEdit: (idea: IdeaProject) => void;
  onTechClick?: (tech: string) => void;
  selectedTechStack?: string[];
}

export const IdeaCard = ({ idea, onEdit }: IdeaCardProps) => {
  const { user } = useAppUserData();
  const rateIdea = useRateProjectIdea();
  const removeRating = useRemoveIdeaRating();
  const deleteIdea = useDeleteIdea();

  const canManage = user?.id === idea.authorId || user?.role === "ADMIN";
  const githubHref = safeHttpHref(idea.githubUrl);
  const liveHref = safeHttpHref(idea.liveUrl);

  return (
    <EntityCard
      author={{
        id: idea.author?.id,
        name: idea.author?.name,
        avatar: idea.author?.avatar,
        metaItems: [
          formatDate(idea.createdAt),
          idea.category ? (
            <span className="text-blue-300">{idea.category}</span>
          ) : null,
        ],
      }}
      ownerActions={{
        canManage,
        onEdit: () => onEdit(idea),
        editAriaLabel: "Редактировать идею",
        onDelete: () => deleteIdea.mutate(idea.id),
        deleteAriaLabel: "Удалить идею",
        isDeleting: deleteIdea.isPending,
      }}
      title={idea.title}
      titleHref={`/profile/ideas/${idea.id}`}
      description={idea.description}
      middleSlot={<CardTechStackList techStack={idea.techStack} />}
      actionsRowStart={
        <>
          {githubHref && (
            <a
              href={githubHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 h-8 px-2.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs font-medium text-gray-200 transition whitespace-nowrap"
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
              className="inline-flex items-center gap-1.5 h-8 px-2.5 rounded-lg bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/25 text-xs font-medium text-blue-300 transition whitespace-nowrap"
            >
              <FiExternalLink className="w-3.5 h-3.5 shrink-0" />
              <span>Demo</span>
            </a>
          )}
          {!githubHref && !liveHref && (
            <span className="text-xs text-gray-500 truncate">
              Ссылки не добавлены
            </span>
          )}
        </>
      }
      detailsLink={{
        href: `/profile/ideas/${idea.id}`,
        label: "Подробнее",
      }}
      sections={[
        {
          id: "rating",
          content: (
            <StarRating
              averageRating={idea.averageRating}
              ratingsCount={idea.ratingsCount}
              myRating={idea.myRating}
              disabled={rateIdea.isPending || removeRating.isPending}
              onRate={(value) => rateIdea.mutate({ id: idea.id, value })}
              onClear={() => removeRating.mutate(idea.id)}
            />
          ),
        },
      ]}
      commentsFooter={{
        href: `/profile/ideas/${idea.id}#comments`,
        count: idea.commentsCount,
      }}
    />
  );
};
