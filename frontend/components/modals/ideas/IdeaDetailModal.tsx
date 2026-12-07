"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FiEdit2,
  FiExternalLink,
  FiGithub,
  FiTrash2,
  FiX,
} from "react-icons/fi";

import {
  useDeleteIdea,
  useGetIdeaById,
  useRateProjectIdea,
  useRemoveIdeaRating,
} from "@/api/ideas/ideas.hooks";

import { safeHttpHref } from "@/components/accounts/shared/utils";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { formatDate, getRoleText } from "@/helpers/helpers";
import { StarRating } from "@/components/ideas/StarRating";
import { IdeaComments } from "@/components/ideas/IdeaComments";
import { ModalPropsMap } from "@/contexts/ModalContext";
import ModalWrapper from "../ModalWrapper";

type Props = ModalPropsMap["ideaDetailModal"] & { onClose: () => void };

export const IdeaDetailModal = ({ idea, onClose }: Props) => {
  const { data: freshIdea } = useGetIdeaById(idea.id);
  const currentIdea = freshIdea ?? idea;

  const rateIdea = useRateProjectIdea();
  const removeRating = useRemoveIdeaRating();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  const githubHref = safeHttpHref(currentIdea.githubUrl);
  const liveHref = safeHttpHref(currentIdea.liveUrl);

  return (
    <ModalWrapper
      title={currentIdea.title}
      desc={currentIdea.description}
      onClose={onClose}
    >
      <div className="w-2xl flex-1 min-h-0 overflow-y-auto custom-scroll">
        {currentIdea.techStack.length > 0 && (
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-gray-400 pt-1">
            <span className="text-gray-500">Стек:</span>
            <span>{currentIdea.techStack.join(" · ")}</span>
          </div>
        )}

        {(githubHref || liveHref) && (
          <div className="flex flex-wrap items-center gap-2.5">
            {githubHref && (
              <a
                href={githubHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[38px] px-4 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs font-medium text-gray-200 transition whitespace-nowrap"
              >
                <FiGithub className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>
            )}
            {liveHref && (
              <a
                href={liveHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[38px] px-4 py-2 rounded-xl bg-blue-500/15 hover:bg-blue-500/25 border border-blue-500/30 text-xs font-medium text-blue-300 transition whitespace-nowrap"
              >
                <FiExternalLink className="w-3.5 h-3.5" />
                <span>Live Demo</span>
              </a>
            )}
          </div>
        )}

        <StarRating
          averageRating={currentIdea.averageRating}
          ratingsCount={currentIdea.ratingsCount}
          myRating={currentIdea.myRating}
          disabled={rateIdea.isPending || removeRating.isPending}
          onRate={(value) => rateIdea.mutate({ id: currentIdea.id, value })}
          onClear={() => removeRating.mutate(currentIdea.id)}
        />

        <div className="">
          <IdeaComments
            ideaId={currentIdea.id}
            commentsCount={currentIdea.commentsCount}
            defaultOpen
          />
        </div>
      </div>
    </ModalWrapper>
  );
};