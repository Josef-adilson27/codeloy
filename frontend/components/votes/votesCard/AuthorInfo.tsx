"use client";

import Image from "next/image";
import Link from "next/link";
import type { VoteAuthor, VotingProject } from "@/api/project-votes_api/types";
import { formatDate } from "@/helpers/helpers";
import { VOTE_STATUS_META } from "../constants";

interface AuthorInfoProps {
  votingProject: VotingProject;
  initiator: VoteAuthor | undefined;
}

export const AuthorInfo = ({ votingProject, initiator }: AuthorInfoProps) => {
  const authorId = initiator?.id || votingProject.initiatorId || "";
  const authorName = initiator?.name || "Участник";
  const statusMeta = VOTE_STATUS_META[votingProject.status];

  const content = (
    <div className="flex items-center gap-3 min-w-0">
      <div className="w-9 h-9 rounded-full overflow-hidden bg-gray-800 border border-white/10 shrink-0 flex items-center justify-center">
        {initiator?.avatar ? (
          <Image
            width={36}
            height={36}
            src={initiator.avatar}
            alt={authorName}
            className="w-full h-full object-cover"
            unoptimized
          />
        ) : (
          <span className="text-xs font-semibold text-gray-300">
            {(authorName[0] || "U").toUpperCase()}
          </span>
        )}
      </div>

      <div className="min-w-0">
        <p className="text-sm font-medium text-white truncate group-hover/author:text-blue-400 transition-colors leading-5">
          {authorName}
        </p>
        <p className="text-xs text-gray-400 tabular-nums truncate leading-4 mt-0.5">
          <span>{formatDate(votingProject.createdAt)}</span>
          <span aria-hidden="true"> · </span>
          <span className={statusMeta.textClass}>{statusMeta.label}</span>
        </p>
      </div>
    </div>
  );

  if (authorId) {
    return (
      <Link
        href={`/profile/search/user/${authorId}`}
        className="group/author min-w-0 flex-1"
      >
        {content}
      </Link>
    );
  }

  return <div className="min-w-0 flex-1">{content}</div>;
};
