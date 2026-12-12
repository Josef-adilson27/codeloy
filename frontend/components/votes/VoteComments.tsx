"use client";

import { ProjectComments } from "@/components/ui/comments/ProjectComments";

interface VoteCommentsProps {
  voteId: string;
  commentsCount?: number;
  defaultOpen?: boolean;
  collapsible?: boolean;
}

export const VoteComments = ({
  voteId,
  commentsCount = 0,
  defaultOpen = false,
  collapsible = true,
}: VoteCommentsProps) => (
  <ProjectComments
    projectId={voteId}
    commentsCount={commentsCount}
    defaultOpen={defaultOpen}
    collapsible={collapsible}
  />
);
